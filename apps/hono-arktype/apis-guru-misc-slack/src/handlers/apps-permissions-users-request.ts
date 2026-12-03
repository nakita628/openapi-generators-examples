import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const appsPermissionsUsersRequestHandler = new Hono().get(
  '/apps.permissions.users.request',
  sValidator(
    'query',
    type({ token: 'string', scopes: 'string', trigger_id: 'string', user: 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
