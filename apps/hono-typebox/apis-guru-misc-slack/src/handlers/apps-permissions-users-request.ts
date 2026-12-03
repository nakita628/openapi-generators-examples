import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const appsPermissionsUsersRequestHandler = new Hono().get(
  '/apps.permissions.users.request',
  tbValidator(
    'query',
    Type.Object({
      token: Type.String(),
      scopes: Type.String(),
      trigger_id: Type.String(),
      user: Type.String(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
