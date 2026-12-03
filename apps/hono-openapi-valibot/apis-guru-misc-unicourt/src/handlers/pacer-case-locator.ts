import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ExceptionSchema, PCLCaseSchema, PCLPartySchema } from '../components'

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
              schema: resolver(PCLCaseSchema),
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
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Invalid Input Parameter',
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
      summary: 'PACER Case Locator Search API for All Courts.',
      tags: ['PACER API'],
    }),
    validator(
      'query',
      v.object({
        pacerUserId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(20)),
          v.metadata({ examples: ['johndoe'] }),
        ),
        pacerClientCode: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.metadata({ examples: ['john'] }),
        ),
        caseNumber: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50))),
            v.metadata({ examples: ['12-1234'] }),
          ),
        ),
        pacerCaseId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseTitle: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        caseOffice: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseSequenceNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseYear: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        caseTypeArray: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
          ),
        ),
        courtRegionIdArray: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
          ),
        ),
        caseFiledStartDate: v.optional(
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
        caseFiledEndDate: v.optional(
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
        caseTerminatedStartDate: v.optional(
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
        caseTerminatedEndDate: v.optional(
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
        sortParameterQuery: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(100))),
          'sort=caseYear,DESC',
        ),
        caseStatus: v.optional(v.nullable(v.picklist(['open', 'closed']))),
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
    '/pacerCaseLocator/caseSearch/appealCourts',
    describeRoute({
      description: 'PACER Case Locator Case Search API for Appeal Courts.',
      operationId: 'AppealCourtsPacerCaseLocatorCaseSearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { PCLCase: { $ref: '#/components/examples/PCLCase' } },
              schema: resolver(PCLCaseSchema),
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
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Invalid Input Parameter',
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
      summary: 'PACER Case Locator Search API for All Courts.',
      tags: ['PACER API'],
    }),
    validator(
      'query',
      v.object({
        pacerUserId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(20)),
          v.metadata({ examples: ['johndoe'] }),
        ),
        pacerClientCode: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.metadata({ examples: ['john'] }),
        ),
        caseNumber: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50))),
            v.metadata({ examples: ['12-1234'] }),
          ),
        ),
        pacerCaseId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseTitle: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        caseOffice: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        caseSequenceNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseYear: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseTypeArray: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
          ),
        ),
        natureOfSuitsArray: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
          ),
        ),
        courtRegionIdArray: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
          ),
        ),
        caseFiledStartDate: v.optional(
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
        caseFiledEndDate: v.optional(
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
        caseTerminatedStartDate: v.optional(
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
        caseTerminatedEndDate: v.optional(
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
        sortParameterQuery: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(100))),
          'sort=caseYear,DESC',
        ),
        caseStatus: v.optional(v.nullable(v.picklist(['open', 'closed']))),
        pageNumber: v.optional(
          v.pipe(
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
        ),
      }),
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
              schema: resolver(PCLCaseSchema),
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
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Invalid Input Parameter',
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
      summary: 'PACER Case Locator Search API for Bankruptcy Courts.',
      tags: ['PACER API'],
    }),
    validator(
      'query',
      v.object({
        pacerUserId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(20)),
          v.metadata({ examples: ['johndoe'] }),
        ),
        pacerClientCode: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.metadata({ examples: ['john'] }),
        ),
        caseNumber: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50))),
            v.metadata({ examples: ['12-1234'] }),
          ),
        ),
        pacerCaseId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseTitle: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        caseOffice: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseSequenceNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseYear: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseTypeArray: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
          ),
        ),
        federalBankruptcyChapterArray: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
          ),
        ),
        courtRegionIdArray: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
          ),
        ),
        caseFiledStartDate: v.optional(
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
        caseFiledEndDate: v.optional(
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
        caseTerminatedStartDate: v.optional(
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
        caseTerminatedEndDate: v.optional(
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
        caseDischargedStartDate: v.optional(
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
        caseDischargedEndDate: v.optional(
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
        caseDismissedStartDate: v.optional(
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
        caseDismissedEndDate: v.optional(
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
        sortParameterQuery: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(100))),
          'sort=caseYear,DESC',
        ),
        caseStatus: v.optional(v.nullable(v.picklist(['open', 'closed']))),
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
    '/pacerCaseLocator/caseSearch/civilCourts',
    describeRoute({
      description: 'PACER Case Locator Case Search API for Civil Courts.',
      operationId: 'CivilCourtsPacerCaseLocatorCaseSearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { PCLCase: { $ref: '#/components/examples/PCLCase' } },
              schema: resolver(PCLCaseSchema),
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
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Invalid Input Parameter',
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
      summary: 'PACER Case Locator Search API for All Courts.',
      tags: ['PACER API'],
    }),
    validator(
      'query',
      v.object({
        pacerUserId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(20)),
          v.metadata({ examples: ['johndoe'] }),
        ),
        pacerClientCode: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.metadata({ examples: ['john'] }),
        ),
        caseNumber: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50))),
            v.metadata({ examples: ['12-1234'] }),
          ),
        ),
        pacerCaseId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseTitle: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        caseOffice: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseSequenceNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseYear: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseTypeArray: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
          ),
        ),
        natureOfSuitsArray: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
          ),
        ),
        courtRegionIdArray: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
          ),
        ),
        caseFiledStartDate: v.optional(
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
        caseFiledEndDate: v.optional(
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
        caseTerminatedStartDate: v.optional(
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
        caseTerminatedEndDate: v.optional(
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
        sortParameterQuery: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(100))),
          'sort=caseYear,DESC',
        ),
        caseStatus: v.optional(v.nullable(v.picklist(['open', 'closed']))),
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
    '/pacerCaseLocator/caseSearch/criminalCourts',
    describeRoute({
      description: 'PACER Case Locator Case Search API for Criminal Courts.',
      operationId: 'CriminalCourtsPacerCaseLocatorCaseSearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { PCLCase: { $ref: '#/components/examples/PCLCase' } },
              schema: resolver(PCLCaseSchema),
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
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Invalid Input Parameter',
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
      summary: 'PACER Case Locator Search API for All Courts.',
      tags: ['PACER API'],
    }),
    validator(
      'query',
      v.object({
        pacerUserId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(20)),
          v.metadata({ examples: ['johndoe'] }),
        ),
        pacerClientCode: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.metadata({ examples: ['john'] }),
        ),
        caseNumber: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50))),
            v.metadata({ examples: ['12-1234'] }),
          ),
        ),
        pacerCaseId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseTitle: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        caseOffice: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseSequenceNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseYear: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseTypeArray: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
          ),
        ),
        courtRegionIdArray: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
          ),
        ),
        caseFiledStartDate: v.optional(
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
        caseFiledEndDate: v.optional(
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
        caseTerminatedStartDate: v.optional(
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
        caseTerminatedEndDate: v.optional(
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
        sortParameterQuery: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(100))),
          'sort=caseYear,DESC',
        ),
        caseStatus: v.optional(v.nullable(v.picklist(['open', 'closed']))),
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
    '/pacerCaseLocator/caseSearch/multiDistrictCourts',
    describeRoute({
      description: 'PACER Case Locator Case Search API for MultiDistrict Courts.',
      operationId: 'MultiDistrictCourtsPacerCaseLocatorCaseSearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { PCLCase: { $ref: '#/components/examples/PCLCase' } },
              schema: resolver(PCLCaseSchema),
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
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Invalid Input Parameter',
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
      summary: 'PACER Case Locator Search API for All Courts.',
      tags: ['PACER API'],
    }),
    validator(
      'query',
      v.object({
        pacerUserId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(20)),
          v.metadata({ examples: ['johndoe'] }),
        ),
        pacerClientCode: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.metadata({ examples: ['john'] }),
        ),
        caseNumber: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50))),
            v.metadata({ examples: ['12-1234'] }),
          ),
        ),
        jpmlNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pacerCaseId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseTitle: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        caseOffice: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseSequenceNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseYear: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseTypeArray: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
          ),
        ),
        courtRegionIdArray: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
          ),
        ),
        caseFiledStartDate: v.optional(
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
        caseFiledEndDate: v.optional(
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
        caseTerminatedStartDate: v.optional(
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
        caseTerminatedEndDate: v.optional(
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
        sortParameterQuery: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(100))),
          'sort=caseYear,DESC',
        ),
        caseStatus: v.optional(v.nullable(v.picklist(['open', 'closed']))),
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
    '/pacerCaseLocator/partySearch/allCourts',
    describeRoute({
      description: 'PACER Case Locator Search API for All Courts.',
      operationId: 'AllCourtsPacerCaseLocatorPartySearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { PCLParty: { $ref: '#/components/examples/PCLParty' } },
              schema: resolver(PCLPartySchema),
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
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Invalid Input Parameter',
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
      summary: 'PACER Case Locator Search API for All Courts.',
      tags: ['PACER API'],
    }),
    validator(
      'query',
      v.object({
        pacerUserId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(20)),
          v.metadata({ examples: ['johndoe'] }),
        ),
        pacerClientCode: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.metadata({ examples: ['john'] }),
        ),
        caseNumber: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50))),
            v.metadata({ examples: ['12-1234'] }),
          ),
        ),
        pacerCaseId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        lastName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.metadata({ examples: ['John'] }),
          ),
        ),
        firstName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
            v.metadata({ examples: ['John'] }),
          ),
        ),
        middleName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
            v.metadata({ examples: ['Doe'] }),
          ),
        ),
        generation: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(5))),
            v.metadata({ examples: ['III'] }),
          ),
        ),
        partyType: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.metadata({ examples: ['ptf'] }),
          ),
        ),
        partyExactNameMatch: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        partyRoleArray: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
                v.metadata({ examples: ['plantiff'] }),
              ),
            ),
          ),
        ),
        caseTitle: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        caseOffice: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseSequenceNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseYear: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseTypeArray: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
          ),
        ),
        courtRegionIdArray: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
          ),
        ),
        caseYearFrom: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseYearTo: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseFiledStartDate: v.optional(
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
        caseFiledEndDate: v.optional(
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
        caseTerminatedStartDate: v.optional(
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
        caseTerminatedEndDate: v.optional(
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
        sortParameterQuery: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(100))),
          'sort=caseYear,DESC',
        ),
        caseStatus: v.optional(v.nullable(v.picklist(['open', 'closed']))),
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
    '/pacerCaseLocator/partySearch/appealCourts',
    describeRoute({
      description: 'PACER Case Locator Party Search API for Appeal Courts.',
      operationId: 'AppealCourtsPacerCaseLocatorPartySearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { PCLParty: { $ref: '#/components/examples/PCLParty' } },
              schema: resolver(PCLPartySchema),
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
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Invalid Input Parameter',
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
      summary: 'PACER Case Locator Search API for All Courts.',
      tags: ['PACER API'],
    }),
    validator(
      'query',
      v.object({
        pacerUserId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(20)),
          v.metadata({ examples: ['johndoe'] }),
        ),
        pacerClientCode: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.metadata({ examples: ['john'] }),
        ),
        caseNumber: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50))),
            v.metadata({ examples: ['12-1234'] }),
          ),
        ),
        pacerCaseId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        lastName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.metadata({ examples: ['John'] }),
          ),
        ),
        firstName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
            v.metadata({ examples: ['John'] }),
          ),
        ),
        middleName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
            v.metadata({ examples: ['Doe'] }),
          ),
        ),
        generation: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(5))),
            v.metadata({ examples: ['III'] }),
          ),
        ),
        partyType: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.metadata({ examples: ['ptf'] }),
          ),
        ),
        partyExactNameMatch: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        partyRoleArray: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
                v.metadata({ examples: ['plantiff'] }),
              ),
            ),
          ),
        ),
        caseTitle: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        caseOffice: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseSequenceNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseYear: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseTypeArray: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
          ),
        ),
        courtRegionIdArray: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
          ),
        ),
        caseYearFrom: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseYearTo: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseFiledStartDate: v.optional(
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
        caseFiledEndDate: v.optional(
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
        caseTerminatedStartDate: v.optional(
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
        caseTerminatedEndDate: v.optional(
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
        sortParameterQuery: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(100))),
          'sort=caseYear,DESC',
        ),
        caseStatus: v.optional(v.nullable(v.picklist(['open', 'closed']))),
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
    '/pacerCaseLocator/partySearch/bankruptcyCourts',
    describeRoute({
      description: 'PACER Case Locator Party Search API for Bankruptcy Courts.',
      operationId: 'BankruptcyCourtsPacerCaseLocatorPartySearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { PCLParty: { $ref: '#/components/examples/PCLParty' } },
              schema: resolver(PCLPartySchema),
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
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Invalid Input Parameter',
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
      summary: 'PACER Case Locator Search API for All Courts.',
      tags: ['PACER API'],
    }),
    validator(
      'query',
      v.object({
        pacerUserId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(20)),
          v.metadata({ examples: ['johndoe'] }),
        ),
        pacerClientCode: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.metadata({ examples: ['john'] }),
        ),
        caseNumber: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50))),
            v.metadata({ examples: ['12-1234'] }),
          ),
        ),
        pacerCaseId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        lastName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.metadata({ examples: ['John'] }),
          ),
        ),
        firstName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
            v.metadata({ examples: ['John'] }),
          ),
        ),
        middleName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
            v.metadata({ examples: ['Doe'] }),
          ),
        ),
        generation: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(5))),
            v.metadata({ examples: ['III'] }),
          ),
        ),
        partyType: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.metadata({ examples: ['ptf'] }),
          ),
        ),
        partyExactNameMatch: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        partyRoleArray: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
                v.metadata({ examples: ['plantiff'] }),
              ),
            ),
          ),
        ),
        caseTitle: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        caseOffice: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseSequenceNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseYear: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseTypeArray: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
          ),
        ),
        courtRegionIdArray: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
          ),
        ),
        caseYearFrom: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseYearTo: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        ssnOrEin: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(9)))),
        fourDigitSsn: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4)))),
        caseFiledStartDate: v.optional(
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
        caseFiledEndDate: v.optional(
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
        caseTerminatedStartDate: v.optional(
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
        caseTerminatedEndDate: v.optional(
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
        caseDischargedStartDate: v.optional(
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
        caseDischargedEndDate: v.optional(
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
        caseDismissedStartDate: v.optional(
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
        caseDismissedEndDate: v.optional(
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
        sortParameterQuery: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(100))),
          'sort=caseYear,DESC',
        ),
        caseStatus: v.optional(v.nullable(v.picklist(['open', 'closed']))),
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
    '/pacerCaseLocator/partySearch/civilCourts',
    describeRoute({
      description: 'PACER Case Locator Party Search API for Civil Courts.',
      operationId: 'CivilCourtsPacerCaseLocatorPartySearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { PCLParty: { $ref: '#/components/examples/PCLParty' } },
              schema: resolver(PCLPartySchema),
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
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Invalid Input Parameter',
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
      summary: 'PACER Case Locator Search API for All Courts.',
      tags: ['PACER API'],
    }),
    validator(
      'query',
      v.object({
        pacerUserId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(20)),
          v.metadata({ examples: ['johndoe'] }),
        ),
        pacerClientCode: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.metadata({ examples: ['john'] }),
        ),
        caseNumber: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50))),
            v.metadata({ examples: ['12-1234'] }),
          ),
        ),
        pacerCaseId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        lastName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.metadata({ examples: ['John'] }),
          ),
        ),
        firstName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
            v.metadata({ examples: ['John'] }),
          ),
        ),
        middleName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
            v.metadata({ examples: ['Doe'] }),
          ),
        ),
        generation: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(5))),
            v.metadata({ examples: ['III'] }),
          ),
        ),
        partyType: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.metadata({ examples: ['ptf'] }),
          ),
        ),
        partyExactNameMatch: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        partyRoleArray: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
                v.metadata({ examples: ['plantiff'] }),
              ),
            ),
          ),
        ),
        caseTitle: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        caseOffice: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseSequenceNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseYear: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseTypeArray: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
          ),
        ),
        courtRegionIdArray: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
          ),
        ),
        caseYearFrom: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseYearTo: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseFiledStartDate: v.optional(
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
        caseFiledEndDate: v.optional(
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
        caseTerminatedStartDate: v.optional(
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
        caseTerminatedEndDate: v.optional(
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
        sortParameterQuery: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(100))),
          'sort=caseYear,DESC',
        ),
        caseStatus: v.optional(v.nullable(v.picklist(['open', 'closed']))),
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
    '/pacerCaseLocator/partySearch/criminalCourts',
    describeRoute({
      description: 'PACER Case Locator Party Search API for Criminal Courts.',
      operationId: 'CriminalCourtsPacerCaseLocatorPartySearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { PCLParty: { $ref: '#/components/examples/PCLParty' } },
              schema: resolver(PCLPartySchema),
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
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Invalid Input Parameter',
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
      summary: 'PACER Case Locator Search API for All Courts.',
      tags: ['PACER API'],
    }),
    validator(
      'query',
      v.object({
        pacerUserId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(20)),
          v.metadata({ examples: ['johndoe'] }),
        ),
        pacerClientCode: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.metadata({ examples: ['john'] }),
        ),
        caseNumber: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50))),
            v.metadata({ examples: ['12-1234'] }),
          ),
        ),
        pacerCaseId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        lastName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.metadata({ examples: ['John'] }),
          ),
        ),
        firstName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
            v.metadata({ examples: ['John'] }),
          ),
        ),
        middleName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
            v.metadata({ examples: ['Doe'] }),
          ),
        ),
        generation: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(5))),
            v.metadata({ examples: ['III'] }),
          ),
        ),
        partyType: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.metadata({ examples: ['ptf'] }),
          ),
        ),
        partyExactNameMatch: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        partyRoleArray: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
                v.metadata({ examples: ['plantiff'] }),
              ),
            ),
          ),
        ),
        caseTitle: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        caseOffice: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseSequenceNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseYear: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseTypeArray: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
          ),
        ),
        courtRegionIdArray: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
          ),
        ),
        caseYearFrom: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseYearTo: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseFiledStartDate: v.optional(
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
        caseFiledEndDate: v.optional(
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
        caseTerminatedStartDate: v.optional(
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
        caseTerminatedEndDate: v.optional(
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
        sortParameterQuery: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(100))),
          'sort=caseYear,DESC',
        ),
        caseStatus: v.optional(v.nullable(v.picklist(['open', 'closed']))),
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
    '/pacerCaseLocator/partySearch/multiDistrictCourts',
    describeRoute({
      description: 'PACER Case Locator Party Search API for MultiDistrict Courts.',
      operationId: 'MultiDistrictCourtsPacerCaseLocatorPartySearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { PCLParty: { $ref: '#/components/examples/PCLParty' } },
              schema: resolver(PCLPartySchema),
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
              schema: resolver(ExceptionSchema),
            },
          },
          description: 'Invalid Input Parameter',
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
      summary: 'PACER Case Locator Search API for All Courts.',
      tags: ['PACER API'],
    }),
    validator(
      'query',
      v.object({
        pacerUserId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(20)),
          v.metadata({ examples: ['johndoe'] }),
        ),
        pacerClientCode: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.metadata({ examples: ['john'] }),
        ),
        caseNumber: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50))),
            v.metadata({ examples: ['12-1234'] }),
          ),
        ),
        jpmlNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pacerCaseId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        lastName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.metadata({ examples: ['John'] }),
          ),
        ),
        firstName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
            v.metadata({ examples: ['John'] }),
          ),
        ),
        middleName: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
            v.metadata({ examples: ['Doe'] }),
          ),
        ),
        generation: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(5))),
            v.metadata({ examples: ['III'] }),
          ),
        ),
        partyType: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.metadata({ examples: ['ptf'] }),
          ),
        ),
        partyExactNameMatch: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        partyRoleArray: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
                v.metadata({ examples: ['plantiff'] }),
              ),
            ),
          ),
        ),
        caseTitle: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        caseOffice: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseSequenceNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseYear: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseTypeArray: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
          ),
        ),
        courtRegionIdArray: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
          ),
        ),
        caseYearFrom: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseYearTo: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        caseFiledStartDate: v.optional(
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
        caseFiledEndDate: v.optional(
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
        caseTerminatedStartDate: v.optional(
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
        caseTerminatedEndDate: v.optional(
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
        sortParameterQuery: v.optional(
          v.nullable(v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(100))),
          'sort=caseYear,DESC',
        ),
        caseStatus: v.optional(v.nullable(v.picklist(['open', 'closed']))),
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
