import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const postsJsonHandler = new Hono()
  .get(
    '/posts.json',
    describeRoute({
      operationId: 'listPosts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    latest_posts: v.array(
                      v.partial(
                        v.object({
                          actions_summary: v.array(
                            v.partial(
                              v.object({
                                can_act: v.boolean(),
                                id: v.pipe(v.number(), v.integer()),
                              }),
                            ),
                          ),
                          admin: v.boolean(),
                          avatar_template: v.string(),
                          can_delete: v.boolean(),
                          can_edit: v.boolean(),
                          can_recover: v.boolean(),
                          can_view_edit_history: v.boolean(),
                          can_wiki: v.boolean(),
                          category_id: v.pipe(v.number(), v.integer()),
                          cooked: v.string(),
                          created_at: v.string(),
                          deleted_at: v.nullable(v.string()),
                          display_username: v.string(),
                          edit_reason: v.nullable(v.string()),
                          flair_bg_color: v.nullable(v.string()),
                          flair_color: v.nullable(v.string()),
                          flair_name: v.nullable(v.string()),
                          flair_url: v.nullable(v.string()),
                          hidden: v.boolean(),
                          id: v.pipe(v.number(), v.integer()),
                          incoming_link_count: v.pipe(v.number(), v.integer()),
                          moderator: v.boolean(),
                          name: v.string(),
                          post_number: v.pipe(v.number(), v.integer()),
                          post_type: v.pipe(v.number(), v.integer()),
                          primary_group_name: v.nullable(v.string()),
                          quote_count: v.pipe(v.number(), v.integer()),
                          raw: v.string(),
                          readers_count: v.pipe(v.number(), v.integer()),
                          reads: v.pipe(v.number(), v.integer()),
                          reply_count: v.pipe(v.number(), v.integer()),
                          reply_to_post_number: v.nullable(v.string()),
                          reviewable_id: v.nullable(v.string()),
                          reviewable_score_count: v.pipe(v.number(), v.integer()),
                          reviewable_score_pending_count: v.pipe(v.number(), v.integer()),
                          score: v.number(),
                          staff: v.boolean(),
                          topic_html_title: v.string(),
                          topic_id: v.pipe(v.number(), v.integer()),
                          topic_slug: v.string(),
                          topic_title: v.string(),
                          trust_level: v.pipe(v.number(), v.integer()),
                          updated_at: v.string(),
                          user_deleted: v.boolean(),
                          user_id: v.pipe(v.number(), v.integer()),
                          user_title: v.nullable(v.string()),
                          username: v.string(),
                          version: v.pipe(v.number(), v.integer()),
                          wiki: v.boolean(),
                          yours: v.boolean(),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'latest posts',
        },
      },
      summary: 'List latest posts across topics',
      tags: ['Posts'],
    }),
    validator('query', v.partial(v.object({ before: v.string() }))),
    validator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/posts.json',
    describeRoute({
      operationId: 'createTopicPostPM',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  actions_summary: v.array(
                    v.strictObject({ can_act: v.boolean(), id: v.pipe(v.number(), v.integer()) }),
                  ),
                  admin: v.boolean(),
                  avatar_template: v.string(),
                  bookmarked: v.boolean(),
                  can_delete: v.boolean(),
                  can_edit: v.boolean(),
                  can_recover: v.boolean(),
                  can_view_edit_history: v.boolean(),
                  can_wiki: v.boolean(),
                  cooked: v.string(),
                  created_at: v.string(),
                  deleted_at: v.nullable(v.string()),
                  display_username: v.nullable(v.string()),
                  draft_sequence: v.pipe(v.number(), v.integer()),
                  edit_reason: v.nullable(v.string()),
                  flair_bg_color: v.nullable(v.string()),
                  flair_color: v.nullable(v.string()),
                  flair_name: v.nullable(v.string()),
                  flair_url: v.nullable(v.string()),
                  hidden: v.boolean(),
                  id: v.pipe(v.number(), v.integer()),
                  incoming_link_count: v.pipe(v.number(), v.integer()),
                  mentioned_users: v.optional(v.array(v.any())),
                  moderator: v.boolean(),
                  name: v.nullable(v.string()),
                  post_number: v.pipe(v.number(), v.integer()),
                  post_type: v.pipe(v.number(), v.integer()),
                  primary_group_name: v.nullable(v.string()),
                  quote_count: v.pipe(v.number(), v.integer()),
                  raw: v.optional(v.string()),
                  readers_count: v.pipe(v.number(), v.integer()),
                  reads: v.pipe(v.number(), v.integer()),
                  reply_count: v.pipe(v.number(), v.integer()),
                  reply_to_post_number: v.nullable(v.string()),
                  reviewable_id: v.nullable(v.string()),
                  reviewable_score_count: v.pipe(v.number(), v.integer()),
                  reviewable_score_pending_count: v.pipe(v.number(), v.integer()),
                  score: v.pipe(v.number(), v.integer()),
                  staff: v.boolean(),
                  topic_id: v.pipe(v.number(), v.integer()),
                  topic_slug: v.string(),
                  trust_level: v.pipe(v.number(), v.integer()),
                  updated_at: v.string(),
                  user_deleted: v.boolean(),
                  user_id: v.pipe(v.number(), v.integer()),
                  user_title: v.nullable(v.string()),
                  username: v.string(),
                  version: v.pipe(v.number(), v.integer()),
                  wiki: v.boolean(),
                  yours: v.boolean(),
                }),
              ),
            },
          },
          description: 'post created',
        },
      },
      summary: 'Creates a new topic, a new post, or a private message',
      tags: ['Posts', 'Topics', 'Private Messages'],
    }),
    validator(
      'json',
      v.strictObject({
        archetype: v.optional(
          v.pipe(
            v.string(),
            v.description('Required for new private message.'),
            v.metadata({ examples: ['private_message'] }),
          ),
        ),
        category: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Optional if creating a new topic, and ignored if creating\na new post.'),
          ),
        ),
        created_at: v.optional(v.string()),
        embed_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Provide a URL from a remote system to associate a forum\ntopic with that URL, typically for using Discourse as a comments\nsystem for an external blog.',
            ),
          ),
        ),
        external_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Provide an external_id from a remote system to associate\na forum topic with that id.',
            ),
          ),
        ),
        raw: v.string(),
        target_recipients: v.optional(
          v.pipe(
            v.string(),
            v.description('Required for private message, comma separated.'),
            v.metadata({ examples: ['blake,sam'] }),
          ),
        ),
        target_usernames: v.optional(
          v.pipe(
            v.string(),
            v.description('Deprecated. Use target_recipients instead.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description('Required if creating a new topic or new private message.'),
          ),
        ),
        topic_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Required if creating a new post.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
