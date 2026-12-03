import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const registrationHandler = new Hono()
  .get(
    '/registration',
    sValidator('query', z.object({ Code: z.string().meta({ examples: ['HFIHA'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registration',
    sValidator(
      'json',
      z.object({
        Code: z
          .string()
          .meta({ examples: ['OJFOA'] })
          .exactOptional(),
        Secret: z
          .string()
          .meta({ examples: [123456] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
