import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const forgotPasswordHandler = new Hono()
  .put(
    '/forgot-password',
    sValidator(
      'json',
      z
        .object({ username: z.string().meta({ description: 'Your username.' }) })
        .meta({ examples: [{ username: '0F6pKiiuca' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/forgot-password/verify',
    sValidator(
      'json',
      z
        .object({
          activation_token: z.string().meta({ description: 'Your email activation token.' }),
          password: z.string().meta({ description: 'Your new password.' }),
          subaccount_id: z.number().meta({ description: 'Your subaccount id.' }),
        })
        .meta({
          examples: [
            {
              activation_token: '9C648BAD-EB7F-4E7E-96BC-B433140C4F1F',
              password: '0F6pKiiuca',
              subaccount_id: 54,
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
