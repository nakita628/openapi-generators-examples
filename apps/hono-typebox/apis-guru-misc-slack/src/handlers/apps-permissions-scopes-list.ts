import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const appsPermissionsScopesListHandler = new Hono().get(
  '/apps.permissions.scopes.list',
  tbValidator('query', Type.Object({ token: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
