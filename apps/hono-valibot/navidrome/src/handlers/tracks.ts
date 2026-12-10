import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const tracksHandler = new Hono()
  .get(
    '/tracks',
    sValidator(
      'query',
      v.object({
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 2000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(2000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        sort: v.optional(v.pipe(v.string(), v.maxCodePoints(512))),
        seed: v.optional(v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]{1,64}$/))),
        ids: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', maxItems: 200, items: { type: 'string', maxLength: 64 } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.maxCodePoints(64))),
            v.maxLength(200),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', maxItems: 32, items: { type: 'string', maxLength: 64 } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.maxCodePoints(64))),
            v.maxLength(32),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tracks/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.maxCodePoints(64)) })),
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', maxItems: 32, items: { type: 'string', maxLength: 64 } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.maxCodePoints(64))),
            v.maxLength(32),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
