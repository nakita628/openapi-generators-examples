import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PasswordSchema } from '../components'

export const profileHandler = new Hono()
  .get(
    '/profile/',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        ordering: z
          .string()
          .meta({ examples: ['-changed'] })
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/profile/change_password/',
    sValidator(
      'json',
      z.object({
        confpassword: z.intersection(
          z.any().meta({ description: 'New user password (confirmation)' }),
          PasswordSchema,
        ),
        current_password: z.intersection(
          z.any().meta({ description: 'Current user password' }),
          PasswordSchema,
        ),
        password: z.intersection(
          z.any().meta({ description: 'New user password' }),
          PasswordSchema,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
