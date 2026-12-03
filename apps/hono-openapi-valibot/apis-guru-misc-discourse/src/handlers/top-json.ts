import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const topJsonHandler = new Hono().get(
  '/top.json',
  describeRoute({
    operationId: 'listTopTopics',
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
                      for_period: v.string(),
                      per_page: v.pipe(v.number(), v.integer()),
                      topics: v.array(
                        v.partial(
                          v.object({
                            archetype: v.string(),
                            archived: v.boolean(),
                            bookmarked: v.boolean(),
                            bumped: v.boolean(),
                            bumped_at: v.string(),
                            category_id: v.pipe(v.number(), v.integer()),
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
                            op_like_count: v.pipe(v.number(), v.integer()),
                            pinned: v.boolean(),
                            pinned_globally: v.boolean(),
                            posters: v.array(
                              v.partial(
                                v.object({
                                  description: v.string(),
                                  extras: v.nullable(v.string()),
                                  primary_group_id: v.nullable(v.string()),
                                  user_id: v.pipe(v.number(), v.integer()),
                                }),
                              ),
                            ),
                            posts_count: v.pipe(v.number(), v.integer()),
                            reply_count: v.pipe(v.number(), v.integer()),
                            slug: v.string(),
                            title: v.string(),
                            unpinned: v.boolean(),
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
        description: 'response',
      },
    },
    summary: 'Get the top topics filtered by period',
    tags: ['Topics'],
  }),
  validator('query', v.partial(v.object({ period: v.string() }))),
  validator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
  (c) => { throw new Error('Not implemented') },
)
