import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usergroupsUsersListHandler = new Hono().get(
  '/usergroups.users.list',
  sValidator(
    'query',
    z.object({
      token: z.string(),
      include_disabled: z.stringbool().exactOptional(),
      usergroup: z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
