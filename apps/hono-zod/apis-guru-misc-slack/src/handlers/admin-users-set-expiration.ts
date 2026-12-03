import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminUsersSetExpirationHandler = new Hono().post(
  '/admin.users.setExpiration',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      expiration_ts: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Timestamp when guest account should be disabled.' }),
      team_id: z.string().meta({ description: 'The ID (`T1234`) of the workspace.' }),
      user_id: z.string().meta({ description: 'The ID of the user to set an expiration for.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
