import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  PostBucketRequestSchema,
  PatchBucketRequestSchema,
  AddResourceMemberRequestBodySchema,
  LabelMappingSchema,
  MeasurementSchemaCreateRequestSchema,
  MeasurementSchemaUpdateRequestSchema,
} from '../components'

export const bucketsHandler = new Hono()
  .get(
    '/buckets',
    sValidator(
      'query',
      v.object({
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        limit: v.pipe(
          v.optional(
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
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        after: v.optional(v.string()),
        org: v.optional(v.string()),
        orgID: v.optional(v.string()),
        name: v.optional(v.string()),
        id: v.optional(v.string()),
      }),
    ),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/buckets',
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', PostBucketRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucketID',
    sValidator('param', v.object({ bucketID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/buckets/:bucketID',
    sValidator('param', v.object({ bucketID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/buckets/:bucketID',
    sValidator('param', v.object({ bucketID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', PatchBucketRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucketID/labels',
    sValidator('param', v.object({ bucketID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/buckets/:bucketID/labels',
    sValidator('param', v.object({ bucketID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', LabelMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/buckets/:bucketID/labels/:labelID',
    sValidator('param', v.object({ bucketID: v.string(), labelID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucketID/members',
    sValidator('param', v.object({ bucketID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/buckets/:bucketID/members',
    sValidator('param', v.object({ bucketID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', AddResourceMemberRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/buckets/:bucketID/members/:userID',
    sValidator('param', v.object({ userID: v.string(), bucketID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucketID/owners',
    sValidator('param', v.object({ bucketID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/buckets/:bucketID/owners',
    sValidator('param', v.object({ bucketID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', AddResourceMemberRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/buckets/:bucketID/owners/:userID',
    sValidator('param', v.object({ userID: v.string(), bucketID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucketID/schema/measurements',
    sValidator('param', v.object({ bucketID: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ org: v.string(), orgID: v.string(), name: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/buckets/:bucketID/schema/measurements',
    sValidator('param', v.object({ bucketID: v.string() })),
    sValidator('query', v.partial(v.object({ org: v.string(), orgID: v.string() }))),
    sValidator('json', MeasurementSchemaCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucketID/schema/measurements/:measurementID',
    sValidator('param', v.object({ bucketID: v.string(), measurementID: v.string() })),
    sValidator('query', v.partial(v.object({ org: v.string(), orgID: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/buckets/:bucketID/schema/measurements/:measurementID',
    sValidator('param', v.object({ bucketID: v.string(), measurementID: v.string() })),
    sValidator('query', v.partial(v.object({ org: v.string(), orgID: v.string() }))),
    sValidator('json', MeasurementSchemaUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
