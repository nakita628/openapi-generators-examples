import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const viewsUpdateHandler = new Hono().get(
  '/views.update',
  tbValidator(
    'query',
    Type.Object({
      view_id: Type.Optional(Type.String()),
      external_id: Type.Optional(Type.String()),
      view: Type.Optional(Type.String()),
      hash: Type.Optional(Type.String()),
    }),
  ),
  tbValidator('header', Type.Object({ token: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
