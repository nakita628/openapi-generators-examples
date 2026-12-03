import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ caseId: z.string().length(18) })),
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
    validator('param', z.object({ caseId: z.string().length(18) })),
    validator(
      'query',
      z.object({
        isVisible: z.stringbool().exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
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
    validator('param', z.object({ caseId: z.string().length(18) })),
    validator(
      'query',
      z.object({
        docketNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sortBy: z.enum(['latest to oldest', 'oldest to latest']).exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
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
      z.object({
        caseId: z
          .string()
          .length(18)
          .meta({ examples: ['CASEgued96d541f794'] }),
      }),
    ),
    validator(
      'query',
      z.object({
        docketNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        inLibrary: z.stringbool().exactOptional(),
        afterFirstFetchDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        libraryDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    validator('param', z.object({ caseId: z.string().length(18) })),
    validator(
      'query',
      z.object({
        docketNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        inLibrary: z.stringbool().exactOptional(),
        afterFirstFetchDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        libraryDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    validator('param', z.object({ caseId: z.string().length(18) })),
    validator(
      'query',
      z.object({
        inLibrary: z.stringbool().exactOptional(),
        afterFirstFetchDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        libraryDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        firstFetchDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        sortBy: z.enum(['latest to oldest', 'oldest to latest']).exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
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
    validator('param', z.object({ caseId: z.string().length(18) })),
    validator(
      'query',
      z.object({
        sortBy: z.enum(['latest to oldest', 'oldest to latest']).exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
      }),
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
    validator('param', z.object({ caseId: z.string().length(18) })),
    validator(
      'query',
      z.object({
        isVisible: z.stringbool().exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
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
    validator('param', z.object({ caseId: z.string().length(18) })),
    validator(
      'query',
      z.object({
        isVisible: z.stringbool().exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        partyRoleId: z.string().length(18).exactOptional(),
        partyRoleGroupId: z.string().length(18).exactOptional(),
        attorneyRepresentationTypeId: z.string().length(18).exactOptional(),
        partyClassificationType: z.enum(['INDIVIDUAL', 'COMPANY', 'OTHER']).exactOptional(),
      }),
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
    validator('param', z.object({ caseId: z.string().length(18) })),
    validator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
