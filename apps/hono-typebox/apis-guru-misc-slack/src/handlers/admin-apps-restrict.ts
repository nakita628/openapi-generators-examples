import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const adminAppsRestrictHandler = new Hono().post(
  '/admin.apps.restrict',
  tbValidator('header', Type.Object({ token: Type.String() })),
  tbValidator(
    'form',
    Type.Object({
      app_id: Type.Optional(Type.String({ description: 'The id of the app to restrict.' })),
      request_id: Type.Optional(Type.String({ description: 'The id of the request to restrict.' })),
      team_id: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
