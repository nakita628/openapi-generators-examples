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
      operationId: 'getPost',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    actions_summary: Type.Optional(
                      Type.Array(
                        Type.Object({
                          can_act: Type.Optional(Type.Boolean()),
                          id: Type.Optional(Type.Integer()),
                        }),
                      ),
                    ),
                    admin: Type.Optional(Type.Boolean()),
                    avatar_template: Type.Optional(Type.String()),
                    can_delete: Type.Optional(Type.Boolean()),
                    can_edit: Type.Optional(Type.Boolean()),
                    can_recover: Type.Optional(Type.Boolean()),
                    can_view_edit_history: Type.Optional(Type.Boolean()),
                    can_wiki: Type.Optional(Type.Boolean()),
                    cooked: Type.Optional(Type.String()),
                    created_at: Type.Optional(Type.String()),
                    deleted_at: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    display_username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    edit_reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    flair_bg_color: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    flair_color: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    flair_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    flair_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    hidden: Type.Optional(Type.Boolean()),
                    id: Type.Optional(Type.Integer()),
                    incoming_link_count: Type.Optional(Type.Integer()),
                    moderator: Type.Optional(Type.Boolean()),
                    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    post_number: Type.Optional(Type.Integer()),
                    post_type: Type.Optional(Type.Integer()),
                    primary_group_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    quote_count: Type.Optional(Type.Integer()),
                    raw: Type.Optional(Type.String()),
                    readers_count: Type.Optional(Type.Integer()),
                    reads: Type.Optional(Type.Integer()),
                    reply_count: Type.Optional(Type.Integer()),
                    reply_to_post_number: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    reviewable_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    reviewable_score_count: Type.Optional(Type.Integer()),
                    reviewable_score_pending_count: Type.Optional(Type.Integer()),
                    score: Type.Optional(Type.Integer()),
                    staff: Type.Optional(Type.Boolean()),
                    topic_id: Type.Optional(Type.Integer()),
                    topic_slug: Type.Optional(Type.String()),
                    trust_level: Type.Optional(Type.Integer()),
                    updated_at: Type.Optional(Type.String()),
                    user_deleted: Type.Optional(Type.Boolean()),
                    user_id: Type.Optional(Type.Integer()),
                    user_title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    username: Type.Optional(Type.String()),
                    version: Type.Optional(Type.Integer()),
                    wiki: Type.Optional(Type.Boolean()),
                    yours: Type.Optional(Type.Boolean()),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    post: Type.Optional(
                      Type.Object({
                        actions_summary: Type.Optional(
                          Type.Array(
                            Type.Object({
                              can_act: Type.Optional(Type.Boolean()),
                              id: Type.Optional(Type.Integer()),
                            }),
                          ),
                        ),
                        admin: Type.Optional(Type.Boolean()),
                        avatar_template: Type.Optional(Type.String()),
                        can_delete: Type.Optional(Type.Boolean()),
                        can_edit: Type.Optional(Type.Boolean()),
                        can_recover: Type.Optional(Type.Boolean()),
                        can_view_edit_history: Type.Optional(Type.Boolean()),
                        can_wiki: Type.Optional(Type.Boolean()),
                        cooked: Type.Optional(Type.String()),
                        created_at: Type.Optional(Type.String()),
                        deleted_at: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        display_username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        draft_sequence: Type.Optional(Type.Integer()),
                        edit_reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        flair_bg_color: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        flair_color: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        flair_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        hidden: Type.Optional(Type.Boolean()),
                        id: Type.Optional(Type.Integer()),
                        incoming_link_count: Type.Optional(Type.Integer()),
                        moderator: Type.Optional(Type.Boolean()),
                        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        post_number: Type.Optional(Type.Integer()),
                        post_type: Type.Optional(Type.Integer()),
                        primary_group_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        quote_count: Type.Optional(Type.Integer()),
                        readers_count: Type.Optional(Type.Integer()),
                        reads: Type.Optional(Type.Integer()),
                        reply_count: Type.Optional(Type.Integer()),
                        reply_to_post_number: Type.Optional(
                          Type.Union([Type.String(), Type.Null()]),
                        ),
                        reviewable_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        reviewable_score_count: Type.Optional(Type.Integer()),
                        reviewable_score_pending_count: Type.Optional(Type.Integer()),
                        score: Type.Optional(Type.Number()),
                        staff: Type.Optional(Type.Boolean()),
                        topic_id: Type.Optional(Type.Integer()),
                        topic_slug: Type.Optional(Type.String()),
                        trust_level: Type.Optional(Type.Integer()),
                        updated_at: Type.Optional(Type.String()),
                        user_deleted: Type.Optional(Type.Boolean()),
                        user_id: Type.Optional(Type.Integer()),
                        user_title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        username: Type.Optional(Type.String()),
                        version: Type.Optional(Type.Integer()),
                        wiki: Type.Optional(Type.Boolean()),
                        yours: Type.Optional(Type.Boolean()),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          post: Type.Optional(
            Type.Object({ edit_reason: Type.Optional(Type.String()), raw: Type.String() }),
          ),
        }),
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
  .put(
    '/posts/:id/locked.json',
    describeRoute({
      operationId: 'lockPost',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ locked: Type.Optional(Type.Boolean()) })),
              ),
            },
          },
          description: 'post updated',
        },
      },
      summary: 'Lock a post from being edited',
      tags: ['Posts'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ locked: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      actions_summary: Type.Array(
                        Type.Object(
                          { can_act: Type.Boolean(), id: Type.Integer() },
                          { additionalProperties: false },
                        ),
                      ),
                      admin: Type.Boolean(),
                      avatar_template: Type.String(),
                      bookmarked: Type.Boolean(),
                      can_delete: Type.Boolean(),
                      can_edit: Type.Boolean(),
                      can_recover: Type.Boolean(),
                      can_view_edit_history: Type.Boolean(),
                      can_wiki: Type.Boolean(),
                      cooked: Type.String(),
                      created_at: Type.String(),
                      deleted_at: Type.Union([Type.String(), Type.Null()]),
                      display_username: Type.Union([Type.String(), Type.Null()]),
                      edit_reason: Type.Union([Type.String(), Type.Null()]),
                      flair_bg_color: Type.Union([Type.String(), Type.Null()]),
                      flair_color: Type.Union([Type.String(), Type.Null()]),
                      flair_name: Type.Union([Type.String(), Type.Null()]),
                      flair_url: Type.Union([Type.String(), Type.Null()]),
                      hidden: Type.Boolean(),
                      id: Type.Integer(),
                      incoming_link_count: Type.Integer(),
                      moderator: Type.Boolean(),
                      name: Type.Union([Type.String(), Type.Null()]),
                      post_number: Type.Integer(),
                      post_type: Type.Integer(),
                      primary_group_name: Type.Union([Type.String(), Type.Null()]),
                      quote_count: Type.Integer(),
                      readers_count: Type.Integer(),
                      reads: Type.Integer(),
                      reply_count: Type.Integer(),
                      reply_to_post_number: Type.Integer(),
                      reply_to_user: Type.Object(
                        {
                          avatar_template: Type.String(),
                          name: Type.Optional(Type.String()),
                          username: Type.String(),
                        },
                        { additionalProperties: false },
                      ),
                      reviewable_id: Type.Union([Type.String(), Type.Null()]),
                      reviewable_score_count: Type.Integer(),
                      reviewable_score_pending_count: Type.Integer(),
                      score: Type.Integer(),
                      staff: Type.Boolean(),
                      topic_id: Type.Integer(),
                      topic_slug: Type.String(),
                      trust_level: Type.Integer(),
                      updated_at: Type.String(),
                      user_deleted: Type.Boolean(),
                      user_id: Type.Integer(),
                      user_title: Type.Union([Type.String(), Type.Null()]),
                      username: Type.String(),
                      version: Type.Integer(),
                      wiki: Type.Boolean(),
                      yours: Type.Boolean(),
                    }),
                    { minItems: 1, uniqueItems: true },
                  ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
