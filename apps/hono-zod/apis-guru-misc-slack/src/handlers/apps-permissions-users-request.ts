import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const appsPermissionsUsersRequestHandler = new Hono().get(
  '/apps.permissions.users.request',
  sValidator(
    'query',
    z.object({ token: z.string(), scopes: z.string(), trigger_id: z.string(), user: z.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
