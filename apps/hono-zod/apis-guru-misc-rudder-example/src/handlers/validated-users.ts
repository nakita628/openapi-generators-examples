import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const validatedUsersHandler = new Hono()
  .post(
    '/validatedUsers',
    sValidator(
      'json',
      z.object({
        validatedUsers: z
          .array(z.string().meta({ examples: ['John Do'] }))
          .meta({ description: 'list of user to put in validated list' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/validatedUsers/:username',
    sValidator('param', z.object({ username: z.string().meta({ examples: ['JaneDoe'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
