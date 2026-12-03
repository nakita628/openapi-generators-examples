import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Integer(),
                    username: Type.String(),
                    avatar_template: Type.String(),
                    created_at: Type.String(),
                    cooked: Type.String(),
                    post_number: Type.Integer(),
                    post_type: Type.Integer(),
                    posts_count: Type.Integer(),
                    updated_at: Type.String(),
                    reply_count: Type.Integer(),
                    reply_to_post_number: Type.Union([Type.String(), Type.Null()]),
                    quote_count: Type.Integer(),
                    incoming_link_count: Type.Integer(),
                    reads: Type.Integer(),
                    readers_count: Type.Integer(),
                    score: Type.Number(),
                    yours: Type.Boolean(),
                    topic_id: Type.Integer(),
                    topic_slug: Type.String(),
                    primary_group_name: Type.Union([Type.String(), Type.Null()]),
                    flair_name: Type.Union([Type.String(), Type.Null()]),
                    flair_url: Type.Union([Type.String(), Type.Null()]),
                    flair_bg_color: Type.Union([Type.String(), Type.Null()]),
                    flair_color: Type.Union([Type.String(), Type.Null()]),
                    flair_group_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                    version: Type.Integer(),
                    can_edit: Type.Boolean(),
                    can_delete: Type.Boolean(),
                    can_recover: Type.Boolean(),
                    can_see_hidden_post: Type.Optional(Type.Boolean()),
                    can_wiki: Type.Boolean(),
                    user_title: Type.Union([Type.String(), Type.Null()]),
                    bookmarked: Type.Boolean(),
                    raw: Type.String(),
                    actions_summary: Type.Array(
                      Type.Object(
                        {
                          id: Type.Integer({
                            description: '`2`: like, `3`, `4`, `6`, `7`, `8`: flag',
                          }),
                          count: Type.Optional(Type.Integer()),
                          acted: Type.Optional(Type.Boolean()),
                          can_undo: Type.Optional(Type.Boolean()),
                          can_act: Type.Optional(Type.Boolean()),
                        },
                        { additionalProperties: false },
                      ),
                    ),
                    moderator: Type.Boolean(),
                    admin: Type.Boolean(),
                    staff: Type.Boolean(),
                    user_id: Type.Integer(),
                    hidden: Type.Boolean(),
                    trust_level: Type.Integer(),
                    deleted_at: Type.Union([Type.String(), Type.Null()]),
                    user_deleted: Type.Boolean(),
                    edit_reason: Type.Union([Type.String(), Type.Null()]),
                    can_view_edit_history: Type.Boolean(),
                    wiki: Type.Boolean(),
                    reviewable_id: Type.Union([Type.Integer(), Type.Null()]),
                    reviewable_score_count: Type.Integer(),
                    reviewable_score_pending_count: Type.Integer(),
                    post_url: Type.String(),
                    mentioned_users: Type.Optional(Type.Array(Type.Any())),
                    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    display_username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      post: Type.Object(
                        {
                          id: Type.Integer(),
                          username: Type.String(),
                          avatar_template: Type.String(),
                          created_at: Type.String(),
                          cooked: Type.String(),
                          post_number: Type.Integer(),
                          post_type: Type.Integer(),
                          posts_count: Type.Integer(),
                          updated_at: Type.String(),
                          reply_count: Type.Integer(),
                          reply_to_post_number: Type.Union([Type.String(), Type.Null()]),
                          quote_count: Type.Integer(),
                          incoming_link_count: Type.Integer(),
                          reads: Type.Integer(),
                          readers_count: Type.Integer(),
                          score: Type.Number(),
                          yours: Type.Boolean(),
                          topic_id: Type.Integer(),
                          topic_slug: Type.String(),
                          primary_group_name: Type.Union([Type.String(), Type.Null()]),
                          flair_name: Type.Union([Type.String(), Type.Null()]),
                          flair_url: Type.Union([Type.String(), Type.Null()]),
                          flair_bg_color: Type.Union([Type.String(), Type.Null()]),
                          flair_color: Type.Union([Type.String(), Type.Null()]),
                          flair_group_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                          badges_granted: Type.Optional(Type.Array(Type.Any())),
                          version: Type.Integer(),
                          can_edit: Type.Boolean(),
                          can_delete: Type.Boolean(),
                          can_recover: Type.Boolean(),
                          can_see_hidden_post: Type.Optional(Type.Boolean()),
                          can_wiki: Type.Boolean(),
                          user_title: Type.Union([Type.String(), Type.Null()]),
                          bookmarked: Type.Boolean(),
                          raw: Type.String(),
                          actions_summary: Type.Array(
                            Type.Object(
                              { id: Type.Integer(), can_act: Type.Boolean() },
                              { additionalProperties: false },
                            ),
                          ),
                          moderator: Type.Boolean(),
                          admin: Type.Boolean(),
                          staff: Type.Boolean(),
                          user_id: Type.Integer(),
                          draft_sequence: Type.Integer(),
                          hidden: Type.Boolean(),
                          trust_level: Type.Integer(),
                          deleted_at: Type.Union([Type.String(), Type.Null()]),
                          user_deleted: Type.Boolean(),
                          edit_reason: Type.Union([Type.String(), Type.Null()]),
                          can_view_edit_history: Type.Boolean(),
                          wiki: Type.Boolean(),
                          reviewable_id: Type.Union([Type.Integer(), Type.Null()]),
                          reviewable_score_count: Type.Integer(),
                          reviewable_score_pending_count: Type.Integer(),
                          post_url: Type.String(),
                          post_localizations: Type.Optional(Type.Array(Type.Any())),
                          mentioned_users: Type.Optional(Type.Array(Type.Any())),
                          name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          display_username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            post: Type.Optional(
              Type.Object(
                { raw: Type.String(), edit_reason: Type.Optional(Type.String()) },
                { additionalProperties: false },
              ),
            ),
            bypass_bump: Type.Optional(
              Type.Boolean({
                description:
                  'Skip bumping the topic when updating the post. Requires\nstaff or TL4 permissions.',
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            force_destroy: Type.Optional(
              Type.Boolean({
                description:
                  'The `SiteSetting.can_permanently_delete` needs to be\nenabled first before this param can be used. Also this endpoint\nneeds to be called first without `force_destroy` and then followed\nup with a second call 5 minutes later with `force_destroy` to\npermanently delete.',
                examples: [true],
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      id: Type.Integer(),
                      name: Type.Union([Type.String(), Type.Null()]),
                      username: Type.String(),
                      avatar_template: Type.String(),
                      created_at: Type.String(),
                      cooked: Type.String(),
                      post_number: Type.Integer(),
                      post_type: Type.Integer(),
                      posts_count: Type.Integer(),
                      updated_at: Type.String(),
                      reply_count: Type.Integer(),
                      reply_to_post_number: Type.Integer(),
                      quote_count: Type.Integer(),
                      incoming_link_count: Type.Integer(),
                      reads: Type.Integer(),
                      readers_count: Type.Integer(),
                      score: Type.Number(),
                      yours: Type.Boolean(),
                      topic_id: Type.Integer(),
                      topic_slug: Type.String(),
                      display_username: Type.Union([Type.String(), Type.Null()]),
                      primary_group_name: Type.Union([Type.String(), Type.Null()]),
                      flair_name: Type.Union([Type.String(), Type.Null()]),
                      flair_url: Type.Union([Type.String(), Type.Null()]),
                      flair_bg_color: Type.Union([Type.String(), Type.Null()]),
                      flair_color: Type.Union([Type.String(), Type.Null()]),
                      flair_group_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                      version: Type.Integer(),
                      can_edit: Type.Boolean(),
                      can_delete: Type.Boolean(),
                      can_recover: Type.Boolean(),
                      can_see_hidden_post: Type.Boolean(),
                      can_wiki: Type.Boolean(),
                      user_title: Type.Union([Type.String(), Type.Null()]),
                      reply_to_user: Type.Object(
                        {
                          id: Type.Optional(Type.Integer()),
                          username: Type.String(),
                          name: Type.Optional(Type.String()),
                          avatar_template: Type.String(),
                        },
                        { additionalProperties: false },
                      ),
                      bookmarked: Type.Boolean(),
                      actions_summary: Type.Array(
                        Type.Object(
                          { id: Type.Integer(), can_act: Type.Boolean() },
                          { additionalProperties: false },
                        ),
                      ),
                      moderator: Type.Boolean(),
                      admin: Type.Boolean(),
                      staff: Type.Boolean(),
                      user_id: Type.Integer(),
                      hidden: Type.Boolean(),
                      trust_level: Type.Integer(),
                      deleted_at: Type.Union([Type.String(), Type.Null()]),
                      user_deleted: Type.Boolean(),
                      edit_reason: Type.Union([Type.String(), Type.Null()]),
                      can_view_edit_history: Type.Boolean(),
                      wiki: Type.Boolean(),
                      reviewable_id: Type.Union([Type.Integer(), Type.Null()]),
                      reviewable_score_count: Type.Integer(),
                      reviewable_score_pending_count: Type.Integer(),
                      post_url: Type.String(),
                    }),
                    { uniqueItems: true },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    locked: Type.Boolean({ description: 'Whether the post is locked' }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          locked: Type.String({ description: 'Whether to lock the post (true/false)' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
