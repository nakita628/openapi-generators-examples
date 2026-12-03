import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const topicsHandler = new Hono()
  .get(
    '/topics/private-messages/:username.json',
    describeRoute({
      summary: 'Get a list of private messages for a user',
      tags: ['Private Messages'],
      operationId: 'listUserPrivateMessages',
      responses: {
        '200': {
          description: 'private messages',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    users: v.array(
                      v.partial(
                        v.object({
                          id: v.pipe(v.number(), v.integer()),
                          username: v.string(),
                          name: v.string(),
                          avatar_template: v.string(),
                        }),
                      ),
                    ),
                    primary_groups: v.array(v.any()),
                    topic_list: v.partial(
                      v.object({
                        can_create_topic: v.boolean(),
                        draft: v.nullable(v.string()),
                        draft_key: v.string(),
                        draft_sequence: v.pipe(v.number(), v.integer()),
                        per_page: v.pipe(v.number(), v.integer()),
                        topics: v.array(
                          v.partial(
                            v.object({
                              id: v.pipe(v.number(), v.integer()),
                              title: v.string(),
                              fancy_title: v.string(),
                              slug: v.string(),
                              posts_count: v.pipe(v.number(), v.integer()),
                              reply_count: v.pipe(v.number(), v.integer()),
                              highest_post_number: v.pipe(v.number(), v.integer()),
                              image_url: v.nullable(v.string()),
                              created_at: v.string(),
                              last_posted_at: v.string(),
                              bumped: v.boolean(),
                              bumped_at: v.string(),
                              archetype: v.string(),
                              unseen: v.boolean(),
                              last_read_post_number: v.pipe(v.number(), v.integer()),
                              unread_posts: v.pipe(v.number(), v.integer()),
                              pinned: v.boolean(),
                              unpinned: v.nullable(v.string()),
                              visible: v.boolean(),
                              closed: v.boolean(),
                              archived: v.boolean(),
                              notification_level: v.pipe(v.number(), v.integer()),
                              bookmarked: v.boolean(),
                              liked: v.boolean(),
                              views: v.pipe(v.number(), v.integer()),
                              like_count: v.pipe(v.number(), v.integer()),
                              has_summary: v.boolean(),
                              last_poster_username: v.string(),
                              category_id: v.nullable(v.string()),
                              pinned_globally: v.boolean(),
                              featured_link: v.nullable(v.string()),
                              allowed_user_count: v.pipe(v.number(), v.integer()),
                              posters: v.array(
                                v.partial(
                                  v.object({
                                    extras: v.string(),
                                    description: v.string(),
                                    user_id: v.pipe(v.number(), v.integer()),
                                    primary_group_id: v.nullable(v.pipe(v.number(), v.integer())),
                                  }),
                                ),
                              ),
                              participants: v.array(
                                v.partial(
                                  v.object({
                                    extras: v.string(),
                                    description: v.nullable(v.string()),
                                    user_id: v.pipe(v.number(), v.integer()),
                                    primary_group_id: v.nullable(v.pipe(v.number(), v.integer())),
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
    validator('param', v.object({ username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/topics/private-messages-sent/:username.json',
    describeRoute({
      summary: 'Get a list of private messages sent for a user',
      tags: ['Private Messages'],
      operationId: 'getUserSentPrivateMessages',
      responses: {
        '200': {
          description: 'private messages',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    users: v.array(
                      v.partial(
                        v.object({
                          id: v.pipe(v.number(), v.integer()),
                          username: v.string(),
                          name: v.nullable(v.string()),
                          avatar_template: v.string(),
                        }),
                      ),
                    ),
                    primary_groups: v.array(v.any()),
                    topic_list: v.partial(
                      v.object({
                        can_create_topic: v.boolean(),
                        draft: v.nullable(v.string()),
                        draft_key: v.string(),
                        draft_sequence: v.pipe(v.number(), v.integer()),
                        per_page: v.pipe(v.number(), v.integer()),
                        topics: v.array(
                          v.partial(
                            v.object({
                              id: v.pipe(v.number(), v.integer()),
                              title: v.string(),
                              fancy_title: v.string(),
                              slug: v.string(),
                              posts_count: v.pipe(v.number(), v.integer()),
                              reply_count: v.pipe(v.number(), v.integer()),
                              highest_post_number: v.pipe(v.number(), v.integer()),
                              image_url: v.nullable(v.string()),
                              created_at: v.string(),
                              last_posted_at: v.string(),
                              bumped: v.boolean(),
                              bumped_at: v.string(),
                              archetype: v.string(),
                              unseen: v.boolean(),
                              last_read_post_number: v.pipe(v.number(), v.integer()),
                              unread_posts: v.pipe(v.number(), v.integer()),
                              pinned: v.boolean(),
                              unpinned: v.nullable(v.string()),
                              visible: v.boolean(),
                              closed: v.boolean(),
                              archived: v.boolean(),
                              notification_level: v.pipe(v.number(), v.integer()),
                              bookmarked: v.boolean(),
                              liked: v.boolean(),
                              views: v.pipe(v.number(), v.integer()),
                              like_count: v.pipe(v.number(), v.integer()),
                              has_summary: v.boolean(),
                              last_poster_username: v.string(),
                              category_id: v.nullable(v.string()),
                              pinned_globally: v.boolean(),
                              featured_link: v.nullable(v.string()),
                              allowed_user_count: v.pipe(v.number(), v.integer()),
                              posters: v.array(
                                v.partial(
                                  v.object({
                                    extras: v.string(),
                                    description: v.string(),
                                    user_id: v.pipe(v.number(), v.integer()),
                                    primary_group_id: v.nullable(v.pipe(v.number(), v.integer())),
                                  }),
                                ),
                              ),
                              participants: v.array(v.any()),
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
    validator('param', v.object({ username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
