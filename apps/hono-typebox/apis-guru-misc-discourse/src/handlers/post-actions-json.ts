import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const postActionsJsonHandler = new Hono().post(
  '/post_actions.json',
  tbValidator('header', Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
  tbValidator(
    'json',
    Type.Object({
      flag_topic: Type.Optional(Type.Boolean()),
      id: Type.Integer(),
      post_action_type_id: Type.Integer(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
