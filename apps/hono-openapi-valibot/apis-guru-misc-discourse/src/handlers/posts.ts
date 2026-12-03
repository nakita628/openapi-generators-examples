import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.partial(
                  v.object({
                    actions_summary: v.array(
                      v.partial(
                        v.object({ can_act: v.boolean(), id: v.pipe(v.number(), v.integer()) }),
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
                    display_username: v.nullable(v.string()),
                    edit_reason: v.nullable(v.string()),
                    flair_bg_color: v.nullable(v.string()),
                    flair_color: v.nullable(v.string()),
                    flair_name: v.nullable(v.string()),
                    flair_url: v.nullable(v.string()),
                    hidden: v.boolean(),
                    id: v.pipe(v.number(), v.integer()),
                    incoming_link_count: v.pipe(v.number(), v.integer()),
                    moderator: v.boolean(),
                    name: v.nullable(v.string()),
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
              ),
            },
          },
          description: 'latest posts',
        },
      },
      summary: 'Retrieve a single post',
      tags: ['Posts'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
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
                v.partial(
                  v.object({
                    post: v.partial(
                      v.object({
                        actions_summary: v.array(
                          v.partial(
                            v.object({ can_act: v.boolean(), id: v.pipe(v.number(), v.integer()) }),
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
                        display_username: v.nullable(v.string()),
                        draft_sequence: v.pipe(v.number(), v.integer()),
                        edit_reason: v.nullable(v.string()),
                        flair_bg_color: v.nullable(v.string()),
                        flair_color: v.nullable(v.string()),
                        flair_url: v.nullable(v.string()),
                        hidden: v.boolean(),
                        id: v.pipe(v.number(), v.integer()),
                        incoming_link_count: v.pipe(v.number(), v.integer()),
                        moderator: v.boolean(),
                        name: v.nullable(v.string()),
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
                  }),
                ),
              ),
            },
          },
          description: 'post updated',
        },
      },
      summary: 'Update a single post',
      tags: ['Posts'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
    validator(
      'json',
      v.partial(
        v.object({ post: v.object({ edit_reason: v.optional(v.string()), raw: v.string() }) }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.strictObject({
          force_destroy: v.pipe(
            v.boolean(),
            v.description(
              'The `SiteSetting.can_permanently_delete` needs to be\nenabled first before this param can be used. Also this endpoint\nneeds to be called first without `force_destroy` and then followed\nup with a second call 5 minutes later with `force_destroy` to\npermanently delete.',
            ),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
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
            'application/json': { schema: resolver(v.partial(v.object({ locked: v.boolean() }))) },
          },
          description: 'post updated',
        },
      },
      summary: 'Lock a post from being edited',
      tags: ['Posts'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
    validator('json', v.object({ locked: v.string() })),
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
                v.pipe(
                  v.array(
                    v.object({
                      actions_summary: v.array(
                        v.strictObject({
                          can_act: v.boolean(),
                          id: v.pipe(v.number(), v.integer()),
                        }),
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
                      edit_reason: v.nullable(v.string()),
                      flair_bg_color: v.nullable(v.string()),
                      flair_color: v.nullable(v.string()),
                      flair_name: v.nullable(v.string()),
                      flair_url: v.nullable(v.string()),
                      hidden: v.boolean(),
                      id: v.pipe(v.number(), v.integer()),
                      incoming_link_count: v.pipe(v.number(), v.integer()),
                      moderator: v.boolean(),
                      name: v.nullable(v.string()),
                      post_number: v.pipe(v.number(), v.integer()),
                      post_type: v.pipe(v.number(), v.integer()),
                      primary_group_name: v.nullable(v.string()),
                      quote_count: v.pipe(v.number(), v.integer()),
                      readers_count: v.pipe(v.number(), v.integer()),
                      reads: v.pipe(v.number(), v.integer()),
                      reply_count: v.pipe(v.number(), v.integer()),
                      reply_to_post_number: v.pipe(v.number(), v.integer()),
                      reply_to_user: v.strictObject({
                        avatar_template: v.string(),
                        name: v.optional(v.string()),
                        username: v.string(),
                      }),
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
                  v.minLength(1),
                  v.check((input) => new Set(input).size === input.length),
                ),
              ),
            },
          },
          description: 'post replies',
        },
      },
      summary: 'List replies to a post',
      tags: ['Posts'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
