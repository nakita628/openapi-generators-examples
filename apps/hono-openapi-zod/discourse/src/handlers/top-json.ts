import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const topJsonHandler = new Hono().get(
  '/top.json',
  describeRoute({
    summary: 'Get the top topics filtered by period',
    tags: ['Topics'],
    operationId: 'listTopTopics',
    responses: {
      '200': {
        description: 'response',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                users: z
                  .array(
                    z.object({
                      id: z.int().exactOptional(),
                      username: z.string().exactOptional(),
                      name: z.string().exactOptional(),
                      avatar_template: z.string().exactOptional(),
                    }),
                  )
                  .exactOptional(),
                primary_groups: z.array(z.any()).exactOptional(),
                topic_list: z
                  .object({
                    can_create_topic: z.boolean().exactOptional(),
                    draft: z.string().nullable().exactOptional(),
                    draft_key: z.string().exactOptional(),
                    draft_sequence: z.int().exactOptional(),
                    for_period: z.string().exactOptional(),
                    per_page: z.int().exactOptional(),
                    topics: z
                      .array(
                        z.object({
                          id: z.int().exactOptional(),
                          title: z.string().exactOptional(),
                          fancy_title: z.string().exactOptional(),
                          slug: z.string().exactOptional(),
                          posts_count: z.int().exactOptional(),
                          reply_count: z.int().exactOptional(),
                          highest_post_number: z.int().exactOptional(),
                          image_url: z.string().nullable().exactOptional(),
                          created_at: z.string().exactOptional(),
                          last_posted_at: z.string().exactOptional(),
                          bumped: z.boolean().exactOptional(),
                          bumped_at: z.string().exactOptional(),
                          archetype: z.string().exactOptional(),
                          unseen: z.boolean().exactOptional(),
                          last_read_post_number: z.int().exactOptional(),
                          unread_posts: z.int().exactOptional(),
                          pinned: z.boolean().exactOptional(),
                          unpinned: z.boolean().exactOptional(),
                          visible: z.boolean().exactOptional(),
                          closed: z.boolean().exactOptional(),
                          archived: z.boolean().exactOptional(),
                          notification_level: z.int().exactOptional(),
                          bookmarked: z.boolean().exactOptional(),
                          liked: z.boolean().exactOptional(),
                          views: z.int().exactOptional(),
                          like_count: z.int().exactOptional(),
                          has_summary: z.boolean().exactOptional(),
                          last_poster_username: z.string().exactOptional(),
                          category_id: z.int().exactOptional(),
                          op_like_count: z.int().exactOptional(),
                          pinned_globally: z.boolean().exactOptional(),
                          featured_link: z.string().nullable().exactOptional(),
                          posters: z
                            .array(
                              z.object({
                                extras: z.string().nullable().exactOptional(),
                                description: z.string().exactOptional(),
                                user_id: z.int().exactOptional(),
                                primary_group_id: z.int().nullable().exactOptional(),
                              }),
                            )
                            .exactOptional(),
                        }),
                      )
                      .exactOptional(),
                  })
                  .exactOptional(),
              }),
            ),
          },
        },
      },
    },
  }),
  validator(
    'query',
    z.object({
      period: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  ),
  validator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
  (c) => { throw new Error('Not implemented') },
)
