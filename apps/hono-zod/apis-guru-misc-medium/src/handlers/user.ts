import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const userHandler = new Hono()
  .get(
    '/user/id_for/:username',
    sValidator('param', z.object({ username: z.string().meta({ examples: ['nishu-jain'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:user_id',
    sValidator('param', z.object({ user_id: z.string().meta({ examples: ['1985b61817c3'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:user_id/articles',
    sValidator('param', z.object({ user_id: z.string().meta({ examples: ['1985b61817c3'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:user_id/followers',
    sValidator('param', z.object({ user_id: z.string().meta({ examples: ['1985b61817c3'] }) })),
    sValidator(
      'query',
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:user_id/following',
    sValidator('param', z.object({ user_id: z.string().meta({ examples: ['14d5c41e0264'] }) })),
    sValidator(
      'query',
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:user_id/interests',
    sValidator('param', z.object({ user_id: z.string().meta({ examples: ['1985b61817c3'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:user_id/lists',
    sValidator('param', z.object({ user_id: z.string().meta({ examples: ['5142451174a3'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:user_id/publications',
    sValidator('param', z.object({ user_id: z.string().meta({ examples: ['14d5c41e0264'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:user_id/top_articles',
    sValidator('param', z.object({ user_id: z.string().meta({ examples: ['1985b61817c3'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
