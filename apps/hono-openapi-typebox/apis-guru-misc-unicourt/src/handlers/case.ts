import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AttorneysSchema,
  CaseSchema,
  CaseDocumentsSchema,
  DocketEntriesSchema,
  DocketEntryPrimaryDocumentsSchema,
  DocketEntrySecondaryDocumentsSchema,
  ExceptionSchema,
  HearingsSchema,
  JudgesSchema,
  PartiesSchema,
  RelatedCasesSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const caseHandler = new Hono()
  .get(
    '/case/:caseId',
    describeRoute({
      description: 'Retrieve the case with the specified caseId value.',
      operationId: 'getCase',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                FederalCase: { $ref: '#/components/examples/CaseApiFederalCaseResponse' },
                StateCase: { $ref: '#/components/examples/CaseApiStateCaseResponse' },
              },
              schema: resolver(toStandardSchemaV1(CaseSchema)),
            },
          },
          description: 'The request is recieved.',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                RequestedCaseIdIsInvalid: { $ref: '#/components/examples/FailureInvalidCaseId' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Resource Not Found',
        },
        '451': {
          content: {
            'application/json': {
              examples: { SealedCase: { $ref: '#/components/examples/SealedCase' } },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Sealed Case',
        },
        '500': {
          content: {
            'application/json': {
              examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Gets case information for a requested Case ID.',
      tags: ['Case Docket API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ caseId: Type.String({ minLength: 18, maxLength: 18 }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/case/:caseId/attorneys',
    describeRoute({
      description: 'Retrieve the attorneys in the case with the specified caseId value.',
      operationId: 'getCaseAttorneys',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                AllAttorneysForACase: { $ref: '#/components/examples/CaseApiAttorneysResponse' },
              },
              schema: resolver(toStandardSchemaV1(AttorneysSchema)),
            },
          },
          description: 'The request is recieved.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                InvalidIsVisibleParameterValuePassed: {
                  $ref: '#/components/examples/FailureInvalidIsVisible',
                },
                PageNumberParameterNotPassed: {
                  $ref: '#/components/examples/FailurePageNumberIdNotPassed',
                },
                RequestedPageNumberIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidPageNumber',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Invalid Input Parameter',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                RequestedCaseIdIsInvalid: { $ref: '#/components/examples/FailureInvalidCaseId' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Resource Not Found',
        },
        '451': {
          content: {
            'application/json': {
              examples: { SealedCase: { $ref: '#/components/examples/SealedCase' } },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Sealed Case',
        },
        '500': {
          content: {
            'application/json': {
              examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Gets Attorneys for a requested Case ID.',
      tags: ['Case Docket API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ caseId: Type.String({ minLength: 18, maxLength: 18 }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          isVisible: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/case/:caseId/docketEntries',
    describeRoute({
      description: 'Retrieve the docket entries in the case with the specified caseId value.',
      operationId: 'getCaseDocketEntries',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                DocketsAPIResponse: { $ref: '#/components/examples/CaseApiDocketEntryResponse' },
              },
              schema: resolver(toStandardSchemaV1(DocketEntriesSchema)),
            },
          },
          description: 'The request is recieved.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                DocketNumberRequestedNotFound: {
                  $ref: '#/components/examples/FailureDocketNumberNotFound',
                },
                PageNumberParameterNotPassed: {
                  $ref: '#/components/examples/FailurePageNumberIdNotPassed',
                },
                RequestedInvalidSortBy: { $ref: '#/components/examples/FailureInvalidSortBy' },
                RequestedPageNumberIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidPageNumber',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Invalid Input Parameter',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                RequestedCaseIdIsInvalid: { $ref: '#/components/examples/FailureInvalidCaseId' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Resource Not Found',
        },
        '451': {
          content: {
            'application/json': {
              examples: { SealedCase: { $ref: '#/components/examples/SealedCase' } },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Sealed Case',
        },
        '500': {
          content: {
            'application/json': {
              examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Gets Docket Entries for a requested Case ID.',
      tags: ['Case Docket API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ caseId: Type.String({ minLength: 18, maxLength: 18 }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          docketNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sortBy: Type.Optional(
            Type.Union([Type.Literal('latest to oldest'), Type.Literal('oldest to latest')]),
          ),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/case/:caseId/docketEntries/primaryDocuments',
    describeRoute({
      description: 'Retrieve the primary documents in the case with the specified caseId value.',
      operationId: 'getPrimaryDocumentsForDocketEntries',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                AssociatedPrimaryDocumentsAPIResponse: {
                  $ref: '#/components/examples/CaseApiDocketEntryPrimaryDocumentsResponse',
                },
              },
              schema: resolver(toStandardSchemaV1(DocketEntryPrimaryDocumentsSchema)),
            },
          },
          description: 'The request is recieved.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                CannotRequestLibraryDateWhenInLibraryParameterIsFalse: {
                  $ref: '#/components/examples/FailureCannotPassLibraryDateWhenInLibraryIsFalse',
                },
                DocketNumberParameterNotPassed: {
                  $ref: '#/components/examples/FailureDocketNumberIdNotPassed',
                },
                PageNumberParameterNotPassed: {
                  $ref: '#/components/examples/FailurePageNumberIdNotPassed',
                },
                RequestedAfterFirstFetchDateIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidAfterFirstFetchDate',
                },
                RequestedInLibraryIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidInLibrary',
                },
                RequestedLibraryDateIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidLibraryDate',
                },
                RequestedPageNumberIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidPageNumber',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Invalid Input Parameter',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                RequestedCaseIdIsInvalid: { $ref: '#/components/examples/FailureInvalidCaseId' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Resource Not Found',
        },
        '451': {
          content: {
            'application/json': {
              examples: { SealedCase: { $ref: '#/components/examples/SealedCase' } },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Sealed Case',
        },
        '500': {
          content: {
            'application/json': {
              examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Gets Primary Documents of Docket Entries.',
      tags: ['Case Docket API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          caseId: Type.String({ minLength: 18, maxLength: 18, examples: ['CASEgued96d541f794'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          docketNumber: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          inLibrary: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          afterFirstFetchDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          libraryDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/case/:caseId/docketEntries/secondaryDocuments',
    describeRoute({
      description: 'Retrieve the secondary documents in the case with the specified caseId value.',
      operationId: 'getSecondaryDocumentsForDocketEntries',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                AssociatedSecondaryDocumentsAPIResponse: {
                  $ref: '#/components/examples/CaseApiDocketEntrySeconaryDocumentsResponse',
                },
              },
              schema: resolver(toStandardSchemaV1(DocketEntrySecondaryDocumentsSchema)),
            },
          },
          description: 'The request is recieved.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                CannotRequestLibraryDateWhenInLibraryParameterIsFalse: {
                  $ref: '#/components/examples/FailureCannotPassLibraryDateWhenInLibraryIsFalse',
                },
                DocketNumberParameterNotPassed: {
                  $ref: '#/components/examples/FailureDocketNumberIdNotPassed',
                },
                PageNumberParameterNotPassed: {
                  $ref: '#/components/examples/FailurePageNumberIdNotPassed',
                },
                RequestedAfterFirstFetchDateIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidAfterFirstFetchDate',
                },
                RequestedInLibraryIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidInLibrary',
                },
                RequestedLibraryDateIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidLibraryDate',
                },
                RequestedPageNumberIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidPageNumber',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Invalid Input Parameter',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                RequestedCaseIdIsInvalid: { $ref: '#/components/examples/FailureInvalidCaseId' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Resource Not Found',
        },
        '451': {
          content: {
            'application/json': {
              examples: { SealedCase: { $ref: '#/components/examples/SealedCase' } },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Sealed Case',
        },
        '500': {
          content: {
            'application/json': {
              examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Gets Secondary Documents of Docket Entries.',
      tags: ['Case Docket API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ caseId: Type.String({ minLength: 18, maxLength: 18 }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          docketNumber: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          inLibrary: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          afterFirstFetchDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          libraryDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/case/:caseId/documents',
    describeRoute({
      description: 'Gets Documents for a requested Case ID.',
      operationId: 'getCaseDocuments',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                CaseDocumentsForACase: {
                  $ref: '#/components/examples/CaseApiCaseDocumentsResponse',
                },
              },
              schema: resolver(toStandardSchemaV1(CaseDocumentsSchema)),
            },
          },
          description: 'The request is recieved.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                CannotRequestLibraryDateWhenInLibraryParameterIsFalse: {
                  $ref: '#/components/examples/FailureCannotPassLibraryDateWhenInLibraryIsFalse',
                },
                PageNumberParameterNotPassed: {
                  $ref: '#/components/examples/FailurePageNumberIdNotPassed',
                },
                RequestedAfterFirstFetchDateIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidAfterFirstFetchDate',
                },
                RequestedInLibraryIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidInLibrary',
                },
                RequestedInvalidFirstFetchDate: {
                  $ref: '#/components/examples/FailureInvalidFirstFetchDate',
                },
                RequestedInvalidSortBy: { $ref: '#/components/examples/FailureInvalidSortBy' },
                RequestedLibraryDateIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidLibraryDate',
                },
                RequestedPageNumberIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidPageNumber',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Invalid Input Parameter',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                RequestedCaseIdIsInvalid: { $ref: '#/components/examples/FailureInvalidCaseId' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Resource Not Found',
        },
        '451': {
          content: {
            'application/json': {
              examples: { SealedCase: { $ref: '#/components/examples/SealedCase' } },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Sealed Case',
        },
        '500': {
          content: {
            'application/json': {
              examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Gets Documents for a requested Case ID.',
      tags: ['Case Documents API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ caseId: Type.String({ minLength: 18, maxLength: 18 }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          inLibrary: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          afterFirstFetchDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          libraryDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          firstFetchDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          sortBy: Type.Optional(
            Type.Union([Type.Literal('latest to oldest'), Type.Literal('oldest to latest')]),
          ),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/case/:caseId/hearings',
    describeRoute({
      description: 'Gets Hearings for a requested Case ID.',
      operationId: 'getCaseHearings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                CaseHearingsOfACase: { $ref: '#/components/examples/CaseApiCaseHearingsResponse' },
              },
              schema: resolver(toStandardSchemaV1(HearingsSchema)),
            },
          },
          description: 'The request is recieved.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                PageNumberParameterNotPassed: {
                  $ref: '#/components/examples/FailurePageNumberIdNotPassed',
                },
                RequestedInvalidSortBy: { $ref: '#/components/examples/FailureInvalidSortBy' },
                RequestedPageNumberIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidPageNumber',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Invalid Input Parameter',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                RequestedCaseIdIsInvalid: { $ref: '#/components/examples/FailureInvalidCaseId' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Resource Not Found',
        },
        '451': {
          content: {
            'application/json': {
              examples: { SealedCase: { $ref: '#/components/examples/SealedCase' } },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Sealed Case',
        },
        '500': {
          content: {
            'application/json': {
              examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Gets Hearings for a requested Case ID.',
      tags: ['Case Docket API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ caseId: Type.String({ minLength: 18, maxLength: 18 }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sortBy: Type.Optional(
            Type.Union([Type.Literal('latest to oldest'), Type.Literal('oldest to latest')]),
          ),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/case/:caseId/judges',
    describeRoute({
      description: 'Retrieve the judges involved in the specified case.',
      operationId: 'getCaseJudges',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                AllJudgesForACase: { $ref: '#/components/examples/CaseApiJudgesResponse' },
              },
              schema: resolver(toStandardSchemaV1(JudgesSchema)),
            },
          },
          description: 'The request is recieved.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                InvalidIsVisibleParameterValuePassed: {
                  $ref: '#/components/examples/FailureInvalidIsVisible',
                },
                PageNumberParameterNotPassed: {
                  $ref: '#/components/examples/FailurePageNumberIdNotPassed',
                },
                RequestedPageNumberIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidPageNumber',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Invalid Input Parameter',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                RequestedCaseIdIsInvalid: { $ref: '#/components/examples/FailureInvalidCaseId' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Resource Not Found',
        },
        '451': {
          content: {
            'application/json': {
              examples: { SealedCase: { $ref: '#/components/examples/SealedCase' } },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Sealed Case',
        },
        '500': {
          content: {
            'application/json': {
              examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Gets Judges for a requested Case ID.',
      tags: ['Case Docket API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ caseId: Type.String({ minLength: 18, maxLength: 18 }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          isVisible: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/case/:caseId/parties',
    describeRoute({
      description: 'Retrieve the parties involved in the case with the specified caseId value.',
      operationId: 'getCaseParties',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                AllPartiesForACase: { $ref: '#/components/examples/CaseApiPartiesResponse' },
              },
              schema: resolver(toStandardSchemaV1(PartiesSchema)),
            },
          },
          description: 'The request is recieved.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                InvalidIsVisibleParameterValuePassed: {
                  $ref: '#/components/examples/FailureInvalidIsVisible',
                },
                PageNumberParameterNotPassed: {
                  $ref: '#/components/examples/FailurePageNumberIdNotPassed',
                },
                RequestedPageNumberIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidPageNumber',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Invalid Input Parameter',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                RequestedCaseIdIsInvalid: { $ref: '#/components/examples/FailureInvalidCaseId' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Resource Not Found',
        },
        '451': {
          content: {
            'application/json': {
              examples: { SealedCase: { $ref: '#/components/examples/SealedCase' } },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Sealed Case',
        },
        '500': {
          content: {
            'application/json': {
              examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Gets Parties for a requested Case ID.',
      tags: ['Case Docket API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ caseId: Type.String({ minLength: 18, maxLength: 18 }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          isVisible: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          partyRoleId: Type.Optional(Type.String({ minLength: 18, maxLength: 18 })),
          partyRoleGroupId: Type.Optional(Type.String({ minLength: 18, maxLength: 18 })),
          attorneyRepresentationTypeId: Type.Optional(
            Type.String({ minLength: 18, maxLength: 18 }),
          ),
          partyClassificationType: Type.Optional(
            Type.Union([
              Type.Literal('INDIVIDUAL'),
              Type.Literal('COMPANY'),
              Type.Literal('OTHER'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/case/:caseId/relatedCases',
    describeRoute({
      description:
        'Retrieve cases that UniCourt has identified as related to the case with the specified caseId value.',
      operationId: 'getCaseRelatedCases',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                RelatedCasesOfACase: { $ref: '#/components/examples/CaseApiRelatedCasesResponse' },
              },
              schema: resolver(toStandardSchemaV1(RelatedCasesSchema)),
            },
          },
          description: 'The request is recieved.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                PageNumberParameterNotPassed: {
                  $ref: '#/components/examples/FailurePageNumberIdNotPassed',
                },
                RequestedPageNumberIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidPageNumber',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Invalid Input Parameter',
        },
        '404': {
          content: {
            'application/json': {
              examples: {
                RequestedCaseIdIsInvalid: { $ref: '#/components/examples/FailureInvalidCaseId' },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Resource Not Found',
        },
        '451': {
          content: {
            'application/json': {
              examples: { SealedCase: { $ref: '#/components/examples/SealedCase' } },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Sealed Case',
        },
        '500': {
          content: {
            'application/json': {
              examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Gets Related Cases for a requested Case ID.',
      tags: ['Case Docket API'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ caseId: Type.String({ minLength: 18, maxLength: 18 }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
