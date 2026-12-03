import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const bucketsHandler = new Hono()
  .get(
    '/buckets',
    sValidator(
      'query',
      v.partial(
        v.object({
          _limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          _token: v.string(),
          _since: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _to: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _before: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          id: v.string(),
          last_modified: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'if-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
          'if-none-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/monitor/collections/changes/records',
    sValidator(
      'query',
      v.partial(
        v.object({
          _limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          _token: v.string(),
          _since: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _to: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _before: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          id: v.string(),
          last_modified: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'if-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
          'if-none-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bid/collections/:cid/changeset',
    sValidator('param', v.object({ bid: v.string(), cid: v.string() })),
    sValidator(
      'query',
      v.object({
        _since: v.optional(v.pipe(v.string(), v.regex(/^"([0-9]+?)"$/))),
        _expected: v.string(),
        _limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        bucket: v.optional(v.string()),
        collection: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucket_id/collections',
    sValidator('param', v.object({ bucket_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          _limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          _token: v.string(),
          _since: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _to: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _before: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          id: v.string(),
          last_modified: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'if-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
          'if-none-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucket_id/collections/:collection_id/records',
    sValidator('param', v.object({ bucket_id: v.string(), collection_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          _limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          _token: v.string(),
          _since: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _to: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _before: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          id: v.string(),
          last_modified: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'if-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
          'if-none-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucket_id/collections/:collection_id/records/:id',
    sValidator(
      'param',
      v.object({ bucket_id: v.string(), collection_id: v.string(), id: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          _fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'if-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
          'if-none-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/buckets/:bucket_id/collections/:collection_id/records/:id/attachment',
    sValidator(
      'param',
      v.object({ bucket_id: v.string(), collection_id: v.string(), id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/buckets/:bucket_id/collections/:collection_id/records/:id/attachment',
    sValidator(
      'param',
      v.object({ bucket_id: v.string(), collection_id: v.string(), id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucket_id/collections/:id',
    sValidator('param', v.object({ bucket_id: v.string(), id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          _fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'if-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
          'if-none-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucket_id/groups',
    sValidator('param', v.object({ bucket_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          _limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _sort: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          _token: v.string(),
          _since: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _to: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _before: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          id: v.string(),
          last_modified: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 9223372036854776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(9223372036854776000),
          ),
          _fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'if-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
          'if-none-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:bucket_id/groups/:id',
    sValidator('param', v.object({ bucket_id: v.string(), id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          _fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'if-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
          'if-none-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/buckets/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          _fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'if-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
          'if-none-match': v.pipe(v.string(), v.regex(/^"([0-9]+?)"$|\*/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
