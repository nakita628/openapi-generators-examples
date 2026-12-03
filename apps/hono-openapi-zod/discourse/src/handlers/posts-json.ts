import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.strictObject({
                  latest_posts: z.array(
                    z.strictObject({
                      id: z.int(),
                      name: z.string().nullable(),
                      username: z.string(),
                      avatar_template: z.string(),
                      created_at: z.string(),
                      cooked: z.string(),
                      post_number: z.int(),
                      post_type: z.int(),
                      posts_count: z.int(),
                      updated_at: z.string(),
                      reply_count: z.int(),
                      reply_to_post_number: z.string().nullable(),
                      quote_count: z.int(),
                      incoming_link_count: z.int(),
                      reads: z.int(),
                      readers_count: z.int(),
                      score: z.number(),
                      yours: z.boolean(),
                      topic_id: z.int(),
                      topic_slug: z.string(),
                      topic_title: z.string(),
                      topic_html_title: z.string(),
                      category_id: z.int(),
                      display_username: z.string().nullable(),
                      primary_group_name: z.string().nullable(),
                      flair_name: z.string().nullable(),
                      flair_url: z.string().nullable(),
                      flair_bg_color: z.string().nullable(),
                      flair_color: z.string().nullable(),
                      flair_group_id: z.string().nullable(),
                      badges_granted: z.array(z.any()),
                      version: z.int(),
                      can_edit: z.boolean(),
                      can_delete: z.boolean(),
                      can_recover: z.boolean(),
                      can_see_hidden_post: z.boolean(),
                      can_wiki: z.boolean(),
                      user_title: z.string().nullable(),
                      bookmarked: z.boolean(),
                      raw: z.string(),
                      actions_summary: z.array(
                        z.strictObject({ id: z.int(), can_act: z.boolean() }),
                      ),
                      moderator: z.boolean(),
                      admin: z.boolean(),
                      staff: z.boolean(),
                      user_id: z.int(),
                      hidden: z.boolean(),
                      trust_level: z.int(),
                      deleted_at: z.string().nullable(),
                      user_deleted: z.boolean(),
                      edit_reason: z.string().nullable(),
                      can_view_edit_history: z.boolean(),
                      wiki: z.boolean(),
                      excerpt: z.string(),
                      truncated: z.boolean(),
                      reviewable_id: z.string().nullable(),
                      reviewable_score_count: z.int(),
                      reviewable_score_pending_count: z.int(),
                      post_url: z.string(),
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
      z.object({
        before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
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
                z.strictObject({
                  id: z.int(),
                  name: z.string().nullable(),
                  username: z.string(),
                  avatar_template: z.string(),
                  created_at: z.string(),
                  raw: z.string().exactOptional(),
                  cooked: z.string(),
                  post_number: z.int(),
                  post_type: z.int(),
                  posts_count: z.int(),
                  updated_at: z.string(),
                  reply_count: z.int(),
                  reply_to_post_number: z.string().nullable(),
                  quote_count: z.int(),
                  incoming_link_count: z.int(),
                  reads: z.int(),
                  readers_count: z.int(),
                  score: z.number(),
                  yours: z.boolean(),
                  topic_id: z.int(),
                  topic_slug: z.string(),
                  display_username: z.string().nullable(),
                  primary_group_name: z.string().nullable(),
                  flair_name: z.string().nullable(),
                  flair_url: z.string().nullable(),
                  flair_bg_color: z.string().nullable(),
                  flair_color: z.string().nullable(),
                  flair_group_id: z.int().nullable().exactOptional(),
                  badges_granted: z.array(z.any()).exactOptional(),
                  version: z.int(),
                  can_edit: z.boolean(),
                  can_delete: z.boolean(),
                  can_recover: z.boolean(),
                  can_see_hidden_post: z.boolean().exactOptional(),
                  can_wiki: z.boolean(),
                  user_title: z.string().nullable(),
                  bookmarked: z.boolean(),
                  actions_summary: z.array(z.strictObject({ id: z.int(), can_act: z.boolean() })),
                  moderator: z.boolean(),
                  admin: z.boolean(),
                  staff: z.boolean(),
                  user_id: z.int(),
                  draft_sequence: z.int(),
                  hidden: z.boolean(),
                  trust_level: z.int(),
                  deleted_at: z.string().nullable(),
                  user_deleted: z.boolean(),
                  edit_reason: z.string().nullable(),
                  can_view_edit_history: z.boolean(),
                  wiki: z.boolean(),
                  reviewable_id: z.int().nullable(),
                  reviewable_score_count: z.int(),
                  reviewable_score_pending_count: z.int(),
                  post_url: z.string(),
                  post_localizations: z.array(z.any()).exactOptional(),
                  mentioned_users: z.array(z.any()).exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      z.strictObject({
        title: z
          .string()
          .meta({ description: 'Required if creating a new topic or new private message.' })
          .exactOptional(),
        raw: z.string(),
        topic_id: z.int().meta({ description: 'Required if creating a new post.' }).exactOptional(),
        category: z
          .int()
          .meta({
            description: 'Optional if creating a new topic, and ignored if creating\na new post.',
          })
          .exactOptional(),
        target_recipients: z
          .string()
          .meta({
            description: 'Required for private message, comma separated.',
            examples: ['blake,sam'],
          })
          .exactOptional(),
        target_usernames: z
          .string()
          .meta({ description: 'Deprecated. Use target_recipients instead.', deprecated: true })
          .exactOptional(),
        archetype: z
          .string()
          .meta({ description: 'Required for new private message.', examples: ['private_message'] })
          .exactOptional(),
        created_at: z.string().exactOptional(),
        reply_to_post_number: z
          .int()
          .meta({ description: 'Optional, the post number to reply to inside a topic.' })
          .exactOptional(),
        embed_url: z
          .string()
          .meta({
            description:
              'Provide a URL from a remote system to associate a forum\ntopic with that URL, typically for using Discourse as a comments\nsystem for an external blog.',
          })
          .exactOptional(),
        external_id: z
          .string()
          .meta({
            description:
              'Provide an external_id from a remote system to associate\na forum topic with that id.',
          })
          .exactOptional(),
        auto_track: z
          .boolean()
          .meta({
            description:
              'If false, the user will not track the topic. By default,\nthe user will track the topic.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
