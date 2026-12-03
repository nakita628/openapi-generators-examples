import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usersHandler = new Hono()
  .get(
    '/users',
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
  .get('/users/:userId', sValidator('param', z.object({ userId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/users/:userId',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'query',
      z.object({
        type: z.string().exactOptional(),
        email: z.string().exactOptional(),
        username: z.string().exactOptional(),
        name: z.string().exactOptional(),
        customData: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/users/:userId', sValidator('param', z.object({ userId: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/users/:userId',
    sValidator('param', z.object({ userId: z.string() })),
    sValidator(
      'query',
      z.object({
        type: z.string().exactOptional(),
        email: z.string().exactOptional(),
        username: z.string().exactOptional(),
        name: z.string().exactOptional(),
        customData: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
