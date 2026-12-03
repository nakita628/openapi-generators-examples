import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  primary_groups: z.array(z.any()).exactOptional(),
                  topic_list: z
                    .object({
                      can_create_topic: z.boolean().exactOptional(),
                      draft: z.string().nullable().exactOptional(),
                      draft_key: z.string().exactOptional(),
                      draft_sequence: z.int().exactOptional(),
                      per_page: z.int().exactOptional(),
                      topics: z
                        .array(
                          z.object({
                            allowed_user_count: z.int().exactOptional(),
                            archetype: z.string().exactOptional(),
                            archived: z.boolean().exactOptional(),
                            bookmarked: z.boolean().exactOptional(),
                            bumped: z.boolean().exactOptional(),
                            bumped_at: z.string().exactOptional(),
                            category_id: z.string().nullable().exactOptional(),
                            closed: z.boolean().exactOptional(),
                            created_at: z.string().exactOptional(),
                            fancy_title: z.string().exactOptional(),
                            featured_link: z.string().nullable().exactOptional(),
                            has_summary: z.boolean().exactOptional(),
                            highest_post_number: z.int().exactOptional(),
                            id: z.int().exactOptional(),
                            image_url: z.string().nullable().exactOptional(),
                            last_posted_at: z.string().exactOptional(),
                            last_poster_username: z.string().exactOptional(),
                            last_read_post_number: z.int().exactOptional(),
                            like_count: z.int().exactOptional(),
                            liked: z.boolean().exactOptional(),
                            notification_level: z.int().exactOptional(),
                            participants: z.array(z.any()).exactOptional(),
                            pinned: z.boolean().exactOptional(),
                            pinned_globally: z.boolean().exactOptional(),
                            posters: z
                              .array(
                                z.object({
                                  description: z.string().exactOptional(),
                                  extras: z.string().exactOptional(),
                                  primary_group_id: z.string().nullable().exactOptional(),
                                  user_id: z.int().exactOptional(),
                                }),
                              )
                              .exactOptional(),
                            posts_count: z.int().exactOptional(),
                            reply_count: z.int().exactOptional(),
                            slug: z.string().exactOptional(),
                            title: z.string().exactOptional(),
                            unpinned: z.string().nullable().exactOptional(),
                            unread_posts: z.int().exactOptional(),
                            unseen: z.boolean().exactOptional(),
                            views: z.int().exactOptional(),
                            visible: z.boolean().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                    })
                    .exactOptional(),
                  users: z
                    .array(
                      z.object({
                        avatar_template: z.string().exactOptional(),
                        id: z.int().exactOptional(),
                        name: z.string().nullable().exactOptional(),
                        username: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'private messages',
        },
      },
      summary: 'Get a list of private messages sent for a user',
      tags: ['Private Messages'],
    }),
    validator('param', z.object({ username: z.string() })),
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
                z.object({
                  primary_groups: z.array(z.any()).exactOptional(),
                  topic_list: z
                    .object({
                      can_create_topic: z.boolean().exactOptional(),
                      draft: z.string().nullable().exactOptional(),
                      draft_key: z.string().exactOptional(),
                      draft_sequence: z.int().exactOptional(),
                      per_page: z.int().exactOptional(),
                      topics: z
                        .array(
                          z.object({
                            allowed_user_count: z.int().exactOptional(),
                            archetype: z.string().exactOptional(),
                            archived: z.boolean().exactOptional(),
                            bookmarked: z.boolean().exactOptional(),
                            bumped: z.boolean().exactOptional(),
                            bumped_at: z.string().exactOptional(),
                            category_id: z.string().nullable().exactOptional(),
                            closed: z.boolean().exactOptional(),
                            created_at: z.string().exactOptional(),
                            fancy_title: z.string().exactOptional(),
                            featured_link: z.string().nullable().exactOptional(),
                            has_summary: z.boolean().exactOptional(),
                            highest_post_number: z.int().exactOptional(),
                            id: z.int().exactOptional(),
                            image_url: z.string().nullable().exactOptional(),
                            last_posted_at: z.string().exactOptional(),
                            last_poster_username: z.string().exactOptional(),
                            last_read_post_number: z.int().exactOptional(),
                            like_count: z.int().exactOptional(),
                            liked: z.boolean().exactOptional(),
                            notification_level: z.int().exactOptional(),
                            participants: z
                              .array(
                                z.object({
                                  description: z.string().nullable().exactOptional(),
                                  extras: z.string().exactOptional(),
                                  primary_group_id: z.string().nullable().exactOptional(),
                                  user_id: z.int().exactOptional(),
                                }),
                              )
                              .exactOptional(),
                            pinned: z.boolean().exactOptional(),
                            pinned_globally: z.boolean().exactOptional(),
                            posters: z
                              .array(
                                z.object({
                                  description: z.string().exactOptional(),
                                  extras: z.string().exactOptional(),
                                  primary_group_id: z.string().nullable().exactOptional(),
                                  user_id: z.int().exactOptional(),
                                }),
                              )
                              .exactOptional(),
                            posts_count: z.int().exactOptional(),
                            reply_count: z.int().exactOptional(),
                            slug: z.string().exactOptional(),
                            title: z.string().exactOptional(),
                            unpinned: z.string().nullable().exactOptional(),
                            unread_posts: z.int().exactOptional(),
                            unseen: z.boolean().exactOptional(),
                            views: z.int().exactOptional(),
                            visible: z.boolean().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                    })
                    .exactOptional(),
                  users: z
                    .array(
                      z.object({
                        avatar_template: z.string().exactOptional(),
                        id: z.int().exactOptional(),
                        name: z.string().exactOptional(),
                        username: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'private messages',
        },
      },
      summary: 'Get a list of private messages for a user',
      tags: ['Private Messages'],
    }),
    validator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
