import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(CaseSchema),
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
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Resource Not Found',
        },
        '451': {
          content: {
            'application/json': {
              examples: { SealedCase: { $ref: '#/components/examples/SealedCase' } },
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Sealed Case',
        },
        '500': {
          content: {
            'application/json': {
              examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Gets case information for a requested Case ID.',
      tags: ['Case Docket API'],
    }),
    validator('param', v.object({ caseId: v.pipe(v.string(), v.codePoints(18)) })),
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
              schema: resolver(AttorneysSchema),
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
              schema: resolver(ExceptionSchema),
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
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Resource Not Found',
        },
        '451': {
          content: {
            'application/json': {
              examples: { SealedCase: { $ref: '#/components/examples/SealedCase' } },
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Sealed Case',
        },
        '500': {
          content: {
            'application/json': {
              examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Gets Attorneys for a requested Case ID.',
      tags: ['Case Docket API'],
    }),
    validator('param', v.object({ caseId: v.pipe(v.string(), v.codePoints(18)) })),
    validator(
      'query',
      v.partial(
        v.object({
          isVisible: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          pageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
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
              schema: resolver(DocketEntriesSchema),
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
              schema: resolver(ExceptionSchema),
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
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Resource Not Found',
        },
        '451': {
          content: {
            'application/json': {
              examples: { SealedCase: { $ref: '#/components/examples/SealedCase' } },
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Sealed Case',
        },
        '500': {
          content: {
            'application/json': {
              examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Gets Docket Entries for a requested Case ID.',
      tags: ['Case Docket API'],
    }),
    validator('param', v.object({ caseId: v.pipe(v.string(), v.codePoints(18)) })),
    validator(
      'query',
      v.partial(
        v.object({
          docketNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sortBy: v.picklist(['latest to oldest', 'oldest to latest']),
          pageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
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
              schema: resolver(DocketEntryPrimaryDocumentsSchema),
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
              schema: resolver(ExceptionSchema),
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
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Resource Not Found',
        },
        '451': {
          content: {
            'application/json': {
              examples: { SealedCase: { $ref: '#/components/examples/SealedCase' } },
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Sealed Case',
        },
        '500': {
          content: {
            'application/json': {
              examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
              schema: resolver(ExceptionSchema),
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
      v.object({
        caseId: v.pipe(
          v.pipe(v.string(), v.codePoints(18)),
          v.metadata({ examples: ['CASEgued96d541f794'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        docketNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        inLibrary: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        afterFirstFetchDate: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.codePoints(25),
            ),
          ),
        ),
        libraryDate: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.codePoints(25),
            ),
          ),
        ),
        pageNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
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
              schema: resolver(DocketEntrySecondaryDocumentsSchema),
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
              schema: resolver(ExceptionSchema),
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
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Resource Not Found',
        },
        '451': {
          content: {
            'application/json': {
              examples: { SealedCase: { $ref: '#/components/examples/SealedCase' } },
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Sealed Case',
        },
        '500': {
          content: {
            'application/json': {
              examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Gets Secondary Documents of Docket Entries.',
      tags: ['Case Docket API'],
    }),
    validator('param', v.object({ caseId: v.pipe(v.string(), v.codePoints(18)) })),
    validator(
      'query',
      v.object({
        docketNumber: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        inLibrary: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        afterFirstFetchDate: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.codePoints(25),
            ),
          ),
        ),
        libraryDate: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.codePoints(25),
            ),
          ),
        ),
        pageNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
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
              schema: resolver(CaseDocumentsSchema),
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
              schema: resolver(ExceptionSchema),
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
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Resource Not Found',
        },
        '451': {
          content: {
            'application/json': {
              examples: { SealedCase: { $ref: '#/components/examples/SealedCase' } },
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Sealed Case',
        },
        '500': {
          content: {
            'application/json': {
              examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Gets Documents for a requested Case ID.',
      tags: ['Case Documents API'],
    }),
    validator('param', v.object({ caseId: v.pipe(v.string(), v.codePoints(18)) })),
    validator(
      'query',
      v.partial(
        v.object({
          inLibrary: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          afterFirstFetchDate: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.codePoints(25),
            ),
          ),
          libraryDate: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.codePoints(25),
            ),
          ),
          firstFetchDate: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              v.codePoints(25),
            ),
          ),
          sortBy: v.picklist(['latest to oldest', 'oldest to latest']),
          pageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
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
              schema: resolver(HearingsSchema),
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
              schema: resolver(ExceptionSchema),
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
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Resource Not Found',
        },
        '451': {
          content: {
            'application/json': {
              examples: { SealedCase: { $ref: '#/components/examples/SealedCase' } },
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Sealed Case',
        },
        '500': {
          content: {
            'application/json': {
              examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Gets Hearings for a requested Case ID.',
      tags: ['Case Docket API'],
    }),
    validator('param', v.object({ caseId: v.pipe(v.string(), v.codePoints(18)) })),
    validator(
      'query',
      v.partial(
        v.object({
          sortBy: v.picklist(['latest to oldest', 'oldest to latest']),
          pageNumber: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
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
              schema: resolver(JudgesSchema),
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
              schema: resolver(ExceptionSchema),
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
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Resource Not Found',
        },
        '451': {
          content: {
            'application/json': {
              examples: { SealedCase: { $ref: '#/components/examples/SealedCase' } },
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Sealed Case',
        },
        '500': {
          content: {
            'application/json': {
              examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Gets Judges for a requested Case ID.',
      tags: ['Case Docket API'],
    }),
    validator('param', v.object({ caseId: v.pipe(v.string(), v.codePoints(18)) })),
    validator(
      'query',
      v.partial(
        v.object({
          isVisible: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          pageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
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
              schema: resolver(PartiesSchema),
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
              schema: resolver(ExceptionSchema),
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
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Resource Not Found',
        },
        '451': {
          content: {
            'application/json': {
              examples: { SealedCase: { $ref: '#/components/examples/SealedCase' } },
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Sealed Case',
        },
        '500': {
          content: {
            'application/json': {
              examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Gets Parties for a requested Case ID.',
      tags: ['Case Docket API'],
    }),
    validator('param', v.object({ caseId: v.pipe(v.string(), v.codePoints(18)) })),
    validator(
      'query',
      v.partial(
        v.object({
          isVisible: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          pageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          partyRoleId: v.pipe(v.string(), v.codePoints(18)),
          partyRoleGroupId: v.pipe(v.string(), v.codePoints(18)),
          attorneyRepresentationTypeId: v.pipe(v.string(), v.codePoints(18)),
          partyClassificationType: v.picklist(['INDIVIDUAL', 'COMPANY', 'OTHER']),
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
              schema: resolver(RelatedCasesSchema),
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
              schema: resolver(ExceptionSchema),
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
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Resource Not Found',
        },
        '451': {
          content: {
            'application/json': {
              examples: { SealedCase: { $ref: '#/components/examples/SealedCase' } },
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Sealed Case',
        },
        '500': {
          content: {
            'application/json': {
              examples: { ServerError: { $ref: '#/components/examples/FailureServerError' } },
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Server Error',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Gets Related Cases for a requested Case ID.',
      tags: ['Case Docket API'],
    }),
    validator('param', v.object({ caseId: v.pipe(v.string(), v.codePoints(18)) })),
    validator(
      'query',
      v.partial(
        v.object({
          pageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
