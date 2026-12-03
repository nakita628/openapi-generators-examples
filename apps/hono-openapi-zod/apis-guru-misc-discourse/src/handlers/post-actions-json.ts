import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const postActionsJsonHandler = new Hono().post(
  '/post_actions.json',
  describeRoute({
    operationId: 'performPostAction',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                actions_summary: z
                  .array(
                    z.object({
                      acted: z.boolean().exactOptional(),
                      can_undo: z.boolean().exactOptional(),
                      count: z.int().exactOptional(),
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
                notice: z.object({}).exactOptional(),
                post_number: z.int().exactOptional(),
                post_type: z.int().exactOptional(),
                primary_group_name: z.string().nullable().exactOptional(),
                quote_count: z.int().exactOptional(),
                readers_count: z.int().exactOptional(),
                reads: z.int().exactOptional(),
                reply_count: z.int().exactOptional(),
                reply_to_post_number: z.string().nullable().exactOptional(),
                reviewable_id: z.string().nullable().exactOptional(),
                reviewable_score_count: z.int().exactOptional(),
                reviewable_score_pending_count: z.int().exactOptional(),
                score: z.number().exactOptional(),
                staff: z.boolean().exactOptional(),
                topic_id: z.int().exactOptional(),
                topic_slug: z.string().exactOptional(),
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
            ),
          },
        },
        description: 'post updated',
      },
    },
    summary: 'Like a post and other actions',
    tags: ['Posts'],
  }),
  validator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
  validator(
    'json',
    z.object({
      flag_topic: z.boolean().exactOptional(),
      id: z.int(),
      post_action_type_id: z.int(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
