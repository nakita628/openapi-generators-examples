import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const reviewsHandler = new Hono()
  .get(
    '/reviews',
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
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
  .post(
    '/reviews',
    sValidator(
      'query',
      z.object({
        appId: z.string(),
        userId: z.string(),
        userAccountId: z.string().exactOptional(),
        headline: z.string(),
        rating: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(500),
        ),
        description: z.string(),
        type: z.string().exactOptional(),
        mustOwnApp: z.stringbool().exactOptional(),
        autoApprove: z.stringbool().exactOptional(),
        customData: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/reviews/:reviewId', sValidator('param', z.object({ reviewId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/reviews/:reviewId',
    sValidator('param', z.object({ reviewId: z.string() })),
    sValidator(
      'query',
      z.object({
        userId: z.string(),
        userAccountId: z.string(),
        headline: z.string(),
        rating: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(500),
        ),
        description: z.string(),
        customData: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/reviews/:reviewId',
    sValidator('param', z.object({ reviewId: z.string() })),
    sValidator(
      'query',
      z.object({ userId: z.string(), userAccountId: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/reviews/:reviewId',
    sValidator('param', z.object({ reviewId: z.string() })),
    sValidator(
      'query',
      z.object({
        userId: z.string(),
        userAccountId: z.string().exactOptional(),
        headline: z.string().exactOptional(),
        rating: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(500),
          )
          .exactOptional(),
        description: z.string().exactOptional(),
        customData: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
