import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const authHandler = new Hono()
  .post(
    '/auth/poll',
    sValidator('json', z.object({ token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/start',
    sValidator(
      'json',
      z.object({
        email: z.string().meta({ description: "The user's email address" }).exactOptional(),
        email_confirmation: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether to email the user a confirmation link' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/auth/validate', (c) => { throw new Error('Not implemented') })
