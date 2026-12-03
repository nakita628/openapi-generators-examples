import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const meHandler = new Hono()
  .get('/me', (c) => { throw new Error('Not implemented') })
  .post(
    '/me',
    sValidator(
      'query',
      z.object({
        civility: z.string().exactOptional(),
        firstname: z.string().exactOptional(),
        lastname: z.string().exactOptional(),
        password: z.string().exactOptional(),
        email: z.email().exactOptional(),
        image: z.file().exactOptional(),
        metadata: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.any()),
              )
              .nullable(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
