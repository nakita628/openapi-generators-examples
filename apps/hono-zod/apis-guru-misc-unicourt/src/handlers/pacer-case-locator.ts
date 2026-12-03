import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const pacerCaseLocatorHandler = new Hono()
  .get(
    '/pacerCaseLocator/caseSearch/allCourts',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
