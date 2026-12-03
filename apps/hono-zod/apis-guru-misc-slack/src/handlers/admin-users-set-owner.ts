import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminUsersSetOwnerHandler = new Hono().post(
  '/admin.users.setOwner',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      team_id: z.string().meta({ description: 'The ID (`T1234`) of the workspace.' }),
      user_id: z.string().meta({ description: 'Id of the user to promote to owner.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
