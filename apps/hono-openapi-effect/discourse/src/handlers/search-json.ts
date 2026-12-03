import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const searchJsonHandler = new Hono().get(
  '/search.json',
  describeRoute({
    summary: 'Search for a term',
    tags: ['Search'],
    operationId: 'search',
    responses: {
      '200': {
        description: 'success response',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.StructWithRest(
                  Schema.Struct({
                    posts: Schema.Array(Schema.Unknown),
                    users: Schema.Array(Schema.Unknown),
                    categories: Schema.Array(Schema.Unknown),
                    tags: Schema.Array(
                      Schema.Struct({
                        id: Schema.Number.check(Schema.isInt()),
                        name: Schema.String,
                        slug: Schema.String,
                      }),
                    ),
                    groups: Schema.Array(Schema.Unknown),
                    grouped_search_result: Schema.StructWithRest(
                      Schema.Struct({
                        more_posts: Schema.NullOr(Schema.String),
                        more_users: Schema.NullOr(Schema.String),
                        more_categories: Schema.NullOr(Schema.String),
                        term: Schema.String,
                        search_log_id: Schema.Number.check(Schema.isInt()),
                        more_full_page_results: Schema.NullOr(Schema.String),
                        can_create_topic: Schema.Boolean,
                        error: Schema.NullOr(Schema.String),
                        extra: Schema.optionalKey(
                          Schema.Struct({
                            categories: Schema.optionalKey(
                              Schema.NullOr(Schema.Array(Schema.Unknown)),
                            ),
                          }),
                        ),
                        post_ids: Schema.Array(Schema.Unknown),
                        user_ids: Schema.Array(Schema.Unknown),
                        category_ids: Schema.Array(Schema.Unknown),
                        tag_ids: Schema.Array(Schema.Unknown),
                        group_ids: Schema.Array(Schema.Unknown),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'more_posts',
                            'more_users',
                            'more_categories',
                            'term',
                            'search_log_id',
                            'more_full_page_results',
                            'can_create_topic',
                            'error',
                            'extra',
                            'post_ids',
                            'user_ids',
                            'category_ids',
                            'tag_ids',
                            'group_ids',
                          ].includes(key),
                        ),
                      ),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'posts',
                        'users',
                        'categories',
                        'tags',
                        'groups',
                        'grouped_search_result',
                      ].includes(key),
                    ),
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
