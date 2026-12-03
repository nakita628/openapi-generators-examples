import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                      for_period: v.string(),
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
                            unpinned: v.boolean(),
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
                            category_id: v.pipe(v.number(), v.integer()),
                            op_like_count: v.pipe(v.number(), v.integer()),
                            pinned_globally: v.boolean(),
                            featured_link: v.nullable(v.string()),
                            posters: v.array(
                              v.partial(
                                v.object({
                                  extras: v.nullable(v.string()),
                                  description: v.string(),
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
  validator(
    'query',
    v.partial(
      v.object({
        period: v.string(),
        per_page: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  ),
  validator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
  (c) => { throw new Error('Not implemented') },
)
