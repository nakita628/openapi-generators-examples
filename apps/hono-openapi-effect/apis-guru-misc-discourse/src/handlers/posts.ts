import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    actions_summary: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          can_act: Schema.optionalKey(Schema.Boolean),
                          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        }),
                      ),
                    ),
                    admin: Schema.optionalKey(Schema.Boolean),
                    avatar_template: Schema.optionalKey(Schema.String),
                    can_delete: Schema.optionalKey(Schema.Boolean),
                    can_edit: Schema.optionalKey(Schema.Boolean),
                    can_recover: Schema.optionalKey(Schema.Boolean),
                    can_view_edit_history: Schema.optionalKey(Schema.Boolean),
                    can_wiki: Schema.optionalKey(Schema.Boolean),
                    cooked: Schema.optionalKey(Schema.String),
                    created_at: Schema.optionalKey(Schema.String),
                    deleted_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    display_username: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    edit_reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    flair_bg_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    flair_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    flair_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    flair_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    hidden: Schema.optionalKey(Schema.Boolean),
                    id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    incoming_link_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    moderator: Schema.optionalKey(Schema.Boolean),
                    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    post_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    post_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    primary_group_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    quote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    raw: Schema.optionalKey(Schema.String),
                    readers_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    reads: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    reply_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    reply_to_post_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    reviewable_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    reviewable_score_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    reviewable_score_pending_count: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()),
                    ),
                    score: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    staff: Schema.optionalKey(Schema.Boolean),
                    topic_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    topic_slug: Schema.optionalKey(Schema.String),
                    trust_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    updated_at: Schema.optionalKey(Schema.String),
                    user_deleted: Schema.optionalKey(Schema.Boolean),
                    user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    user_title: Schema.optionalKey(Schema.NullOr(Schema.String)),
                    username: Schema.optionalKey(Schema.String),
                    version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    wiki: Schema.optionalKey(Schema.Boolean),
                    yours: Schema.optionalKey(Schema.Boolean),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    post: Schema.optionalKey(
                      Schema.Struct({
                        actions_summary: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              can_act: Schema.optionalKey(Schema.Boolean),
                              id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            }),
                          ),
                        ),
                        admin: Schema.optionalKey(Schema.Boolean),
                        avatar_template: Schema.optionalKey(Schema.String),
                        can_delete: Schema.optionalKey(Schema.Boolean),
                        can_edit: Schema.optionalKey(Schema.Boolean),
                        can_recover: Schema.optionalKey(Schema.Boolean),
                        can_view_edit_history: Schema.optionalKey(Schema.Boolean),
                        can_wiki: Schema.optionalKey(Schema.Boolean),
                        cooked: Schema.optionalKey(Schema.String),
                        created_at: Schema.optionalKey(Schema.String),
                        deleted_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        display_username: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        draft_sequence: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        edit_reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        flair_bg_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        flair_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        flair_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        hidden: Schema.optionalKey(Schema.Boolean),
                        id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        incoming_link_count: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                        moderator: Schema.optionalKey(Schema.Boolean),
                        name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        post_number: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        post_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        primary_group_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        quote_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        readers_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        reads: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        reply_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        reply_to_post_number: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        reviewable_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        reviewable_score_count: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                        reviewable_score_pending_count: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()),
                        ),
                        score: Schema.optionalKey(Schema.Number),
                        staff: Schema.optionalKey(Schema.Boolean),
                        topic_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        topic_slug: Schema.optionalKey(Schema.String),
                        trust_level: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        updated_at: Schema.optionalKey(Schema.String),
                        user_deleted: Schema.optionalKey(Schema.Boolean),
                        user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        user_title: Schema.optionalKey(Schema.NullOr(Schema.String)),
                        username: Schema.optionalKey(Schema.String),
                        version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        wiki: Schema.optionalKey(Schema.Boolean),
                        yours: Schema.optionalKey(Schema.Boolean),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          post: Schema.optionalKey(
            Schema.Struct({ edit_reason: Schema.optionalKey(Schema.String), raw: Schema.String }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            force_destroy: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'The `SiteSetting.can_permanently_delete` needs to be\nenabled first before this param can be used. Also this endpoint\nneeds to be called first without `force_destroy` and then followed\nup with a second call 5 minutes later with `force_destroy` to\npermanently delete.',
                jsonSchemaExamples: [true],
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['force_destroy'].includes(key)),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ locked: Schema.optionalKey(Schema.Boolean) }),
                ),
              ),
            },
          },
          description: 'post updated',
        },
      },
      summary: 'Lock a post from being edited',
      tags: ['Posts'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'api-key': Schema.String, 'api-username': Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ locked: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      actions_summary: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            can_act: Schema.Boolean,
                            id: Schema.Number.check(Schema.isInt()),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) => ['can_act', 'id'].includes(key)),
                          ),
                        ),
                      ),
                      admin: Schema.Boolean,
                      avatar_template: Schema.String,
                      bookmarked: Schema.Boolean,
                      can_delete: Schema.Boolean,
                      can_edit: Schema.Boolean,
                      can_recover: Schema.Boolean,
                      can_view_edit_history: Schema.Boolean,
                      can_wiki: Schema.Boolean,
                      cooked: Schema.String,
                      created_at: Schema.String,
                      deleted_at: Schema.NullOr(Schema.String),
                      display_username: Schema.NullOr(Schema.String),
                      edit_reason: Schema.NullOr(Schema.String),
                      flair_bg_color: Schema.NullOr(Schema.String),
                      flair_color: Schema.NullOr(Schema.String),
                      flair_name: Schema.NullOr(Schema.String),
                      flair_url: Schema.NullOr(Schema.String),
                      hidden: Schema.Boolean,
                      id: Schema.Number.check(Schema.isInt()),
                      incoming_link_count: Schema.Number.check(Schema.isInt()),
                      moderator: Schema.Boolean,
                      name: Schema.NullOr(Schema.String),
                      post_number: Schema.Number.check(Schema.isInt()),
                      post_type: Schema.Number.check(Schema.isInt()),
                      primary_group_name: Schema.NullOr(Schema.String),
                      quote_count: Schema.Number.check(Schema.isInt()),
                      readers_count: Schema.Number.check(Schema.isInt()),
                      reads: Schema.Number.check(Schema.isInt()),
                      reply_count: Schema.Number.check(Schema.isInt()),
                      reply_to_post_number: Schema.Number.check(Schema.isInt()),
                      reply_to_user: Schema.StructWithRest(
                        Schema.Struct({
                          avatar_template: Schema.String,
                          name: Schema.optionalKey(Schema.String),
                          username: Schema.String,
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['avatar_template', 'name', 'username'].includes(key),
                          ),
                        ),
                      ),
                      reviewable_id: Schema.NullOr(Schema.String),
                      reviewable_score_count: Schema.Number.check(Schema.isInt()),
                      reviewable_score_pending_count: Schema.Number.check(Schema.isInt()),
                      score: Schema.Number.check(Schema.isInt()),
                      staff: Schema.Boolean,
                      topic_id: Schema.Number.check(Schema.isInt()),
                      topic_slug: Schema.String,
                      trust_level: Schema.Number.check(Schema.isInt()),
                      updated_at: Schema.String,
                      user_deleted: Schema.Boolean,
                      user_id: Schema.Number.check(Schema.isInt()),
                      user_title: Schema.NullOr(Schema.String),
                      username: Schema.String,
                      version: Schema.Number.check(Schema.isInt()),
                      wiki: Schema.Boolean,
                      yours: Schema.Boolean,
                    }),
                  ).check(Schema.isMinLength(1), Schema.isUnique()),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
