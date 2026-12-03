import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const postsHandler = new Hono()
  .get(
    '/posts/:id.json',
    describeRoute({
      summary: 'Retrieve a single post',
      tags: ['Posts'],
      operationId: 'getPost',
      description:
        'This endpoint can be used to get the number of likes on a post using the\n`actions_summary` property in the response. `actions_summary` responses\nwith the id of `2` signify a `like`. If there are no `actions_summary`\nitems with the id of `2`, that means there are 0 likes. Other ids likely\nrefer to various different flag types.\n',
      responses: {
        '200': {
          description: 'single reviewable post',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  id: 'number.integer',
                  username: 'string',
                  avatar_template: 'string',
                  created_at: 'string',
                  cooked: 'string',
                  post_number: 'number.integer',
                  post_type: 'number.integer',
                  posts_count: 'number.integer',
                  updated_at: 'string',
                  reply_count: 'number.integer',
                  reply_to_post_number: 'string | null',
                  quote_count: 'number.integer',
                  incoming_link_count: 'number.integer',
                  reads: 'number.integer',
                  readers_count: 'number.integer',
                  score: 'number',
                  yours: 'boolean',
                  topic_id: 'number.integer',
                  topic_slug: 'string',
                  primary_group_name: 'string | null',
                  flair_name: 'string | null',
                  flair_url: 'string | null',
                  flair_bg_color: 'string | null',
                  flair_color: 'string | null',
                  'flair_group_id?': 'number.integer | null',
                  version: 'number.integer',
                  can_edit: 'boolean',
                  can_delete: 'boolean',
                  can_recover: 'boolean',
                  'can_see_hidden_post?': 'boolean',
                  can_wiki: 'boolean',
                  user_title: 'string | null',
                  bookmarked: 'boolean',
                  raw: 'string',
                  actions_summary: type(
                    type({
                      id: type('number.integer').describe(
                        '`2`: like, `3`, `4`, `6`, `7`, `8`: flag',
                      ),
                      'count?': 'number.integer',
                      'acted?': 'boolean',
                      'can_undo?': 'boolean',
                      'can_act?': 'boolean',
                      '+': 'reject',
                    }),
                  ).array(),
                  moderator: 'boolean',
                  admin: 'boolean',
                  staff: 'boolean',
                  user_id: 'number.integer',
                  hidden: 'boolean',
                  trust_level: 'number.integer',
                  deleted_at: 'string | null',
                  user_deleted: 'boolean',
                  edit_reason: 'string | null',
                  can_view_edit_history: 'boolean',
                  wiki: 'boolean',
                  reviewable_id: 'number.integer | null',
                  reviewable_score_count: 'number.integer',
                  reviewable_score_pending_count: 'number.integer',
                  post_url: 'string',
                  'mentioned_users?': 'unknown[]',
                  'name?': 'string | null',
                  'display_username?': 'string | null',
                  '+': 'delete',
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/posts/:id.json',
    describeRoute({
      summary: 'Update a single post',
      tags: ['Posts'],
      operationId: 'updatePost',
      responses: {
        '200': {
          description: 'post updated',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  post: type({
                    id: 'number.integer',
                    username: 'string',
                    avatar_template: 'string',
                    created_at: 'string',
                    cooked: 'string',
                    post_number: 'number.integer',
                    post_type: 'number.integer',
                    posts_count: 'number.integer',
                    updated_at: 'string',
                    reply_count: 'number.integer',
                    reply_to_post_number: 'string | null',
                    quote_count: 'number.integer',
                    incoming_link_count: 'number.integer',
                    reads: 'number.integer',
                    readers_count: 'number.integer',
                    score: 'number',
                    yours: 'boolean',
                    topic_id: 'number.integer',
                    topic_slug: 'string',
                    primary_group_name: 'string | null',
                    flair_name: 'string | null',
                    flair_url: 'string | null',
                    flair_bg_color: 'string | null',
                    flair_color: 'string | null',
                    'flair_group_id?': 'number.integer | null',
                    'badges_granted?': 'unknown[]',
                    version: 'number.integer',
                    can_edit: 'boolean',
                    can_delete: 'boolean',
                    can_recover: 'boolean',
                    'can_see_hidden_post?': 'boolean',
                    can_wiki: 'boolean',
                    user_title: 'string | null',
                    bookmarked: 'boolean',
                    raw: 'string',
                    actions_summary: type(
                      type({ id: 'number.integer', can_act: 'boolean', '+': 'reject' }),
                    ).array(),
                    moderator: 'boolean',
                    admin: 'boolean',
                    staff: 'boolean',
                    user_id: 'number.integer',
                    draft_sequence: 'number.integer',
                    hidden: 'boolean',
                    trust_level: 'number.integer',
                    deleted_at: 'string | null',
                    user_deleted: 'boolean',
                    edit_reason: 'string | null',
                    can_view_edit_history: 'boolean',
                    wiki: 'boolean',
                    reviewable_id: 'number.integer | null',
                    reviewable_score_count: 'number.integer',
                    reviewable_score_pending_count: 'number.integer',
                    post_url: 'string',
                    'post_localizations?': 'unknown[]',
                    'mentioned_users?': 'unknown[]',
                    'name?': 'string | null',
                    'display_username?': 'string | null',
                    '+': 'reject',
                  }),
                  '+': 'reject',
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'json',
      type({
        'post?': type({ raw: 'string', 'edit_reason?': 'string', '+': 'reject' }),
        'bypass_bump?': type('boolean').describe(
          'Skip bumping the topic when updating the post. Requires\nstaff or TL4 permissions.',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/posts/:id.json',
    describeRoute({
      summary: 'delete a single post',
      tags: ['Posts'],
      operationId: 'deletePost',
      responses: { '200': { description: 'success response' } },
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
  .get(
    '/posts/:id/replies.json',
    describeRoute({
      summary: 'List replies to a post',
      tags: ['Posts'],
      operationId: 'postReplies',
      responses: {
        '200': {
          description: 'post replies',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    id: 'number.integer',
                    name: 'string | null',
                    username: 'string',
                    avatar_template: 'string',
                    created_at: 'string',
                    cooked: 'string',
                    post_number: 'number.integer',
                    post_type: 'number.integer',
                    posts_count: 'number.integer',
                    updated_at: 'string',
                    reply_count: 'number.integer',
                    reply_to_post_number: 'number.integer',
                    quote_count: 'number.integer',
                    incoming_link_count: 'number.integer',
                    reads: 'number.integer',
                    readers_count: 'number.integer',
                    score: 'number',
                    yours: 'boolean',
                    topic_id: 'number.integer',
                    topic_slug: 'string',
                    display_username: 'string | null',
                    primary_group_name: 'string | null',
                    flair_name: 'string | null',
                    flair_url: 'string | null',
                    flair_bg_color: 'string | null',
                    flair_color: 'string | null',
                    'flair_group_id?': 'number.integer | null',
                    version: 'number.integer',
                    can_edit: 'boolean',
                    can_delete: 'boolean',
                    can_recover: 'boolean',
                    can_see_hidden_post: 'boolean',
                    can_wiki: 'boolean',
                    user_title: 'string | null',
                    reply_to_user: type({
                      'id?': 'number.integer',
                      username: 'string',
                      'name?': 'string',
                      avatar_template: 'string',
                      '+': 'reject',
                    }),
                    bookmarked: 'boolean',
                    actions_summary: type(
                      type({ id: 'number.integer', can_act: 'boolean', '+': 'reject' }),
                    ).array(),
                    moderator: 'boolean',
                    admin: 'boolean',
                    staff: 'boolean',
                    user_id: 'number.integer',
                    hidden: 'boolean',
                    trust_level: 'number.integer',
                    deleted_at: 'string | null',
                    user_deleted: 'boolean',
                    edit_reason: 'string | null',
                    can_view_edit_history: 'boolean',
                    wiki: 'boolean',
                    reviewable_id: 'number.integer | null',
                    reviewable_score_count: 'number.integer',
                    reviewable_score_pending_count: 'number.integer',
                    post_url: 'string',
                  }),
                )
                  .array()
                  .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/posts/:id/locked.json',
    describeRoute({
      summary: 'Lock a post from being edited',
      tags: ['Posts'],
      operationId: 'lockPost',
      responses: {
        '200': {
          description: 'post updated',
          content: {
            'application/json': {
              schema: resolver(
                type({ locked: type('boolean').describe('Whether the post is locked') }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    validator(
      'json',
      type({ locked: type('string').describe('Whether to lock the post (true/false)') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
