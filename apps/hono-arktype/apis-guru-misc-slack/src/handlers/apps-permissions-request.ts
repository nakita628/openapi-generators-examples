import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const appsPermissionsRequestHandler = new Hono().get(
  '/apps.permissions.request',
  sValidator('query', type({ token: 'string', scopes: 'string', trigger_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
