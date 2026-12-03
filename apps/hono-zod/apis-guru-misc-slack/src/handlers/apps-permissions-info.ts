import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const appsPermissionsInfoHandler = new Hono().get(
  '/apps.permissions.info',
  sValidator('query', z.object({ token: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
