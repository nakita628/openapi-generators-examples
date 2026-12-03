import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ExceptionSchema, PCLCaseSchema, PCLPartySchema } from '../components'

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

export const pacerCaseLocatorHandler = new Hono()
  .get(
    '/pacerCaseLocator/caseSearch/allCourts',
    describeRoute({
      description: 'PACER Case Locator Case Search API for All Courts.',
      operationId: 'AllCourtsPacerCaseLocatorCaseSearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { PCLCase: { $ref: '#/components/examples/PCLCase' } },
              schema: resolver(toStandardSchemaV1(PCLCaseSchema)),
            },
          },
          description: 'The request is recieved.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                CaseTitleValidation: {
                  $ref: '#/components/examples/FailurePCLCaseTitleValidation',
                },
                ClientCodeNotEntered: {
                  $ref: '#/components/examples/FailurePacerClientCodeNotEntered',
                },
                InvalidCaseNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseNumberFormat',
                },
                InvalidCaseOfficeFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseOffice',
                },
                InvalidCaseSequenceNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseSequenceNumber',
                },
                InvalidCaseStatus: { $ref: '#/components/examples/FailureInvalidCaseStatus' },
                InvalidCaseType: { $ref: '#/components/examples/FailureInvalidCaseType' },
                InvalidCaseYearFormat: { $ref: '#/components/examples/FailurePCLInvalidCaseYear' },
                InvalidCourtRegionId: { $ref: '#/components/examples/FailureInvalidCourtRegionId' },
                InvalidPacerUserIdOrPassword: {
                  $ref: '#/components/examples/FailurePacerUserIdOrPassword',
                },
                InvalidSortQuery: {
                  $ref: '#/components/examples/FailureInvalidSortParameterPassed',
                },
                InvalidSortQueryFormat: {
                  $ref: '#/components/examples/FailureInvalidSortParameterQueryFormat',
                },
                InvalidStartAndEndFiledDate: {
                  $ref: '#/components/examples/FailurePCLCaseFiledDateValidation',
                },
                InvalidStartAndEndTerminatedDate: {
                  $ref: '#/components/examples/FailurePCLCaseTerminatedDateValidation',
                },
                PacerAccountDisabled: { $ref: '#/components/examples/FailurePacerAccountDisabled' },
                PacerCredentialsNotFound: {
                  $ref: '#/components/examples/FailurePacerCredentialsNotFound',
                },
                PageNumberParameterNotPassed: {
                  $ref: '#/components/examples/FailurePageNumberIdNotPassed',
                },
                RequestedClientCodeIsInvalid: {
                  $ref: '#/components/examples/FailureClientCodeIsInvalid',
                },
                RequestedPacerUserIdIsInvalid: {
                  $ref: '#/components/examples/FailurePacerUserIdIsInvalid',
                },
                RequestedPageNumberIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidPageNumber',
                },
                RequiredCaseSearchValidation: {
                  $ref: '#/components/examples/FailurePCLRequiredFieldCaseSearch',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Invalid Input Parameter',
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
      summary: 'PACER Case Locator Search API for All Courts.',
      tags: ['PACER API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pacerUserId: Type.String({ minLength: 6, maxLength: 20, examples: ['johndoe'] }),
          pacerClientCode: Type.String({ minLength: 1, maxLength: 32, examples: ['john'] }),
          caseNumber: Type.Optional(
            Type.Union([
              Type.String({ minLength: 3, maxLength: 50, examples: ['12-1234'] }),
              Type.Null(),
            ]),
          ),
          pacerCaseId: Type.Optional(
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
          caseTitle: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          caseOffice: Type.Optional(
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
          caseSequenceNumber: Type.Optional(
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
          caseYear: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          caseTypeArray: Type.Optional(
            Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          ),
          courtRegionIdArray: Type.Optional(
            Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          ),
          caseFiledStartDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseFiledEndDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseTerminatedStartDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseTerminatedEndDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          sortParameterQuery: Type.Optional(
            Type.Union([
              Type.String({ minLength: 5, maxLength: 100, default: 'sort=caseYear,DESC' }),
              Type.Null(),
            ]),
          ),
          caseStatus: Type.Optional(
            Type.Union([Type.Union([Type.Literal('open'), Type.Literal('closed')]), Type.Null()]),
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
    '/pacerCaseLocator/caseSearch/appealCourts',
    describeRoute({
      description: 'PACER Case Locator Case Search API for Appeal Courts.',
      operationId: 'AppealCourtsPacerCaseLocatorCaseSearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { PCLCase: { $ref: '#/components/examples/PCLCase' } },
              schema: resolver(toStandardSchemaV1(PCLCaseSchema)),
            },
          },
          description: 'The request is recieved.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                CaseTitleValidation: {
                  $ref: '#/components/examples/FailurePCLCaseTitleValidation',
                },
                ClientCodeNotEntered: {
                  $ref: '#/components/examples/FailurePacerClientCodeNotEntered',
                },
                InvalidCaseNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseNumberFormatForAppeal',
                },
                InvalidCaseOfficeFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseOffice',
                },
                InvalidCaseSequenceNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseSequenceNumber',
                },
                InvalidCaseStatus: { $ref: '#/components/examples/FailureInvalidCaseStatus' },
                InvalidCaseType: { $ref: '#/components/examples/FailureInvalidCaseType' },
                InvalidCaseYearFormat: { $ref: '#/components/examples/FailurePCLInvalidCaseYear' },
                InvalidCourtRegionId: { $ref: '#/components/examples/FailureInvalidCourtRegionId' },
                InvalidNatureOfSuit: {
                  $ref: '#/components/examples/FailureInvalidNatureOfSuitAppeal',
                },
                InvalidPacerUserIdOrPassword: {
                  $ref: '#/components/examples/FailurePacerUserIdOrPassword',
                },
                InvalidSortQuery: {
                  $ref: '#/components/examples/FailureInvalidSortParameterPassed',
                },
                InvalidSortQueryFormat: {
                  $ref: '#/components/examples/FailureInvalidSortParameterQueryFormat',
                },
                InvalidStartAndEndFiledDate: {
                  $ref: '#/components/examples/FailurePCLCaseFiledDateValidation',
                },
                InvalidStartAndEndTerminatedDate: {
                  $ref: '#/components/examples/FailurePCLCaseTerminatedDateValidation',
                },
                PacerAccountDisabled: { $ref: '#/components/examples/FailurePacerAccountDisabled' },
                PacerCredentialsNotFound: {
                  $ref: '#/components/examples/FailurePacerCredentialsNotFound',
                },
                PageNumberParameterNotPassed: {
                  $ref: '#/components/examples/FailurePageNumberIdNotPassed',
                },
                RequestedClientCodeIsInvalid: {
                  $ref: '#/components/examples/FailureClientCodeIsInvalid',
                },
                RequestedPacerUserIdIsInvalid: {
                  $ref: '#/components/examples/FailurePacerUserIdIsInvalid',
                },
                RequestedPageNumberIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidPageNumber',
                },
                RequiredCaseSearchValidation: {
                  $ref: '#/components/examples/FailurePCLRequiredFieldCaseSearch',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Invalid Input Parameter',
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
      summary: 'PACER Case Locator Search API for All Courts.',
      tags: ['PACER API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pacerUserId: Type.String({ minLength: 6, maxLength: 20, examples: ['johndoe'] }),
          pacerClientCode: Type.String({ minLength: 1, maxLength: 32, examples: ['john'] }),
          caseNumber: Type.Optional(
            Type.Union([
              Type.String({ minLength: 3, maxLength: 50, examples: ['12-1234'] }),
              Type.Null(),
            ]),
          ),
          pacerCaseId: Type.Optional(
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
          caseTitle: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          caseOffice: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          caseSequenceNumber: Type.Optional(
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
          caseYear: Type.Optional(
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
          caseTypeArray: Type.Optional(
            Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          ),
          natureOfSuitsArray: Type.Optional(
            Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          ),
          courtRegionIdArray: Type.Optional(
            Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          ),
          caseFiledStartDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseFiledEndDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseTerminatedStartDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseTerminatedEndDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          sortParameterQuery: Type.Optional(
            Type.Union([
              Type.String({ minLength: 5, maxLength: 100, default: 'sort=caseYear,DESC' }),
              Type.Null(),
            ]),
          ),
          caseStatus: Type.Optional(
            Type.Union([Type.Union([Type.Literal('open'), Type.Literal('closed')]), Type.Null()]),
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
    '/pacerCaseLocator/caseSearch/bankruptcyCourts',
    describeRoute({
      description: 'PACER Case Locator Case Search API for Bankruptcy Courts.',
      operationId: 'BankruptcyCourtsPacerCaseLocatorCaseSearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { PCLCase: { $ref: '#/components/examples/PCLCase' } },
              schema: resolver(toStandardSchemaV1(PCLCaseSchema)),
            },
          },
          description: 'The request is recieved.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                CaseTitleValidation: {
                  $ref: '#/components/examples/FailurePCLCaseTitleValidation',
                },
                ClientCodeNotEntered: {
                  $ref: '#/components/examples/FailurePacerClientCodeNotEntered',
                },
                InvalidCaseNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseNumberFormatForAppeal',
                },
                InvalidCaseOfficeFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseOffice',
                },
                InvalidCaseSequenceNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseSequenceNumber',
                },
                InvalidCaseStatus: { $ref: '#/components/examples/FailureInvalidCaseStatus' },
                InvalidCaseType: { $ref: '#/components/examples/FailureInvalidCaseType' },
                InvalidCaseYearFormat: { $ref: '#/components/examples/FailurePCLInvalidCaseYear' },
                InvalidCourtRegionId: { $ref: '#/components/examples/FailureInvalidCourtRegionId' },
                InvalidFederalBankruptcyChapter: {
                  $ref: '#/components/examples/FailureInvalidFederalBankruptcyChapterArray',
                },
                InvalidPacerUserIdOrPassword: {
                  $ref: '#/components/examples/FailurePacerUserIdOrPassword',
                },
                InvalidSortQuery: {
                  $ref: '#/components/examples/FailureInvalidSortParameterPassed',
                },
                InvalidSortQueryFormat: {
                  $ref: '#/components/examples/FailureInvalidSortParameterQueryFormat',
                },
                InvalidStartAndEndDischargedDate: {
                  $ref: '#/components/examples/FailurePCLCaseDischargedDateValidation',
                },
                InvalidStartAndEndDismissedDate: {
                  $ref: '#/components/examples/FailurePCLCaseDismissedDateValidation',
                },
                InvalidStartAndEndFiledDate: {
                  $ref: '#/components/examples/FailurePCLCaseFiledDateValidation',
                },
                InvalidStartAndEndTerminatedDate: {
                  $ref: '#/components/examples/FailurePCLCaseTerminatedDateValidation',
                },
                PacerAccountDisabled: { $ref: '#/components/examples/FailurePacerAccountDisabled' },
                PacerCredentialsNotFound: {
                  $ref: '#/components/examples/FailurePacerCredentialsNotFound',
                },
                PageNumberParameterNotPassed: {
                  $ref: '#/components/examples/FailurePageNumberIdNotPassed',
                },
                RequestedClientCodeIsInvalid: {
                  $ref: '#/components/examples/FailureClientCodeIsInvalid',
                },
                RequestedPacerUserIdIsInvalid: {
                  $ref: '#/components/examples/FailurePacerUserIdIsInvalid',
                },
                RequestedPageNumberIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidPageNumber',
                },
                RequiredCaseSearchValidation: {
                  $ref: '#/components/examples/FailurePCLRequiredFieldCaseSearch',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Invalid Input Parameter',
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
      summary: 'PACER Case Locator Search API for Bankruptcy Courts.',
      tags: ['PACER API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pacerUserId: Type.String({ minLength: 6, maxLength: 20, examples: ['johndoe'] }),
          pacerClientCode: Type.String({ minLength: 1, maxLength: 32, examples: ['john'] }),
          caseNumber: Type.Optional(
            Type.Union([
              Type.String({ minLength: 3, maxLength: 50, examples: ['12-1234'] }),
              Type.Null(),
            ]),
          ),
          pacerCaseId: Type.Optional(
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
          caseTitle: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          caseOffice: Type.Optional(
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
          caseSequenceNumber: Type.Optional(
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
          caseYear: Type.Optional(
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
          caseTypeArray: Type.Optional(
            Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          ),
          federalBankruptcyChapterArray: Type.Optional(
            Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          ),
          courtRegionIdArray: Type.Optional(
            Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          ),
          caseFiledStartDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseFiledEndDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseTerminatedStartDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseTerminatedEndDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseDischargedStartDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseDischargedEndDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseDismissedStartDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseDismissedEndDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          sortParameterQuery: Type.Optional(
            Type.Union([
              Type.String({ minLength: 5, maxLength: 100, default: 'sort=caseYear,DESC' }),
              Type.Null(),
            ]),
          ),
          caseStatus: Type.Optional(
            Type.Union([Type.Union([Type.Literal('open'), Type.Literal('closed')]), Type.Null()]),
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
    '/pacerCaseLocator/caseSearch/civilCourts',
    describeRoute({
      description: 'PACER Case Locator Case Search API for Civil Courts.',
      operationId: 'CivilCourtsPacerCaseLocatorCaseSearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { PCLCase: { $ref: '#/components/examples/PCLCase' } },
              schema: resolver(toStandardSchemaV1(PCLCaseSchema)),
            },
          },
          description: 'The request is recieved.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                CaseTitleValidation: {
                  $ref: '#/components/examples/FailurePCLCaseTitleValidation',
                },
                ClientCodeNotEntered: {
                  $ref: '#/components/examples/FailurePacerClientCodeNotEntered',
                },
                InvalidCaseNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseNumberFormatForAppeal',
                },
                InvalidCaseOfficeFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseOffice',
                },
                InvalidCaseSequenceNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseSequenceNumber',
                },
                InvalidCaseStatus: { $ref: '#/components/examples/FailureInvalidCaseStatus' },
                InvalidCaseType: { $ref: '#/components/examples/FailureInvalidCaseType' },
                InvalidCaseYearFormat: { $ref: '#/components/examples/FailurePCLInvalidCaseYear' },
                InvalidCourtRegionId: { $ref: '#/components/examples/FailureInvalidCourtRegionId' },
                InvalidNatureOfSuit: {
                  $ref: '#/components/examples/FailureInvalidNatureOfSuitCivil',
                },
                InvalidPacerUserIdOrPassword: {
                  $ref: '#/components/examples/FailurePacerUserIdOrPassword',
                },
                InvalidSortQuery: {
                  $ref: '#/components/examples/FailureInvalidSortParameterPassed',
                },
                InvalidSortQueryFormat: {
                  $ref: '#/components/examples/FailureInvalidSortParameterQueryFormat',
                },
                InvalidStartAndEndFiledDate: {
                  $ref: '#/components/examples/FailurePCLCaseFiledDateValidation',
                },
                InvalidStartAndEndTerminatedDate: {
                  $ref: '#/components/examples/FailurePCLCaseTerminatedDateValidation',
                },
                PacerAccountDisabled: { $ref: '#/components/examples/FailurePacerAccountDisabled' },
                PacerCredentialsNotFound: {
                  $ref: '#/components/examples/FailurePacerCredentialsNotFound',
                },
                PageNumberParameterNotPassed: {
                  $ref: '#/components/examples/FailurePageNumberIdNotPassed',
                },
                RequestedClientCodeIsInvalid: {
                  $ref: '#/components/examples/FailureClientCodeIsInvalid',
                },
                RequestedPacerUserIdIsInvalid: {
                  $ref: '#/components/examples/FailurePacerUserIdIsInvalid',
                },
                RequestedPageNumberIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidPageNumber',
                },
                RequiredCaseSearchValidation: {
                  $ref: '#/components/examples/FailurePCLRequiredFieldCaseSearch',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Invalid Input Parameter',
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
      summary: 'PACER Case Locator Search API for All Courts.',
      tags: ['PACER API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pacerUserId: Type.String({ minLength: 6, maxLength: 20, examples: ['johndoe'] }),
          pacerClientCode: Type.String({ minLength: 1, maxLength: 32, examples: ['john'] }),
          caseNumber: Type.Optional(
            Type.Union([
              Type.String({ minLength: 3, maxLength: 50, examples: ['12-1234'] }),
              Type.Null(),
            ]),
          ),
          pacerCaseId: Type.Optional(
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
          caseTitle: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          caseOffice: Type.Optional(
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
          caseSequenceNumber: Type.Optional(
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
          caseYear: Type.Optional(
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
          caseTypeArray: Type.Optional(
            Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          ),
          natureOfSuitsArray: Type.Optional(
            Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          ),
          courtRegionIdArray: Type.Optional(
            Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          ),
          caseFiledStartDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseFiledEndDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseTerminatedStartDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseTerminatedEndDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          sortParameterQuery: Type.Optional(
            Type.Union([
              Type.String({ minLength: 5, maxLength: 100, default: 'sort=caseYear,DESC' }),
              Type.Null(),
            ]),
          ),
          caseStatus: Type.Optional(
            Type.Union([Type.Union([Type.Literal('open'), Type.Literal('closed')]), Type.Null()]),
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
    '/pacerCaseLocator/caseSearch/criminalCourts',
    describeRoute({
      description: 'PACER Case Locator Case Search API for Criminal Courts.',
      operationId: 'CriminalCourtsPacerCaseLocatorCaseSearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { PCLCase: { $ref: '#/components/examples/PCLCase' } },
              schema: resolver(toStandardSchemaV1(PCLCaseSchema)),
            },
          },
          description: 'The request is recieved.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                CaseTitleValidation: {
                  $ref: '#/components/examples/FailurePCLCaseTitleValidation',
                },
                ClientCodeNotEntered: {
                  $ref: '#/components/examples/FailurePacerClientCodeNotEntered',
                },
                InvalidCaseNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseNumberFormatForAppeal',
                },
                InvalidCaseOfficeFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseOffice',
                },
                InvalidCaseSequenceNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseSequenceNumber',
                },
                InvalidCaseStatus: { $ref: '#/components/examples/FailureInvalidCaseStatus' },
                InvalidCaseType: { $ref: '#/components/examples/FailureInvalidCaseType' },
                InvalidCaseYearFormat: { $ref: '#/components/examples/FailurePCLInvalidCaseYear' },
                InvalidCourtRegionId: { $ref: '#/components/examples/FailureInvalidCourtRegionId' },
                InvalidPacerUserIdOrPassword: {
                  $ref: '#/components/examples/FailurePacerUserIdOrPassword',
                },
                InvalidSortQuery: {
                  $ref: '#/components/examples/FailureInvalidSortParameterPassed',
                },
                InvalidSortQueryFormat: {
                  $ref: '#/components/examples/FailureInvalidSortParameterQueryFormat',
                },
                InvalidStartAndEndFiledDate: {
                  $ref: '#/components/examples/FailurePCLCaseFiledDateValidation',
                },
                InvalidStartAndEndTerminatedDate: {
                  $ref: '#/components/examples/FailurePCLCaseTerminatedDateValidation',
                },
                PacerAccountDisabled: { $ref: '#/components/examples/FailurePacerAccountDisabled' },
                PacerCredentialsNotFound: {
                  $ref: '#/components/examples/FailurePacerCredentialsNotFound',
                },
                PageNumberParameterNotPassed: {
                  $ref: '#/components/examples/FailurePageNumberIdNotPassed',
                },
                RequestedClientCodeIsInvalid: {
                  $ref: '#/components/examples/FailureClientCodeIsInvalid',
                },
                RequestedPacerUserIdIsInvalid: {
                  $ref: '#/components/examples/FailurePacerUserIdIsInvalid',
                },
                RequestedPageNumberIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidPageNumber',
                },
                RequiredCaseSearchValidation: {
                  $ref: '#/components/examples/FailurePCLRequiredFieldCaseSearch',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Invalid Input Parameter',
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
      summary: 'PACER Case Locator Search API for All Courts.',
      tags: ['PACER API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pacerUserId: Type.String({ minLength: 6, maxLength: 20, examples: ['johndoe'] }),
          pacerClientCode: Type.String({ minLength: 1, maxLength: 32, examples: ['john'] }),
          caseNumber: Type.Optional(
            Type.Union([
              Type.String({ minLength: 3, maxLength: 50, examples: ['12-1234'] }),
              Type.Null(),
            ]),
          ),
          pacerCaseId: Type.Optional(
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
          caseTitle: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          caseOffice: Type.Optional(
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
          caseSequenceNumber: Type.Optional(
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
          caseYear: Type.Optional(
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
          caseTypeArray: Type.Optional(
            Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          ),
          courtRegionIdArray: Type.Optional(
            Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          ),
          caseFiledStartDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseFiledEndDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseTerminatedStartDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseTerminatedEndDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          sortParameterQuery: Type.Optional(
            Type.Union([
              Type.String({ minLength: 5, maxLength: 100, default: 'sort=caseYear,DESC' }),
              Type.Null(),
            ]),
          ),
          caseStatus: Type.Optional(
            Type.Union([Type.Union([Type.Literal('open'), Type.Literal('closed')]), Type.Null()]),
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
    '/pacerCaseLocator/caseSearch/multiDistrictCourts',
    describeRoute({
      description: 'PACER Case Locator Case Search API for MultiDistrict Courts.',
      operationId: 'MultiDistrictCourtsPacerCaseLocatorCaseSearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { PCLCase: { $ref: '#/components/examples/PCLCase' } },
              schema: resolver(toStandardSchemaV1(PCLCaseSchema)),
            },
          },
          description: 'The request is recieved.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                CaseTitleValidation: {
                  $ref: '#/components/examples/FailurePCLCaseTitleValidation',
                },
                ClientCodeNotEntered: {
                  $ref: '#/components/examples/FailurePacerClientCodeNotEntered',
                },
                InvalidCaseNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseNumberFormatForAppeal',
                },
                InvalidCaseOfficeFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseOffice',
                },
                InvalidCaseSequenceNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseSequenceNumber',
                },
                InvalidCaseStatus: { $ref: '#/components/examples/FailureInvalidCaseStatus' },
                InvalidCaseType: { $ref: '#/components/examples/FailureInvalidCaseType' },
                InvalidCaseYearFormat: { $ref: '#/components/examples/FailurePCLInvalidCaseYear' },
                InvalidCourtRegionId: { $ref: '#/components/examples/FailureInvalidCourtRegionId' },
                InvalidJPMLNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidJPMLNumber',
                },
                InvalidPacerUserIdOrPassword: {
                  $ref: '#/components/examples/FailurePacerUserIdOrPassword',
                },
                InvalidSortQuery: {
                  $ref: '#/components/examples/FailureInvalidSortParameterPassed',
                },
                InvalidSortQueryFormat: {
                  $ref: '#/components/examples/FailureInvalidSortParameterQueryFormat',
                },
                InvalidStartAndEndFiledDate: {
                  $ref: '#/components/examples/FailurePCLCaseFiledDateValidation',
                },
                InvalidStartAndEndTerminatedDate: {
                  $ref: '#/components/examples/FailurePCLCaseTerminatedDateValidation',
                },
                PacerAccountDisabled: { $ref: '#/components/examples/FailurePacerAccountDisabled' },
                PacerCredentialsNotFound: {
                  $ref: '#/components/examples/FailurePacerCredentialsNotFound',
                },
                PageNumberParameterNotPassed: {
                  $ref: '#/components/examples/FailurePageNumberIdNotPassed',
                },
                RequestedClientCodeIsInvalid: {
                  $ref: '#/components/examples/FailureClientCodeIsInvalid',
                },
                RequestedPacerUserIdIsInvalid: {
                  $ref: '#/components/examples/FailurePacerUserIdIsInvalid',
                },
                RequestedPageNumberIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidPageNumber',
                },
                RequiredCaseSearchValidation: {
                  $ref: '#/components/examples/FailurePCLRequiredFieldCaseSearch',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Invalid Input Parameter',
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
      summary: 'PACER Case Locator Search API for All Courts.',
      tags: ['PACER API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pacerUserId: Type.String({ minLength: 6, maxLength: 20, examples: ['johndoe'] }),
          pacerClientCode: Type.String({ minLength: 1, maxLength: 32, examples: ['john'] }),
          caseNumber: Type.Optional(
            Type.Union([
              Type.String({ minLength: 3, maxLength: 50, examples: ['12-1234'] }),
              Type.Null(),
            ]),
          ),
          jpmlNumber: Type.Optional(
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
          pacerCaseId: Type.Optional(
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
          caseTitle: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          caseOffice: Type.Optional(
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
          caseSequenceNumber: Type.Optional(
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
          caseYear: Type.Optional(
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
          caseTypeArray: Type.Optional(
            Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          ),
          courtRegionIdArray: Type.Optional(
            Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          ),
          caseFiledStartDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseFiledEndDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseTerminatedStartDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseTerminatedEndDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          sortParameterQuery: Type.Optional(
            Type.Union([
              Type.String({ minLength: 5, maxLength: 100, default: 'sort=caseYear,DESC' }),
              Type.Null(),
            ]),
          ),
          caseStatus: Type.Optional(
            Type.Union([Type.Union([Type.Literal('open'), Type.Literal('closed')]), Type.Null()]),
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
    '/pacerCaseLocator/partySearch/allCourts',
    describeRoute({
      description: 'PACER Case Locator Search API for All Courts.',
      operationId: 'AllCourtsPacerCaseLocatorPartySearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { PCLParty: { $ref: '#/components/examples/PCLParty' } },
              schema: resolver(toStandardSchemaV1(PCLPartySchema)),
            },
          },
          description: 'The request is recieved.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                CaseTitleValidation: {
                  $ref: '#/components/examples/FailurePCLCaseTitleValidation',
                },
                ClientCodeNotEntered: {
                  $ref: '#/components/examples/FailurePacerClientCodeNotEntered',
                },
                InvalidCaseNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseNumberFormat',
                },
                InvalidCaseOfficeFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseOffice',
                },
                InvalidCaseSequenceNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseSequenceNumber',
                },
                InvalidCaseStatus: { $ref: '#/components/examples/FailureInvalidCaseStatus' },
                InvalidCaseType: { $ref: '#/components/examples/FailureInvalidCaseType' },
                InvalidCaseYearFormat: { $ref: '#/components/examples/FailurePCLInvalidCaseYear' },
                InvalidCourtRegionId: { $ref: '#/components/examples/FailureInvalidCourtRegionId' },
                InvalidPacerUserIdOrPassword: {
                  $ref: '#/components/examples/FailurePacerUserIdOrPassword',
                },
                InvalidPartyExactNameMatch: {
                  $ref: '#/components/examples/FailureInvalidPartyExactNameMatch',
                },
                InvalidSortQuery: {
                  $ref: '#/components/examples/FailureInvalidSortParameterPassed',
                },
                InvalidSortQueryFormat: {
                  $ref: '#/components/examples/FailureInvalidSortParameterQueryFormat',
                },
                InvalidStartAndEndFiledDate: {
                  $ref: '#/components/examples/FailurePCLCaseFiledDateValidation',
                },
                InvalidStartAndEndTerminatedDate: {
                  $ref: '#/components/examples/FailurePCLCaseTerminatedDateValidation',
                },
                LastNameNotPassedWhenFirstOrMiddlePassed: {
                  $ref: '#/components/examples/FailureLastNameNotPassedWhenFirstOrMiddlePassed',
                },
                PacerAccountDisabled: { $ref: '#/components/examples/FailurePacerAccountDisabled' },
                PacerCredentialsNotFound: {
                  $ref: '#/components/examples/FailurePacerCredentialsNotFound',
                },
                PageNumberParameterNotPassed: {
                  $ref: '#/components/examples/FailurePageNumberIdNotPassed',
                },
                RequestedClientCodeIsInvalid: {
                  $ref: '#/components/examples/FailureClientCodeIsInvalid',
                },
                RequestedPacerUserIdIsInvalid: {
                  $ref: '#/components/examples/FailurePacerUserIdIsInvalid',
                },
                RequestedPageNumberIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidPageNumber',
                },
                RequiredPartySearchValidation: {
                  $ref: '#/components/examples/FailurePCLRequiredFieldPartySearch',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Invalid Input Parameter',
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
      summary: 'PACER Case Locator Search API for All Courts.',
      tags: ['PACER API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pacerUserId: Type.String({ minLength: 6, maxLength: 20, examples: ['johndoe'] }),
          pacerClientCode: Type.String({ minLength: 1, maxLength: 32, examples: ['john'] }),
          caseNumber: Type.Optional(
            Type.Union([
              Type.String({ minLength: 3, maxLength: 50, examples: ['12-1234'] }),
              Type.Null(),
            ]),
          ),
          pacerCaseId: Type.Optional(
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
          lastName: Type.Optional(
            Type.Union([Type.String({ maxLength: 50, examples: ['John'] }), Type.Null()]),
          ),
          firstName: Type.Optional(
            Type.Union([Type.String({ maxLength: 100, examples: ['John'] }), Type.Null()]),
          ),
          middleName: Type.Optional(
            Type.Union([Type.String({ maxLength: 100, examples: ['Doe'] }), Type.Null()]),
          ),
          generation: Type.Optional(
            Type.Union([Type.String({ maxLength: 5, examples: ['III'] }), Type.Null()]),
          ),
          partyType: Type.Optional(
            Type.Union([Type.String({ maxLength: 50, examples: ['ptf'] }), Type.Null()]),
          ),
          partyExactNameMatch: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          partyRoleArray: Type.Optional(
            Type.Array(
              Type.Union([Type.String({ maxLength: 50, examples: ['plantiff'] }), Type.Null()]),
            ),
          ),
          caseTitle: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          caseOffice: Type.Optional(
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
          caseSequenceNumber: Type.Optional(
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
          caseYear: Type.Optional(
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
          caseTypeArray: Type.Optional(
            Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          ),
          courtRegionIdArray: Type.Optional(
            Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          ),
          caseYearFrom: Type.Optional(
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
          caseYearTo: Type.Optional(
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
          caseFiledStartDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseFiledEndDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseTerminatedStartDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseTerminatedEndDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          sortParameterQuery: Type.Optional(
            Type.Union([
              Type.String({ minLength: 5, maxLength: 100, default: 'sort=caseYear,DESC' }),
              Type.Null(),
            ]),
          ),
          caseStatus: Type.Optional(
            Type.Union([Type.Union([Type.Literal('open'), Type.Literal('closed')]), Type.Null()]),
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
    '/pacerCaseLocator/partySearch/appealCourts',
    describeRoute({
      description: 'PACER Case Locator Party Search API for Appeal Courts.',
      operationId: 'AppealCourtsPacerCaseLocatorPartySearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { PCLParty: { $ref: '#/components/examples/PCLParty' } },
              schema: resolver(toStandardSchemaV1(PCLPartySchema)),
            },
          },
          description: 'The request is recieved.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                CaseTitleValidation: {
                  $ref: '#/components/examples/FailurePCLCaseTitleValidation',
                },
                ClientCodeNotEntered: {
                  $ref: '#/components/examples/FailurePacerClientCodeNotEntered',
                },
                InvalidCaseNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseNumberFormatForAppeal',
                },
                InvalidCaseOfficeFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseOffice',
                },
                InvalidCaseSequenceNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseSequenceNumber',
                },
                InvalidCaseStatus: { $ref: '#/components/examples/FailureInvalidCaseStatus' },
                InvalidCaseType: { $ref: '#/components/examples/FailureInvalidCaseType' },
                InvalidCaseYearFormat: { $ref: '#/components/examples/FailurePCLInvalidCaseYear' },
                InvalidCourtRegionId: { $ref: '#/components/examples/FailureInvalidCourtRegionId' },
                InvalidPacerUserIdOrPassword: {
                  $ref: '#/components/examples/FailurePacerUserIdOrPassword',
                },
                InvalidPartyExactNameMatch: {
                  $ref: '#/components/examples/FailureInvalidPartyExactNameMatch',
                },
                InvalidSortQuery: {
                  $ref: '#/components/examples/FailureInvalidSortParameterPassed',
                },
                InvalidSortQueryFormat: {
                  $ref: '#/components/examples/FailureInvalidSortParameterQueryFormat',
                },
                InvalidStartAndEndFiledDate: {
                  $ref: '#/components/examples/FailurePCLCaseFiledDateValidation',
                },
                InvalidStartAndEndTerminatedDate: {
                  $ref: '#/components/examples/FailurePCLCaseTerminatedDateValidation',
                },
                LastNameNotPassedWhenFirstOrMiddlePassed: {
                  $ref: '#/components/examples/FailureLastNameNotPassedWhenFirstOrMiddlePassed',
                },
                PacerAccountDisabled: { $ref: '#/components/examples/FailurePacerAccountDisabled' },
                PacerCredentialsNotFound: {
                  $ref: '#/components/examples/FailurePacerCredentialsNotFound',
                },
                PageNumberParameterNotPassed: {
                  $ref: '#/components/examples/FailurePageNumberIdNotPassed',
                },
                RequestedClientCodeIsInvalid: {
                  $ref: '#/components/examples/FailureClientCodeIsInvalid',
                },
                RequestedPacerUserIdIsInvalid: {
                  $ref: '#/components/examples/FailurePacerUserIdIsInvalid',
                },
                RequestedPageNumberIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidPageNumber',
                },
                RequiredPartySearchValidation: {
                  $ref: '#/components/examples/FailurePCLRequiredFieldPartySearch',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Invalid Input Parameter',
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
      summary: 'PACER Case Locator Search API for All Courts.',
      tags: ['PACER API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pacerUserId: Type.String({ minLength: 6, maxLength: 20, examples: ['johndoe'] }),
          pacerClientCode: Type.String({ minLength: 1, maxLength: 32, examples: ['john'] }),
          caseNumber: Type.Optional(
            Type.Union([
              Type.String({ minLength: 3, maxLength: 50, examples: ['12-1234'] }),
              Type.Null(),
            ]),
          ),
          pacerCaseId: Type.Optional(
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
          lastName: Type.Optional(
            Type.Union([Type.String({ maxLength: 50, examples: ['John'] }), Type.Null()]),
          ),
          firstName: Type.Optional(
            Type.Union([Type.String({ maxLength: 100, examples: ['John'] }), Type.Null()]),
          ),
          middleName: Type.Optional(
            Type.Union([Type.String({ maxLength: 100, examples: ['Doe'] }), Type.Null()]),
          ),
          generation: Type.Optional(
            Type.Union([Type.String({ maxLength: 5, examples: ['III'] }), Type.Null()]),
          ),
          partyType: Type.Optional(
            Type.Union([Type.String({ maxLength: 50, examples: ['ptf'] }), Type.Null()]),
          ),
          partyExactNameMatch: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          partyRoleArray: Type.Optional(
            Type.Array(
              Type.Union([Type.String({ maxLength: 50, examples: ['plantiff'] }), Type.Null()]),
            ),
          ),
          caseTitle: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          caseOffice: Type.Optional(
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
          caseSequenceNumber: Type.Optional(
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
          caseYear: Type.Optional(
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
          caseTypeArray: Type.Optional(
            Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          ),
          courtRegionIdArray: Type.Optional(
            Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          ),
          caseYearFrom: Type.Optional(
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
          caseYearTo: Type.Optional(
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
          caseFiledStartDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseFiledEndDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseTerminatedStartDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseTerminatedEndDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          sortParameterQuery: Type.Optional(
            Type.Union([
              Type.String({ minLength: 5, maxLength: 100, default: 'sort=caseYear,DESC' }),
              Type.Null(),
            ]),
          ),
          caseStatus: Type.Optional(
            Type.Union([Type.Union([Type.Literal('open'), Type.Literal('closed')]), Type.Null()]),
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
    '/pacerCaseLocator/partySearch/bankruptcyCourts',
    describeRoute({
      description: 'PACER Case Locator Party Search API for Bankruptcy Courts.',
      operationId: 'BankruptcyCourtsPacerCaseLocatorPartySearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { PCLParty: { $ref: '#/components/examples/PCLParty' } },
              schema: resolver(toStandardSchemaV1(PCLPartySchema)),
            },
          },
          description: 'The request is recieved.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                CaseTitleValidation: {
                  $ref: '#/components/examples/FailurePCLCaseTitleValidation',
                },
                ClientCodeNotEntered: {
                  $ref: '#/components/examples/FailurePacerClientCodeNotEntered',
                },
                InvalidCaseNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseNumberFormatForAppeal',
                },
                InvalidCaseOfficeFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseOffice',
                },
                InvalidCaseSequenceNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseSequenceNumber',
                },
                InvalidCaseStatus: { $ref: '#/components/examples/FailureInvalidCaseStatus' },
                InvalidCaseType: { $ref: '#/components/examples/FailureInvalidCaseType' },
                InvalidCaseYearFormat: { $ref: '#/components/examples/FailurePCLInvalidCaseYear' },
                InvalidCourtRegionId: { $ref: '#/components/examples/FailureInvalidCourtRegionId' },
                InvalidFourDigitSsnFormat: {
                  $ref: '#/components/examples/FailureInvalidFourDigitSsnFormat',
                },
                InvalidFourDigitSsnLength: {
                  $ref: '#/components/examples/FailureInvalidFourDigitSsnLength',
                },
                InvalidPacerUserIdOrPassword: {
                  $ref: '#/components/examples/FailurePacerUserIdOrPassword',
                },
                InvalidPartyExactNameMatch: {
                  $ref: '#/components/examples/FailureInvalidPartyExactNameMatch',
                },
                InvalidSortQuery: {
                  $ref: '#/components/examples/FailureInvalidSortParameterPassed',
                },
                InvalidSortQueryFormat: {
                  $ref: '#/components/examples/FailureInvalidSortParameterQueryFormat',
                },
                InvalidSsnOrEinFormat: {
                  $ref: '#/components/examples/FailureInvalidSsnOrEinFormat',
                },
                InvalidStartAndEndDischargedDate: {
                  $ref: '#/components/examples/FailurePCLCaseDismissedDateValidation',
                },
                InvalidStartAndEndDismissedDate: {
                  $ref: '#/components/examples/FailurePCLCaseTerminatedDateValidation',
                },
                InvalidStartAndEndFiledDate: {
                  $ref: '#/components/examples/FailurePCLCaseFiledDateValidation',
                },
                InvalidStartAndEndTerminatedDate: {
                  $ref: '#/components/examples/FailurePCLCaseTerminatedDateValidation',
                },
                LastNameNotPassedWhenFirstOrMiddlePassed: {
                  $ref: '#/components/examples/FailureLastNameNotPassedWhenFirstOrMiddlePassed',
                },
                PacerAccountDisabled: { $ref: '#/components/examples/FailurePacerAccountDisabled' },
                PacerCredentialsNotFound: {
                  $ref: '#/components/examples/FailurePacerCredentialsNotFound',
                },
                PageNumberParameterNotPassed: {
                  $ref: '#/components/examples/FailurePageNumberIdNotPassed',
                },
                RequestedClientCodeIsInvalid: {
                  $ref: '#/components/examples/FailureClientCodeIsInvalid',
                },
                RequestedPacerUserIdIsInvalid: {
                  $ref: '#/components/examples/FailurePacerUserIdIsInvalid',
                },
                RequestedPageNumberIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidPageNumber',
                },
                RequiredPartySearchValidation: {
                  $ref: '#/components/examples/FailurePCLRequiredFieldPartySearch',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Invalid Input Parameter',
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
      summary: 'PACER Case Locator Search API for All Courts.',
      tags: ['PACER API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pacerUserId: Type.String({ minLength: 6, maxLength: 20, examples: ['johndoe'] }),
          pacerClientCode: Type.String({ minLength: 1, maxLength: 32, examples: ['john'] }),
          caseNumber: Type.Optional(
            Type.Union([
              Type.String({ minLength: 3, maxLength: 50, examples: ['12-1234'] }),
              Type.Null(),
            ]),
          ),
          pacerCaseId: Type.Optional(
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
          lastName: Type.Optional(
            Type.Union([Type.String({ maxLength: 50, examples: ['John'] }), Type.Null()]),
          ),
          firstName: Type.Optional(
            Type.Union([Type.String({ maxLength: 100, examples: ['John'] }), Type.Null()]),
          ),
          middleName: Type.Optional(
            Type.Union([Type.String({ maxLength: 100, examples: ['Doe'] }), Type.Null()]),
          ),
          generation: Type.Optional(
            Type.Union([Type.String({ maxLength: 5, examples: ['III'] }), Type.Null()]),
          ),
          partyType: Type.Optional(
            Type.Union([Type.String({ maxLength: 50, examples: ['ptf'] }), Type.Null()]),
          ),
          partyExactNameMatch: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          partyRoleArray: Type.Optional(
            Type.Array(
              Type.Union([Type.String({ maxLength: 50, examples: ['plantiff'] }), Type.Null()]),
            ),
          ),
          caseTitle: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          caseOffice: Type.Optional(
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
          caseSequenceNumber: Type.Optional(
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
          caseYear: Type.Optional(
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
          caseTypeArray: Type.Optional(
            Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          ),
          courtRegionIdArray: Type.Optional(
            Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          ),
          caseYearFrom: Type.Optional(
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
          caseYearTo: Type.Optional(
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
          ssnOrEin: Type.Optional(Type.Union([Type.String({ maxLength: 9 }), Type.Null()])),
          fourDigitSsn: Type.Optional(Type.Union([Type.String({ maxLength: 4 }), Type.Null()])),
          caseFiledStartDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseFiledEndDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseTerminatedStartDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseTerminatedEndDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseDischargedStartDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseDischargedEndDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseDismissedStartDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseDismissedEndDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          sortParameterQuery: Type.Optional(
            Type.Union([
              Type.String({ minLength: 5, maxLength: 100, default: 'sort=caseYear,DESC' }),
              Type.Null(),
            ]),
          ),
          caseStatus: Type.Optional(
            Type.Union([Type.Union([Type.Literal('open'), Type.Literal('closed')]), Type.Null()]),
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
    '/pacerCaseLocator/partySearch/civilCourts',
    describeRoute({
      description: 'PACER Case Locator Party Search API for Civil Courts.',
      operationId: 'CivilCourtsPacerCaseLocatorPartySearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { PCLParty: { $ref: '#/components/examples/PCLParty' } },
              schema: resolver(toStandardSchemaV1(PCLPartySchema)),
            },
          },
          description: 'The request is recieved.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                CaseTitleValidation: {
                  $ref: '#/components/examples/FailurePCLCaseTitleValidation',
                },
                ClientCodeNotEntered: {
                  $ref: '#/components/examples/FailurePacerClientCodeNotEntered',
                },
                InvalidCaseNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseNumberFormatForAppeal',
                },
                InvalidCaseOfficeFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseOffice',
                },
                InvalidCaseSequenceNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseSequenceNumber',
                },
                InvalidCaseStatus: { $ref: '#/components/examples/FailureInvalidCaseStatus' },
                InvalidCaseType: { $ref: '#/components/examples/FailureInvalidCaseType' },
                InvalidCaseYearFormat: { $ref: '#/components/examples/FailurePCLInvalidCaseYear' },
                InvalidCourtRegionId: { $ref: '#/components/examples/FailureInvalidCourtRegionId' },
                InvalidPacerUserIdOrPassword: {
                  $ref: '#/components/examples/FailurePacerUserIdOrPassword',
                },
                InvalidPartyExactNameMatch: {
                  $ref: '#/components/examples/FailureInvalidPartyExactNameMatch',
                },
                InvalidSortQuery: {
                  $ref: '#/components/examples/FailureInvalidSortParameterPassed',
                },
                InvalidSortQueryFormat: {
                  $ref: '#/components/examples/FailureInvalidSortParameterQueryFormat',
                },
                InvalidStartAndEndFiledDate: {
                  $ref: '#/components/examples/FailurePCLCaseFiledDateValidation',
                },
                InvalidStartAndEndTerminatedDate: {
                  $ref: '#/components/examples/FailurePCLCaseTerminatedDateValidation',
                },
                LastNameNotPassedWhenFirstOrMiddlePassed: {
                  $ref: '#/components/examples/FailureLastNameNotPassedWhenFirstOrMiddlePassed',
                },
                PacerAccountDisabled: { $ref: '#/components/examples/FailurePacerAccountDisabled' },
                PacerCredentialsNotFound: {
                  $ref: '#/components/examples/FailurePacerCredentialsNotFound',
                },
                PageNumberParameterNotPassed: {
                  $ref: '#/components/examples/FailurePageNumberIdNotPassed',
                },
                RequestedClientCodeIsInvalid: {
                  $ref: '#/components/examples/FailureClientCodeIsInvalid',
                },
                RequestedPacerUserIdIsInvalid: {
                  $ref: '#/components/examples/FailurePacerUserIdIsInvalid',
                },
                RequestedPageNumberIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidPageNumber',
                },
                RequiredPartySearchValidation: {
                  $ref: '#/components/examples/FailurePCLRequiredFieldPartySearch',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Invalid Input Parameter',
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
      summary: 'PACER Case Locator Search API for All Courts.',
      tags: ['PACER API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pacerUserId: Type.String({ minLength: 6, maxLength: 20, examples: ['johndoe'] }),
          pacerClientCode: Type.String({ minLength: 1, maxLength: 32, examples: ['john'] }),
          caseNumber: Type.Optional(
            Type.Union([
              Type.String({ minLength: 3, maxLength: 50, examples: ['12-1234'] }),
              Type.Null(),
            ]),
          ),
          pacerCaseId: Type.Optional(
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
          lastName: Type.Optional(
            Type.Union([Type.String({ maxLength: 50, examples: ['John'] }), Type.Null()]),
          ),
          firstName: Type.Optional(
            Type.Union([Type.String({ maxLength: 100, examples: ['John'] }), Type.Null()]),
          ),
          middleName: Type.Optional(
            Type.Union([Type.String({ maxLength: 100, examples: ['Doe'] }), Type.Null()]),
          ),
          generation: Type.Optional(
            Type.Union([Type.String({ maxLength: 5, examples: ['III'] }), Type.Null()]),
          ),
          partyType: Type.Optional(
            Type.Union([Type.String({ maxLength: 50, examples: ['ptf'] }), Type.Null()]),
          ),
          partyExactNameMatch: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          partyRoleArray: Type.Optional(
            Type.Array(
              Type.Union([Type.String({ maxLength: 50, examples: ['plantiff'] }), Type.Null()]),
            ),
          ),
          caseTitle: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          caseOffice: Type.Optional(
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
          caseSequenceNumber: Type.Optional(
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
          caseYear: Type.Optional(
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
          caseTypeArray: Type.Optional(
            Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          ),
          courtRegionIdArray: Type.Optional(
            Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          ),
          caseYearFrom: Type.Optional(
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
          caseYearTo: Type.Optional(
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
          caseFiledStartDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseFiledEndDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseTerminatedStartDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseTerminatedEndDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          sortParameterQuery: Type.Optional(
            Type.Union([
              Type.String({ minLength: 5, maxLength: 100, default: 'sort=caseYear,DESC' }),
              Type.Null(),
            ]),
          ),
          caseStatus: Type.Optional(
            Type.Union([Type.Union([Type.Literal('open'), Type.Literal('closed')]), Type.Null()]),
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
    '/pacerCaseLocator/partySearch/criminalCourts',
    describeRoute({
      description: 'PACER Case Locator Party Search API for Criminal Courts.',
      operationId: 'CriminalCourtsPacerCaseLocatorPartySearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { PCLParty: { $ref: '#/components/examples/PCLParty' } },
              schema: resolver(toStandardSchemaV1(PCLPartySchema)),
            },
          },
          description: 'The request is recieved.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                CaseTitleValidation: {
                  $ref: '#/components/examples/FailurePCLCaseTitleValidation',
                },
                ClientCodeNotEntered: {
                  $ref: '#/components/examples/FailurePacerClientCodeNotEntered',
                },
                InvalidCaseNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseNumberFormatForAppeal',
                },
                InvalidCaseOfficeFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseOffice',
                },
                InvalidCaseSequenceNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseSequenceNumber',
                },
                InvalidCaseStatus: { $ref: '#/components/examples/FailureInvalidCaseStatus' },
                InvalidCaseType: { $ref: '#/components/examples/FailureInvalidCaseType' },
                InvalidCaseYearFormat: { $ref: '#/components/examples/FailurePCLInvalidCaseYear' },
                InvalidCourtRegionId: { $ref: '#/components/examples/FailureInvalidCourtRegionId' },
                InvalidPacerUserIdOrPassword: {
                  $ref: '#/components/examples/FailurePacerUserIdOrPassword',
                },
                InvalidPartyExactNameMatch: {
                  $ref: '#/components/examples/FailureInvalidPartyExactNameMatch',
                },
                InvalidSortQuery: {
                  $ref: '#/components/examples/FailureInvalidSortParameterPassed',
                },
                InvalidSortQueryFormat: {
                  $ref: '#/components/examples/FailureInvalidSortParameterQueryFormat',
                },
                InvalidStartAndEndFiledDate: {
                  $ref: '#/components/examples/FailurePCLCaseFiledDateValidation',
                },
                InvalidStartAndEndTerminatedDate: {
                  $ref: '#/components/examples/FailurePCLCaseTerminatedDateValidation',
                },
                LastNameNotPassedWhenFirstOrMiddlePassed: {
                  $ref: '#/components/examples/FailureLastNameNotPassedWhenFirstOrMiddlePassed',
                },
                PacerAccountDisabled: { $ref: '#/components/examples/FailurePacerAccountDisabled' },
                PacerCredentialsNotFound: {
                  $ref: '#/components/examples/FailurePacerCredentialsNotFound',
                },
                PageNumberParameterNotPassed: {
                  $ref: '#/components/examples/FailurePageNumberIdNotPassed',
                },
                RequestedClientCodeIsInvalid: {
                  $ref: '#/components/examples/FailureClientCodeIsInvalid',
                },
                RequestedPacerUserIdIsInvalid: {
                  $ref: '#/components/examples/FailurePacerUserIdIsInvalid',
                },
                RequestedPageNumberIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidPageNumber',
                },
                RequiredPartySearchValidation: {
                  $ref: '#/components/examples/FailurePCLRequiredFieldPartySearch',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Invalid Input Parameter',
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
      summary: 'PACER Case Locator Search API for All Courts.',
      tags: ['PACER API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pacerUserId: Type.String({ minLength: 6, maxLength: 20, examples: ['johndoe'] }),
          pacerClientCode: Type.String({ minLength: 1, maxLength: 32, examples: ['john'] }),
          caseNumber: Type.Optional(
            Type.Union([
              Type.String({ minLength: 3, maxLength: 50, examples: ['12-1234'] }),
              Type.Null(),
            ]),
          ),
          pacerCaseId: Type.Optional(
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
          lastName: Type.Optional(
            Type.Union([Type.String({ maxLength: 50, examples: ['John'] }), Type.Null()]),
          ),
          firstName: Type.Optional(
            Type.Union([Type.String({ maxLength: 100, examples: ['John'] }), Type.Null()]),
          ),
          middleName: Type.Optional(
            Type.Union([Type.String({ maxLength: 100, examples: ['Doe'] }), Type.Null()]),
          ),
          generation: Type.Optional(
            Type.Union([Type.String({ maxLength: 5, examples: ['III'] }), Type.Null()]),
          ),
          partyType: Type.Optional(
            Type.Union([Type.String({ maxLength: 50, examples: ['ptf'] }), Type.Null()]),
          ),
          partyExactNameMatch: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          partyRoleArray: Type.Optional(
            Type.Array(
              Type.Union([Type.String({ maxLength: 50, examples: ['plantiff'] }), Type.Null()]),
            ),
          ),
          caseTitle: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          caseOffice: Type.Optional(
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
          caseSequenceNumber: Type.Optional(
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
          caseYear: Type.Optional(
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
          caseTypeArray: Type.Optional(
            Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          ),
          courtRegionIdArray: Type.Optional(
            Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          ),
          caseYearFrom: Type.Optional(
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
          caseYearTo: Type.Optional(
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
          caseFiledStartDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseFiledEndDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseTerminatedStartDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseTerminatedEndDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          sortParameterQuery: Type.Optional(
            Type.Union([
              Type.String({ minLength: 5, maxLength: 100, default: 'sort=caseYear,DESC' }),
              Type.Null(),
            ]),
          ),
          caseStatus: Type.Optional(
            Type.Union([Type.Union([Type.Literal('open'), Type.Literal('closed')]), Type.Null()]),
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
    '/pacerCaseLocator/partySearch/multiDistrictCourts',
    describeRoute({
      description: 'PACER Case Locator Party Search API for MultiDistrict Courts.',
      operationId: 'MultiDistrictCourtsPacerCaseLocatorPartySearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { PCLParty: { $ref: '#/components/examples/PCLParty' } },
              schema: resolver(toStandardSchemaV1(PCLPartySchema)),
            },
          },
          description: 'The request is recieved.',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                CaseTitleValidation: {
                  $ref: '#/components/examples/FailurePCLCaseTitleValidation',
                },
                ClientCodeNotEntered: {
                  $ref: '#/components/examples/FailurePacerClientCodeNotEntered',
                },
                InvalidCaseNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseNumberFormatForAppeal',
                },
                InvalidCaseOfficeFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseOffice',
                },
                InvalidCaseSequenceNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidCaseSequenceNumber',
                },
                InvalidCaseStatus: { $ref: '#/components/examples/FailureInvalidCaseStatus' },
                InvalidCaseType: { $ref: '#/components/examples/FailureInvalidCaseType' },
                InvalidCaseYearFormat: { $ref: '#/components/examples/FailurePCLInvalidCaseYear' },
                InvalidCourtRegionId: { $ref: '#/components/examples/FailureInvalidCourtRegionId' },
                InvalidJPMLNumberFormat: {
                  $ref: '#/components/examples/FailurePCLInvalidJPMLNumber',
                },
                InvalidPacerUserIdOrPassword: {
                  $ref: '#/components/examples/FailurePacerUserIdOrPassword',
                },
                InvalidPartyExactNameMatch: {
                  $ref: '#/components/examples/FailureInvalidPartyExactNameMatch',
                },
                InvalidSortQuery: {
                  $ref: '#/components/examples/FailureInvalidSortParameterPassed',
                },
                InvalidSortQueryFormat: {
                  $ref: '#/components/examples/FailureInvalidSortParameterQueryFormat',
                },
                InvalidStartAndEndFiledDate: {
                  $ref: '#/components/examples/FailurePCLCaseFiledDateValidation',
                },
                InvalidStartAndEndTerminatedDate: {
                  $ref: '#/components/examples/FailurePCLCaseTerminatedDateValidation',
                },
                LastNameNotPassedWhenFirstOrMiddlePassed: {
                  $ref: '#/components/examples/FailureLastNameNotPassedWhenFirstOrMiddlePassed',
                },
                PacerAccountDisabled: { $ref: '#/components/examples/FailurePacerAccountDisabled' },
                PacerCredentialsNotFound: {
                  $ref: '#/components/examples/FailurePacerCredentialsNotFound',
                },
                PageNumberParameterNotPassed: {
                  $ref: '#/components/examples/FailurePageNumberIdNotPassed',
                },
                RequestedClientCodeIsInvalid: {
                  $ref: '#/components/examples/FailureClientCodeIsInvalid',
                },
                RequestedPacerUserIdIsInvalid: {
                  $ref: '#/components/examples/FailurePacerUserIdIsInvalid',
                },
                RequestedPageNumberIsInvalid: {
                  $ref: '#/components/examples/FailureInvalidPageNumber',
                },
                RequiredPartySearchValidation: {
                  $ref: '#/components/examples/FailurePCLRequiredFieldPartySearch',
                },
              },
              schema: resolver(toStandardSchemaV1(ExceptionSchema)),
            },
          },
          description: 'Invalid Input Parameter',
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
      summary: 'PACER Case Locator Search API for All Courts.',
      tags: ['PACER API'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pacerUserId: Type.String({ minLength: 6, maxLength: 20, examples: ['johndoe'] }),
          pacerClientCode: Type.String({ minLength: 1, maxLength: 32, examples: ['john'] }),
          caseNumber: Type.Optional(
            Type.Union([
              Type.String({ minLength: 3, maxLength: 50, examples: ['12-1234'] }),
              Type.Null(),
            ]),
          ),
          jpmlNumber: Type.Optional(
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
          pacerCaseId: Type.Optional(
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
          lastName: Type.Optional(
            Type.Union([Type.String({ maxLength: 50, examples: ['John'] }), Type.Null()]),
          ),
          firstName: Type.Optional(
            Type.Union([Type.String({ maxLength: 100, examples: ['John'] }), Type.Null()]),
          ),
          middleName: Type.Optional(
            Type.Union([Type.String({ maxLength: 100, examples: ['Doe'] }), Type.Null()]),
          ),
          generation: Type.Optional(
            Type.Union([Type.String({ maxLength: 5, examples: ['III'] }), Type.Null()]),
          ),
          partyType: Type.Optional(
            Type.Union([Type.String({ maxLength: 50, examples: ['ptf'] }), Type.Null()]),
          ),
          partyExactNameMatch: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          partyRoleArray: Type.Optional(
            Type.Array(
              Type.Union([Type.String({ maxLength: 50, examples: ['plantiff'] }), Type.Null()]),
            ),
          ),
          caseTitle: Type.Optional(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          caseOffice: Type.Optional(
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
          caseSequenceNumber: Type.Optional(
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
          caseYear: Type.Optional(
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
          caseTypeArray: Type.Optional(
            Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          ),
          courtRegionIdArray: Type.Optional(
            Type.Array(Type.Union([Type.String({ maxLength: 255 }), Type.Null()])),
          ),
          caseYearFrom: Type.Optional(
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
          caseYearTo: Type.Optional(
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
          caseFiledStartDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseFiledEndDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseTerminatedStartDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          caseTerminatedEndDate: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', minLength: 25, maxLength: 25 }),
              Type.Null(),
            ]),
          ),
          sortParameterQuery: Type.Optional(
            Type.Union([
              Type.String({ minLength: 5, maxLength: 100, default: 'sort=caseYear,DESC' }),
              Type.Null(),
            ]),
          ),
          caseStatus: Type.Optional(
            Type.Union([Type.Union([Type.Literal('open'), Type.Literal('closed')]), Type.Null()]),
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
