import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ file_key: 'string' })),
    sValidator(
      'query',
      type({
        'version?': 'string',
        'ids?': 'string',
        'depth?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'geometry?': 'string',
        'plugin_data?': 'string',
        'branch_data?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/nodes',
    sValidator('param', type({ file_key: 'string' })),
    sValidator(
      'query',
      type({
        ids: 'string',
        'version?': 'string',
        'depth?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'geometry?': 'string',
        'plugin_data?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/images/:file_key',
    sValidator('param', type({ file_key: 'string' })),
    sValidator(
      'query',
      type({
        ids: 'string',
        'version?': 'string',
        'scale?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0.01 & number <= 4'),
        'format?': "'jpg' | 'png' | 'svg' | 'pdf'",
        'svg_outline_text?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'svg_include_id?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'svg_include_node_id?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'svg_simplify_stroke?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'contents_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'use_absolute_bounds?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/files/:file_key/images', sValidator('param', type({ file_key: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/v1/files/:file_key/meta', sValidator('param', type({ file_key: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/files/:file_key/duplicate',
    sValidator('param', type({ file_key: 'string' })),
    sValidator(
      'json',
      type({
        folder_id: type('string').describe(
          'The ID of the folder to create the duplicated file in.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/teams', sValidator('json', CreateTeamRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/teams/:team_id', sValidator('param', type({ team_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/teams/:team_id/invites',
    sValidator('param', type({ team_id: 'string' })),
    sValidator('json', InviteTeamMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/teams/:team_id/projects', sValidator('param', type({ team_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/projects/:project_id/meta',
    sValidator('param', type({ project_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/files',
    sValidator('param', type({ project_id: 'string' })),
    sValidator(
      'query',
      type({
        'branch_data?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/teams/:team_id/folders',
    sValidator('param', type({ team_id: 'string' })),
    sValidator('json', CreateFolderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/versions',
    sValidator('param', type({ file_key: 'string' })),
    sValidator(
      'query',
      type({
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number <= 50'),
        'before?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/comments',
    sValidator('param', type({ file_key: 'string' })),
    sValidator(
      'query',
      type({
        'as_md?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/files/:file_key/comments',
    sValidator('param', type({ file_key: 'string' })),
    sValidator(
      'json',
      type({
        message: type('string').describe('The text contents of the comment to post.'),
        'comment_id?': type('string').describe(
          'The ID of the comment to reply to, if any. This must be a root comment. You cannot reply to other replies (a comment that has a parent_id).',
        ),
        'client_meta?': type(type(type(VectorSchema).or(FrameOffsetSchema)).or(RegionSchema))
          .or(FrameOffsetRegionSchema)
          .describe('The position where to place the comment.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/files/:file_key/comments/:comment_id',
    sValidator('param', type({ file_key: 'string', comment_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/comments/:comment_id/reactions',
    sValidator('param', type({ file_key: 'string', comment_id: 'string' })),
    sValidator('query', type({ 'cursor?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/files/:file_key/comments/:comment_id/reactions',
    sValidator('param', type({ file_key: 'string', comment_id: 'string' })),
    sValidator('json', type({ emoji: EmojiSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/files/:file_key/comments/:comment_id/reactions',
    sValidator('param', type({ file_key: 'string', comment_id: 'string' })),
    sValidator('query', type({ emoji: EmojiSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/teams/:team_id/components',
    sValidator('param', type({ team_id: 'string' })),
    sValidator(
      'query',
      type({
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'before?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/components',
    sValidator('param', type({ file_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/components/:key', sValidator('param', type({ key: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/teams/:team_id/component_sets',
    sValidator('param', type({ team_id: 'string' })),
    sValidator(
      'query',
      type({
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'before?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/component_sets',
    sValidator('param', type({ file_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/component_sets/:key', sValidator('param', type({ key: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/teams/:team_id/styles',
    sValidator('param', type({ team_id: 'string' })),
    sValidator(
      'query',
      type({
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'before?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/files/:file_key/styles', sValidator('param', type({ file_key: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/v1/styles/:key', sValidator('param', type({ key: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/activity_logs',
    sValidator(
      'query',
      type({
        'events?': 'string',
        'start_time?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'end_time?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'order?': "'asc' | 'desc'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/developer_logs',
    sValidator(
      'json',
      type({
        'token_type?': type("'plan_access_token' | 'developer_token' | 'oauth_token'").describe(
          'Filter by the type of token used for authentication.',
        ),
        'token?': type('string').describe(
          'Filter by token value(s). Multiple values can be separated by commas.',
        ),
        'token_name?': type('string').describe(
          'Filter by token name prefix(es). Multiple values can be separated by commas.',
        ),
        'user_email?': type('string').describe(
          'Filter by user email prefix(es). Multiple values can be separated by commas.',
        ),
        'ip_address?': type('string').describe(
          'Filter by IP address prefix(es). Multiple values can be separated by commas.',
        ),
        'event_source?': type("'rest_api' | 'mcp_server'").describe('Filter by event source.'),
        'date_range?': type("'last_24h' | 'last_7d' | 'last_30d'").describe(
          'Filter by date range.',
        ),
        'limit?': type('number.integer >= 1 & number.integer <= 100').describe(
          'Maximum number of entries to return.',
        ),
        'cursor?': type('string').describe(
          'A cursor returned from a previous request, used for pagination.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ai_usage/daily',
    sValidator(
      'query',
      type({
        start_date: 'string',
        end_date: 'string',
        'user_email?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'cursor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments',
    sValidator(
      'query',
      type({
        'plugin_payment_token?': 'string',
        'user_id?': 'string',
        'community_file_id?': 'string',
        'plugin_id?': 'string',
        'widget_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/variables/local',
    sValidator('param', type({ file_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/variables/published',
    sValidator('param', type({ file_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/files/:file_key/variables',
    sValidator('param', type({ file_key: 'string' })),
    sValidator(
      'json',
      type({
        'variableCollections?': type(VariableCollectionChangeSchema)
          .array()
          .describe('For creating, updating, and deleting variable collections.'),
        'variableModes?': type(VariableModeChangeSchema)
          .array()
          .describe('For creating, updating, and deleting modes within variable collections.'),
        'variables?': type(VariableChangeSchema)
          .array()
          .describe('For creating, updating, and deleting variables.'),
        'variableModeValues?': type(VariableModeValueSchema)
          .array()
          .describe('For setting a specific value, given a variable and a mode.'),
      }).narrow((data) => Object.keys(data).length >= 1),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/dev_resources',
    sValidator('param', type({ file_key: 'string' })),
    sValidator('query', type({ 'node_ids?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/dev_resources',
    sValidator(
      'json',
      type({
        dev_resources: type(
          type({
            id: type('string').describe('Unique identifier of the dev resource'),
            'name?': type('string').describe('The name of the dev resource.'),
            'url?': type('string').describe('The URL of the dev resource.'),
          }),
        )
          .array()
          .describe('An array of dev resources.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dev_resources',
    sValidator(
      'json',
      type({
        dev_resources: type(
          type({
            name: type('string').describe('The name of the dev resource.'),
            url: type('string').describe('The URL of the dev resource.'),
            file_key: type('string').describe('The file key where the dev resource belongs.'),
            node_id: type('string').describe('The target node to attach the dev resource to.'),
          }),
        )
          .array()
          .describe('An array of dev resources.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/files/:file_key/dev_resources/:dev_resource_id',
    sValidator('param', type({ file_key: 'string', dev_resource_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/analytics/libraries/:file_key/component/actions',
    sValidator('param', type({ file_key: 'string' })),
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        group_by: "'component' | 'team'",
        'start_date?': 'string',
        'end_date?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/analytics/libraries/:file_key/component/usages',
    sValidator('param', type({ file_key: 'string' })),
    sValidator('query', type({ 'cursor?': 'string', group_by: "'component' | 'file'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/analytics/libraries/:file_key/style/actions',
    sValidator('param', type({ file_key: 'string' })),
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        group_by: "'style' | 'team'",
        'start_date?': 'string',
        'end_date?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/analytics/libraries/:file_key/style/usages',
    sValidator('param', type({ file_key: 'string' })),
    sValidator('query', type({ 'cursor?': 'string', group_by: "'style' | 'file'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/analytics/libraries/:file_key/variable/actions',
    sValidator('param', type({ file_key: 'string' })),
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        group_by: "'variable' | 'team'",
        'start_date?': 'string',
        'end_date?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/analytics/libraries/:file_key/variable/usages',
    sValidator('param', type({ file_key: 'string' })),
    sValidator('query', type({ 'cursor?': 'string', group_by: "'variable' | 'file'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/oembed',
    sValidator(
      'query',
      type({
        url: 'string',
        'maxwidth?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'maxheight?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
