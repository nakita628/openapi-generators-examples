import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const linkHandler = new Hono().post(
  '/link',
  sValidator(
    'json',
    z
      .object({
        deviceId: z.string(),
        identification: z
          .looseObject({
            email: z.email().meta({ description: 'Email address of the user' }).exactOptional(),
            userId: z
              .string()
              .meta({ description: 'Unique identifier for the user in your database' })
              .exactOptional(),
          })
          .refine((val) => Object.keys(val).length >= 1)
          .meta({ description: 'User identification requires a userId, email or both' }),
      })
      .meta({ description: 'Link web activity to user' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
