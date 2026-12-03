import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const authHandler = new Hono()
  .get('/auth', (c) => { throw new Error('Not implemented') })
  .post(
    '/auth',
    sValidator(
      'json',
      z
        .object({
          password: z
            .string()
            .meta({ description: 'Password to be used for login', examples: ['abcdef'] })
            .exactOptional(),
          totp: z
            .int()
            .meta({
              description:
                'Time-based one-time password (TOTP) token, required when 2FA is enabled',
              examples: [123456],
            })
            .exactOptional(),
        })
        .meta({ description: 'Password to be sent to the API' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/auth', (c) => { throw new Error('Not implemented') })
  .delete(
    '/auth/session/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/auth/sessions', (c) => { throw new Error('Not implemented') })
  .get('/auth/totp', (c) => { throw new Error('Not implemented') })
  .get('/auth/app', (c) => { throw new Error('Not implemented') })
