import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usersHandler = new Hono()
  .delete(
    '/users',
    sValidator(
      'json',
      z
        .object({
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
        .meta({ description: 'Delete a user' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/upsert',
    sValidator(
      'json',
      z
        .object({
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
          properties: z
            .record(
              z.string(),
              z.xor([z.string().nullable(), z.boolean(), z.number(), z.array(z.string())]),
            )
            .meta({
              description:
                'The properties being set, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
            })
            .exactOptional(),
        })
        .meta({ description: 'Update properties of a user' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
