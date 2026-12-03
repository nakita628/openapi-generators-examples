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
      Schema.StructWithRest(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The ID of the post to perform the action on',
          }),
          post_action_type_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The ID of the post action type (e.g., 2 for like)',
          }),
          flag_topic: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether to flag the entire topic' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['id', 'post_action_type_id', 'flag_topic'].includes(key),
          ),
        ),
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
