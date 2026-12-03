import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const viewsPublishHandler = new Hono().get(
  '/views.publish',
  tbValidator(
    'query',
    Type.Object({
      user_id: Type.String(),
      view: Type.String(),
      hash: Type.Optional(Type.String()),
    }),
  ),
  tbValidator('header', Type.Object({ token: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
