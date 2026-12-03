import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const appsPermissionsScopesListHandler = new Hono().get(
  '/apps.permissions.scopes.list',
  sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
