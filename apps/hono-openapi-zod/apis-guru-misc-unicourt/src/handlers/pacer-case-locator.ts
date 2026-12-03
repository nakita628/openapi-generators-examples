import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        pacerUserId: z
          .string()
          .min(6)
          .max(20)
          .meta({ examples: ['johndoe'] }),
        pacerClientCode: z
          .string()
          .min(1)
          .max(32)
          .meta({ examples: ['john'] }),
        caseNumber: z
          .string()
          .min(3)
          .max(50)
          .nullable()
          .meta({ examples: ['12-1234'] })
          .exactOptional(),
        pacerCaseId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseTitle: z.string().max(255).nullable().exactOptional(),
        caseOffice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseSequenceNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseYear: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        caseTypeArray: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).nullable()),
          )
          .exactOptional(),
        courtRegionIdArray: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).nullable()),
          )
          .exactOptional(),
        caseFiledStartDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseFiledEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseTerminatedStartDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseTerminatedEndDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        sortParameterQuery: z
          .string()
          .min(5)
          .max(100)
          .nullable()
          .default('sort=caseYear,DESC')
          .exactOptional(),
        caseStatus: z.enum(['open', 'closed']).nullable().exactOptional(),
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
      z.object({
        pacerUserId: z
          .string()
          .min(6)
          .max(20)
          .meta({ examples: ['johndoe'] }),
        pacerClientCode: z
          .string()
          .min(1)
          .max(32)
          .meta({ examples: ['john'] }),
        caseNumber: z
          .string()
          .min(3)
          .max(50)
          .nullable()
          .meta({ examples: ['12-1234'] })
          .exactOptional(),
        pacerCaseId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseTitle: z.string().max(255).nullable().exactOptional(),
        caseOffice: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              )
              .nullable(),
          )
          .exactOptional(),
        caseSequenceNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseYear: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseTypeArray: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).nullable()),
          )
          .exactOptional(),
        natureOfSuitsArray: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).nullable()),
          )
          .exactOptional(),
        courtRegionIdArray: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).nullable()),
          )
          .exactOptional(),
        caseFiledStartDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseFiledEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseTerminatedStartDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseTerminatedEndDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        sortParameterQuery: z
          .string()
          .min(5)
          .max(100)
          .nullable()
          .default('sort=caseYear,DESC')
          .exactOptional(),
        caseStatus: z.enum(['open', 'closed']).nullable().exactOptional(),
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
      z.object({
        pacerUserId: z
          .string()
          .min(6)
          .max(20)
          .meta({ examples: ['johndoe'] }),
        pacerClientCode: z
          .string()
          .min(1)
          .max(32)
          .meta({ examples: ['john'] }),
        caseNumber: z
          .string()
          .min(3)
          .max(50)
          .nullable()
          .meta({ examples: ['12-1234'] })
          .exactOptional(),
        pacerCaseId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseTitle: z.string().max(255).nullable().exactOptional(),
        caseOffice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseSequenceNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseYear: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseTypeArray: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).nullable()),
          )
          .exactOptional(),
        federalBankruptcyChapterArray: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).nullable()),
          )
          .exactOptional(),
        courtRegionIdArray: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).nullable()),
          )
          .exactOptional(),
        caseFiledStartDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseFiledEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseTerminatedStartDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseTerminatedEndDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseDischargedStartDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseDischargedEndDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseDismissedStartDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseDismissedEndDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        sortParameterQuery: z
          .string()
          .min(5)
          .max(100)
          .nullable()
          .default('sort=caseYear,DESC')
          .exactOptional(),
        caseStatus: z.enum(['open', 'closed']).nullable().exactOptional(),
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
      z.object({
        pacerUserId: z
          .string()
          .min(6)
          .max(20)
          .meta({ examples: ['johndoe'] }),
        pacerClientCode: z
          .string()
          .min(1)
          .max(32)
          .meta({ examples: ['john'] }),
        caseNumber: z
          .string()
          .min(3)
          .max(50)
          .nullable()
          .meta({ examples: ['12-1234'] })
          .exactOptional(),
        pacerCaseId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseTitle: z.string().max(255).nullable().exactOptional(),
        caseOffice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseSequenceNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseYear: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseTypeArray: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).nullable()),
          )
          .exactOptional(),
        natureOfSuitsArray: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).nullable()),
          )
          .exactOptional(),
        courtRegionIdArray: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).nullable()),
          )
          .exactOptional(),
        caseFiledStartDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseFiledEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseTerminatedStartDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseTerminatedEndDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        sortParameterQuery: z
          .string()
          .min(5)
          .max(100)
          .nullable()
          .default('sort=caseYear,DESC')
          .exactOptional(),
        caseStatus: z.enum(['open', 'closed']).nullable().exactOptional(),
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
      z.object({
        pacerUserId: z
          .string()
          .min(6)
          .max(20)
          .meta({ examples: ['johndoe'] }),
        pacerClientCode: z
          .string()
          .min(1)
          .max(32)
          .meta({ examples: ['john'] }),
        caseNumber: z
          .string()
          .min(3)
          .max(50)
          .nullable()
          .meta({ examples: ['12-1234'] })
          .exactOptional(),
        pacerCaseId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseTitle: z.string().max(255).nullable().exactOptional(),
        caseOffice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseSequenceNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseYear: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseTypeArray: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).nullable()),
          )
          .exactOptional(),
        courtRegionIdArray: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).nullable()),
          )
          .exactOptional(),
        caseFiledStartDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseFiledEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseTerminatedStartDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseTerminatedEndDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        sortParameterQuery: z
          .string()
          .min(5)
          .max(100)
          .nullable()
          .default('sort=caseYear,DESC')
          .exactOptional(),
        caseStatus: z.enum(['open', 'closed']).nullable().exactOptional(),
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
      z.object({
        pacerUserId: z
          .string()
          .min(6)
          .max(20)
          .meta({ examples: ['johndoe'] }),
        pacerClientCode: z
          .string()
          .min(1)
          .max(32)
          .meta({ examples: ['john'] }),
        caseNumber: z
          .string()
          .min(3)
          .max(50)
          .nullable()
          .meta({ examples: ['12-1234'] })
          .exactOptional(),
        jpmlNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pacerCaseId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseTitle: z.string().max(255).nullable().exactOptional(),
        caseOffice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseSequenceNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseYear: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseTypeArray: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).nullable()),
          )
          .exactOptional(),
        courtRegionIdArray: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).nullable()),
          )
          .exactOptional(),
        caseFiledStartDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseFiledEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseTerminatedStartDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseTerminatedEndDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        sortParameterQuery: z
          .string()
          .min(5)
          .max(100)
          .nullable()
          .default('sort=caseYear,DESC')
          .exactOptional(),
        caseStatus: z.enum(['open', 'closed']).nullable().exactOptional(),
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
      z.object({
        pacerUserId: z
          .string()
          .min(6)
          .max(20)
          .meta({ examples: ['johndoe'] }),
        pacerClientCode: z
          .string()
          .min(1)
          .max(32)
          .meta({ examples: ['john'] }),
        caseNumber: z
          .string()
          .min(3)
          .max(50)
          .nullable()
          .meta({ examples: ['12-1234'] })
          .exactOptional(),
        pacerCaseId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        lastName: z
          .string()
          .max(50)
          .nullable()
          .meta({ examples: ['John'] })
          .exactOptional(),
        firstName: z
          .string()
          .max(100)
          .nullable()
          .meta({ examples: ['John'] })
          .exactOptional(),
        middleName: z
          .string()
          .max(100)
          .nullable()
          .meta({ examples: ['Doe'] })
          .exactOptional(),
        generation: z
          .string()
          .max(5)
          .nullable()
          .meta({ examples: ['III'] })
          .exactOptional(),
        partyType: z
          .string()
          .max(50)
          .nullable()
          .meta({ examples: ['ptf'] })
          .exactOptional(),
        partyExactNameMatch: z.stringbool().exactOptional(),
        partyRoleArray: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .max(50)
                .nullable()
                .meta({ examples: ['plantiff'] }),
            ),
          )
          .exactOptional(),
        caseTitle: z.string().max(255).nullable().exactOptional(),
        caseOffice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseSequenceNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseYear: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseTypeArray: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).nullable()),
          )
          .exactOptional(),
        courtRegionIdArray: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).nullable()),
          )
          .exactOptional(),
        caseYearFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseYearTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseFiledStartDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseFiledEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseTerminatedStartDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseTerminatedEndDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        sortParameterQuery: z
          .string()
          .min(5)
          .max(100)
          .nullable()
          .default('sort=caseYear,DESC')
          .exactOptional(),
        caseStatus: z.enum(['open', 'closed']).nullable().exactOptional(),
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
      z.object({
        pacerUserId: z
          .string()
          .min(6)
          .max(20)
          .meta({ examples: ['johndoe'] }),
        pacerClientCode: z
          .string()
          .min(1)
          .max(32)
          .meta({ examples: ['john'] }),
        caseNumber: z
          .string()
          .min(3)
          .max(50)
          .nullable()
          .meta({ examples: ['12-1234'] })
          .exactOptional(),
        pacerCaseId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        lastName: z
          .string()
          .max(50)
          .nullable()
          .meta({ examples: ['John'] })
          .exactOptional(),
        firstName: z
          .string()
          .max(100)
          .nullable()
          .meta({ examples: ['John'] })
          .exactOptional(),
        middleName: z
          .string()
          .max(100)
          .nullable()
          .meta({ examples: ['Doe'] })
          .exactOptional(),
        generation: z
          .string()
          .max(5)
          .nullable()
          .meta({ examples: ['III'] })
          .exactOptional(),
        partyType: z
          .string()
          .max(50)
          .nullable()
          .meta({ examples: ['ptf'] })
          .exactOptional(),
        partyExactNameMatch: z.stringbool().exactOptional(),
        partyRoleArray: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .max(50)
                .nullable()
                .meta({ examples: ['plantiff'] }),
            ),
          )
          .exactOptional(),
        caseTitle: z.string().max(255).nullable().exactOptional(),
        caseOffice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseSequenceNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseYear: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseTypeArray: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).nullable()),
          )
          .exactOptional(),
        courtRegionIdArray: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).nullable()),
          )
          .exactOptional(),
        caseYearFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseYearTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseFiledStartDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseFiledEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseTerminatedStartDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseTerminatedEndDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        sortParameterQuery: z
          .string()
          .min(5)
          .max(100)
          .nullable()
          .default('sort=caseYear,DESC')
          .exactOptional(),
        caseStatus: z.enum(['open', 'closed']).nullable().exactOptional(),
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
      z.object({
        pacerUserId: z
          .string()
          .min(6)
          .max(20)
          .meta({ examples: ['johndoe'] }),
        pacerClientCode: z
          .string()
          .min(1)
          .max(32)
          .meta({ examples: ['john'] }),
        caseNumber: z
          .string()
          .min(3)
          .max(50)
          .nullable()
          .meta({ examples: ['12-1234'] })
          .exactOptional(),
        pacerCaseId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        lastName: z
          .string()
          .max(50)
          .nullable()
          .meta({ examples: ['John'] })
          .exactOptional(),
        firstName: z
          .string()
          .max(100)
          .nullable()
          .meta({ examples: ['John'] })
          .exactOptional(),
        middleName: z
          .string()
          .max(100)
          .nullable()
          .meta({ examples: ['Doe'] })
          .exactOptional(),
        generation: z
          .string()
          .max(5)
          .nullable()
          .meta({ examples: ['III'] })
          .exactOptional(),
        partyType: z
          .string()
          .max(50)
          .nullable()
          .meta({ examples: ['ptf'] })
          .exactOptional(),
        partyExactNameMatch: z.stringbool().exactOptional(),
        partyRoleArray: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .max(50)
                .nullable()
                .meta({ examples: ['plantiff'] }),
            ),
          )
          .exactOptional(),
        caseTitle: z.string().max(255).nullable().exactOptional(),
        caseOffice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseSequenceNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseYear: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseTypeArray: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).nullable()),
          )
          .exactOptional(),
        courtRegionIdArray: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).nullable()),
          )
          .exactOptional(),
        caseYearFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseYearTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ssnOrEin: z.string().max(9).nullable().exactOptional(),
        fourDigitSsn: z.string().max(4).nullable().exactOptional(),
        caseFiledStartDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseFiledEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseTerminatedStartDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseTerminatedEndDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseDischargedStartDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseDischargedEndDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseDismissedStartDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseDismissedEndDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        sortParameterQuery: z
          .string()
          .min(5)
          .max(100)
          .nullable()
          .default('sort=caseYear,DESC')
          .exactOptional(),
        caseStatus: z.enum(['open', 'closed']).nullable().exactOptional(),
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
      z.object({
        pacerUserId: z
          .string()
          .min(6)
          .max(20)
          .meta({ examples: ['johndoe'] }),
        pacerClientCode: z
          .string()
          .min(1)
          .max(32)
          .meta({ examples: ['john'] }),
        caseNumber: z
          .string()
          .min(3)
          .max(50)
          .nullable()
          .meta({ examples: ['12-1234'] })
          .exactOptional(),
        pacerCaseId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        lastName: z
          .string()
          .max(50)
          .nullable()
          .meta({ examples: ['John'] })
          .exactOptional(),
        firstName: z
          .string()
          .max(100)
          .nullable()
          .meta({ examples: ['John'] })
          .exactOptional(),
        middleName: z
          .string()
          .max(100)
          .nullable()
          .meta({ examples: ['Doe'] })
          .exactOptional(),
        generation: z
          .string()
          .max(5)
          .nullable()
          .meta({ examples: ['III'] })
          .exactOptional(),
        partyType: z
          .string()
          .max(50)
          .nullable()
          .meta({ examples: ['ptf'] })
          .exactOptional(),
        partyExactNameMatch: z.stringbool().exactOptional(),
        partyRoleArray: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .max(50)
                .nullable()
                .meta({ examples: ['plantiff'] }),
            ),
          )
          .exactOptional(),
        caseTitle: z.string().max(255).nullable().exactOptional(),
        caseOffice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseSequenceNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseYear: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseTypeArray: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).nullable()),
          )
          .exactOptional(),
        courtRegionIdArray: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).nullable()),
          )
          .exactOptional(),
        caseYearFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseYearTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseFiledStartDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseFiledEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseTerminatedStartDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseTerminatedEndDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        sortParameterQuery: z
          .string()
          .min(5)
          .max(100)
          .nullable()
          .default('sort=caseYear,DESC')
          .exactOptional(),
        caseStatus: z.enum(['open', 'closed']).nullable().exactOptional(),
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
      z.object({
        pacerUserId: z
          .string()
          .min(6)
          .max(20)
          .meta({ examples: ['johndoe'] }),
        pacerClientCode: z
          .string()
          .min(1)
          .max(32)
          .meta({ examples: ['john'] }),
        caseNumber: z
          .string()
          .min(3)
          .max(50)
          .nullable()
          .meta({ examples: ['12-1234'] })
          .exactOptional(),
        pacerCaseId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        lastName: z
          .string()
          .max(50)
          .nullable()
          .meta({ examples: ['John'] })
          .exactOptional(),
        firstName: z
          .string()
          .max(100)
          .nullable()
          .meta({ examples: ['John'] })
          .exactOptional(),
        middleName: z
          .string()
          .max(100)
          .nullable()
          .meta({ examples: ['Doe'] })
          .exactOptional(),
        generation: z
          .string()
          .max(5)
          .nullable()
          .meta({ examples: ['III'] })
          .exactOptional(),
        partyType: z
          .string()
          .max(50)
          .nullable()
          .meta({ examples: ['ptf'] })
          .exactOptional(),
        partyExactNameMatch: z.stringbool().exactOptional(),
        partyRoleArray: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .max(50)
                .nullable()
                .meta({ examples: ['plantiff'] }),
            ),
          )
          .exactOptional(),
        caseTitle: z.string().max(255).nullable().exactOptional(),
        caseOffice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseSequenceNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseYear: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseTypeArray: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).nullable()),
          )
          .exactOptional(),
        courtRegionIdArray: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).nullable()),
          )
          .exactOptional(),
        caseYearFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseYearTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseFiledStartDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseFiledEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseTerminatedStartDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseTerminatedEndDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        sortParameterQuery: z
          .string()
          .min(5)
          .max(100)
          .nullable()
          .default('sort=caseYear,DESC')
          .exactOptional(),
        caseStatus: z.enum(['open', 'closed']).nullable().exactOptional(),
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
      z.object({
        pacerUserId: z
          .string()
          .min(6)
          .max(20)
          .meta({ examples: ['johndoe'] }),
        pacerClientCode: z
          .string()
          .min(1)
          .max(32)
          .meta({ examples: ['john'] }),
        caseNumber: z
          .string()
          .min(3)
          .max(50)
          .nullable()
          .meta({ examples: ['12-1234'] })
          .exactOptional(),
        jpmlNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pacerCaseId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        lastName: z
          .string()
          .max(50)
          .nullable()
          .meta({ examples: ['John'] })
          .exactOptional(),
        firstName: z
          .string()
          .max(100)
          .nullable()
          .meta({ examples: ['John'] })
          .exactOptional(),
        middleName: z
          .string()
          .max(100)
          .nullable()
          .meta({ examples: ['Doe'] })
          .exactOptional(),
        generation: z
          .string()
          .max(5)
          .nullable()
          .meta({ examples: ['III'] })
          .exactOptional(),
        partyType: z
          .string()
          .max(50)
          .nullable()
          .meta({ examples: ['ptf'] })
          .exactOptional(),
        partyExactNameMatch: z.stringbool().exactOptional(),
        partyRoleArray: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .max(50)
                .nullable()
                .meta({ examples: ['plantiff'] }),
            ),
          )
          .exactOptional(),
        caseTitle: z.string().max(255).nullable().exactOptional(),
        caseOffice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseSequenceNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseYear: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseTypeArray: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).nullable()),
          )
          .exactOptional(),
        courtRegionIdArray: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().max(255).nullable()),
          )
          .exactOptional(),
        caseYearFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseYearTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        caseFiledStartDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseFiledEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseTerminatedStartDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseTerminatedEndDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        sortParameterQuery: z
          .string()
          .min(5)
          .max(100)
          .nullable()
          .default('sort=caseYear,DESC')
          .exactOptional(),
        caseStatus: z.enum(['open', 'closed']).nullable().exactOptional(),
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
