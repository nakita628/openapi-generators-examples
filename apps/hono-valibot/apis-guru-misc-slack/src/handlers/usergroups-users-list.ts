import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const usergroupsUsersListHandler = new Hono().get(
  '/usergroups.users.list',
  sValidator(
    'query',
    v.object({
      token: v.string(),
      include_disabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      usergroup: v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
