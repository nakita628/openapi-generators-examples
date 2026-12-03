import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.partial(
                  v.object({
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
                              allowed_user_count: v.pipe(v.number(), v.integer()),
                              archetype: v.string(),
                              archived: v.boolean(),
                              bookmarked: v.boolean(),
                              bumped: v.boolean(),
                              bumped_at: v.string(),
                              category_id: v.nullable(v.string()),
                              closed: v.boolean(),
                              created_at: v.string(),
                              fancy_title: v.string(),
                              featured_link: v.nullable(v.string()),
                              has_summary: v.boolean(),
                              highest_post_number: v.pipe(v.number(), v.integer()),
                              id: v.pipe(v.number(), v.integer()),
                              image_url: v.nullable(v.string()),
                              last_posted_at: v.string(),
                              last_poster_username: v.string(),
                              last_read_post_number: v.pipe(v.number(), v.integer()),
                              like_count: v.pipe(v.number(), v.integer()),
                              liked: v.boolean(),
                              notification_level: v.pipe(v.number(), v.integer()),
                              participants: v.array(v.any()),
                              pinned: v.boolean(),
                              pinned_globally: v.boolean(),
                              posters: v.array(
                                v.partial(
                                  v.object({
                                    description: v.string(),
                                    extras: v.string(),
                                    primary_group_id: v.nullable(v.string()),
                                    user_id: v.pipe(v.number(), v.integer()),
                                  }),
                                ),
                              ),
                              posts_count: v.pipe(v.number(), v.integer()),
                              reply_count: v.pipe(v.number(), v.integer()),
                              slug: v.string(),
                              title: v.string(),
                              unpinned: v.nullable(v.string()),
                              unread_posts: v.pipe(v.number(), v.integer()),
                              unseen: v.boolean(),
                              views: v.pipe(v.number(), v.integer()),
                              visible: v.boolean(),
                            }),
                          ),
                        ),
                      }),
                    ),
                    users: v.array(
                      v.partial(
                        v.object({
                          avatar_template: v.string(),
                          id: v.pipe(v.number(), v.integer()),
                          name: v.nullable(v.string()),
                          username: v.string(),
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
    validator('param', v.object({ username: v.string() })),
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
                v.partial(
                  v.object({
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
                              allowed_user_count: v.pipe(v.number(), v.integer()),
                              archetype: v.string(),
                              archived: v.boolean(),
                              bookmarked: v.boolean(),
                              bumped: v.boolean(),
                              bumped_at: v.string(),
                              category_id: v.nullable(v.string()),
                              closed: v.boolean(),
                              created_at: v.string(),
                              fancy_title: v.string(),
                              featured_link: v.nullable(v.string()),
                              has_summary: v.boolean(),
                              highest_post_number: v.pipe(v.number(), v.integer()),
                              id: v.pipe(v.number(), v.integer()),
                              image_url: v.nullable(v.string()),
                              last_posted_at: v.string(),
                              last_poster_username: v.string(),
                              last_read_post_number: v.pipe(v.number(), v.integer()),
                              like_count: v.pipe(v.number(), v.integer()),
                              liked: v.boolean(),
                              notification_level: v.pipe(v.number(), v.integer()),
                              participants: v.array(
                                v.partial(
                                  v.object({
                                    description: v.nullable(v.string()),
                                    extras: v.string(),
                                    primary_group_id: v.nullable(v.string()),
                                    user_id: v.pipe(v.number(), v.integer()),
                                  }),
                                ),
                              ),
                              pinned: v.boolean(),
                              pinned_globally: v.boolean(),
                              posters: v.array(
                                v.partial(
                                  v.object({
                                    description: v.string(),
                                    extras: v.string(),
                                    primary_group_id: v.nullable(v.string()),
                                    user_id: v.pipe(v.number(), v.integer()),
                                  }),
                                ),
                              ),
                              posts_count: v.pipe(v.number(), v.integer()),
                              reply_count: v.pipe(v.number(), v.integer()),
                              slug: v.string(),
                              title: v.string(),
                              unpinned: v.nullable(v.string()),
                              unread_posts: v.pipe(v.number(), v.integer()),
                              unseen: v.boolean(),
                              views: v.pipe(v.number(), v.integer()),
                              visible: v.boolean(),
                            }),
                          ),
                        ),
                      }),
                    ),
                    users: v.array(
                      v.partial(
                        v.object({
                          avatar_template: v.string(),
                          id: v.pipe(v.number(), v.integer()),
                          name: v.string(),
                          username: v.string(),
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
    validator('param', v.object({ username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
