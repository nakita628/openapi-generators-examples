import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const appsPermissionsScopesListHandler = new Hono().get(
  '/apps.permissions.scopes.list',
  sValidator('query', z.object({ token: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
