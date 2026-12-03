import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const appsPermissionsInfoHandler = new Hono().get(
  '/apps.permissions.info',
  sValidator('query', type({ 'token?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
