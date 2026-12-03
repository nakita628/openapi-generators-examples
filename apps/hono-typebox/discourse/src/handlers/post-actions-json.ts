import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const postActionsJsonHandler = new Hono().post(
  '/post_actions.json',
  tbValidator('header', Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
  tbValidator(
    'json',
    Type.Object(
      {
        id: Type.Integer({ description: 'The ID of the post to perform the action on' }),
        post_action_type_id: Type.Integer({
          description: 'The ID of the post action type (e.g., 2 for like)',
        }),
        flag_topic: Type.Optional(
          Type.Boolean({ description: 'Whether to flag the entire topic' }),
        ),
      },
      { additionalProperties: false },
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
