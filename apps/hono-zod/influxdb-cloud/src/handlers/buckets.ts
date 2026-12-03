import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
        after: z.string().exactOptional(),
        org: z.string().exactOptional(),
        orgID: z.string().exactOptional(),
        name: z.string().exactOptional(),
        id: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/buckets',
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    sValidator('json', PostBucketRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucketID',
    sValidator('param', z.object({ bucketID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/buckets/:bucketID',
    sValidator('param', z.object({ bucketID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/buckets/:bucketID',
    sValidator('param', z.object({ bucketID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    sValidator('json', PatchBucketRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucketID/labels',
    sValidator('param', z.object({ bucketID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/buckets/:bucketID/labels',
    sValidator('param', z.object({ bucketID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    sValidator('json', LabelMappingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/buckets/:bucketID/labels/:labelID',
    sValidator('param', z.object({ bucketID: z.string(), labelID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucketID/members',
    sValidator('param', z.object({ bucketID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/buckets/:bucketID/members',
    sValidator('param', z.object({ bucketID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    sValidator('json', AddResourceMemberRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/buckets/:bucketID/members/:userID',
    sValidator('param', z.object({ userID: z.string(), bucketID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucketID/owners',
    sValidator('param', z.object({ bucketID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/buckets/:bucketID/owners',
    sValidator('param', z.object({ bucketID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    sValidator('json', AddResourceMemberRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/buckets/:bucketID/owners/:userID',
    sValidator('param', z.object({ userID: z.string(), bucketID: z.string() })),
    sValidator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucketID/schema/measurements',
    sValidator('param', z.object({ bucketID: z.string() })),
    sValidator(
      'query',
      z.object({
        org: z.string().exactOptional(),
        orgID: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/buckets/:bucketID/schema/measurements',
    sValidator('param', z.object({ bucketID: z.string() })),
    sValidator(
      'query',
      z.object({ org: z.string().exactOptional(), orgID: z.string().exactOptional() }),
    ),
    sValidator('json', MeasurementSchemaCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucketID/schema/measurements/:measurementID',
    sValidator('param', z.object({ bucketID: z.string(), measurementID: z.string() })),
    sValidator(
      'query',
      z.object({ org: z.string().exactOptional(), orgID: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/buckets/:bucketID/schema/measurements/:measurementID',
    sValidator('param', z.object({ bucketID: z.string(), measurementID: z.string() })),
    sValidator(
      'query',
      z.object({ org: z.string().exactOptional(), orgID: z.string().exactOptional() }),
    ),
    sValidator('json', MeasurementSchemaUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
