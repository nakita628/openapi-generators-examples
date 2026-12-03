import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  VectorSchema,
  FrameOffsetSchema,
  RegionSchema,
  FrameOffsetRegionSchema,
  EmojiSchema,
  CreateFolderRequestSchema,
  VariableCollectionChangeSchema,
  VariableModeChangeSchema,
  VariableChangeSchema,
  VariableModeValueSchema,
  CreateTeamRequestSchema,
  InviteTeamMembersRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/files/:file_key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.optionalKey(Schema.String),
          ids: Schema.optionalKey(Schema.String),
          depth: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          geometry: Schema.optionalKey(Schema.String),
          plugin_data: Schema.optionalKey(Schema.String),
          branch_data: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/nodes',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.String,
          version: Schema.optionalKey(Schema.String),
          depth: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          geometry: Schema.optionalKey(Schema.String),
          plugin_data: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/images/:file_key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.String,
          version: Schema.optionalKey(Schema.String),
          scale: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isGreaterThanOrEqualTo(0.01), Schema.isLessThanOrEqualTo(4)),
          ),
          format: Schema.Literals(['jpg', 'png', 'svg', 'pdf']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('png')),
          ),
          svg_outline_text: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          svg_include_id: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          svg_include_node_id: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          svg_simplify_stroke: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          contents_only: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          use_absolute_bounds: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/images',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/meta',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/files/:file_key/duplicate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder_id: Schema.String.annotate({
            description: 'The ID of the folder to create the duplicated file in.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/teams',
    sValidator('json', Schema.toStandardSchemaV1(CreateTeamRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/teams/:team_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/teams/:team_id/invites',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(InviteTeamMembersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/teams/:team_id/projects',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/meta',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/files',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          branch_data: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/teams/:team_id/folders',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CreateFolderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/versions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isLessThanOrEqualTo(50)),
          ),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/comments',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          as_md: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/files/:file_key/comments',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.String.annotate({
            description: 'The text contents of the comment to post.',
          }),
          comment_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the comment to reply to, if any. This must be a root comment. You cannot reply to other replies (a comment that has a parent_id).',
            }),
          ),
          client_meta: Schema.optionalKey(
            Schema.Union([
              VectorSchema,
              FrameOffsetSchema,
              RegionSchema,
              FrameOffsetRegionSchema,
            ]).annotate({ description: 'The position where to place the comment.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/files/:file_key/comments/:comment_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ file_key: Schema.String, comment_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/comments/:comment_id/reactions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ file_key: Schema.String, comment_id: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ cursor: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/files/:file_key/comments/:comment_id/reactions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ file_key: Schema.String, comment_id: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ emoji: EmojiSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/files/:file_key/comments/:comment_id/reactions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ file_key: Schema.String, comment_id: Schema.String }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ emoji: EmojiSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/teams/:team_id/components',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/components',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/components/:key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/teams/:team_id/component_sets',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/component_sets',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/component_sets/:key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/teams/:team_id/styles',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(30))),
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/styles',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/styles/:key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/activity_logs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          events: Schema.optionalKey(Schema.String),
          start_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          end_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('asc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/developer_logs',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token_type: Schema.optionalKey(
            Schema.Literals(['plan_access_token', 'developer_token', 'oauth_token']).annotate({
              description: 'Filter by the type of token used for authentication.',
            }),
          ),
          token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter by token value(s). Multiple values can be separated by commas.',
            }),
          ),
          token_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filter by token name prefix(es). Multiple values can be separated by commas.',
            }),
          ),
          user_email: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filter by user email prefix(es). Multiple values can be separated by commas.',
            }),
          ),
          ip_address: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filter by IP address prefix(es). Multiple values can be separated by commas.',
            }),
          ),
          event_source: Schema.optionalKey(
            Schema.Literals(['rest_api', 'mcp_server']).annotate({
              description: 'Filter by event source.',
            }),
          ),
          date_range: Schema.Literals(['last_24h', 'last_7d', 'last_30d'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('last_30d')))
            .annotate({ description: 'Filter by date range.' }),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
            .annotate({ description: 'Maximum number of entries to return.' }),
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A cursor returned from a previous request, used for pagination.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ai_usage/daily',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String,
          end_date: Schema.String,
          user_email: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          plugin_payment_token: Schema.optionalKey(Schema.String),
          user_id: Schema.optionalKey(Schema.String),
          community_file_id: Schema.optionalKey(Schema.String),
          plugin_id: Schema.optionalKey(Schema.String),
          widget_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/variables/local',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/variables/published',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/files/:file_key/variables',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            variableCollections: Schema.optionalKey(
              Schema.Array(VariableCollectionChangeSchema).annotate({
                description: 'For creating, updating, and deleting variable collections.',
              }),
            ),
            variableModes: Schema.optionalKey(
              Schema.Array(VariableModeChangeSchema).annotate({
                description:
                  'For creating, updating, and deleting modes within variable collections.',
              }),
            ),
            variables: Schema.optionalKey(
              Schema.Array(VariableChangeSchema).annotate({
                description: 'For creating, updating, and deleting variables.',
              }),
            ),
            variableModeValues: Schema.optionalKey(
              Schema.Array(VariableModeValueSchema).annotate({
                description: 'For setting a specific value, given a variable and a mode.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => Object.keys(input).length >= 1)),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/dev_resources',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ node_ids: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/dev_resources',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dev_resources: Schema.Array(
            Schema.Struct({
              id: Schema.String.annotate({ description: 'Unique identifier of the dev resource' }),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The name of the dev resource.' }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({ description: 'The URL of the dev resource.' }),
              ),
            }),
          ).annotate({ description: 'An array of dev resources.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dev_resources',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dev_resources: Schema.Array(
            Schema.Struct({
              name: Schema.String.annotate({ description: 'The name of the dev resource.' }),
              url: Schema.String.annotate({ description: 'The URL of the dev resource.' }),
              file_key: Schema.String.annotate({
                description: 'The file key where the dev resource belongs.',
              }),
              node_id: Schema.String.annotate({
                description: 'The target node to attach the dev resource to.',
              }),
            }),
          ).annotate({ description: 'An array of dev resources.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/files/:file_key/dev_resources/:dev_resource_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ file_key: Schema.String, dev_resource_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/analytics/libraries/:file_key/component/actions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          group_by: Schema.Literals(['component', 'team']),
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/analytics/libraries/:file_key/component/usages',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          group_by: Schema.Literals(['component', 'file']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/analytics/libraries/:file_key/style/actions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          group_by: Schema.Literals(['style', 'team']),
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/analytics/libraries/:file_key/style/usages',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          group_by: Schema.Literals(['style', 'file']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/analytics/libraries/:file_key/variable/actions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          group_by: Schema.Literals(['variable', 'team']),
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/analytics/libraries/:file_key/variable/usages',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          group_by: Schema.Literals(['variable', 'file']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/oembed',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String,
          maxwidth: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(800))),
          maxheight: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(450))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
