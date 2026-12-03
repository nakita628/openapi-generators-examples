import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const appsPermissionsRequestHandler = new Hono().get(
  '/apps.permissions.request',
  tbValidator(
    'query',
    Type.Object({ token: Type.String(), scopes: Type.String(), trigger_id: Type.String() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
