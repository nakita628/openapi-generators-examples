import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const appsPermissionsRequestHandler = new Hono().get(
  '/apps.permissions.request',
  sValidator('query', v.object({ token: v.string(), scopes: v.string(), trigger_id: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
