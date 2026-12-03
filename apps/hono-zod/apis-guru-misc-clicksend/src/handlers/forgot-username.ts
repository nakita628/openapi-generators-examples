import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const forgotUsernameHandler = new Hono().put(
  '/forgot-username',
  sValidator(
    'json',
    z
      .object({
        country: z
          .string()
          .meta({
            description:
              'Your country. Used to format phone number. This is required if phone_number is not in international-format.',
          })
          .exactOptional(),
        email: z
          .string()
          .meta({ description: 'Your email. This is required if phone_number is not present.' })
          .exactOptional(),
        phone_number: z
          .number()
          .meta({ description: 'Your phone number. This is required if email is not present.' })
          .exactOptional(),
      })
      .meta({ examples: [{ country: 'US', phone_number: '3108147982' }] }),
  ),
  (c) => { throw new Error('Not implemented') },
)
