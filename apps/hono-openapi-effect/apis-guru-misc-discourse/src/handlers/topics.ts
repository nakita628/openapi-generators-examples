import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const topicsHandler = new Hono()
  .get(
    '/topics/private-messages-sent/:username.json',
    describeRoute({
      operationId: 'getUserSentPrivateMessages',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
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
                              allowed_user_count: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              archetype: Schema.optionalKey(Schema.String),
                              archived: Schema.optionalKey(Schema.Boolean),
                              bookmarked: Schema.optionalKey(Schema.Boolean),
                              bumped: Schema.optionalKey(Schema.Boolean),
                              bumped_at: Schema.optionalKey(Schema.String),
                              category_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              closed: Schema.optionalKey(Schema.Boolean),
                              created_at: Schema.optionalKey(Schema.String),
                              fancy_title: Schema.optionalKey(Schema.String),
                              featured_link: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              has_summary: Schema.optionalKey(Schema.Boolean),
                              highest_post_number: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              image_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              last_posted_at: Schema.optionalKey(Schema.String),
                              last_poster_username: Schema.optionalKey(Schema.String),
                              last_read_post_number: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              like_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              liked: Schema.optionalKey(Schema.Boolean),
                              notification_level: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              participants: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                              pinned: Schema.optionalKey(Schema.Boolean),
                              pinned_globally: Schema.optionalKey(Schema.Boolean),
                              posters: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    description: Schema.optionalKey(Schema.String),
                                    extras: Schema.optionalKey(Schema.String),
                                    primary_group_id: Schema.optionalKey(
                                      Schema.NullOr(Schema.String),
                                    ),
                                    user_id: Schema.optionalKey(
                                      Schema.Number.check(Schema.isInt()),
                                    ),
                                  }),
                                ),
                              ),
                              posts_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              reply_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              slug: Schema.optionalKey(Schema.String),
                              title: Schema.optionalKey(Schema.String),
                              unpinned: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              unread_posts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              unseen: Schema.optionalKey(Schema.Boolean),
                              views: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              visible: Schema.optionalKey(Schema.Boolean),
                            }),
                          ),
                        ),
                      }),
                    ),
                    users: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          avatar_template: Schema.optionalKey(Schema.String),
                          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                          username: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'private messages',
        },
      },
      summary: 'Get a list of private messages sent for a user',
      tags: ['Private Messages'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/topics/private-messages/:username.json',
    describeRoute({
      operationId: 'listUserPrivateMessages',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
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
                              allowed_user_count: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              archetype: Schema.optionalKey(Schema.String),
                              archived: Schema.optionalKey(Schema.Boolean),
                              bookmarked: Schema.optionalKey(Schema.Boolean),
                              bumped: Schema.optionalKey(Schema.Boolean),
                              bumped_at: Schema.optionalKey(Schema.String),
                              category_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              closed: Schema.optionalKey(Schema.Boolean),
                              created_at: Schema.optionalKey(Schema.String),
                              fancy_title: Schema.optionalKey(Schema.String),
                              featured_link: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              has_summary: Schema.optionalKey(Schema.Boolean),
                              highest_post_number: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              image_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              last_posted_at: Schema.optionalKey(Schema.String),
                              last_poster_username: Schema.optionalKey(Schema.String),
                              last_read_post_number: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              like_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              liked: Schema.optionalKey(Schema.Boolean),
                              notification_level: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()),
                              ),
                              participants: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    description: Schema.optionalKey(Schema.NullOr(Schema.String)),
                                    extras: Schema.optionalKey(Schema.String),
                                    primary_group_id: Schema.optionalKey(
                                      Schema.NullOr(Schema.String),
                                    ),
                                    user_id: Schema.optionalKey(
                                      Schema.Number.check(Schema.isInt()),
                                    ),
                                  }),
                                ),
                              ),
                              pinned: Schema.optionalKey(Schema.Boolean),
                              pinned_globally: Schema.optionalKey(Schema.Boolean),
                              posters: Schema.optionalKey(
                                Schema.Array(
                                  Schema.Struct({
                                    description: Schema.optionalKey(Schema.String),
                                    extras: Schema.optionalKey(Schema.String),
                                    primary_group_id: Schema.optionalKey(
                                      Schema.NullOr(Schema.String),
                                    ),
                                    user_id: Schema.optionalKey(
                                      Schema.Number.check(Schema.isInt()),
                                    ),
                                  }),
                                ),
                              ),
                              posts_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              reply_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              slug: Schema.optionalKey(Schema.String),
                              title: Schema.optionalKey(Schema.String),
                              unpinned: Schema.optionalKey(Schema.NullOr(Schema.String)),
                              unread_posts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              unseen: Schema.optionalKey(Schema.Boolean),
                              views: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                              visible: Schema.optionalKey(Schema.Boolean),
                            }),
                          ),
                        ),
                      }),
                    ),
                    users: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          avatar_template: Schema.optionalKey(Schema.String),
                          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          name: Schema.optionalKey(Schema.String),
                          username: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'private messages',
        },
      },
      summary: 'Get a list of private messages for a user',
      tags: ['Private Messages'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
