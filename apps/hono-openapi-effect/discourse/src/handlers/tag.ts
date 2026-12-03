import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const tagHandler = new Hono().get(
  '/tag/:name.json',
  describeRoute({
    summary: 'Get a specific tag',
    tags: ['Tags'],
    operationId: 'getTag',
    responses: {
      '200': {
        description: 'notifications',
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
                      tags: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            name: Schema.optionalKey(Schema.String),
                            topic_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            staff: Schema.optionalKey(Schema.Boolean),
                          }),
                        ),
                      ),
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
                            image_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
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
                            tags: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                            views: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            like_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            has_summary: Schema.optionalKey(Schema.Boolean),
                            last_poster_username: Schema.optionalKey(Schema.String),
                            category_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
