import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminUsersRemoveHandler = new Hono().post(
  '/admin.users.remove',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      team_id: z.string().meta({ description: 'The ID (`T1234`) of the workspace.' }),
      user_id: z.string().meta({ description: 'The ID of the user to remove.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
