import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const masterDataHandler = new Hono()
  .get(
    '/masterData/areaOfLaw',
    sValidator(
      'query',
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/areaOfLaw/:areaOfLawId',
    sValidator('param', v.object({ areaOfLawId: v.pipe(v.string(), v.codePoints(18)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/attorneyRepresentationType',
    sValidator(
      'query',
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/attorneyRepresentationType/:attorneyRepresentationTypeId',
    sValidator(
      'param',
      v.object({ attorneyRepresentationTypeId: v.pipe(v.string(), v.codePoints(18)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/attorneyType',
    sValidator(
      'query',
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/attorneyType/:attorneyTypeId',
    sValidator('param', v.object({ attorneyTypeId: v.pipe(v.string(), v.codePoints(18)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseClass',
    sValidator(
      'query',
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseClass/:caseClassId',
    sValidator('param', v.object({ caseClassId: v.pipe(v.string(), v.codePoints(18)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseRelationshipType',
    sValidator(
      'query',
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseRelationshipType/:caseRelationshipTypeId',
    sValidator('param', v.object({ caseRelationshipTypeId: v.pipe(v.string(), v.codePoints(18)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseStatus',
    sValidator(
      'query',
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseStatus/:caseStatusId',
    sValidator('param', v.object({ caseStatusId: v.pipe(v.string(), v.codePoints(18)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseStatusGroup',
    sValidator(
      'query',
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseStatusGroup/:caseStatusGroupId',
    sValidator('param', v.object({ caseStatusGroupId: v.pipe(v.string(), v.codePoints(18)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseType',
    sValidator(
      'query',
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseType/:caseTypeId',
    sValidator('param', v.object({ caseTypeId: v.pipe(v.string(), v.codePoints(18)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseTypeGroup',
    sValidator(
      'query',
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseTypeGroup/:caseTypeGroupId',
    sValidator('param', v.object({ caseTypeGroupId: v.pipe(v.string(), v.codePoints(18)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/causeOfAction',
    sValidator(
      'query',
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/causeOfAction/:causeOfActionId',
    sValidator('param', v.object({ causeOfActionId: v.pipe(v.string(), v.codePoints(18)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/causeOfActionAdditionalData',
    sValidator(
      'query',
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/causeOfActionAdditionalData/:causeOfActionAdditionalDataId',
    sValidator(
      'param',
      v.object({ causeOfActionAdditionalDataId: v.pipe(v.string(), v.codePoints(18)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/causeOfActionGroup',
    sValidator(
      'query',
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/causeOfActionGroup/:causeOfActionGroupId',
    sValidator('param', v.object({ causeOfActionGroupId: v.pipe(v.string(), v.codePoints(18)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/charge',
    sValidator(
      'query',
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/charge/:chargeId',
    sValidator('param', v.object({ chargeId: v.pipe(v.string(), v.codePoints(18)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/chargeAdditionalData',
    sValidator(
      'query',
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/chargeAdditionalData/:chargeAdditionalDataId',
    sValidator('param', v.object({ chargeAdditionalDataId: v.pipe(v.string(), v.codePoints(18)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/chargeDegree',
    sValidator(
      'query',
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/chargeDegree/:chargeDegreeId',
    sValidator('param', v.object({ chargeDegreeId: v.pipe(v.string(), v.codePoints(18)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/chargeGroup',
    sValidator(
      'query',
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/chargeGroup/:chargeGroupId',
    sValidator('param', v.object({ chargeGroupId: v.pipe(v.string(), v.codePoints(18)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/chargeSeverity',
    sValidator(
      'query',
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/chargeSeverity/:chargeSeverityId',
    sValidator('param', v.object({ chargeSeverityId: v.pipe(v.string(), v.codePoints(18)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/court',
    sValidator(
      'query',
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/court/:courtId',
    sValidator('param', v.object({ courtId: v.pipe(v.string(), v.codePoints(18)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/court/:courtId/appealCourts',
    sValidator('param', v.object({ courtId: v.pipe(v.string(), v.codePoints(18)) })),
    sValidator(
      'query',
      v.object({
        pageNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/court/:courtId/courtLocations',
    sValidator('param', v.object({ courtId: v.pipe(v.string(), v.codePoints(18)) })),
    sValidator(
      'query',
      v.object({
        pageNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/court/:courtId/jurisdictionGeo',
    sValidator('param', v.object({ courtId: v.pipe(v.string(), v.codePoints(18)) })),
    sValidator(
      'query',
      v.object({
        pageNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('state'), 'state'), v.metadata({ examples: ['state'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/courtLocation',
    sValidator(
      'query',
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/courtLocation/:courtLocationId',
    sValidator('param', v.object({ courtLocationId: v.pipe(v.string(), v.codePoints(18)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/courtLocation/:courtLocationId/courts',
    sValidator('param', v.object({ courtLocationId: v.pipe(v.string(), v.codePoints(18)) })),
    sValidator(
      'query',
      v.object({
        pageNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/courtServiceStatus',
    sValidator(
      'query',
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/courtServiceStatus/:courtServiceStatusId',
    sValidator('param', v.object({ courtServiceStatusId: v.pipe(v.string(), v.codePoints(18)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/courtSystem',
    sValidator(
      'query',
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/courtSystem/:courtSystemId',
    sValidator('param', v.object({ courtSystemId: v.pipe(v.string(), v.codePoints(18)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/courtType',
    sValidator(
      'query',
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/courtType/:courtTypeId',
    sValidator('param', v.object({ courtTypeId: v.pipe(v.string(), v.codePoints(18)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/judgeType',
    sValidator(
      'query',
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/judgeType/:judgeTypeId',
    sValidator('param', v.object({ judgeTypeId: v.pipe(v.string(), v.codePoints(18)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/jurisdictionGeo',
    sValidator(
      'query',
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('state'), 'state'), v.metadata({ examples: ['state'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/jurisdictionGeo/:jurisdictionGeoId',
    sValidator('param', v.object({ jurisdictionGeoId: v.pipe(v.string(), v.codePoints(18)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/jurisdictionGeo/:jurisdictionGeoId/courts',
    sValidator('param', v.object({ jurisdictionGeoId: v.pipe(v.string(), v.codePoints(18)) })),
    sValidator(
      'query',
      v.object({
        pageNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/partyRole',
    sValidator(
      'query',
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/partyRole/:partyRoleId',
    sValidator('param', v.object({ partyRoleId: v.pipe(v.string(), v.codePoints(18)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/partyRoleGroup',
    sValidator(
      'query',
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/partyRoleGroup/:partyRoleGroupId',
    sValidator('param', v.object({ partyRoleGroupId: v.pipe(v.string(), v.codePoints(18)) })),
    (c) => { throw new Error('Not implemented') },
  )
