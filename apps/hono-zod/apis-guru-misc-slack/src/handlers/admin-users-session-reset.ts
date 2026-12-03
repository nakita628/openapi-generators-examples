import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminUsersSessionResetHandler = new Hono().post(
  '/admin.users.session.reset',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      mobile_only: z
        .stringbool()
        .meta({ description: 'Only expire mobile sessions (default: false)' })
        .exactOptional(),
      user_id: z.string().meta({ description: 'The ID of the user to wipe sessions for' }),
      web_only: z
        .stringbool()
        .meta({ description: 'Only expire web sessions (default: false)' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
