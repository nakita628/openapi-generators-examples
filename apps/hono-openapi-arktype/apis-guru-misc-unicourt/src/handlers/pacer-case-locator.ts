import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        pacerUserId: type('string')
          .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        pacerClientCode: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        'caseNumber?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        ).or('null'),
        'pacerCaseId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseTitle?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        ).or('null'),
        'caseOffice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseSequenceNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseYear?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'caseTypeArray?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).or('null'),
          ).array(),
        ),
        'courtRegionIdArray?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).or('null'),
          ).array(),
        ),
        'caseFiledStartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseFiledEndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseTerminatedStartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseTerminatedEndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'sortParameterQuery?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        ).or('null'),
        'caseStatus?': "'open' | 'closed' | null",
        'pageNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        pacerUserId: type('string')
          .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        pacerClientCode: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        'caseNumber?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        ).or('null'),
        'pacerCaseId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseTitle?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        ).or('null'),
        'caseOffice?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).or('null'),
        ),
        'caseSequenceNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseYear?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseTypeArray?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).or('null'),
          ).array(),
        ),
        'natureOfSuitsArray?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).or('null'),
          ).array(),
        ),
        'courtRegionIdArray?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).or('null'),
          ).array(),
        ),
        'caseFiledStartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseFiledEndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseTerminatedStartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseTerminatedEndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'sortParameterQuery?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        ).or('null'),
        'caseStatus?': "'open' | 'closed' | null",
        'pageNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        pacerUserId: type('string')
          .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        pacerClientCode: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        'caseNumber?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        ).or('null'),
        'pacerCaseId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseTitle?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        ).or('null'),
        'caseOffice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseSequenceNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseYear?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseTypeArray?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).or('null'),
          ).array(),
        ),
        'federalBankruptcyChapterArray?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).or('null'),
          ).array(),
        ),
        'courtRegionIdArray?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).or('null'),
          ).array(),
        ),
        'caseFiledStartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseFiledEndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseTerminatedStartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseTerminatedEndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseDischargedStartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseDischargedEndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseDismissedStartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseDismissedEndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'sortParameterQuery?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        ).or('null'),
        'caseStatus?': "'open' | 'closed' | null",
        'pageNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        pacerUserId: type('string')
          .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        pacerClientCode: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        'caseNumber?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        ).or('null'),
        'pacerCaseId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseTitle?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        ).or('null'),
        'caseOffice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseSequenceNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseYear?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseTypeArray?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).or('null'),
          ).array(),
        ),
        'natureOfSuitsArray?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).or('null'),
          ).array(),
        ),
        'courtRegionIdArray?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).or('null'),
          ).array(),
        ),
        'caseFiledStartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseFiledEndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseTerminatedStartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseTerminatedEndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'sortParameterQuery?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        ).or('null'),
        'caseStatus?': "'open' | 'closed' | null",
        'pageNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        pacerUserId: type('string')
          .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        pacerClientCode: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        'caseNumber?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        ).or('null'),
        'pacerCaseId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseTitle?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        ).or('null'),
        'caseOffice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseSequenceNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseYear?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseTypeArray?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).or('null'),
          ).array(),
        ),
        'courtRegionIdArray?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).or('null'),
          ).array(),
        ),
        'caseFiledStartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseFiledEndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseTerminatedStartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseTerminatedEndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'sortParameterQuery?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        ).or('null'),
        'caseStatus?': "'open' | 'closed' | null",
        'pageNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        pacerUserId: type('string')
          .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        pacerClientCode: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        'caseNumber?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        ).or('null'),
        'jpmlNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pacerCaseId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseTitle?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        ).or('null'),
        'caseOffice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseSequenceNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseYear?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseTypeArray?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).or('null'),
          ).array(),
        ),
        'courtRegionIdArray?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).or('null'),
          ).array(),
        ),
        'caseFiledStartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseFiledEndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseTerminatedStartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseTerminatedEndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'sortParameterQuery?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        ).or('null'),
        'caseStatus?': "'open' | 'closed' | null",
        'pageNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        pacerUserId: type('string')
          .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        pacerClientCode: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        'caseNumber?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        ).or('null'),
        'pacerCaseId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'lastName?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        ).or('null'),
        'firstName?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'middleName?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'generation?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'),
          ),
        ).or('null'),
        'partyType?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        ).or('null'),
        'partyExactNameMatch?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'partyRoleArray?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
              ),
            ).or('null'),
          ).array(),
        ),
        'caseTitle?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        ).or('null'),
        'caseOffice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseSequenceNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseYear?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseTypeArray?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).or('null'),
          ).array(),
        ),
        'courtRegionIdArray?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).or('null'),
          ).array(),
        ),
        'caseYearFrom?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseYearTo?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseFiledStartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseFiledEndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseTerminatedStartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseTerminatedEndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'sortParameterQuery?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        ).or('null'),
        'caseStatus?': "'open' | 'closed' | null",
        'pageNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        pacerUserId: type('string')
          .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        pacerClientCode: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        'caseNumber?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        ).or('null'),
        'pacerCaseId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'lastName?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        ).or('null'),
        'firstName?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'middleName?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'generation?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'),
          ),
        ).or('null'),
        'partyType?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        ).or('null'),
        'partyExactNameMatch?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'partyRoleArray?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
              ),
            ).or('null'),
          ).array(),
        ),
        'caseTitle?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        ).or('null'),
        'caseOffice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseSequenceNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseYear?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseTypeArray?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).or('null'),
          ).array(),
        ),
        'courtRegionIdArray?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).or('null'),
          ).array(),
        ),
        'caseYearFrom?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseYearTo?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseFiledStartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseFiledEndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseTerminatedStartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseTerminatedEndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'sortParameterQuery?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        ).or('null'),
        'caseStatus?': "'open' | 'closed' | null",
        'pageNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        pacerUserId: type('string')
          .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        pacerClientCode: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        'caseNumber?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        ).or('null'),
        'pacerCaseId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'lastName?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        ).or('null'),
        'firstName?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'middleName?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'generation?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'),
          ),
        ).or('null'),
        'partyType?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        ).or('null'),
        'partyExactNameMatch?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'partyRoleArray?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
              ),
            ).or('null'),
          ).array(),
        ),
        'caseTitle?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        ).or('null'),
        'caseOffice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseSequenceNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseYear?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseTypeArray?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).or('null'),
          ).array(),
        ),
        'courtRegionIdArray?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).or('null'),
          ).array(),
        ),
        'caseYearFrom?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseYearTo?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ssnOrEin?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 9 || ctx.mustBe('at most 9 characters'),
          ),
        ).or('null'),
        'fourDigitSsn?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
          ),
        ).or('null'),
        'caseFiledStartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseFiledEndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseTerminatedStartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseTerminatedEndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseDischargedStartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseDischargedEndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseDismissedStartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseDismissedEndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'sortParameterQuery?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        ).or('null'),
        'caseStatus?': "'open' | 'closed' | null",
        'pageNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        pacerUserId: type('string')
          .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        pacerClientCode: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        'caseNumber?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        ).or('null'),
        'pacerCaseId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'lastName?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        ).or('null'),
        'firstName?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'middleName?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'generation?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'),
          ),
        ).or('null'),
        'partyType?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        ).or('null'),
        'partyExactNameMatch?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'partyRoleArray?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
              ),
            ).or('null'),
          ).array(),
        ),
        'caseTitle?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        ).or('null'),
        'caseOffice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseSequenceNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseYear?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseTypeArray?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).or('null'),
          ).array(),
        ),
        'courtRegionIdArray?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).or('null'),
          ).array(),
        ),
        'caseYearFrom?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseYearTo?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseFiledStartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseFiledEndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseTerminatedStartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseTerminatedEndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'sortParameterQuery?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        ).or('null'),
        'caseStatus?': "'open' | 'closed' | null",
        'pageNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        pacerUserId: type('string')
          .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        pacerClientCode: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        'caseNumber?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        ).or('null'),
        'pacerCaseId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'lastName?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        ).or('null'),
        'firstName?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'middleName?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'generation?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'),
          ),
        ).or('null'),
        'partyType?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        ).or('null'),
        'partyExactNameMatch?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'partyRoleArray?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
              ),
            ).or('null'),
          ).array(),
        ),
        'caseTitle?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        ).or('null'),
        'caseOffice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseSequenceNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseYear?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseTypeArray?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).or('null'),
          ).array(),
        ),
        'courtRegionIdArray?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).or('null'),
          ).array(),
        ),
        'caseYearFrom?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseYearTo?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseFiledStartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseFiledEndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseTerminatedStartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseTerminatedEndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'sortParameterQuery?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        ).or('null'),
        'caseStatus?': "'open' | 'closed' | null",
        'pageNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        pacerUserId: type('string')
          .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
          .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
        pacerClientCode: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        'caseNumber?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
            .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        ).or('null'),
        'jpmlNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pacerCaseId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'lastName?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        ).or('null'),
        'firstName?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'middleName?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
          ),
        ).or('null'),
        'generation?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'),
          ),
        ).or('null'),
        'partyType?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
          ),
        ).or('null'),
        'partyExactNameMatch?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'partyRoleArray?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
              ),
            ).or('null'),
          ).array(),
        ),
        'caseTitle?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
          ),
        ).or('null'),
        'caseOffice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseSequenceNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseYear?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseTypeArray?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).or('null'),
          ).array(),
        ),
        'courtRegionIdArray?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            ).or('null'),
          ).array(),
        ),
        'caseYearFrom?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseYearTo?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'caseFiledStartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseFiledEndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseTerminatedStartDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'caseTerminatedEndDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
        ).or('null'),
        'sortParameterQuery?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
            .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        ).or('null'),
        'caseStatus?': "'open' | 'closed' | null",
        'pageNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
