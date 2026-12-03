import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ file_key: z.string() })),
    sValidator(
      'query',
      z.object({
        version: z.string().exactOptional(),
        ids: z.string().exactOptional(),
        depth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        geometry: z.string().exactOptional(),
        plugin_data: z.string().exactOptional(),
        branch_data: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/nodes',
    sValidator('param', z.object({ file_key: z.string() })),
    sValidator(
      'query',
      z.object({
        ids: z.string(),
        version: z.string().exactOptional(),
        depth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        geometry: z.string().exactOptional(),
        plugin_data: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/images/:file_key',
    sValidator('param', z.object({ file_key: z.string() })),
    sValidator(
      'query',
      z.object({
        ids: z.string(),
        version: z.string().exactOptional(),
        scale: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0.01).max(4),
          )
          .exactOptional(),
        format: z.enum(['jpg', 'png', 'svg', 'pdf']).default('png').exactOptional(),
        svg_outline_text: z.stringbool().default(true).exactOptional(),
        svg_include_id: z.stringbool().default(false).exactOptional(),
        svg_include_node_id: z.stringbool().default(false).exactOptional(),
        svg_simplify_stroke: z.stringbool().default(true).exactOptional(),
        contents_only: z.stringbool().default(true).exactOptional(),
        use_absolute_bounds: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/images',
    sValidator('param', z.object({ file_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/meta',
    sValidator('param', z.object({ file_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/files/:file_key/duplicate',
    sValidator('param', z.object({ file_key: z.string() })),
    sValidator(
      'json',
      z.object({
        folder_id: z
          .string()
          .meta({ description: 'The ID of the folder to create the duplicated file in.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/teams', sValidator('json', CreateTeamRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/teams/:team_id', sValidator('param', z.object({ team_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/teams/:team_id/invites',
    sValidator('param', z.object({ team_id: z.string() })),
    sValidator('json', InviteTeamMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/teams/:team_id/projects',
    sValidator('param', z.object({ team_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/meta',
    sValidator('param', z.object({ project_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/files',
    sValidator('param', z.object({ project_id: z.string() })),
    sValidator('query', z.object({ branch_data: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/teams/:team_id/folders',
    sValidator('param', z.object({ team_id: z.string() })),
    sValidator('json', CreateFolderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/versions',
    sValidator('param', z.object({ file_key: z.string() })),
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().max(50),
          )
          .exactOptional(),
        before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/comments',
    sValidator('param', z.object({ file_key: z.string() })),
    sValidator('query', z.object({ as_md: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/files/:file_key/comments',
    sValidator('param', z.object({ file_key: z.string() })),
    sValidator(
      'json',
      z.object({
        message: z.string().meta({ description: 'The text contents of the comment to post.' }),
        comment_id: z
          .string()
          .meta({
            description:
              'The ID of the comment to reply to, if any. This must be a root comment. You cannot reply to other replies (a comment that has a parent_id).',
          })
          .exactOptional(),
        client_meta: z
          .xor([VectorSchema, FrameOffsetSchema, RegionSchema, FrameOffsetRegionSchema])
          .meta({ description: 'The position where to place the comment.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/files/:file_key/comments/:comment_id',
    sValidator('param', z.object({ file_key: z.string(), comment_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/comments/:comment_id/reactions',
    sValidator('param', z.object({ file_key: z.string(), comment_id: z.string() })),
    sValidator('query', z.object({ cursor: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/files/:file_key/comments/:comment_id/reactions',
    sValidator('param', z.object({ file_key: z.string(), comment_id: z.string() })),
    sValidator('json', z.object({ emoji: EmojiSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/files/:file_key/comments/:comment_id/reactions',
    sValidator('param', z.object({ file_key: z.string(), comment_id: z.string() })),
    sValidator('query', z.object({ emoji: EmojiSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/teams/:team_id/components',
    sValidator('param', z.object({ team_id: z.string() })),
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(30)
          .exactOptional(),
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/components',
    sValidator('param', z.object({ file_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/components/:key', sValidator('param', z.object({ key: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/teams/:team_id/component_sets',
    sValidator('param', z.object({ team_id: z.string() })),
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(30)
          .exactOptional(),
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/component_sets',
    sValidator('param', z.object({ file_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/component_sets/:key', sValidator('param', z.object({ key: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/teams/:team_id/styles',
    sValidator('param', z.object({ team_id: z.string() })),
    sValidator(
      'query',
      z.object({
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(30)
          .exactOptional(),
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/styles',
    sValidator('param', z.object({ file_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/styles/:key', sValidator('param', z.object({ key: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/activity_logs',
    sValidator(
      'query',
      z.object({
        events: z.string().exactOptional(),
        start_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        end_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/developer_logs',
    sValidator(
      'json',
      z.object({
        token_type: z
          .enum(['plan_access_token', 'developer_token', 'oauth_token'])
          .meta({ description: 'Filter by the type of token used for authentication.' })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description: 'Filter by token value(s). Multiple values can be separated by commas.',
          })
          .exactOptional(),
        token_name: z
          .string()
          .meta({
            description:
              'Filter by token name prefix(es). Multiple values can be separated by commas.',
          })
          .exactOptional(),
        user_email: z
          .string()
          .meta({
            description:
              'Filter by user email prefix(es). Multiple values can be separated by commas.',
          })
          .exactOptional(),
        ip_address: z
          .string()
          .meta({
            description:
              'Filter by IP address prefix(es). Multiple values can be separated by commas.',
          })
          .exactOptional(),
        event_source: z
          .enum(['rest_api', 'mcp_server'])
          .meta({ description: 'Filter by event source.' })
          .exactOptional(),
        date_range: z
          .enum(['last_24h', 'last_7d', 'last_30d'])
          .default('last_30d')
          .meta({ description: 'Filter by date range.' })
          .exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(25)
          .meta({ description: 'Maximum number of entries to return.' })
          .exactOptional(),
        cursor: z
          .string()
          .meta({ description: 'A cursor returned from a previous request, used for pagination.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ai_usage/daily',
    sValidator(
      'query',
      z.object({
        start_date: z.string(),
        end_date: z.string(),
        user_email: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(1000)
          .exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments',
    sValidator(
      'query',
      z.object({
        plugin_payment_token: z.string().exactOptional(),
        user_id: z.string().exactOptional(),
        community_file_id: z.string().exactOptional(),
        plugin_id: z.string().exactOptional(),
        widget_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/variables/local',
    sValidator('param', z.object({ file_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/variables/published',
    sValidator('param', z.object({ file_key: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/files/:file_key/variables',
    sValidator('param', z.object({ file_key: z.string() })),
    sValidator(
      'json',
      z
        .looseObject({
          variableCollections: z
            .array(VariableCollectionChangeSchema)
            .meta({ description: 'For creating, updating, and deleting variable collections.' })
            .exactOptional(),
          variableModes: z
            .array(VariableModeChangeSchema)
            .meta({
              description:
                'For creating, updating, and deleting modes within variable collections.',
            })
            .exactOptional(),
          variables: z
            .array(VariableChangeSchema)
            .meta({ description: 'For creating, updating, and deleting variables.' })
            .exactOptional(),
          variableModeValues: z
            .array(VariableModeValueSchema)
            .meta({ description: 'For setting a specific value, given a variable and a mode.' })
            .exactOptional(),
        })
        .refine((val) => Object.keys(val).length >= 1),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/dev_resources',
    sValidator('param', z.object({ file_key: z.string() })),
    sValidator('query', z.object({ node_ids: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/dev_resources',
    sValidator(
      'json',
      z.object({
        dev_resources: z
          .array(
            z.object({
              id: z.string().meta({ description: 'Unique identifier of the dev resource' }),
              name: z
                .string()
                .meta({ description: 'The name of the dev resource.' })
                .exactOptional(),
              url: z.string().meta({ description: 'The URL of the dev resource.' }).exactOptional(),
            }),
          )
          .meta({ description: 'An array of dev resources.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dev_resources',
    sValidator(
      'json',
      z.object({
        dev_resources: z
          .array(
            z.object({
              name: z.string().meta({ description: 'The name of the dev resource.' }),
              url: z.string().meta({ description: 'The URL of the dev resource.' }),
              file_key: z
                .string()
                .meta({ description: 'The file key where the dev resource belongs.' }),
              node_id: z
                .string()
                .meta({ description: 'The target node to attach the dev resource to.' }),
            }),
          )
          .meta({ description: 'An array of dev resources.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/files/:file_key/dev_resources/:dev_resource_id',
    sValidator('param', z.object({ file_key: z.string(), dev_resource_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/analytics/libraries/:file_key/component/actions',
    sValidator('param', z.object({ file_key: z.string() })),
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        group_by: z.enum(['component', 'team']),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/analytics/libraries/:file_key/component/usages',
    sValidator('param', z.object({ file_key: z.string() })),
    sValidator(
      'query',
      z.object({ cursor: z.string().exactOptional(), group_by: z.enum(['component', 'file']) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/analytics/libraries/:file_key/style/actions',
    sValidator('param', z.object({ file_key: z.string() })),
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        group_by: z.enum(['style', 'team']),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/analytics/libraries/:file_key/style/usages',
    sValidator('param', z.object({ file_key: z.string() })),
    sValidator(
      'query',
      z.object({ cursor: z.string().exactOptional(), group_by: z.enum(['style', 'file']) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/analytics/libraries/:file_key/variable/actions',
    sValidator('param', z.object({ file_key: z.string() })),
    sValidator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        group_by: z.enum(['variable', 'team']),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/analytics/libraries/:file_key/variable/usages',
    sValidator('param', z.object({ file_key: z.string() })),
    sValidator(
      'query',
      z.object({ cursor: z.string().exactOptional(), group_by: z.enum(['variable', 'file']) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/oembed',
    sValidator(
      'query',
      z.object({
        url: z.string(),
        maxwidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(800)
          .exactOptional(),
        maxheight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(450)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
