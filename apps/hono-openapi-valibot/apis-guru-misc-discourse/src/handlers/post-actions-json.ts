import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const postActionsJsonHandler = new Hono().post(
  '/post_actions.json',
  describeRoute({
    operationId: 'performPostAction',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  actions_summary: v.array(
                    v.partial(
                      v.object({
                        acted: v.boolean(),
                        can_undo: v.boolean(),
                        count: v.pipe(v.number(), v.integer()),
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
                  notice: v.object({}),
                  post_number: v.pipe(v.number(), v.integer()),
                  post_type: v.pipe(v.number(), v.integer()),
                  primary_group_name: v.nullable(v.string()),
                  quote_count: v.pipe(v.number(), v.integer()),
                  readers_count: v.pipe(v.number(), v.integer()),
                  reads: v.pipe(v.number(), v.integer()),
                  reply_count: v.pipe(v.number(), v.integer()),
                  reply_to_post_number: v.nullable(v.string()),
                  reviewable_id: v.nullable(v.string()),
                  reviewable_score_count: v.pipe(v.number(), v.integer()),
                  reviewable_score_pending_count: v.pipe(v.number(), v.integer()),
                  score: v.number(),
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
            ),
          },
        },
        description: 'post updated',
      },
    },
    summary: 'Like a post and other actions',
    tags: ['Posts'],
  }),
  validator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
  validator(
    'json',
    v.object({
      flag_topic: v.optional(v.boolean()),
      id: v.pipe(v.number(), v.integer()),
      post_action_type_id: v.pipe(v.number(), v.integer()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
