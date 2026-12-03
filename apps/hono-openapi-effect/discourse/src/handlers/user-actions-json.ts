import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const userActionsJsonHandler = new Hono().get(
  '/user_actions.json',
  describeRoute({
    summary: 'Get a list of user actions',
    tags: ['Users'],
    operationId: 'listUserActions',
    responses: {
      '200': {
        description: 'response',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    user_actions: Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          excerpt: Schema.String,
                          action_type: Schema.Number.check(Schema.isInt()),
                          created_at: Schema.String,
                          avatar_template: Schema.String,
                          acting_avatar_template: Schema.String,
                          slug: Schema.String,
                          topic_id: Schema.Number.check(Schema.isInt()),
                          target_user_id: Schema.Number.check(Schema.isInt()),
                          target_name: Schema.NullOr(Schema.String),
                          target_username: Schema.String,
                          post_number: Schema.Number.check(Schema.isInt()),
                          post_id: Schema.NullOr(Schema.String),
                          username: Schema.String,
                          name: Schema.NullOr(Schema.String),
                          user_id: Schema.Number.check(Schema.isInt()),
                          acting_username: Schema.String,
                          acting_name: Schema.NullOr(Schema.String),
                          acting_user_id: Schema.Number.check(Schema.isInt()),
                          title: Schema.String,
                          deleted: Schema.Boolean,
                          hidden: Schema.NullOr(Schema.String),
                          post_type: Schema.NullOr(Schema.String),
                          action_code: Schema.NullOr(Schema.String),
                          category_id: Schema.Number.check(Schema.isInt()),
                          closed: Schema.Boolean,
                          archived: Schema.Boolean,
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'excerpt',
                              'action_type',
                              'created_at',
                              'avatar_template',
                              'acting_avatar_template',
                              'slug',
                              'topic_id',
                              'target_user_id',
                              'target_name',
                              'target_username',
                              'post_number',
                              'post_id',
                              'username',
                              'name',
                              'user_id',
                              'acting_username',
                              'acting_name',
                              'acting_user_id',
                              'title',
                              'deleted',
                              'hidden',
                              'post_type',
                              'action_code',
                              'category_id',
                              'closed',
                              'archived',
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
      },
    },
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
