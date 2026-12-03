import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const postActionsJsonHandler = new Hono().post(
  '/post_actions.json',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
    ),
  ),
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        flag_topic: Schema.optionalKey(Schema.Boolean),
        id: Schema.Number.check(Schema.isInt()),
        post_action_type_id: Schema.Number.check(Schema.isInt()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
