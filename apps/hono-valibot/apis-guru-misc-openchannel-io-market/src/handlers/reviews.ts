import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const reviewsHandler = new Hono()
  .get(
    '/reviews',
    sValidator(
      'query',
      v.partial(
        v.object({
          query: v.string(),
          sort: v.string(),
          pageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reviews',
    sValidator(
      'query',
      v.object({
        appId: v.string(),
        userId: v.string(),
        userAccountId: v.optional(v.string()),
        headline: v.string(),
        rating: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(500),
        ),
        description: v.string(),
        type: v.optional(v.string()),
        mustOwnApp: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        autoApprove: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        customData: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/reviews/:reviewId', sValidator('param', v.object({ reviewId: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/reviews/:reviewId',
    sValidator('param', v.object({ reviewId: v.string() })),
    sValidator(
      'query',
      v.object({
        userId: v.string(),
        userAccountId: v.string(),
        headline: v.string(),
        rating: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(500),
        ),
        description: v.string(),
        customData: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reviews/:reviewId',
    sValidator('param', v.object({ reviewId: v.string() })),
    sValidator('query', v.object({ userId: v.string(), userAccountId: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/reviews/:reviewId',
    sValidator('param', v.object({ reviewId: v.string() })),
    sValidator(
      'query',
      v.object({
        userId: v.string(),
        userAccountId: v.optional(v.string()),
        headline: v.optional(v.string()),
        rating: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(500),
          ),
        ),
        description: v.optional(v.string()),
        customData: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
