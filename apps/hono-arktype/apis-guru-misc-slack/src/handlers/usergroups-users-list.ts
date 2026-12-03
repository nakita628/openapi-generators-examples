import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const usergroupsUsersListHandler = new Hono().get(
  '/usergroups.users.list',
  sValidator(
    'query',
    type({
      token: 'string',
      'include_disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      usergroup: 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
