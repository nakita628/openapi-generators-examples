import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const masterDataHandler = new Hono()
  .get(
    '/masterData/areaOfLaw',
    sValidator(
      'query',
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/areaOfLaw/:areaOfLawId',
    sValidator('param', z.object({ areaOfLawId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/attorneyRepresentationType',
    sValidator(
      'query',
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/attorneyRepresentationType/:attorneyRepresentationTypeId',
    sValidator('param', z.object({ attorneyRepresentationTypeId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/attorneyType',
    sValidator(
      'query',
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/attorneyType/:attorneyTypeId',
    sValidator('param', z.object({ attorneyTypeId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseClass',
    sValidator(
      'query',
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseClass/:caseClassId',
    sValidator('param', z.object({ caseClassId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseRelationshipType',
    sValidator(
      'query',
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseRelationshipType/:caseRelationshipTypeId',
    sValidator('param', z.object({ caseRelationshipTypeId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseStatus',
    sValidator(
      'query',
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseStatus/:caseStatusId',
    sValidator('param', z.object({ caseStatusId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseStatusGroup',
    sValidator(
      'query',
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseStatusGroup/:caseStatusGroupId',
    sValidator('param', z.object({ caseStatusGroupId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseType',
    sValidator(
      'query',
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseType/:caseTypeId',
    sValidator('param', z.object({ caseTypeId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseTypeGroup',
    sValidator(
      'query',
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseTypeGroup/:caseTypeGroupId',
    sValidator('param', z.object({ caseTypeGroupId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/causeOfAction',
    sValidator(
      'query',
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/causeOfAction/:causeOfActionId',
    sValidator('param', z.object({ causeOfActionId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/causeOfActionAdditionalData',
    sValidator(
      'query',
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/causeOfActionAdditionalData/:causeOfActionAdditionalDataId',
    sValidator('param', z.object({ causeOfActionAdditionalDataId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/causeOfActionGroup',
    sValidator(
      'query',
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/causeOfActionGroup/:causeOfActionGroupId',
    sValidator('param', z.object({ causeOfActionGroupId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/charge',
    sValidator(
      'query',
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/charge/:chargeId',
    sValidator('param', z.object({ chargeId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/chargeAdditionalData',
    sValidator(
      'query',
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/chargeAdditionalData/:chargeAdditionalDataId',
    sValidator('param', z.object({ chargeAdditionalDataId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/chargeDegree',
    sValidator(
      'query',
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/chargeDegree/:chargeDegreeId',
    sValidator('param', z.object({ chargeDegreeId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/chargeGroup',
    sValidator(
      'query',
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/chargeGroup/:chargeGroupId',
    sValidator('param', z.object({ chargeGroupId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/chargeSeverity',
    sValidator(
      'query',
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/chargeSeverity/:chargeSeverityId',
    sValidator('param', z.object({ chargeSeverityId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/court',
    sValidator(
      'query',
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/court/:courtId',
    sValidator('param', z.object({ courtId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/court/:courtId/appealCourts',
    sValidator('param', z.object({ courtId: z.string().length(18) })),
    sValidator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/court/:courtId/courtLocations',
    sValidator('param', z.object({ courtId: z.string().length(18) })),
    sValidator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/court/:courtId/jurisdictionGeo',
    sValidator('param', z.object({ courtId: z.string().length(18) })),
    sValidator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('state')
          .default('state')
          .meta({ examples: ['state'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/courtLocation',
    sValidator(
      'query',
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/courtLocation/:courtLocationId',
    sValidator('param', z.object({ courtLocationId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/courtLocation/:courtLocationId/courts',
    sValidator('param', z.object({ courtLocationId: z.string().length(18) })),
    sValidator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/courtServiceStatus',
    sValidator(
      'query',
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/courtServiceStatus/:courtServiceStatusId',
    sValidator('param', z.object({ courtServiceStatusId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/courtSystem',
    sValidator(
      'query',
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/courtSystem/:courtSystemId',
    sValidator('param', z.object({ courtSystemId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/courtType',
    sValidator(
      'query',
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/courtType/:courtTypeId',
    sValidator('param', z.object({ courtTypeId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/judgeType',
    sValidator(
      'query',
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/judgeType/:judgeTypeId',
    sValidator('param', z.object({ judgeTypeId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/jurisdictionGeo',
    sValidator(
      'query',
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('state')
          .default('state')
          .meta({ examples: ['state'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/jurisdictionGeo/:jurisdictionGeoId',
    sValidator('param', z.object({ jurisdictionGeoId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/jurisdictionGeo/:jurisdictionGeoId/courts',
    sValidator('param', z.object({ jurisdictionGeoId: z.string().length(18) })),
    sValidator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/partyRole',
    sValidator(
      'query',
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/partyRole/:partyRoleId',
    sValidator('param', z.object({ partyRoleId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/partyRoleGroup',
    sValidator(
      'query',
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/partyRoleGroup/:partyRoleGroupId',
    sValidator('param', z.object({ partyRoleGroupId: z.string().length(18) })),
    (c) => { throw new Error('Not implemented') },
  )
