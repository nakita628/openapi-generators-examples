import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const appsPermissionsScopesListHandler = new Hono().get(
  '/apps.permissions.scopes.list',
  sValidator('query', type({ token: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
