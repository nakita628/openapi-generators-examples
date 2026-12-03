import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const userActionsJsonHandler = new Hono().get(
  '/user_actions.json',
  describeRoute({
    operationId: 'listUserActions',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    user_actions: Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          acting_avatar_template: Schema.String,
                          acting_name: Schema.NullOr(Schema.String),
                          acting_user_id: Schema.Number.check(Schema.isInt()),
                          acting_username: Schema.String,
                          action_code: Schema.NullOr(Schema.String),
                          action_type: Schema.Number.check(Schema.isInt()),
                          archived: Schema.Boolean,
                          avatar_template: Schema.String,
                          category_id: Schema.Number.check(Schema.isInt()),
                          closed: Schema.Boolean,
                          created_at: Schema.String,
                          deleted: Schema.Boolean,
                          excerpt: Schema.String,
                          hidden: Schema.NullOr(Schema.String),
                          name: Schema.NullOr(Schema.String),
                          post_id: Schema.NullOr(Schema.String),
                          post_number: Schema.Number.check(Schema.isInt()),
                          post_type: Schema.NullOr(Schema.String),
                          slug: Schema.String,
                          target_name: Schema.NullOr(Schema.String),
                          target_user_id: Schema.Number.check(Schema.isInt()),
                          target_username: Schema.String,
                          title: Schema.String,
                          topic_id: Schema.Number.check(Schema.isInt()),
                          user_id: Schema.Number.check(Schema.isInt()),
                          username: Schema.String,
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'acting_avatar_template',
                              'acting_name',
                              'acting_user_id',
                              'acting_username',
                              'action_code',
                              'action_type',
                              'archived',
                              'avatar_template',
                              'category_id',
                              'closed',
                              'created_at',
                              'deleted',
                              'excerpt',
                              'hidden',
                              'name',
                              'post_id',
                              'post_number',
                              'post_type',
                              'slug',
                              'target_name',
                              'target_user_id',
                              'target_username',
                              'title',
                              'topic_id',
                              'user_id',
                              'username',
                            ].includes(key),
                          ),
                        ),
                      ),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['user_actions'].includes(key)),
                  ),
                ),
              ),
            ),
          },
        },
        description: 'response',
      },
    },
    summary: 'Get a list of user actions',
    tags: ['Users'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
        username: Schema.String,
        filter: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
