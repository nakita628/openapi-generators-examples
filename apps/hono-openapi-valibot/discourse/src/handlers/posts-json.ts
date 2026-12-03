import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const postsJsonHandler = new Hono()
  .get(
    '/posts.json',
    describeRoute({
      summary: 'List latest posts across topics',
      tags: ['Posts'],
      operationId: 'listPosts',
      responses: {
        '200': {
          description: 'latest posts',
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  latest_posts: v.array(
                    v.strictObject({
                      id: v.pipe(v.number(), v.integer()),
                      name: v.nullable(v.string()),
                      username: v.string(),
                      avatar_template: v.string(),
                      created_at: v.string(),
                      cooked: v.string(),
                      post_number: v.pipe(v.number(), v.integer()),
                      post_type: v.pipe(v.number(), v.integer()),
                      posts_count: v.pipe(v.number(), v.integer()),
                      updated_at: v.string(),
                      reply_count: v.pipe(v.number(), v.integer()),
                      reply_to_post_number: v.nullable(v.string()),
                      quote_count: v.pipe(v.number(), v.integer()),
                      incoming_link_count: v.pipe(v.number(), v.integer()),
                      reads: v.pipe(v.number(), v.integer()),
                      readers_count: v.pipe(v.number(), v.integer()),
                      score: v.number(),
                      yours: v.boolean(),
                      topic_id: v.pipe(v.number(), v.integer()),
                      topic_slug: v.string(),
                      topic_title: v.string(),
                      topic_html_title: v.string(),
                      category_id: v.pipe(v.number(), v.integer()),
                      display_username: v.nullable(v.string()),
                      primary_group_name: v.nullable(v.string()),
                      flair_name: v.nullable(v.string()),
                      flair_url: v.nullable(v.string()),
                      flair_bg_color: v.nullable(v.string()),
                      flair_color: v.nullable(v.string()),
                      flair_group_id: v.nullable(v.string()),
                      badges_granted: v.array(v.any()),
                      version: v.pipe(v.number(), v.integer()),
                      can_edit: v.boolean(),
                      can_delete: v.boolean(),
                      can_recover: v.boolean(),
                      can_see_hidden_post: v.boolean(),
                      can_wiki: v.boolean(),
                      user_title: v.nullable(v.string()),
                      bookmarked: v.boolean(),
                      raw: v.string(),
                      actions_summary: v.array(
                        v.strictObject({
                          id: v.pipe(v.number(), v.integer()),
                          can_act: v.boolean(),
                        }),
                      ),
                      moderator: v.boolean(),
                      admin: v.boolean(),
                      staff: v.boolean(),
                      user_id: v.pipe(v.number(), v.integer()),
                      hidden: v.boolean(),
                      trust_level: v.pipe(v.number(), v.integer()),
                      deleted_at: v.nullable(v.string()),
                      user_deleted: v.boolean(),
                      edit_reason: v.nullable(v.string()),
                      can_view_edit_history: v.boolean(),
                      wiki: v.boolean(),
                      excerpt: v.string(),
                      truncated: v.boolean(),
                      reviewable_id: v.nullable(v.string()),
                      reviewable_score_count: v.pipe(v.number(), v.integer()),
                      reviewable_score_pending_count: v.pipe(v.number(), v.integer()),
                      post_url: v.string(),
                    }),
                  ),
                }),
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
          before: v.pipe(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/posts.json',
    describeRoute({
      summary: 'Creates a new topic, a new post, or a private message',
      tags: ['Posts', 'Topics', 'Private Messages'],
      operationId: 'createTopicPostPM',
      responses: {
        '200': {
          description: 'post created',
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  id: v.pipe(v.number(), v.integer()),
                  name: v.nullable(v.string()),
                  username: v.string(),
                  avatar_template: v.string(),
                  created_at: v.string(),
                  raw: v.optional(v.string()),
                  cooked: v.string(),
                  post_number: v.pipe(v.number(), v.integer()),
                  post_type: v.pipe(v.number(), v.integer()),
                  posts_count: v.pipe(v.number(), v.integer()),
                  updated_at: v.string(),
                  reply_count: v.pipe(v.number(), v.integer()),
                  reply_to_post_number: v.nullable(v.string()),
                  quote_count: v.pipe(v.number(), v.integer()),
                  incoming_link_count: v.pipe(v.number(), v.integer()),
                  reads: v.pipe(v.number(), v.integer()),
                  readers_count: v.pipe(v.number(), v.integer()),
                  score: v.number(),
                  yours: v.boolean(),
                  topic_id: v.pipe(v.number(), v.integer()),
                  topic_slug: v.string(),
                  display_username: v.nullable(v.string()),
                  primary_group_name: v.nullable(v.string()),
                  flair_name: v.nullable(v.string()),
                  flair_url: v.nullable(v.string()),
                  flair_bg_color: v.nullable(v.string()),
                  flair_color: v.nullable(v.string()),
                  flair_group_id: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
                  badges_granted: v.optional(v.array(v.any())),
                  version: v.pipe(v.number(), v.integer()),
                  can_edit: v.boolean(),
                  can_delete: v.boolean(),
                  can_recover: v.boolean(),
                  can_see_hidden_post: v.optional(v.boolean()),
                  can_wiki: v.boolean(),
                  user_title: v.nullable(v.string()),
                  bookmarked: v.boolean(),
                  actions_summary: v.array(
                    v.strictObject({ id: v.pipe(v.number(), v.integer()), can_act: v.boolean() }),
                  ),
                  moderator: v.boolean(),
                  admin: v.boolean(),
                  staff: v.boolean(),
                  user_id: v.pipe(v.number(), v.integer()),
                  draft_sequence: v.pipe(v.number(), v.integer()),
                  hidden: v.boolean(),
                  trust_level: v.pipe(v.number(), v.integer()),
                  deleted_at: v.nullable(v.string()),
                  user_deleted: v.boolean(),
                  edit_reason: v.nullable(v.string()),
                  can_view_edit_history: v.boolean(),
                  wiki: v.boolean(),
                  reviewable_id: v.nullable(v.pipe(v.number(), v.integer())),
                  reviewable_score_count: v.pipe(v.number(), v.integer()),
                  reviewable_score_pending_count: v.pipe(v.number(), v.integer()),
                  post_url: v.string(),
                  post_localizations: v.optional(v.array(v.any())),
                  mentioned_users: v.optional(v.array(v.any())),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      v.strictObject({
        title: v.optional(
          v.pipe(
            v.string(),
            v.description('Required if creating a new topic or new private message.'),
          ),
        ),
        raw: v.string(),
        topic_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Required if creating a new post.'),
          ),
        ),
        category: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Optional if creating a new topic, and ignored if creating\na new post.'),
          ),
        ),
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
        archetype: v.optional(
          v.pipe(
            v.string(),
            v.description('Required for new private message.'),
            v.metadata({ examples: ['private_message'] }),
          ),
        ),
        created_at: v.optional(v.string()),
        reply_to_post_number: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Optional, the post number to reply to inside a topic.'),
          ),
        ),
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
        auto_track: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If false, the user will not track the topic. By default,\nthe user will track the topic.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
