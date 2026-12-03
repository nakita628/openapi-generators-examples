import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  latest_posts: z
                    .array(
                      z.object({
                        actions_summary: z
                          .array(
                            z.object({
                              can_act: z.boolean().exactOptional(),
                              id: z.int().exactOptional(),
                            }),
                          )
                          .exactOptional(),
                        admin: z.boolean().exactOptional(),
                        avatar_template: z.string().exactOptional(),
                        can_delete: z.boolean().exactOptional(),
                        can_edit: z.boolean().exactOptional(),
                        can_recover: z.boolean().exactOptional(),
                        can_view_edit_history: z.boolean().exactOptional(),
                        can_wiki: z.boolean().exactOptional(),
                        category_id: z.int().exactOptional(),
                        cooked: z.string().exactOptional(),
                        created_at: z.string().exactOptional(),
                        deleted_at: z.string().nullable().exactOptional(),
                        display_username: z.string().exactOptional(),
                        edit_reason: z.string().nullable().exactOptional(),
                        flair_bg_color: z.string().nullable().exactOptional(),
                        flair_color: z.string().nullable().exactOptional(),
                        flair_name: z.string().nullable().exactOptional(),
                        flair_url: z.string().nullable().exactOptional(),
                        hidden: z.boolean().exactOptional(),
                        id: z.int().exactOptional(),
                        incoming_link_count: z.int().exactOptional(),
                        moderator: z.boolean().exactOptional(),
                        name: z.string().exactOptional(),
                        post_number: z.int().exactOptional(),
                        post_type: z.int().exactOptional(),
                        primary_group_name: z.string().nullable().exactOptional(),
                        quote_count: z.int().exactOptional(),
                        raw: z.string().exactOptional(),
                        readers_count: z.int().exactOptional(),
                        reads: z.int().exactOptional(),
                        reply_count: z.int().exactOptional(),
                        reply_to_post_number: z.string().nullable().exactOptional(),
                        reviewable_id: z.string().nullable().exactOptional(),
                        reviewable_score_count: z.int().exactOptional(),
                        reviewable_score_pending_count: z.int().exactOptional(),
                        score: z.number().exactOptional(),
                        staff: z.boolean().exactOptional(),
                        topic_html_title: z.string().exactOptional(),
                        topic_id: z.int().exactOptional(),
                        topic_slug: z.string().exactOptional(),
                        topic_title: z.string().exactOptional(),
                        trust_level: z.int().exactOptional(),
                        updated_at: z.string().exactOptional(),
                        user_deleted: z.boolean().exactOptional(),
                        user_id: z.int().exactOptional(),
                        user_title: z.string().nullable().exactOptional(),
                        username: z.string().exactOptional(),
                        version: z.int().exactOptional(),
                        wiki: z.boolean().exactOptional(),
                        yours: z.boolean().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'latest posts',
        },
      },
      summary: 'List latest posts across topics',
      tags: ['Posts'],
    }),
    validator('query', z.object({ before: z.string().exactOptional() })),
    validator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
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
                z.strictObject({
                  actions_summary: z.array(z.strictObject({ can_act: z.boolean(), id: z.int() })),
                  admin: z.boolean(),
                  avatar_template: z.string(),
                  bookmarked: z.boolean(),
                  can_delete: z.boolean(),
                  can_edit: z.boolean(),
                  can_recover: z.boolean(),
                  can_view_edit_history: z.boolean(),
                  can_wiki: z.boolean(),
                  cooked: z.string(),
                  created_at: z.string(),
                  deleted_at: z.string().nullable(),
                  display_username: z.string().nullable(),
                  draft_sequence: z.int(),
                  edit_reason: z.string().nullable(),
                  flair_bg_color: z.string().nullable(),
                  flair_color: z.string().nullable(),
                  flair_name: z.string().nullable(),
                  flair_url: z.string().nullable(),
                  hidden: z.boolean(),
                  id: z.int(),
                  incoming_link_count: z.int(),
                  mentioned_users: z.array(z.any()).exactOptional(),
                  moderator: z.boolean(),
                  name: z.string().nullable(),
                  post_number: z.int(),
                  post_type: z.int(),
                  primary_group_name: z.string().nullable(),
                  quote_count: z.int(),
                  raw: z.string().exactOptional(),
                  readers_count: z.int(),
                  reads: z.int(),
                  reply_count: z.int(),
                  reply_to_post_number: z.string().nullable(),
                  reviewable_id: z.string().nullable(),
                  reviewable_score_count: z.int(),
                  reviewable_score_pending_count: z.int(),
                  score: z.int(),
                  staff: z.boolean(),
                  topic_id: z.int(),
                  topic_slug: z.string(),
                  trust_level: z.int(),
                  updated_at: z.string(),
                  user_deleted: z.boolean(),
                  user_id: z.int(),
                  user_title: z.string().nullable(),
                  username: z.string(),
                  version: z.int(),
                  wiki: z.boolean(),
                  yours: z.boolean(),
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
      z.strictObject({
        archetype: z
          .string()
          .meta({ description: 'Required for new private message.', examples: ['private_message'] })
          .exactOptional(),
        category: z
          .int()
          .meta({
            description: 'Optional if creating a new topic, and ignored if creating\na new post.',
          })
          .exactOptional(),
        created_at: z.string().exactOptional(),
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
        raw: z.string(),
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
        title: z
          .string()
          .meta({ description: 'Required if creating a new topic or new private message.' })
          .exactOptional(),
        topic_id: z.int().meta({ description: 'Required if creating a new post.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
