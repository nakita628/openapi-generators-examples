import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const postsHandler = new Hono()
  .get(
    '/posts/:id.json',
    describeRoute({
      operationId: 'getPost',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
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
                  cooked: z.string().exactOptional(),
                  created_at: z.string().exactOptional(),
                  deleted_at: z.string().nullable().exactOptional(),
                  display_username: z.string().nullable().exactOptional(),
                  edit_reason: z.string().nullable().exactOptional(),
                  flair_bg_color: z.string().nullable().exactOptional(),
                  flair_color: z.string().nullable().exactOptional(),
                  flair_name: z.string().nullable().exactOptional(),
                  flair_url: z.string().nullable().exactOptional(),
                  hidden: z.boolean().exactOptional(),
                  id: z.int().exactOptional(),
                  incoming_link_count: z.int().exactOptional(),
                  moderator: z.boolean().exactOptional(),
                  name: z.string().nullable().exactOptional(),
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
                  score: z.int().exactOptional(),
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
          description: 'latest posts',
        },
      },
      summary: 'Retrieve a single post',
      tags: ['Posts'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/posts/:id.json',
    describeRoute({
      operationId: 'updatePost',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  post: z
                    .object({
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
                      cooked: z.string().exactOptional(),
                      created_at: z.string().exactOptional(),
                      deleted_at: z.string().nullable().exactOptional(),
                      display_username: z.string().nullable().exactOptional(),
                      draft_sequence: z.int().exactOptional(),
                      edit_reason: z.string().nullable().exactOptional(),
                      flair_bg_color: z.string().nullable().exactOptional(),
                      flair_color: z.string().nullable().exactOptional(),
                      flair_url: z.string().nullable().exactOptional(),
                      hidden: z.boolean().exactOptional(),
                      id: z.int().exactOptional(),
                      incoming_link_count: z.int().exactOptional(),
                      moderator: z.boolean().exactOptional(),
                      name: z.string().nullable().exactOptional(),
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
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'post updated',
        },
      },
      summary: 'Update a single post',
      tags: ['Posts'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
    validator(
      'json',
      z.object({
        post: z
          .object({ edit_reason: z.string().exactOptional(), raw: z.string() })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/posts/:id.json',
    describeRoute({
      operationId: 'deletePost',
      responses: { '200': { description: 'success response' } },
      summary: 'delete a single post',
      tags: ['Posts'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'json',
      z.strictObject({
        force_destroy: z
          .boolean()
          .meta({
            description:
              'The `SiteSetting.can_permanently_delete` needs to be\nenabled first before this param can be used. Also this endpoint\nneeds to be called first without `force_destroy` and then followed\nup with a second call 5 minutes later with `force_destroy` to\npermanently delete.',
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/posts/:id/locked.json',
    describeRoute({
      operationId: 'lockPost',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.object({ locked: z.boolean().exactOptional() })),
            },
          },
          description: 'post updated',
        },
      },
      summary: 'Lock a post from being edited',
      tags: ['Posts'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
    validator('json', z.object({ locked: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/posts/:id/replies.json',
    describeRoute({
      operationId: 'postReplies',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .array(
                    z.object({
                      actions_summary: z.array(
                        z.strictObject({ can_act: z.boolean(), id: z.int() }),
                      ),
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
                      edit_reason: z.string().nullable(),
                      flair_bg_color: z.string().nullable(),
                      flair_color: z.string().nullable(),
                      flair_name: z.string().nullable(),
                      flair_url: z.string().nullable(),
                      hidden: z.boolean(),
                      id: z.int(),
                      incoming_link_count: z.int(),
                      moderator: z.boolean(),
                      name: z.string().nullable(),
                      post_number: z.int(),
                      post_type: z.int(),
                      primary_group_name: z.string().nullable(),
                      quote_count: z.int(),
                      readers_count: z.int(),
                      reads: z.int(),
                      reply_count: z.int(),
                      reply_to_post_number: z.int(),
                      reply_to_user: z.strictObject({
                        avatar_template: z.string(),
                        name: z.string().exactOptional(),
                        username: z.string(),
                      }),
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
                  )
                  .min(1)
                  .refine((val) => new Set(val).size === val.length),
              ),
            },
          },
          description: 'post replies',
        },
      },
      summary: 'List replies to a post',
      tags: ['Posts'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
