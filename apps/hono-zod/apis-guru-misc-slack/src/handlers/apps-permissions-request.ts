import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const appsPermissionsRequestHandler = new Hono().get(
  '/apps.permissions.request',
  sValidator('query', z.object({ token: z.string(), scopes: z.string(), trigger_id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
