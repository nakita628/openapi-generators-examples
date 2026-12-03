import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const searchJsonHandler = new Hono().get(
  '/search.json',
  describeRoute({
    operationId: 'search',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    categories: Schema.Array(Schema.Unknown),
                    grouped_search_result: Schema.StructWithRest(
                      Schema.Struct({
                        can_create_topic: Schema.Boolean,
                        category_ids: Schema.Array(Schema.Unknown),
                        error: Schema.NullOr(Schema.String),
                        group_ids: Schema.Array(Schema.Unknown),
                        more_categories: Schema.NullOr(Schema.String),
                        more_full_page_results: Schema.NullOr(Schema.String),
                        more_posts: Schema.NullOr(Schema.String),
                        more_users: Schema.NullOr(Schema.String),
                        post_ids: Schema.Array(Schema.Unknown),
                        search_log_id: Schema.Number.check(Schema.isInt()),
                        tag_ids: Schema.Array(Schema.Unknown),
                        term: Schema.String,
                        user_ids: Schema.Array(Schema.Unknown),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'can_create_topic',
                            'category_ids',
                            'error',
                            'group_ids',
                            'more_categories',
                            'more_full_page_results',
                            'more_posts',
                            'more_users',
                            'post_ids',
                            'search_log_id',
                            'tag_ids',
                            'term',
                            'user_ids',
                          ].includes(key),
                        ),
                      ),
                    ),
                    groups: Schema.Array(Schema.Unknown),
                    posts: Schema.Array(Schema.Unknown),
                    tags: Schema.Array(Schema.Unknown),
                    users: Schema.Array(Schema.Unknown),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'categories',
                        'grouped_search_result',
                        'groups',
                        'posts',
                        'tags',
                        'users',
                      ].includes(key),
                    ),
                  ),
                ),
              ),
            ),
          },
        },
        description: 'success response',
      },
    },
    summary: 'Search for a term',
    tags: ['Search'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        q: Schema.optionalKey(Schema.String),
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
