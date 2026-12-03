import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('param', Type.Object({ file_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        version: Type.Optional(Type.String()),
        ids: Type.Optional(Type.String()),
        depth: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        geometry: Type.Optional(Type.String()),
        plugin_data: Type.Optional(Type.String()),
        branch_data: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/nodes',
    tbValidator('param', Type.Object({ file_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        ids: Type.String(),
        version: Type.Optional(Type.String()),
        depth: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        geometry: Type.Optional(Type.String()),
        plugin_data: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/images/:file_key',
    tbValidator('param', Type.Object({ file_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        ids: Type.String(),
        version: Type.Optional(Type.String()),
        scale: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 0.01,
                () => 'must be >= 0.01',
              ),
              (value) => Number(value) <= 4,
              () => 'must be <= 4',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        format: Type.Optional(
          Type.Union(
            [Type.Literal('jpg'), Type.Literal('png'), Type.Literal('svg'), Type.Literal('pdf')],
            { default: 'png' },
          ),
        ),
        svg_outline_text: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        svg_include_id: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        svg_include_node_id: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        svg_simplify_stroke: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        contents_only: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        use_absolute_bounds: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/images',
    tbValidator('param', Type.Object({ file_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/meta',
    tbValidator('param', Type.Object({ file_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/files/:file_key/duplicate',
    tbValidator('param', Type.Object({ file_key: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        folder_id: Type.String({
          description: 'The ID of the folder to create the duplicated file in.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/teams', tbValidator('json', CreateTeamRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/teams/:team_id',
    tbValidator('param', Type.Object({ team_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/teams/:team_id/invites',
    tbValidator('param', Type.Object({ team_id: Type.String() })),
    tbValidator('json', InviteTeamMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/teams/:team_id/projects',
    tbValidator('param', Type.Object({ team_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/meta',
    tbValidator('param', Type.Object({ project_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/files',
    tbValidator('param', Type.Object({ project_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        branch_data: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/teams/:team_id/folders',
    tbValidator('param', Type.Object({ team_id: Type.String() })),
    tbValidator('json', CreateFolderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/versions',
    tbValidator('param', Type.Object({ file_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/comments',
    tbValidator('param', Type.Object({ file_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        as_md: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/files/:file_key/comments',
    tbValidator('param', Type.Object({ file_key: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        message: Type.String({ description: 'The text contents of the comment to post.' }),
        comment_id: Type.Optional(
          Type.String({
            description:
              'The ID of the comment to reply to, if any. This must be a root comment. You cannot reply to other replies (a comment that has a parent_id).',
          }),
        ),
        client_meta: Type.Optional(
          Type.Union([VectorSchema, FrameOffsetSchema, RegionSchema, FrameOffsetRegionSchema], {
            description: 'The position where to place the comment.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/files/:file_key/comments/:comment_id',
    tbValidator('param', Type.Object({ file_key: Type.String(), comment_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/comments/:comment_id/reactions',
    tbValidator('param', Type.Object({ file_key: Type.String(), comment_id: Type.String() })),
    tbValidator('query', Type.Object({ cursor: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/files/:file_key/comments/:comment_id/reactions',
    tbValidator('param', Type.Object({ file_key: Type.String(), comment_id: Type.String() })),
    tbValidator('json', Type.Object({ emoji: EmojiSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/files/:file_key/comments/:comment_id/reactions',
    tbValidator('param', Type.Object({ file_key: Type.String(), comment_id: Type.String() })),
    tbValidator('query', Type.Object({ emoji: EmojiSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/teams/:team_id/components',
    tbValidator('param', Type.Object({ team_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '30',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/components',
    tbValidator('param', Type.Object({ file_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/components/:key', tbValidator('param', Type.Object({ key: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/teams/:team_id/component_sets',
    tbValidator('param', Type.Object({ team_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '30',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/component_sets',
    tbValidator('param', Type.Object({ file_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/component_sets/:key',
    tbValidator('param', Type.Object({ key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/teams/:team_id/styles',
    tbValidator('param', Type.Object({ team_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '30',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/styles',
    tbValidator('param', Type.Object({ file_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/styles/:key', tbValidator('param', Type.Object({ key: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/activity_logs',
    tbValidator(
      'query',
      Type.Object({
        events: Type.Optional(Type.String()),
        start_time: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        end_time: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'asc' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/developer_logs',
    tbValidator(
      'json',
      Type.Object({
        token_type: Type.Optional(
          Type.Union(
            [
              Type.Literal('plan_access_token'),
              Type.Literal('developer_token'),
              Type.Literal('oauth_token'),
            ],
            { description: 'Filter by the type of token used for authentication.' },
          ),
        ),
        token: Type.Optional(
          Type.String({
            description: 'Filter by token value(s). Multiple values can be separated by commas.',
          }),
        ),
        token_name: Type.Optional(
          Type.String({
            description:
              'Filter by token name prefix(es). Multiple values can be separated by commas.',
          }),
        ),
        user_email: Type.Optional(
          Type.String({
            description:
              'Filter by user email prefix(es). Multiple values can be separated by commas.',
          }),
        ),
        ip_address: Type.Optional(
          Type.String({
            description:
              'Filter by IP address prefix(es). Multiple values can be separated by commas.',
          }),
        ),
        event_source: Type.Optional(
          Type.Union([Type.Literal('rest_api'), Type.Literal('mcp_server')], {
            description: 'Filter by event source.',
          }),
        ),
        date_range: Type.Optional(
          Type.Union(
            [Type.Literal('last_24h'), Type.Literal('last_7d'), Type.Literal('last_30d')],
            { description: 'Filter by date range.', default: 'last_30d' },
          ),
        ),
        limit: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 100,
            description: 'Maximum number of entries to return.',
            default: 25,
          }),
        ),
        cursor: Type.Optional(
          Type.String({
            description: 'A cursor returned from a previous request, used for pagination.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ai_usage/daily',
    tbValidator(
      'query',
      Type.Object({
        start_date: Type.String(),
        end_date: Type.String(),
        user_email: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments',
    tbValidator(
      'query',
      Type.Object({
        plugin_payment_token: Type.Optional(Type.String()),
        user_id: Type.Optional(Type.String()),
        community_file_id: Type.Optional(Type.String()),
        plugin_id: Type.Optional(Type.String()),
        widget_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/variables/local',
    tbValidator('param', Type.Object({ file_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/variables/published',
    tbValidator('param', Type.Object({ file_key: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/files/:file_key/variables',
    tbValidator('param', Type.Object({ file_key: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          variableCollections: Type.Optional(
            Type.Array(VariableCollectionChangeSchema, {
              description: 'For creating, updating, and deleting variable collections.',
            }),
          ),
          variableModes: Type.Optional(
            Type.Array(VariableModeChangeSchema, {
              description:
                'For creating, updating, and deleting modes within variable collections.',
            }),
          ),
          variables: Type.Optional(
            Type.Array(VariableChangeSchema, {
              description: 'For creating, updating, and deleting variables.',
            }),
          ),
          variableModeValues: Type.Optional(
            Type.Array(VariableModeValueSchema, {
              description: 'For setting a specific value, given a variable and a mode.',
            }),
          ),
        },
        { minProperties: 1 },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/dev_resources',
    tbValidator('param', Type.Object({ file_key: Type.String() })),
    tbValidator('query', Type.Object({ node_ids: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/dev_resources',
    tbValidator(
      'json',
      Type.Object({
        dev_resources: Type.Array(
          Type.Object({
            id: Type.String({ description: 'Unique identifier of the dev resource' }),
            name: Type.Optional(Type.String({ description: 'The name of the dev resource.' })),
            url: Type.Optional(Type.String({ description: 'The URL of the dev resource.' })),
          }),
          { description: 'An array of dev resources.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dev_resources',
    tbValidator(
      'json',
      Type.Object({
        dev_resources: Type.Array(
          Type.Object({
            name: Type.String({ description: 'The name of the dev resource.' }),
            url: Type.String({ description: 'The URL of the dev resource.' }),
            file_key: Type.String({ description: 'The file key where the dev resource belongs.' }),
            node_id: Type.String({ description: 'The target node to attach the dev resource to.' }),
          }),
          { description: 'An array of dev resources.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/files/:file_key/dev_resources/:dev_resource_id',
    tbValidator('param', Type.Object({ file_key: Type.String(), dev_resource_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/analytics/libraries/:file_key/component/actions',
    tbValidator('param', Type.Object({ file_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        group_by: Type.Union([Type.Literal('component'), Type.Literal('team')]),
        start_date: Type.Optional(Type.String()),
        end_date: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/analytics/libraries/:file_key/component/usages',
    tbValidator('param', Type.Object({ file_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        group_by: Type.Union([Type.Literal('component'), Type.Literal('file')]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/analytics/libraries/:file_key/style/actions',
    tbValidator('param', Type.Object({ file_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        group_by: Type.Union([Type.Literal('style'), Type.Literal('team')]),
        start_date: Type.Optional(Type.String()),
        end_date: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/analytics/libraries/:file_key/style/usages',
    tbValidator('param', Type.Object({ file_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        group_by: Type.Union([Type.Literal('style'), Type.Literal('file')]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/analytics/libraries/:file_key/variable/actions',
    tbValidator('param', Type.Object({ file_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        group_by: Type.Union([Type.Literal('variable'), Type.Literal('team')]),
        start_date: Type.Optional(Type.String()),
        end_date: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/analytics/libraries/:file_key/variable/usages',
    tbValidator('param', Type.Object({ file_key: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        group_by: Type.Union([Type.Literal('variable'), Type.Literal('file')]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/oembed',
    tbValidator(
      'query',
      Type.Object({
        url: Type.String(),
        maxwidth: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '800' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        maxheight: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '450' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
