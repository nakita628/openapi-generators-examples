import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ file_key: v.string() })),
    sValidator(
      'query',
      v.object({
        version: v.optional(v.string()),
        ids: v.optional(v.string()),
        depth: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        geometry: v.optional(v.string()),
        plugin_data: v.optional(v.string()),
        branch_data: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/nodes',
    sValidator('param', v.object({ file_key: v.string() })),
    sValidator(
      'query',
      v.object({
        ids: v.string(),
        version: v.optional(v.string()),
        depth: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        geometry: v.optional(v.string()),
        plugin_data: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/images/:file_key',
    sValidator('param', v.object({ file_key: v.string() })),
    sValidator(
      'query',
      v.object({
        ids: v.string(),
        version: v.optional(v.string()),
        scale: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0.01, maximum: 4 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0.01),
            v.maxValue(4),
          ),
        ),
        format: v.optional(v.picklist(['jpg', 'png', 'svg', 'pdf']), 'png'),
        svg_outline_text: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'true',
          ),
          v.metadata({ default: true }),
        ),
        svg_include_id: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
        svg_include_node_id: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
        svg_simplify_stroke: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'true',
          ),
          v.metadata({ default: true }),
        ),
        contents_only: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'true',
          ),
          v.metadata({ default: true }),
        ),
        use_absolute_bounds: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/images',
    sValidator('param', v.object({ file_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/meta',
    sValidator('param', v.object({ file_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/files/:file_key/duplicate',
    sValidator('param', v.object({ file_key: v.string() })),
    sValidator(
      'json',
      v.object({
        folder_id: v.pipe(
          v.string(),
          v.description('The ID of the folder to create the duplicated file in.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/teams', sValidator('json', CreateTeamRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/teams/:team_id', sValidator('param', v.object({ team_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/teams/:team_id/invites',
    sValidator('param', v.object({ team_id: v.string() })),
    sValidator('json', InviteTeamMembersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/teams/:team_id/projects',
    sValidator('param', v.object({ team_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/meta',
    sValidator('param', v.object({ project_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:project_id/files',
    sValidator('param', v.object({ project_id: v.string() })),
    sValidator(
      'query',
      v.object({
        branch_data: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/teams/:team_id/folders',
    sValidator('param', v.object({ team_id: v.string() })),
    sValidator('json', CreateFolderRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/versions',
    sValidator('param', v.object({ file_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          page_size: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.maxValue(50),
          ),
          before: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          after: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/comments',
    sValidator('param', v.object({ file_key: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          as_md: v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/files/:file_key/comments',
    sValidator('param', v.object({ file_key: v.string() })),
    sValidator(
      'json',
      v.object({
        message: v.pipe(v.string(), v.description('The text contents of the comment to post.')),
        comment_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the comment to reply to, if any. This must be a root comment. You cannot reply to other replies (a comment that has a parent_id).',
            ),
          ),
        ),
        client_meta: v.optional(
          v.pipe(
            v.union([VectorSchema, FrameOffsetSchema, RegionSchema, FrameOffsetRegionSchema]),
            v.description('The position where to place the comment.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/files/:file_key/comments/:comment_id',
    sValidator('param', v.object({ file_key: v.string(), comment_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/comments/:comment_id/reactions',
    sValidator('param', v.object({ file_key: v.string(), comment_id: v.string() })),
    sValidator('query', v.partial(v.object({ cursor: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/files/:file_key/comments/:comment_id/reactions',
    sValidator('param', v.object({ file_key: v.string(), comment_id: v.string() })),
    sValidator('json', v.object({ emoji: EmojiSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/files/:file_key/comments/:comment_id/reactions',
    sValidator('param', v.object({ file_key: v.string(), comment_id: v.string() })),
    sValidator('query', v.object({ emoji: EmojiSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/teams/:team_id/components',
    sValidator('param', v.object({ team_id: v.string() })),
    sValidator(
      'query',
      v.object({
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/components',
    sValidator('param', v.object({ file_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/components/:key', sValidator('param', v.object({ key: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/teams/:team_id/component_sets',
    sValidator('param', v.object({ team_id: v.string() })),
    sValidator(
      'query',
      v.object({
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/component_sets',
    sValidator('param', v.object({ file_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/component_sets/:key', sValidator('param', v.object({ key: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/teams/:team_id/styles',
    sValidator('param', v.object({ team_id: v.string() })),
    sValidator(
      'query',
      v.object({
        page_size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/styles',
    sValidator('param', v.object({ file_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/styles/:key', sValidator('param', v.object({ key: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/activity_logs',
    sValidator(
      'query',
      v.object({
        events: v.optional(v.string()),
        start_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        end_time: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/developer_logs',
    sValidator(
      'json',
      v.object({
        token_type: v.optional(
          v.pipe(
            v.picklist(['plan_access_token', 'developer_token', 'oauth_token']),
            v.description('Filter by the type of token used for authentication.'),
          ),
        ),
        token: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter by token value(s). Multiple values can be separated by commas.'),
          ),
        ),
        token_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter by token name prefix(es). Multiple values can be separated by commas.',
            ),
          ),
        ),
        user_email: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter by user email prefix(es). Multiple values can be separated by commas.',
            ),
          ),
        ),
        ip_address: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter by IP address prefix(es). Multiple values can be separated by commas.',
            ),
          ),
        ),
        event_source: v.optional(
          v.pipe(v.picklist(['rest_api', 'mcp_server']), v.description('Filter by event source.')),
        ),
        date_range: v.pipe(
          v.optional(v.picklist(['last_24h', 'last_7d', 'last_30d']), 'last_30d'),
          v.description('Filter by date range.'),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 25),
          v.description('Maximum number of entries to return.'),
        ),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.description('A cursor returned from a previous request, used for pagination.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ai_usage/daily',
    sValidator(
      'query',
      v.object({
        start_date: v.string(),
        end_date: v.string(),
        user_email: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
        cursor: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments',
    sValidator(
      'query',
      v.partial(
        v.object({
          plugin_payment_token: v.string(),
          user_id: v.string(),
          community_file_id: v.string(),
          plugin_id: v.string(),
          widget_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/variables/local',
    sValidator('param', v.object({ file_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/variables/published',
    sValidator('param', v.object({ file_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/files/:file_key/variables',
    sValidator('param', v.object({ file_key: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.looseObject({
            variableCollections: v.pipe(
              v.array(VariableCollectionChangeSchema),
              v.description('For creating, updating, and deleting variable collections.'),
            ),
            variableModes: v.pipe(
              v.array(VariableModeChangeSchema),
              v.description(
                'For creating, updating, and deleting modes within variable collections.',
              ),
            ),
            variables: v.pipe(
              v.array(VariableChangeSchema),
              v.description('For creating, updating, and deleting variables.'),
            ),
            variableModeValues: v.pipe(
              v.array(VariableModeValueSchema),
              v.description('For setting a specific value, given a variable and a mode.'),
            ),
          }),
        ),
        v.check((input) => Object.keys(input).length >= 1),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/files/:file_key/dev_resources',
    sValidator('param', v.object({ file_key: v.string() })),
    sValidator('query', v.partial(v.object({ node_ids: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/dev_resources',
    sValidator(
      'json',
      v.object({
        dev_resources: v.pipe(
          v.array(
            v.object({
              id: v.pipe(v.string(), v.description('Unique identifier of the dev resource')),
              name: v.optional(v.pipe(v.string(), v.description('The name of the dev resource.'))),
              url: v.optional(v.pipe(v.string(), v.description('The URL of the dev resource.'))),
            }),
          ),
          v.description('An array of dev resources.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/dev_resources',
    sValidator(
      'json',
      v.object({
        dev_resources: v.pipe(
          v.array(
            v.object({
              name: v.pipe(v.string(), v.description('The name of the dev resource.')),
              url: v.pipe(v.string(), v.description('The URL of the dev resource.')),
              file_key: v.pipe(
                v.string(),
                v.description('The file key where the dev resource belongs.'),
              ),
              node_id: v.pipe(
                v.string(),
                v.description('The target node to attach the dev resource to.'),
              ),
            }),
          ),
          v.description('An array of dev resources.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/files/:file_key/dev_resources/:dev_resource_id',
    sValidator('param', v.object({ file_key: v.string(), dev_resource_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/analytics/libraries/:file_key/component/actions',
    sValidator('param', v.object({ file_key: v.string() })),
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.string()),
        group_by: v.picklist(['component', 'team']),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/analytics/libraries/:file_key/component/usages',
    sValidator('param', v.object({ file_key: v.string() })),
    sValidator(
      'query',
      v.object({ cursor: v.optional(v.string()), group_by: v.picklist(['component', 'file']) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/analytics/libraries/:file_key/style/actions',
    sValidator('param', v.object({ file_key: v.string() })),
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.string()),
        group_by: v.picklist(['style', 'team']),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/analytics/libraries/:file_key/style/usages',
    sValidator('param', v.object({ file_key: v.string() })),
    sValidator(
      'query',
      v.object({ cursor: v.optional(v.string()), group_by: v.picklist(['style', 'file']) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/analytics/libraries/:file_key/variable/actions',
    sValidator('param', v.object({ file_key: v.string() })),
    sValidator(
      'query',
      v.object({
        cursor: v.optional(v.string()),
        group_by: v.picklist(['variable', 'team']),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/analytics/libraries/:file_key/variable/usages',
    sValidator('param', v.object({ file_key: v.string() })),
    sValidator(
      'query',
      v.object({ cursor: v.optional(v.string()), group_by: v.picklist(['variable', 'file']) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/oembed',
    sValidator(
      'query',
      v.object({
        url: v.string(),
        maxwidth: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '800',
          ),
          v.metadata({ default: 800 }),
        ),
        maxheight: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '450',
          ),
          v.metadata({ default: 450 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
