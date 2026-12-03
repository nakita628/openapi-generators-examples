import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const directoryItemsJsonHandler = new Hono().get(
  '/directory_items.json',
  describeRoute({
    summary: 'Get a public list of users',
    tags: ['Users'],
    operationId: 'listUsersPublic',
    responses: {
      '200': {
        description: 'directory items response',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    directory_items: Schema.Array(
                      Schema.StructWithRest(
                        Schema.Struct({
                          id: Schema.Number.check(Schema.isInt()),
                          likes_received: Schema.Number.check(Schema.isInt()),
                          likes_given: Schema.Number.check(Schema.isInt()),
                          topics_entered: Schema.Number.check(Schema.isInt()),
                          topic_count: Schema.Number.check(Schema.isInt()),
                          post_count: Schema.Number.check(Schema.isInt()),
                          posts_read: Schema.Number.check(Schema.isInt()),
                          days_visited: Schema.Number.check(Schema.isInt()),
                          user: Schema.StructWithRest(
                            Schema.Struct({
                              id: Schema.Number.check(Schema.isInt()),
                              username: Schema.String,
                              name: Schema.NullOr(Schema.String),
                              avatar_template: Schema.String,
                              title: Schema.NullOr(Schema.String),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['id', 'username', 'name', 'avatar_template', 'title'].includes(
                                  key,
                                ),
                              ),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'id',
                              'likes_received',
                              'likes_given',
                              'topics_entered',
                              'topic_count',
                              'post_count',
                              'posts_read',
                              'days_visited',
                              'user',
                            ].includes(key),
                          ),
                        ),
                      ),
                    ),
                    meta: Schema.StructWithRest(
                      Schema.Struct({
                        last_updated_at: Schema.NullOr(Schema.String),
                        total_rows_directory_items: Schema.Number.check(Schema.isInt()),
                        load_more_directory_items: Schema.String,
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'last_updated_at',
                            'total_rows_directory_items',
                            'load_more_directory_items',
                          ].includes(key),
                        ),
                      ),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['directory_items', 'meta'].includes(key)),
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
        period: Schema.Literals(['daily', 'weekly', 'monthly', 'quarterly', 'yearly', 'all']),
        order: Schema.Literals([
          'likes_received',
          'likes_given',
          'topic_count',
          'post_count',
          'topics_entered',
          'posts_read',
          'days_visited',
        ]),
        asc: Schema.optionalKey(Schema.Literal('true')),
        page: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
