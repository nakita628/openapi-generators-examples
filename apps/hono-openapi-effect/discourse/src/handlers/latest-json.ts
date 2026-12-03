import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const latestJsonHandler = new Hono().get(
  '/latest.json',
  describeRoute({
    summary: 'Get the latest topics',
    tags: ['Topics'],
    operationId: 'listLatestTopics',
    responses: {
      '200': {
        description: 'topic updated',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  users: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        username: Schema.optionalKey(Schema.String),
                        name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        avatar_template: Schema.optionalKey(Schema.String),
                      }),
                    ),
                  ),
                  primary_groups: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                  topic_list: Schema.optionalKey(
                    Schema.Struct({
                      can_create_topic: Schema.optionalKey(Schema.Boolean),
                      draft: Schema.optionalKey(Schema.NullOr(Schema.String)),
                      draft_key: Schema.optionalKey(Schema.String),
                      draft_sequence: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      topics: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            title: Schema.optionalKey(Schema.String),
                            fancy_title: Schema.optionalKey(Schema.String),
                            slug: Schema.optionalKey(Schema.String),
                            posts_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            reply_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            highest_post_number: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()),
                            ),
                            image_url: Schema.optionalKey(Schema.String),
                            created_at: Schema.optionalKey(Schema.String),
                            last_posted_at: Schema.optionalKey(Schema.String),
                            bumped: Schema.optionalKey(Schema.Boolean),
                            bumped_at: Schema.optionalKey(Schema.String),
                            archetype: Schema.optionalKey(Schema.String),
                            unseen: Schema.optionalKey(Schema.Boolean),
                            last_read_post_number: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()),
                            ),
                            unread_posts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            pinned: Schema.optionalKey(Schema.Boolean),
                            unpinned: Schema.optionalKey(Schema.NullOr(Schema.String)),
                            visible: Schema.optionalKey(Schema.Boolean),
                            closed: Schema.optionalKey(Schema.Boolean),
                            archived: Schema.optionalKey(Schema.Boolean),
                            notification_level: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()),
                            ),
                            bookmarked: Schema.optionalKey(Schema.Boolean),
                            liked: Schema.optionalKey(Schema.Boolean),
                            views: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            like_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            has_summary: Schema.optionalKey(Schema.Boolean),
                            last_poster_username: Schema.optionalKey(Schema.String),
                            category_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            op_like_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            pinned_globally: Schema.optionalKey(Schema.Boolean),
                            featured_link: Schema.optionalKey(Schema.NullOr(Schema.String)),
                            posters: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  extras: Schema.optionalKey(Schema.String),
                                  description: Schema.optionalKey(Schema.String),
                                  user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                                  primary_group_id: Schema.optionalKey(
                                    Schema.NullOr(Schema.Number.check(Schema.isInt())),
                                  ),
                                }),
                              ),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ),
                }),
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
        order: Schema.optionalKey(Schema.String),
        ascending: Schema.optionalKey(Schema.String),
        per_page: Schema.optionalKey(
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
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
