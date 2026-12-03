import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const ecosystemsHandler = new Hono()
  .get(
    '/ecosystems/:ecosystem_id',
    sValidator('param', v.object({ ecosystem_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/categories',
    sValidator('param', v.object({ ecosystem_id: v.string() })),
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.nullable(v.string())),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/categories/:id',
    sValidator('param', v.object({ ecosystem_id: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/categories/:id/listings',
    sValidator('param', v.object({ ecosystem_id: v.string(), id: v.string() })),
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.nullable(v.string())),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/collections',
    sValidator('param', v.object({ ecosystem_id: v.string() })),
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.nullable(v.string())),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/collections/:id',
    sValidator('param', v.object({ ecosystem_id: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/collections/:id/listings',
    sValidator('param', v.object({ ecosystem_id: v.string(), id: v.string() })),
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.nullable(v.string())),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/listings',
    sValidator('param', v.object({ ecosystem_id: v.string() })),
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.nullable(v.string())),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
        external_id: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/listings/:id',
    sValidator('param', v.object({ ecosystem_id: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/products',
    sValidator('param', v.object({ ecosystem_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/products/:id',
    sValidator('param', v.object({ ecosystem_id: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ecosystems/:ecosystem_id/products/:id/listings',
    sValidator('param', v.object({ ecosystem_id: v.string(), id: v.string() })),
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.nullable(v.string())),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
