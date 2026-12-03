import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminUsersSessionInvalidateHandler = new Hono().post(
  '/admin.users.session.invalidate',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      session_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      team_id: z.string().meta({ description: 'ID of the team that the session belongs to' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
