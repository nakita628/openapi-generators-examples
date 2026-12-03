import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usergroupsUsersUpdateHandler = new Hono().post(
  '/usergroups.users.update',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      include_count: z
        .stringbool()
        .meta({ description: 'Include the number of users in the User Group.' })
        .exactOptional(),
      usergroup: z.string().meta({ description: 'The encoded ID of the User Group to update.' }),
      users: z
        .string()
        .meta({
          description:
            'A comma separated string of encoded user IDs that represent the entire list of users for the User Group.',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
