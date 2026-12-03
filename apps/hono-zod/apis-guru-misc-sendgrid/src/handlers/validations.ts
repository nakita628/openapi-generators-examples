import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const validationsHandler = new Hono().post(
  '/validations/email',
  sValidator(
    'json',
    z
      .object({
        email: z.string().meta({ description: 'The email address that you want to validate.' }),
        source: z
          .string()
          .meta({ description: 'A one-word classifier for where this validation originated.' })
          .exactOptional(),
      })
      .meta({ examples: [{ email: 'example@example.com', source: 'signup' }] }),
  ),
  (c) => { throw new Error('Not implemented') },
)
