import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type({
                  'actions_summary?': type(
                    type({ 'can_act?': 'boolean', 'id?': 'number.integer' }),
                  ).array(),
                  'admin?': 'boolean',
                  'avatar_template?': 'string',
                  'can_delete?': 'boolean',
                  'can_edit?': 'boolean',
                  'can_recover?': 'boolean',
                  'can_view_edit_history?': 'boolean',
                  'can_wiki?': 'boolean',
                  'cooked?': 'string',
                  'created_at?': 'string',
                  'deleted_at?': 'string | null',
                  'display_username?': 'string | null',
                  'edit_reason?': 'string | null',
                  'flair_bg_color?': 'string | null',
                  'flair_color?': 'string | null',
                  'flair_name?': 'string | null',
                  'flair_url?': 'string | null',
                  'hidden?': 'boolean',
                  'id?': 'number.integer',
                  'incoming_link_count?': 'number.integer',
                  'moderator?': 'boolean',
                  'name?': 'string | null',
                  'post_number?': 'number.integer',
                  'post_type?': 'number.integer',
                  'primary_group_name?': 'string | null',
                  'quote_count?': 'number.integer',
                  'raw?': 'string',
                  'readers_count?': 'number.integer',
                  'reads?': 'number.integer',
                  'reply_count?': 'number.integer',
                  'reply_to_post_number?': 'string | null',
                  'reviewable_id?': 'string | null',
                  'reviewable_score_count?': 'number.integer',
                  'reviewable_score_pending_count?': 'number.integer',
                  'score?': 'number.integer',
                  'staff?': 'boolean',
                  'topic_id?': 'number.integer',
                  'topic_slug?': 'string',
                  'trust_level?': 'number.integer',
                  'updated_at?': 'string',
                  'user_deleted?': 'boolean',
                  'user_id?': 'number.integer',
                  'user_title?': 'string | null',
                  'username?': 'string',
                  'version?': 'number.integer',
                  'wiki?': 'boolean',
                  'yours?': 'boolean',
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
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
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
                type({
                  'post?': type({
                    'actions_summary?': type(
                      type({ 'can_act?': 'boolean', 'id?': 'number.integer' }),
                    ).array(),
                    'admin?': 'boolean',
                    'avatar_template?': 'string',
                    'can_delete?': 'boolean',
                    'can_edit?': 'boolean',
                    'can_recover?': 'boolean',
                    'can_view_edit_history?': 'boolean',
                    'can_wiki?': 'boolean',
                    'cooked?': 'string',
                    'created_at?': 'string',
                    'deleted_at?': 'string | null',
                    'display_username?': 'string | null',
                    'draft_sequence?': 'number.integer',
                    'edit_reason?': 'string | null',
                    'flair_bg_color?': 'string | null',
                    'flair_color?': 'string | null',
                    'flair_url?': 'string | null',
                    'hidden?': 'boolean',
                    'id?': 'number.integer',
                    'incoming_link_count?': 'number.integer',
                    'moderator?': 'boolean',
                    'name?': 'string | null',
                    'post_number?': 'number.integer',
                    'post_type?': 'number.integer',
                    'primary_group_name?': 'string | null',
                    'quote_count?': 'number.integer',
                    'readers_count?': 'number.integer',
                    'reads?': 'number.integer',
                    'reply_count?': 'number.integer',
                    'reply_to_post_number?': 'string | null',
                    'reviewable_id?': 'string | null',
                    'reviewable_score_count?': 'number.integer',
                    'reviewable_score_pending_count?': 'number.integer',
                    'score?': 'number',
                    'staff?': 'boolean',
                    'topic_id?': 'number.integer',
                    'topic_slug?': 'string',
                    'trust_level?': 'number.integer',
                    'updated_at?': 'string',
                    'user_deleted?': 'boolean',
                    'user_id?': 'number.integer',
                    'user_title?': 'string | null',
                    'username?': 'string',
                    'version?': 'number.integer',
                    'wiki?': 'boolean',
                    'yours?': 'boolean',
                  }),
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
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    validator('json', type({ 'post?': type({ 'edit_reason?': 'string', raw: 'string' }) })),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'json',
      type({
        'force_destroy?': type('boolean').describe(
          'The `SiteSetting.can_permanently_delete` needs to be\nenabled first before this param can be used. Also this endpoint\nneeds to be called first without `force_destroy` and then followed\nup with a second call 5 minutes later with `force_destroy` to\npermanently delete.',
        ),
        '+': 'reject',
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
          content: { 'application/json': { schema: resolver(type({ 'locked?': 'boolean' })) } },
          description: 'post updated',
        },
      },
      summary: 'Lock a post from being edited',
      tags: ['Posts'],
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    validator('json', type({ locked: 'string' })),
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
                type(
                  type(
                    type({
                      actions_summary: type(
                        type({ can_act: 'boolean', id: 'number.integer', '+': 'reject' }),
                      ).array(),
                      admin: 'boolean',
                      avatar_template: 'string',
                      bookmarked: 'boolean',
                      can_delete: 'boolean',
                      can_edit: 'boolean',
                      can_recover: 'boolean',
                      can_view_edit_history: 'boolean',
                      can_wiki: 'boolean',
                      cooked: 'string',
                      created_at: 'string',
                      deleted_at: 'string | null',
                      display_username: 'string | null',
                      edit_reason: 'string | null',
                      flair_bg_color: 'string | null',
                      flair_color: 'string | null',
                      flair_name: 'string | null',
                      flair_url: 'string | null',
                      hidden: 'boolean',
                      id: 'number.integer',
                      incoming_link_count: 'number.integer',
                      moderator: 'boolean',
                      name: 'string | null',
                      post_number: 'number.integer',
                      post_type: 'number.integer',
                      primary_group_name: 'string | null',
                      quote_count: 'number.integer',
                      readers_count: 'number.integer',
                      reads: 'number.integer',
                      reply_count: 'number.integer',
                      reply_to_post_number: 'number.integer',
                      reply_to_user: type({
                        avatar_template: 'string',
                        'name?': 'string',
                        username: 'string',
                        '+': 'reject',
                      }),
                      reviewable_id: 'string | null',
                      reviewable_score_count: 'number.integer',
                      reviewable_score_pending_count: 'number.integer',
                      score: 'number.integer',
                      staff: 'boolean',
                      topic_id: 'number.integer',
                      topic_slug: 'string',
                      trust_level: 'number.integer',
                      updated_at: 'string',
                      user_deleted: 'boolean',
                      user_id: 'number.integer',
                      user_title: 'string | null',
                      username: 'string',
                      version: 'number.integer',
                      wiki: 'boolean',
                      yours: 'boolean',
                    }),
                  ).array(),
                )
                  .and(type('unknown[] >= 1'))
                  .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              ),
            },
          },
          description: 'post replies',
        },
      },
      summary: 'List replies to a post',
      tags: ['Posts'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
