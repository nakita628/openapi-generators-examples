import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usersHandler = new Hono().post(
  '/users/connect',
  sValidator(
    'json',
    z
      .object({
        email: z.string().min(1),
        firstName: z.string().min(1),
        lastName: z.string().min(1),
        username: z.string().min(1),
      })
      .meta({ description: '' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
