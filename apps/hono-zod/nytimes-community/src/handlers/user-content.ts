import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const userContentHandler = new Hono()
  .get(
    '/user-content/by-date.json',
    sValidator('query', z.object({ date: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user-content/recent.json', (c) => { throw new Error('Not implemented') })
  .get(
    '/user-content/url.json',
    sValidator('query', z.object({ url: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user-content/user.json',
    sValidator(
      'query',
      z.object({
        userID: z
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
