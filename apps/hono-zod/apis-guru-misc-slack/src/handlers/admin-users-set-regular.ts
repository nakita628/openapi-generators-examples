import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminUsersSetRegularHandler = new Hono().post(
  '/admin.users.setRegular',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      team_id: z.string().meta({ description: 'The ID (`T1234`) of the workspace.' }),
      user_id: z
        .string()
        .meta({ description: 'The ID of the user to designate as a regular user.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
