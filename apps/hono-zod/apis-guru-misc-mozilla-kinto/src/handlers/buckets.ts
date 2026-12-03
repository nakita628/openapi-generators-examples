import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const bucketsHandler = new Hono()
  .get(
    '/buckets',
    sValidator(
      'query',
      z.object({
        _limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        _token: z.string().exactOptional(),
        _since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        id: z.string().exactOptional(),
        last_modified: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'if-match': z
          .string()
          .regex(/^"([0-9]+?)"$|\*/)
          .exactOptional(),
        'if-none-match': z
          .string()
          .regex(/^"([0-9]+?)"$|\*/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/monitor/collections/changes/records',
    sValidator(
      'query',
      z.object({
        _limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        _token: z.string().exactOptional(),
        _since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        id: z.string().exactOptional(),
        last_modified: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'if-match': z
          .string()
          .regex(/^"([0-9]+?)"$|\*/)
          .exactOptional(),
        'if-none-match': z
          .string()
          .regex(/^"([0-9]+?)"$|\*/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bid/collections/:cid/changeset',
    sValidator('param', z.object({ bid: z.string(), cid: z.string() })),
    sValidator(
      'query',
      z.object({
        _since: z
          .string()
          .regex(/^"([0-9]+?)"$/)
          .exactOptional(),
        _expected: z.string(),
        _limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        bucket: z.string().exactOptional(),
        collection: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucket_id/collections',
    sValidator('param', z.object({ bucket_id: z.string() })),
    sValidator(
      'query',
      z.object({
        _limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        _token: z.string().exactOptional(),
        _since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        id: z.string().exactOptional(),
        last_modified: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'if-match': z
          .string()
          .regex(/^"([0-9]+?)"$|\*/)
          .exactOptional(),
        'if-none-match': z
          .string()
          .regex(/^"([0-9]+?)"$|\*/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucket_id/collections/:collection_id/records',
    sValidator('param', z.object({ bucket_id: z.string(), collection_id: z.string() })),
    sValidator(
      'query',
      z.object({
        _limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        _token: z.string().exactOptional(),
        _since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        id: z.string().exactOptional(),
        last_modified: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'if-match': z
          .string()
          .regex(/^"([0-9]+?)"$|\*/)
          .exactOptional(),
        'if-none-match': z
          .string()
          .regex(/^"([0-9]+?)"$|\*/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucket_id/collections/:collection_id/records/:id',
    sValidator(
      'param',
      z.object({ bucket_id: z.string(), collection_id: z.string(), id: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        _fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'if-match': z
          .string()
          .regex(/^"([0-9]+?)"$|\*/)
          .exactOptional(),
        'if-none-match': z
          .string()
          .regex(/^"([0-9]+?)"$|\*/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/buckets/:bucket_id/collections/:collection_id/records/:id/attachment',
    sValidator(
      'param',
      z.object({ bucket_id: z.string(), collection_id: z.string(), id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/buckets/:bucket_id/collections/:collection_id/records/:id/attachment',
    sValidator(
      'param',
      z.object({ bucket_id: z.string(), collection_id: z.string(), id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucket_id/collections/:id',
    sValidator('param', z.object({ bucket_id: z.string(), id: z.string() })),
    sValidator(
      'query',
      z.object({
        _fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'if-match': z
          .string()
          .regex(/^"([0-9]+?)"$|\*/)
          .exactOptional(),
        'if-none-match': z
          .string()
          .regex(/^"([0-9]+?)"$|\*/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucket_id/groups',
    sValidator('param', z.object({ bucket_id: z.string() })),
    sValidator(
      'query',
      z.object({
        _limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        _token: z.string().exactOptional(),
        _since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        id: z.string().exactOptional(),
        last_modified: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(9223372036854776000),
          )
          .exactOptional(),
        _fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'if-match': z
          .string()
          .regex(/^"([0-9]+?)"$|\*/)
          .exactOptional(),
        'if-none-match': z
          .string()
          .regex(/^"([0-9]+?)"$|\*/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucket_id/groups/:id',
    sValidator('param', z.object({ bucket_id: z.string(), id: z.string() })),
    sValidator(
      'query',
      z.object({
        _fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'if-match': z
          .string()
          .regex(/^"([0-9]+?)"$|\*/)
          .exactOptional(),
        'if-none-match': z
          .string()
          .regex(/^"([0-9]+?)"$|\*/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        _fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'if-match': z
          .string()
          .regex(/^"([0-9]+?)"$|\*/)
          .exactOptional(),
        'if-none-match': z
          .string()
          .regex(/^"([0-9]+?)"$|\*/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
