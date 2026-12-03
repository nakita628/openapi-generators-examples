import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usergroupsDisableHandler = new Hono().post(
  '/usergroups.disable',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      include_count: z
        .stringbool()
        .meta({ description: 'Include the number of users in the User Group.' })
        .exactOptional(),
      usergroup: z.string().meta({ description: 'The encoded ID of the User Group to disable.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
