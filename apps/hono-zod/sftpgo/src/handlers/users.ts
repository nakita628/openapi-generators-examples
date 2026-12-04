import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UserSchema } from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        order: z
          .enum(['ASC', 'DESC'])
          .meta({ examples: ['ASC'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    sValidator(
      'query',
      z.object({
        confidential_data: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:username',
    sValidator('param', z.object({ username: z.string() })),
    sValidator(
      'query',
      z.object({
        confidential_data: z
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
  .put(
    '/users/:username',
    sValidator('param', z.object({ username: z.string() })),
    sValidator(
      'query',
      z.object({
        disconnect: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/users/:username', sValidator('param', z.object({ username: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/users/:username/2fa/disable',
    sValidator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:username/forgot-password',
    sValidator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:username/reset-password',
    sValidator('param', z.object({ username: z.string() })),
    sValidator(
      'json',
      z.object({ code: z.string().exactOptional(), password: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
