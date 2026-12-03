import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const appsPermissionsScopesListHandler = new Hono().get(
  '/apps.permissions.scopes.list',
  sValidator('query', v.object({ token: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
