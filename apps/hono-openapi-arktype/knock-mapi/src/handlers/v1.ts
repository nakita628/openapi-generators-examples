import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  TranslationSchema,
  FeedbackSchema,
  SourceProvidersResponseSchema,
  PartialRequestSchema,
  PreviewEmailLayoutRequestSchema,
  AssetUploadRequestSchema,
  ChannelProvidersResponseSchema,
  AuditLogSchema,
  MessageTypeRequestSchema,
  VariableRequestSchema,
  GoalAttachmentRequestSchema,
  GuideRequestSchema,
  WebhookSchema,
  ShowWorkflowResponseSchema,
  AudienceRequestSchema,
  WorkflowSchema,
  WarehouseSyncSchema,
  GoalResourceAttachmentSchema,
  WarehouseSchema,
  WarehouseSyncRunSchema,
  CreateEnvironmentRequestSchema,
  WarehouseSyncRequestSchema,
  RunWorkflowResponseSchema,
  PreviewPartialResponseSchema,
  ItemSchemaSchema,
  BroadcastSendRequestSchema,
  TagSchema,
  WarehouseSyncSettingsRequestSchema,
  PageInfoSchema,
  BranchSchema,
  SourceProviderResponseSchema,
  SourceRehearseRequestSchema,
  SourceRequestSchema,
  BroadcastRunResponseSchema,
  ChannelSchema,
  GuideActivationParamsSchema,
  PromoteGroupSchema,
  PreviewPartialRequestSchema,
  TagRequestSchema,
  WorkflowRequestSchema,
  BroadcastRequestSchema,
  CloneGoalRequestSchema,
  HeadlessAccountClaimRequestSchema,
  AssetCreateRequestSchema,
  SourceStatusResponseSchema,
  PreferenceCategorySchema,
  ReusableRequestSchema,
  RunWorkflowRequestSchema,
  ReusableRequestRequestSchema,
  MessageTypeSchema,
  FeedbackRequestSchema,
  BillingSummarySchema,
  PreviewTemplateResponseSchema,
  SourceLogsResponseSchema,
  SourceRehearseResponseSchema,
  CommitSchema,
  UpdateEnvironmentRequestSchema,
  SourceEventsResponseSchema,
  HeadlessAccountSchema,
  BroadcastSchema,
  EnvironmentDefaultsSchema,
  PreviewTemplateRequestSchema,
  BroadcastRunRequestSchema,
  EmailLayoutRequestSchema,
  PreviewEmailLayoutResponseSchema,
  ChannelProviderSchema,
  AssetUploadSchema,
  UpsertEnvironmentDefaultsRequestSchema,
  HeadlessAccountChallengeSchema,
  ChannelGroupSchema,
  ChannelGroupRequestSchema,
  PreviewWorkflowTemplateRequestSchema,
  TagsResponseSchema,
  SourcesResponseSchema,
  PartialSchema,
  HeadlessAccountStatusSchema,
  EmailLayoutSchema,
  GoalRequestSchema,
  PreviewWorkflowTemplateResponseSchema,
  WhoamiResponseSchema,
  TranslationRequestSchema,
  PreferenceCategoriesResponseSchema,
  HeadlessAccountClaimSchema,
  SourceSchema,
  EnvironmentSchema,
  GuideSchema,
  VariableSchema,
  GoalSchema,
  AssetSchema,
  AudienceSchema,
  MemberSchema,
  HeadlessAccountCreateRequestSchema,
  WebhookRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/variables/:key',
    describeRoute({
      description: 'Returns a single variable by key with per-environment value overrides.',
      operationId: 'getVariable',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VariableSchema) } },
          description: 'OK',
        },
      },
      summary: 'Get a variable',
      tags: ['Variables'],
    }),
    validator('param', type({ key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/variables/:key',
    describeRoute({
      description:
        'Creates or updates a variable by key, along with its per-environment overrides. On an update, any attribute or environment that is omitted or null is left unchanged, and an empty string unsets it. The response never includes the value of a secret variable.',
      operationId: 'upsertVariable',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(VariableSchema) } },
          description: 'OK',
        },
      },
      summary: 'Upsert a variable',
      tags: ['Variables'],
    }),
    validator('param', type({ key: 'string' })),
    validator('json', VariableRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/variables/:key',
    describeRoute({
      description:
        'Deletes a variable and all of its environment overrides. When an environment is specified, only the override for that environment is cleared, so the default value applies there.',
      operationId: 'deleteVariable',
      responses: { '204': { content: { 'application/json': {} }, description: 'No Content' } },
      summary: 'Delete a variable',
      tags: ['Variables'],
    }),
    validator('param', type({ key: 'string' })),
    validator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/goals',
    describeRoute({
      description: 'Returns a paginated list of goals for the given environment.',
      operationId: 'listGoals',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  entries: type(GoalSchema).array().describe('A list of entries.'),
                  page_info: PageInfoSchema,
                }).describe(
                  'A paginated list of Goal. Contains a list of entries and page information.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List goals',
      tags: ['Goals'],
    }),
    validator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows/:workflow_key',
    describeRoute({
      description: 'Retrieve a workflow by its key in a given environment.',
      operationId: 'getWorkflow',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ShowWorkflowResponseSchema) } },
          description: 'OK',
        },
      },
      summary: 'Get a workflow',
      tags: ['Workflows'],
    }),
    validator('param', type({ workflow_key: 'string' })),
    validator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key',
    describeRoute({
      description:
        "Updates a workflow of a given key, or creates a new one if it does not yet exist.\n\nThe write targets the environment in the request. Accounts that allow writes in\nevery environment can create and update in that environment. Pass force to\nwrite outside the request's origin environment. When writes are limited to\ndevelopment, this endpoint accepts the development environment unless force\nis set.\n",
      operationId: 'upsertWorkflow',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ workflow: WorkflowSchema }).describe(
                  'Wraps the Workflow response under the `workflow` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Upsert a workflow',
      tags: ['Workflows'],
    }),
    validator('param', type({ workflow_key: 'string' })),
    validator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'commit_message?': 'string',
        'allow_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({ workflow: WorkflowRequestSchema }).describe(
        'Wraps the WorkflowRequest request under the workflow key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/workflows/:workflow_key',
    describeRoute({
      description:
        "Archives a workflow by key across all environments, not only the one in the request. The\ntoken needs the `workflows:manage` permission in every environment that holds a copy of the\nworkflow.\n\nArchiving renames the workflow's key in every environment, so a new workflow can use the key.\nThe archived workflow is deactivated and read-only. The response returns `result` with the\nvalue `success`, and the workflow with its archived key. Restore it with the unarchive\nendpoint, using its original key.\n\nReturns a 404 when no live workflow has the key, including when it's already archived.\n",
      operationId: 'archiveWorkflow',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  result: type('string').describe('The result of the archive operation.'),
                  workflow: WorkflowSchema,
                }).describe('The response from archiving a workflow.'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Archive a workflow',
      tags: ['Workflows'],
    }),
    validator('param', type({ workflow_key: 'string' })),
    validator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/commits/:id',
    describeRoute({
      description: 'Retrieve a single commit by its ID.',
      operationId: 'getCommit',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CommitSchema) } },
          description: 'OK',
        },
      },
      summary: 'Get a commit',
      tags: ['Commits'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sources/:key/status',
    describeRoute({
      description:
        'Returns source activity and workflow-trigger mappings that need action in the requested environment.',
      operationId: 'getSourceStatus',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SourceStatusResponseSchema) } },
          description: 'OK',
        },
      },
      summary: 'Get source status',
      tags: ['Sources'],
    }),
    validator('param', type({ key: 'string' })),
    validator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/partials/:partial_key/validate',
    describeRoute({
      description:
        'Validates a partial payload without persisting it.\n\nValidation uses the environment in the request. Accounts that allow writes in\nevery environment can validate in that environment. When writes are limited\nto development, this endpoint accepts the development environment.\n',
      operationId: 'validatePartial',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ partial: PartialSchema }).describe(
                  'Wraps the Partial response under the `partial` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Validate a partial',
      tags: ['Partials'],
    }),
    validator('param', type({ partial_key: 'string' })),
    validator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    validator(
      'json',
      type({ partial: PartialRequestSchema }).describe(
        'Wraps the PartialRequest request under the partial key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/channel_providers',
    describeRoute({
      description:
        "Returns the providers available for creating channels, with the settings each provider takes.\nProviders that existing channels use but new channels can't are left out; get them with\n`getChannelProvider`. Settings marked `secret` are write-only: a channel's secret values are\nnever returned.\n\nSome providers require more settings depending on another setting's value, such as the\ncertificate or token fields for APNs' `auth_scheme`. Those are checked when the channel's\nsettings are saved.\n",
      operationId: 'listChannelProviders',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChannelProvidersResponseSchema) } },
          description: 'OK',
        },
      },
      summary: 'List channel providers',
      tags: ['Channels'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/whoami',
    describeRoute({
      description:
        'Return information about the current calling scope. Will either be a service token or from an OAuth context.',
      operationId: 'getWhoami',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WhoamiResponseSchema) } },
          description: 'OK',
        },
      },
      summary: 'Verify scope',
      tags: ['Accounts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sources',
    describeRoute({
      description: 'Returns connected sources for the project.',
      operationId: 'listSources',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SourcesResponseSchema) } },
          description: 'OK',
        },
      },
      summary: 'List sources',
      tags: ['Sources'],
    }),
    validator(
      'query',
      type({
        'environment?': 'string',
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'environment_settings'[]"),
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/email_layouts/preview',
    describeRoute({
      description:
        'Renders an email layout preview, without requiring a layout to be persisted within Knock.\nThis is useful for previewing layouts in isolation, before saving them.\n',
      operationId: 'previewEmailLayout',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PreviewEmailLayoutResponseSchema) } },
          description: 'OK',
        },
      },
      summary: 'Preview an email layout',
      tags: ['Email layouts'],
    }),
    validator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    validator('json', PreviewEmailLayoutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key/validate',
    describeRoute({
      description:
        'Validates a workflow payload without persisting it. Some read-only fields will be empty as they are generated by the system when persisted.\n\nValidation uses the environment in the request. Accounts that allow writes in\nevery environment can validate in that environment. When writes are limited\nto development, this endpoint accepts the development environment.\n',
      operationId: 'validateWorkflow',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ workflow: WorkflowSchema }).describe(
                  'Wraps the Workflow response under the `workflow` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Validate a workflow',
      tags: ['Workflows'],
    }),
    validator('param', type({ workflow_key: 'string' })),
    validator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    validator(
      'json',
      type({ workflow: WorkflowRequestSchema }).describe(
        'Wraps the WorkflowRequest request under the workflow key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/message_types',
    describeRoute({
      description:
        'Returns a paginated list of message types. When the environment is omitted, the account default is used. Root environments share the Development catalog.',
      operationId: 'listMessageTypes',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  entries: type(MessageTypeSchema).array().describe('A list of entries.'),
                  page_info: PageInfoSchema,
                }).describe(
                  'A paginated list of MessageType. Contains a list of entries and page information.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List message types',
      tags: ['Message types'],
    }),
    validator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/goals/:goal_key',
    describeRoute({
      description: 'Retrieve a goal by its key in a given environment.',
      operationId: 'getGoal',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GoalSchema) } },
          description: 'OK',
        },
      },
      summary: 'Get a goal',
      tags: ['Goals'],
    }),
    validator('param', type({ goal_key: 'string' })),
    validator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/goals/:goal_key',
    describeRoute({
      description:
        'Updates a goal of a given key, or creates a new one if it does not yet exist. The goal is published immediately; this endpoint does not accept a commit parameter.',
      operationId: 'upsertGoal',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ goal: GoalSchema }).describe(
                  'Wraps the Goal response under the `goal` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Upsert a goal',
      tags: ['Goals'],
    }),
    validator('param', type({ goal_key: 'string' })),
    validator(
      'query',
      type({
        'environment?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({ goal: GoalRequestSchema }).describe(
        'Wraps the GoalRequest request under the goal key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/goals/:goal_key',
    describeRoute({
      description:
        'Archives a given goal in this environment. Refuses if a workflow, guide, or broadcast in this environment is attached to the goal.',
      operationId: 'archiveGoal',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  result: type('string').describe('The result of the archive operation.'),
                }).describe('The response from archiving a goal.'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Archive a goal',
      tags: ['Goals'],
    }),
    validator('param', type({ goal_key: 'string' })),
    validator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/environments',
    describeRoute({
      description: 'Returns a paginated list of visible environments in catalog order.',
      operationId: 'listEnvironments',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  entries: type(EnvironmentSchema).array().describe('A list of entries.'),
                  page_info: PageInfoSchema,
                }).describe(
                  'A paginated list of Environment. Contains a list of entries and page information.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List environments',
      tags: ['Environments'],
    }),
    validator(
      'query',
      type({
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/environments',
    describeRoute({
      description:
        "Creates an environment. The slug is derived from the `name`. Without `preceding_environment`, the environment is placed just before Production. Creating an environment also creates its public and secret API keys and copies the project's variables, channel and source settings, and preference center into it. Everything committed in the preceding environment is then promoted into it asynchronously, so its content may not be available as soon as this request returns. Requires environments to be enabled on the account.",
      operationId: 'createEnvironment',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(EnvironmentSchema) } },
          description: 'Created',
        },
      },
      summary: 'Create an environment',
      tags: ['Environments'],
    }),
    validator('json', CreateEnvironmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/assets/:asset_id',
    describeRoute({
      description:
        'Archives a library or template image asset by id. The stored file remains at its URL. Other asset types, unknown ids, and already archived assets are not found. Assets are account-wide and do not require an environment parameter.',
      operationId: 'archiveAsset',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  result: type('string').describe('The result of the archive operation.'),
                }).describe('The response from archiving an asset.'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Archive an asset',
      tags: ['Assets'],
    }),
    validator('param', type({ asset_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/assets',
    describeRoute({
      description:
        'Returns a paginated list of active account assets. Assets are account-wide and do not require an environment parameter.',
      operationId: 'listAssets',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  entries: type(AssetSchema).array().describe('A list of entries.'),
                  page_info: PageInfoSchema,
                }).describe(
                  'A paginated list of Asset. Contains a list of entries and page information.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List assets',
      tags: ['Assets'],
    }),
    validator(
      'query',
      type({
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/assets',
    describeRoute({
      description:
        'Records a library asset after the file has been uploaded to the key from an upload request. The asset is always a library asset. Assets are account-wide and do not require an environment parameter.',
      operationId: 'createAsset',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AssetSchema) } },
          description: 'Created',
        },
      },
      summary: 'Create an asset',
      tags: ['Assets'],
    }),
    validator('json', AssetCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/broadcasts/:broadcast_key',
    describeRoute({
      description: 'Get a broadcast by its key in a given environment.',
      operationId: 'getBroadcast',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BroadcastSchema) } },
          description: 'OK',
        },
      },
      summary: 'Get a broadcast',
      tags: ['Broadcasts'],
    }),
    validator('param', type({ broadcast_key: 'string' })),
    validator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key',
    describeRoute({
      description:
        'Updates a broadcast of a given key, or creates a new one if it does not yet exist.\n',
      operationId: 'upsertBroadcast',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ broadcast: BroadcastSchema }).describe(
                  'Wraps the Broadcast response under the `broadcast` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Upsert a broadcast',
      tags: ['Broadcasts'],
    }),
    validator('param', type({ broadcast_key: 'string' })),
    validator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({ broadcast: BroadcastRequestSchema }).describe(
        'Wraps the BroadcastRequest request under the broadcast key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/broadcasts/:broadcast_key',
    describeRoute({
      description:
        "Archives a broadcast in a given environment. A broadcast lives in one environment, so no\nother environment is changed.\n\nArchiving renames the broadcast's key, so a new broadcast can use the key. It also cancels a\nscheduled send, returning the broadcast to draft, and detaches its goal. A sent broadcast can\nbe archived too. Restore it with the unarchive endpoint, using its original key.\n\nReturns a 404 when no live broadcast has the key, including when it's already archived.\n",
      operationId: 'archiveBroadcast',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  result: type('string').describe('The result of the archive operation.'),
                }).describe('The response from archiving a broadcast.'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Archive a broadcast',
      tags: ['Broadcasts'],
    }),
    validator('param', type({ broadcast_key: 'string' })),
    validator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/feedback',
    describeRoute({
      description:
        'Sends bugs, friction, and feature requests to the Knock team. Agents can use this to report issues they encounter while completing a task. Do not include secrets or personally identifiable information.',
      operationId: 'createFeedback',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                type({ feedback: FeedbackSchema }).describe(
                  'Wraps the Feedback response under the `feedback` key.',
                ),
              ),
            },
          },
          description: 'Created',
        },
      },
      summary: 'Send feedback',
      tags: ['Feedback'],
    }),
    validator('json', FeedbackRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/templates/preview',
    describeRoute({
      description:
        'Renders a template preview, without requiring a template to be persisted within Knock.\nThis is useful for previewing templates in isolation, without the need to use a workflow.\n\nFor email templates, you can optionally specify a layout by key or provide inline layout content.\n',
      operationId: 'previewTemplate',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PreviewTemplateResponseSchema) } },
          description: 'OK',
        },
      },
      summary: 'Preview a template',
      tags: ['Templates'],
    }),
    validator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    validator('json', PreviewTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/guides/:guide_key/activate',
    describeRoute({
      description:
        'Activates (or deactivates) a guide in a given environment. You can either set the active status immediately or schedule it.\n\nNote: This immediately enables or disables a guide in a given environment without needing to go through environment promotion.\n',
      operationId: 'activateGuide',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ guide: GuideSchema }).describe(
                  'Wraps the Guide response under the `guide` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Activate a guide',
      tags: ['Guides'],
    }),
    validator('param', type({ guide_key: 'string' })),
    validator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    validator('json', GuideActivationParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/audiences/:audience_key/discard',
    describeRoute({
      description:
        "Discards the uncommitted changes to an audience in a given environment, returning it to its\nlast committed version. Other environments aren't changed.\n\nReturns the audience unchanged when it has no uncommitted changes. Returns a 422 when the\naudience has never been committed, or can't be changed in the environment. Audiences aren't\nbranched, so passing a `branch` returns a 422.\n",
      operationId: 'discardAudienceChanges',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ audience: AudienceSchema }).describe(
                  'Wraps the Audience response under the `audience` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: "Discard an audience's uncommitted changes",
      tags: ['Audiences'],
    }),
    validator('param', type({ audience_key: 'string' })),
    validator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/commits/promote',
    describeRoute({
      description:
        'Promote all changes across all resources to the target environment from its preceding environment.',
      operationId: 'promoteAllCommits',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  promote_group: type(PromoteGroupSchema)
                    .or('null')
                    .describe(
                      'A summary of the promote, or null if there were no changes to promote.',
                    ),
                  result: type('string').describe('The result of the promote operation.'),
                }).describe('The response from promoting all changes.'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Promote all changes',
      tags: ['Commits'],
    }),
    validator(
      'query',
      type({
        to_environment: 'string',
        'branch?': 'string',
        'resource_type?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type(
              "'audience' | 'email_layout' | 'guide' | 'message_type' | 'partial' | 'reusable_request' | 'translation' | 'workflow'",
            ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                "'audience' | 'email_layout' | 'guide' | 'message_type' | 'partial' | 'reusable_request' | 'translation' | 'workflow'",
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'resource_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouse_syncs/:warehouse_sync_key/run',
    describeRoute({
      description:
        'Starts a run of the published warehouse sync now, instead of waiting for its schedule. Refused while a run is in progress.',
      operationId: 'runWarehouseSync',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ warehouse_sync: WarehouseSyncSchema }).describe(
                  'Wraps the WarehouseSync response under the `warehouse_sync` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Run a warehouse sync',
      tags: ['Warehouse syncs'],
    }),
    validator('param', type({ warehouse_sync_key: 'string' })),
    validator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/guides',
    describeRoute({
      description: 'Returns a paginated list of guides available in a given environment.',
      operationId: 'listGuides',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  entries: type(GuideSchema).array().describe('A list of entries.'),
                  page_info: PageInfoSchema,
                }).describe(
                  'A paginated list of Guide. Contains a list of entries and page information.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List guides',
      tags: ['Guides'],
    }),
    validator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/headless_accounts',
    describeRoute({
      description:
        'Creates an account that has no owner yet, and returns a service token the agent uses to work in it. The account is deleted after 24 hours unless a person claims it. This endpoint needs no authentication and is rate limited. It can require a solved proof-of-work challenge; when it does and none is sent, the 400 response carries a challenge to solve.',
      operationId: 'createHeadlessAccount',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(HeadlessAccountSchema) } },
          description: 'Created',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                type({}).describe(
                  'Returned when a proof-of-work solution is required and is missing, wrong, expired or already used. The `challenge` field has a new challenge to solve.',
                ),
              ),
            },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                type({}).describe(
                  'Returned when the request carries an Origin header, which browsers add.',
                ),
              ),
            },
          },
          description: 'Forbidden',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                type({}).describe(
                  'Returned when too many accounts were created from this address or overall, or too many are waiting to be claimed. The Retry-After header says when to try again.',
                ),
              ),
            },
          },
          description: 'Too Many Requests',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                type({}).describe(
                  'Returned when the account could not be created. Try again later.',
                ),
              ),
            },
          },
          description: 'Internal Server Error',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(
                type({}).describe(
                  'Returned when headless accounts are turned off or briefly unavailable. The Retry-After header says when to try again.',
                ),
              ),
            },
          },
          description: 'Service Unavailable',
        },
      },
      security: [],
      summary: 'Create a headless account',
      tags: ['Headless accounts'],
    }),
    validator('json', HeadlessAccountCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/audiences',
    describeRoute({
      description: 'Returns a paginated list of audiences for the given environment.',
      operationId: 'listAudiences',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  entries: type(AudienceSchema).array().describe('A list of entries.'),
                  page_info: PageInfoSchema,
                }).describe(
                  'A paginated list of Audience. Contains a list of entries and page information.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List audiences',
      tags: ['Audiences'],
    }),
    validator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/headless_accounts/challenge',
    describeRoute({
      description:
        'Returns a proof-of-work challenge to solve before creating a headless account. The difficulty can change, so get a new challenge for each account. This endpoint needs no authentication.',
      operationId: 'createHeadlessAccountChallenge',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HeadlessAccountChallengeSchema) } },
          description: 'OK',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                type({}).describe(
                  'Returned when the request carries an Origin header, which browsers add.',
                ),
              ),
            },
          },
          description: 'Forbidden',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                type({}).describe(
                  'Returned when too many challenges were requested from this address. The Retry-After header says when to try again.',
                ),
              ),
            },
          },
          description: 'Too Many Requests',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(
                type({}).describe(
                  'Returned when headless accounts are turned off. The Retry-After header says when to try again.',
                ),
              ),
            },
          },
          description: 'Service Unavailable',
        },
      },
      security: [],
      summary: 'Get a proof-of-work challenge',
      tags: ['Headless accounts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reusable_requests/:reusable_request_key/discard',
    describeRoute({
      description:
        "Discards the uncommitted changes to a reusable request in a given environment, returning it\nto its last committed version. Other environments aren't changed.\n\nReturns the reusable request unchanged when it has no uncommitted changes. Returns a 422 when\nthe reusable request has never been committed, or can't be changed in the environment.\n",
      operationId: 'discardReusableRequestChanges',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ reusable_request: ReusableRequestSchema }).describe(
                  'Wraps the ReusableRequest response under the `reusable_request` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: "Discard a reusable request's uncommitted changes",
      tags: ['Reusable requests'],
    }),
    validator('param', type({ reusable_request_key: 'string' })),
    validator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/translations',
    describeRoute({
      description:
        'Returns a paginated list of translations available in a given environment. The translations are returned in alphabetical order by locale code.\n',
      operationId: 'listTranslations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  entries: type(TranslationSchema).array().describe('A list of entries.'),
                  page_info: PageInfoSchema,
                }).describe(
                  'A paginated list of Translation. Contains a list of entries and page information.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List translations',
      tags: ['Translations'],
    }),
    validator(
      'query',
      type({
        'locale_code?': 'string',
        'namespace?': 'string',
        'tenant?': 'string',
        'format?': "'json' | 'po'",
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/translations/:locale_code',
    describeRoute({
      description: 'Retrieve a translation by its locale and namespace, in a given environment.',
      operationId: 'getTranslation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ translation: TranslationSchema }).describe(
                  'Wraps the Translation response under the `translation` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get translation',
      tags: ['Translations'],
    }),
    validator('param', type({ locale_code: 'string' })),
    validator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'format?': "'json' | 'po'",
        'namespace?': 'string',
        'tenant?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/translations/:locale_code',
    describeRoute({
      description:
        "Updates a translation of a given locale code + namespace, or creates a new one if it does not yet exist.\n\nThe write targets the environment in the request. Accounts that allow writes in\nevery environment can create and update in that environment. Pass force to\nwrite outside the request's origin environment. When writes are limited to\ndevelopment, this endpoint accepts the development environment unless force\nis set.\n",
      operationId: 'upsertTranslation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ translation: TranslationSchema }).describe(
                  'Wraps the Translation response under the `translation` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Upsert translation',
      tags: ['Translations'],
    }),
    validator('param', type({ locale_code: 'string' })),
    validator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        namespace: 'string',
        'tenant?': 'string',
        'format?': "'json' | 'po'",
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'commit_message?': 'string',
        'allow_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({ translation: TranslationRequestSchema }).describe(
        'Wraps the TranslationRequest request under the translation key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key/unarchive',
    describeRoute({
      description:
        "Restores an archived broadcast in a given environment by its original key. When the key was\narchived more than once, the most recent archive is restored.\n\nA broadcast that was scheduled when it was archived comes back as a draft, and a sent\nbroadcast stays sent.\n\nReturns a 404 when the key isn't archived in the environment, including when an earlier or\nconcurrent request already restored it. Returns a 422 with the code `key_in_use` when a live\nbroadcast uses the key.\n",
      operationId: 'unarchiveBroadcast',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ broadcast: BroadcastSchema }).describe(
                  'Wraps the Broadcast response under the `broadcast` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Unarchive a broadcast',
      tags: ['Broadcasts'],
    }),
    validator('param', type({ broadcast_key: 'string' })),
    validator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/goals/:goal_key/validate',
    describeRoute({
      description: 'Validates a goal payload without persisting it.',
      operationId: 'validateGoal',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ goal: GoalSchema }).describe(
                  'Wraps the Goal response under the `goal` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Validate a goal',
      tags: ['Goals'],
    }),
    validator('param', type({ goal_key: 'string' })),
    validator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    validator(
      'json',
      type({ goal: GoalRequestSchema }).describe(
        'Wraps the GoalRequest request under the goal key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/tags/:name',
    describeRoute({
      description:
        'Creates a tag by name. If a tag with the same name already exists, updates its description and color. Omitted description and color fields are set to null.',
      operationId: 'upsertTag',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ tag: TagSchema }).describe('Wraps the Tag response under the `tag` key.'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Upsert a tag',
      tags: ['Tags'],
    }),
    validator('param', type({ name: 'string' })),
    validator(
      'json',
      type({ tag: TagRequestSchema }).describe('Wraps the TagRequest request under the tag key.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tags/:name',
    describeRoute({
      description: 'Deletes a tag by name.',
      operationId: 'deleteTag',
      responses: { '204': { content: { 'application/json': {} }, description: 'No Content' } },
      summary: 'Delete a tag',
      tags: ['Tags'],
    }),
    validator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sources/:key/rehearse',
    describeRoute({
      description:
        "Sends an arbitrary payload through the source's parse, preprocess, and mapping pipeline in the requested environment. This endpoint cannot be run in production environments.",
      operationId: 'rehearseSource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SourceRehearseResponseSchema) } },
          description: 'OK',
        },
      },
      summary: 'Rehearse a source event',
      tags: ['Sources'],
    }),
    validator('param', type({ key: 'string' })),
    validator('query', type({ 'environment?': 'string' })),
    validator('json', SourceRehearseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/schemas',
    describeRoute({
      description:
        'Retrieve the configuration for all managed item schemas (`user`, `tenant`, and `object`) in a given environment. Branch-qualified reads return the schemas inherited from the parent environment.',
      operationId: 'listSchemas',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  entries: type(ItemSchemaSchema).array().describe('A list of entries.'),
                  page_info: PageInfoSchema,
                }).describe(
                  'A paginated list of ItemSchema. Contains a list of entries and page information.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List item schemas',
      tags: ['Schemas'],
    }),
    validator(
      'query',
      type({ 'item_type?': 'string', 'environment?': 'string', 'branch?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/channel_groups',
    describeRoute({
      description:
        'Returns a paginated list of channel groups. Note: the list of channel groups is across the entire account, not scoped to an environment.',
      operationId: 'listChannelGroups',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  entries: type(ChannelGroupSchema).array().describe('A list of entries.'),
                  page_info: PageInfoSchema,
                }).describe(
                  'A paginated list of ChannelGroup. Contains a list of entries and page information.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List channel groups',
      tags: ['Channel Groups'],
    }),
    validator(
      'query',
      type({
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/partials/:partial_key',
    describeRoute({
      description: 'Get a partial by its key.',
      operationId: 'getPartial',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PartialSchema) } },
          description: 'OK',
        },
      },
      summary: 'Get a partial',
      tags: ['Partials'],
    }),
    validator('param', type({ partial_key: 'string' })),
    validator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/partials/:partial_key',
    describeRoute({
      description:
        "Updates a partial of a given key, or creates a new one if it does not yet exist.\n\nThe write targets the environment in the request. Accounts that allow writes in\nevery environment can create and update in that environment. Pass force to\nwrite outside the request's origin environment. When writes are limited to\ndevelopment, this endpoint accepts the development environment unless force\nis set.\n",
      operationId: 'upsertPartial',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ partial: PartialSchema }).describe(
                  'Wraps the Partial response under the `partial` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Upsert a partial',
      tags: ['Partials'],
    }),
    validator('param', type({ partial_key: 'string' })),
    validator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'commit_message?': 'string',
        'allow_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({ partial: PartialRequestSchema }).describe(
        'Wraps the PartialRequest request under the partial key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/partials/:partial_key',
    describeRoute({
      description:
        "Archives a partial by key across all environments, not only the one in the request. The\ntoken needs the `partials:manage` permission in every environment that holds a copy of the\npartial.\n\nArchiving renames the partial's key in every environment, so a new partial can use the key.\nTemplates that reference the archived partial keep using it until their workflow is next\ncommitted, and it can't be added to new templates. Restore it with the unarchive endpoint,\nusing its original key.\n\nReturns a 422 with the code `partial_in_use` while a workflow or an unsent broadcast in any\nenvironment uses the partial. Remove it from them first. Returns a 404 when no live partial\nhas the key, including when it's already archived.\n",
      operationId: 'archivePartial',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  result: type('string').describe('The result of the archive operation.'),
                }).describe('The response from archiving a partial.'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Archive a partial',
      tags: ['Partials'],
    }),
    validator('param', type({ partial_key: 'string' })),
    validator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/variables',
    describeRoute({
      description:
        'Returns a list of variables. When an environment is specified, returns per-environment variables. Otherwise, returns project-scoped variables with per-environment overrides.',
      operationId: 'listVariables',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  entries: type(VariableSchema).array().describe('A list of entries.'),
                  page_info: PageInfoSchema,
                }).describe(
                  'A paginated list of Variable. Contains a list of entries and page information.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List variables',
      tags: ['Variables'],
    }),
    validator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'type?': "'public' | 'secret'",
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/guides/:guide_key',
    describeRoute({
      description: 'Get a guide by its key.',
      operationId: 'getGuide',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GuideSchema) } },
          description: 'OK',
        },
      },
      summary: 'Get a guide',
      tags: ['Guides'],
    }),
    validator('param', type({ guide_key: 'string' })),
    validator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/guides/:guide_key',
    describeRoute({
      description:
        "Updates a guide of a given key, or creates a new one if it does not yet exist.\n\nThe write targets the environment in the request. Accounts that allow writes in\nevery environment can create and update in that environment. Pass force to\nwrite outside the request's origin environment. When writes are limited to\ndevelopment, this endpoint accepts the development environment unless force\nis set.\n",
      operationId: 'upsertGuide',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ guide: GuideSchema }).describe(
                  'Wraps the Guide response under the `guide` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Upsert a guide',
      tags: ['Guides'],
    }),
    validator('param', type({ guide_key: 'string' })),
    validator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'commit_message?': 'string',
        'allow_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({ guide: GuideRequestSchema }).describe(
        'Wraps the GuideRequest request under the guide key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/guides/:guide_key',
    describeRoute({
      description: 'Archives a given guide across all environments.',
      operationId: 'archiveGuide',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  result: type('string').describe('The result of the archive operation.'),
                }).describe('The response from archiving a guide.'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Archive a guide',
      tags: ['Guides'],
    }),
    validator('param', type({ guide_key: 'string' })),
    validator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sources/:key',
    describeRoute({
      description:
        'Returns a source with environment-specific settings, preprocess scripts, and event mappings.',
      operationId: 'getSource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SourceSchema) } },
          description: 'OK',
        },
      },
      summary: 'Get a source',
      tags: ['Sources'],
    }),
    validator('param', type({ key: 'string' })),
    validator(
      'query',
      type({
        'environment?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/sources/:key',
    describeRoute({
      description:
        'Creates or updates a source with environment-specific settings, preprocess scripts, and event mappings.',
      operationId: 'upsertSource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ source: SourceSchema }).describe(
                  'Wraps the Source response under the `source` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Upsert a source',
      tags: ['Sources'],
    }),
    validator('param', type({ key: 'string' })),
    validator(
      'query',
      type({
        'environment?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({ source: SourceRequestSchema }).describe(
        'Wraps the SourceRequest request under the source key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/sources/:key',
    describeRoute({
      description:
        "Deletes a source by key from every environment in the project, not only the one in the\nrequest. The token needs the `sources:manage` permission in every environment. Sources aren't\nbranched, so the `branch` parameter isn't accepted.\n\nDeleting removes the source's settings in every environment and deactivates its event\nmappings, so its events stop triggering workflows. The workflows themselves are kept. The key\nis freed for a new source. A deleted source can't be restored.\n\nReturns a 422 with the code `source_in_use` while a goal, or a workflow's exit criteria,\nreferences the source in any environment. Archive those goals or remove those exit criteria\nfirst. Returns a 404 when no source has the key.\n",
      operationId: 'deleteSource',
      responses: { '204': { content: { 'application/json': {} }, description: 'No Content' } },
      summary: 'Delete a source',
      tags: ['Sources'],
    }),
    validator('param', type({ key: 'string' })),
    validator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reusable_requests/:reusable_request_key/validate',
    describeRoute({
      description:
        'Validates a reusable request payload without persisting it.\n\nValidation uses the environment in the request. Accounts that allow writes in\nevery environment can validate in that environment. When writes are limited\nto development, this endpoint accepts the development environment.\n',
      operationId: 'validateReusableRequest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ reusable_request: ReusableRequestSchema }).describe(
                  'Wraps the ReusableRequest response under the `reusable_request` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Validate a reusable request',
      tags: ['Reusable requests'],
    }),
    validator('param', type({ reusable_request_key: 'string' })),
    validator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    validator(
      'json',
      type({ reusable_request: ReusableRequestRequestSchema }).describe(
        'Wraps the ReusableRequestRequest request under the reusable_request key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/commits/:id/promote',
    describeRoute({
      description: 'Promotes one change to the subsequent environment.',
      operationId: 'promoteOneCommit',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ commit: CommitSchema, promote_group: PromoteGroupSchema }).describe(
                  'Wraps the Commit response under the `commit` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Promote one commit',
      tags: ['Commits'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/headless_accounts/status',
    describeRoute({
      description:
        'Returns whether the headless account is still being set up, waiting to be claimed, claimed by a person, or past its claim window, and the monthly usage limits it has until it is claimed. Agents poll this endpoint to find out when a person has claimed the account.',
      operationId: 'getHeadlessAccountStatus',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HeadlessAccountStatusSchema) } },
          description: 'OK',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                type({}).describe('Returned when the token was not issued for a headless account.'),
              ),
            },
          },
          description: 'Forbidden',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                type({}).describe(
                  'Returned when the account is polled more than once a second. The Retry-After header says when to try again.',
                ),
              ),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: "Get a headless account's status",
      tags: ['Headless accounts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/message_types/:message_type_key/validate',
    describeRoute({
      description:
        'Validates a message type payload without persisting it.\n\nWhen the environment is omitted, the account default is used.\nMessage types are an account-shared catalog stored in Development.\n',
      operationId: 'validateMessageType',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ message_type: MessageTypeSchema }).describe(
                  'Wraps the MessageType response under the `message_type` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Validate message type',
      tags: ['Message types'],
    }),
    validator('param', type({ message_type_key: 'string' })),
    validator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    validator(
      'json',
      type({ message_type: MessageTypeRequestSchema }).describe(
        'Wraps the MessageTypeRequest request under the message_type key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key/unarchive',
    describeRoute({
      description:
        "Restores an archived workflow by its original key, with every copy archived alongside it in\nother environments. The token needs the `workflows:manage` permission in every environment\nthat holds a copy of the archived workflow.\n\nThe workflow comes back inactive with its original key, so activate it to run it again. When\nthe key was archived more than once, the most recent archive in the environment is restored.\n\nReturns a 404 when the key isn't archived in the environment, including when an earlier or\nconcurrent request already restored it. Returns a 422 with the code `key_in_use` when a live\nworkflow uses the key.\n",
      operationId: 'unarchiveWorkflow',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ workflow: WorkflowSchema }).describe(
                  'Wraps the Workflow response under the `workflow` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Unarchive a workflow',
      tags: ['Workflows'],
    }),
    validator('param', type({ workflow_key: 'string' })),
    validator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/channels',
    describeRoute({
      description:
        'Returns a paginated list of channels. Note: the list of channels is across the entire account, not scoped to an environment.',
      operationId: 'listChannels',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  entries: type(ChannelSchema).array().describe('A list of entries.'),
                  page_info: PageInfoSchema,
                }).describe(
                  'A paginated list of Channel. Contains a list of entries and page information.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List channels',
      tags: ['Channels'],
    }),
    validator(
      'query',
      type({
        'id?': 'string.uuid',
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'environment_settings'[]"),
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/environments/:environment_slug',
    describeRoute({
      description: 'Returns a single environment by the `environment_slug`.',
      operationId: 'getEnvironment',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EnvironmentSchema) } },
          description: 'OK',
        },
      },
      summary: 'Get an environment',
      tags: ['Environments'],
    }),
    validator('param', type({ environment_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/environments/:environment_slug',
    describeRoute({
      description:
        "Updates an environment. Omitted fields are left unchanged, and at least one field is required. What can change depends on the environment's `owner`. Environments you create (`user`) can change `name`, `label_color` and `hide_pii_data`. Renaming one also changes its slug, and the response holds the new slug. Later requests must use the new slug, and permission groups that reference the environment are updated to match. Production can change its `name`, but its slug stays `production`. Other Knock-defined environments, such as Development, can only change `label_color` and `hide_pii_data`. Sending them a `name` other than their current one returns an error.",
      operationId: 'updateEnvironment',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EnvironmentSchema) } },
          description: 'OK',
        },
      },
      summary: 'Update an environment',
      tags: ['Environments'],
    }),
    validator('param', type({ environment_slug: 'string' })),
    validator('json', UpdateEnvironmentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/environments/:environment_slug',
    describeRoute({
      description:
        "Deletes an environment you created (`owner` is `user`). Every API key in the environment is revoked first, so any integration still using those keys stops working. A deleted environment can't be restored from the API or the dashboard. Knock-defined environments, such as Development and Production, can't be deleted. To delete a branch, use the delete branch endpoint.",
      operationId: 'deleteEnvironment',
      responses: { '204': { description: 'No Content' } },
      summary: 'Delete an environment',
      tags: ['Environments'],
    }),
    validator('param', type({ environment_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/partials',
    describeRoute({
      description: 'List all partials for a given environment.',
      operationId: 'listPartials',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  entries: type(PartialSchema).array().describe('A list of entries.'),
                  page_info: PageInfoSchema,
                }).describe(
                  'A paginated list of Partial. Contains a list of entries and page information.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List partials',
      tags: ['Partials'],
    }),
    validator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/channel_providers/:provider_id',
    describeRoute({
      description:
        "Returns a channel provider with the settings it takes. This includes providers that existing\nchannels use but new channels can't, which `listChannelProviders` leaves out. Settings marked\n`secret` are write-only: a channel's secret values are never returned.\n\nReturns a 404 when no provider has the id, or when the provider isn't enabled for the account.\n",
      operationId: 'getChannelProvider',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChannelProviderSchema) } },
          description: 'OK',
        },
      },
      summary: 'Get a channel provider',
      tags: ['Channels'],
    }),
    validator('param', type({ provider_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouse_syncs/:warehouse_sync_key/settings',
    describeRoute({
      description:
        "Pauses or resumes a warehouse sync, or changes how often it runs. Settings take effect right away and don't need a publish.",
      operationId: 'updateWarehouseSyncSettings',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ warehouse_sync: WarehouseSyncSchema }).describe(
                  'Wraps the WarehouseSync response under the `warehouse_sync` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: "Update a warehouse sync's settings",
      tags: ['Warehouse syncs'],
    }),
    validator('param', type({ warehouse_sync_key: 'string' })),
    validator('query', type({ 'environment?': 'string' })),
    validator('json', WarehouseSyncSettingsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/message_types/:message_type_key',
    describeRoute({
      description:
        'Retrieve a message type by its key. When the environment is omitted, the account default is used. Root environments share the Development catalog.',
      operationId: 'getMessageType',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MessageTypeSchema) } },
          description: 'OK',
        },
      },
      summary: 'Get message type',
      tags: ['Message types'],
    }),
    validator('param', type({ message_type_key: 'string' })),
    validator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/message_types/:message_type_key',
    describeRoute({
      description:
        'Updates a message type, or creates a new one if it does not yet exist.\n\nWhen the environment is omitted, the account default is used.\nMessage types are an account-shared catalog stored in Development. Requests\nagainst other root environments read and write that same catalog.\n',
      operationId: 'upsertMessageType',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ message_type: MessageTypeSchema }).describe(
                  'Wraps the MessageType response under the `message_type` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Upsert message type',
      tags: ['Message types'],
    }),
    validator('param', type({ message_type_key: 'string' })),
    validator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'commit_message?': 'string',
        'allow_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({ message_type: MessageTypeRequestSchema }).describe(
        'Wraps the MessageTypeRequest request under the message_type key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/members/:id',
    describeRoute({
      description: 'Returns a single member by their ID.',
      operationId: 'getMember',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MemberSchema) } },
          description: 'OK',
        },
      },
      summary: 'Get a member',
      tags: ['Members'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/members/:id',
    describeRoute({
      description: 'Removes a member from the account.',
      operationId: 'removeMember',
      responses: { '204': { description: 'No Content' } },
      summary: 'Remove a member',
      tags: ['Members'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/audiences/:audience_key',
    describeRoute({
      description: 'Retrieve an audience by its key in a given environment.',
      operationId: 'getAudience',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AudienceSchema) } },
          description: 'OK',
        },
      },
      summary: 'Get an audience',
      tags: ['Audiences'],
    }),
    validator('param', type({ audience_key: 'string' })),
    validator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/audiences/:audience_key',
    describeRoute({
      description:
        'Updates an audience of a given key, or creates a new one if it does not yet exist.',
      operationId: 'upsertAudience',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ audience: AudienceSchema }).describe(
                  'Wraps the Audience response under the `audience` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Upsert an audience',
      tags: ['Audiences'],
    }),
    validator('param', type({ audience_key: 'string' })),
    validator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'commit_message?': 'string',
        'allow_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({ audience: AudienceRequestSchema }).describe(
        'Wraps the AudienceRequest request under the audience key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/audiences/:audience_key',
    describeRoute({
      description: 'Archives a given audience across all environments.',
      operationId: 'archiveAudience',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  result: type('string').describe('The result of the archive operation.'),
                }).describe('The response from archiving an audience.'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Archive an audience',
      tags: ['Audiences'],
    }),
    validator('param', type({ audience_key: 'string' })),
    validator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks',
    describeRoute({
      description: 'Returns a paginated list of outbound webhooks for a given environment.',
      operationId: 'listWebhooks',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  entries: type(WebhookSchema).array().describe('A list of entries.'),
                  page_info: PageInfoSchema,
                }).describe(
                  'A paginated list of Webhook. Contains a list of entries and page information.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List webhooks',
      tags: ['Webhooks'],
    }),
    validator(
      'query',
      type({
        'environment?': 'string',
        'event_type?': 'string',
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/webhooks',
    describeRoute({
      description:
        'Creates a new outbound webhook in the given environment. The response includes\nthe `secret_key` which is only revealed at creation time.\n',
      operationId: 'createWebhook',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ webhook: WebhookSchema }).describe(
                  'Wraps the Webhook response under the `webhook` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create a webhook',
      tags: ['Webhooks'],
    }),
    validator('query', type({ 'environment?': 'string' })),
    validator(
      'json',
      type({ webhook: WebhookRequestSchema }).describe(
        'Wraps the WebhookRequest request under the webhook key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/partials/:partial_key/discard',
    describeRoute({
      description:
        "Discards the uncommitted changes to a partial in a given environment, returning it to its\nlast committed version. Other environments aren't changed.\n\nReturns the partial unchanged when it has no uncommitted changes. Returns a 422 when the\npartial has never been committed, or can't be changed in the environment.\n",
      operationId: 'discardPartialChanges',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ partial: PartialSchema }).describe(
                  'Wraps the Partial response under the `partial` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: "Discard a partial's uncommitted changes",
      tags: ['Partials'],
    }),
    validator('param', type({ partial_key: 'string' })),
    validator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/preference_center',
    describeRoute({
      description: 'Returns the preference center configuration for the given environment.',
      operationId: 'getPreferenceCenter',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'config?': type({}).describe('The preference center configuration document.'),
                  'enabled?': type('boolean').describe(
                    'Whether the preference center is enabled for recipients.',
                  ),
                }).describe('The preference center configuration for a single environment.'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get preference center configuration',
      tags: ['Preference center'],
    }),
    validator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/preference_center',
    describeRoute({
      description:
        'Creates or updates the preference center configuration for the given environment.',
      operationId: 'upsertPreferenceCenter',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'config?': type({}).describe('The preference center configuration document.'),
                  'enabled?': type('boolean').describe(
                    'Whether the preference center is enabled for recipients.',
                  ),
                }).describe('The preference center configuration for a single environment.'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Upsert preference center configuration',
      tags: ['Preference center'],
    }),
    validator('query', type({ 'environment?': 'string' })),
    validator(
      'json',
      type({
        config: type({}).describe('The preference center configuration document.'),
        'enabled?': type('boolean').describe(
          'Whether the preference center is enabled for recipients.',
        ),
      }).describe('A preference center configuration payload.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/commits/:id/revert',
    describeRoute({
      description:
        'Reverts a commit in the given environment. Creates and commits a new version of the\nresource that matches its version before the commit, and returns that new commit.\nUncommitted changes to the resource are discarded.\n\nMost resources can only be reverted in the development environment or a branch, unless\nwrites are allowed in every environment.\n',
      operationId: 'revertCommit',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ commit: CommitSchema }).describe(
                  'The response from reverting a commit, with the new commit under `commit`.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Revert a commit',
      tags: ['Commits'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/commits',
    describeRoute({
      description:
        'Returns a paginated list of commits in a given environment. The commits are ordered from most recent first.',
      operationId: 'listCommits',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  entries: type(CommitSchema).array().describe('A list of entries.'),
                  page_info: PageInfoSchema,
                }).describe(
                  'A paginated list of Commit. Contains a list of entries and page information.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List commits',
      tags: ['Commits'],
    }),
    validator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'promoted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'resource_type?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type(
              "'audience' | 'email_layout' | 'guide' | 'message_type' | 'partial' | 'reusable_request' | 'translation' | 'workflow'",
            ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                "'audience' | 'email_layout' | 'guide' | 'message_type' | 'partial' | 'reusable_request' | 'translation' | 'workflow'",
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'resource_id?': 'string',
        'promote_group_id?': 'string.uuid',
        'promoted_from_environment?': 'string',
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/commits',
    describeRoute({
      description:
        'Commit all changes across all resources in the given environment. When writes\nare limited to development, this endpoint accepts the development environment.\n',
      operationId: 'commitAllChanges',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  result: type('string').describe('The result of the commit operation.'),
                }).describe('The response from committing all changes.'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Commit all changes',
      tags: ['Commits'],
    }),
    validator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'commit_message?': 'string',
        'allow_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'resource_type?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type(
              "'audience' | 'email_layout' | 'guide' | 'message_type' | 'partial' | 'reusable_request' | 'translation' | 'workflow'",
            ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                "'audience' | 'email_layout' | 'guide' | 'message_type' | 'partial' | 'reusable_request' | 'translation' | 'workflow'",
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'resource_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/headless_accounts/claim',
    describeRoute({
      description:
        "Starts handing the account to a person. Returns a link and a six-digit code for the agent to show that person. They open the link, sign in with the email given here, and type the code to become the account's owner. The service token keeps working afterwards. Starting a new claim replaces the previous link and code.",
      operationId: 'claimHeadlessAccount',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HeadlessAccountClaimSchema) } },
          description: 'OK',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                type({}).describe('Returned when the token was not issued for a headless account.'),
              ),
            },
          },
          description: 'Forbidden',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(
                type({}).describe(
                  'Returned when the account is already claimed, or is still being set up.',
                ),
              ),
            },
          },
          description: 'Conflict',
        },
        '410': {
          content: {
            'application/json': {
              schema: resolver(type({}).describe('Returned when the claim window has closed.')),
            },
          },
          description: 'Gone',
        },
        '422': {
          content: {
            'application/json': {
              schema: resolver(
                type({}).describe(
                  'Returned when the email is missing or is not a valid email address.',
                ),
              ),
            },
          },
          description: 'Unprocessable Entity',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                type({}).describe(
                  'Returned when too many claims were started. The Retry-After header says when to try again.',
                ),
              ),
            },
          },
          description: 'Too Many Requests',
        },
        '503': {
          content: {
            'application/json': {
              schema: resolver(
                type({}).describe(
                  'Returned when headless accounts are turned off. The Retry-After header says when to try again.',
                ),
              ),
            },
          },
          description: 'Service Unavailable',
        },
      },
      summary: 'Start claiming a headless account',
      tags: ['Headless accounts'],
    }),
    validator('json', HeadlessAccountClaimRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/warehouses/:warehouse_key',
    describeRoute({
      description: 'Retrieve a warehouse by its key.',
      operationId: 'getWarehouse',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WarehouseSchema) } },
          description: 'OK',
        },
      },
      summary: 'Get a warehouse',
      tags: ['Warehouses'],
    }),
    validator('param', type({ warehouse_key: 'string' })),
    validator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/billing/summary',
    describeRoute({
      description:
        'Returns a snapshot of the current draft invoice for the account, including amount due, plan, per-metric usage, and remaining credit blocks.',
      operationId: 'getBillingSummary',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BillingSummarySchema) } },
          description: 'OK',
        },
        '429': {
          content: {
            'application/json': {
              schema: resolver(
                type({}).describe(
                  'Returned when the account exceeds one request per second for this endpoint.',
                ),
              ),
            },
          },
          description: 'Too Many Requests',
        },
      },
      summary: 'Get billing summary',
      tags: ['Accounts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/warehouse_syncs',
    describeRoute({
      description: 'Returns a paginated list of warehouse syncs for the given environment.',
      operationId: 'listWarehouseSyncs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  entries: type(WarehouseSyncSchema).array().describe('A list of entries.'),
                  page_info: PageInfoSchema,
                }).describe(
                  'A paginated list of WarehouseSync. Contains a list of entries and page information.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List warehouse syncs',
      tags: ['Warehouse syncs'],
    }),
    validator(
      'query',
      type({
        'environment?': 'string',
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/schemas/:item_type',
    describeRoute({
      description:
        'Retrieve the configuration for an item schema (`user`, `tenant`, or `object`) in a given environment, including all of its configured properties.',
      operationId: 'getSchema',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type({})) } },
          description: 'OK',
        },
      },
      summary: 'Get an item schema',
      tags: ['Schemas'],
    }),
    validator('param', type({ item_type: 'string' })),
    validator(
      'query',
      type({ 'collection?': 'string', 'environment?': 'string', 'branch?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/schemas/:item_type',
    describeRoute({
      description:
        "Applies changes for the item schema properties in the request. Omitted properties are left unchanged; hide a property with `visible: false` rather than removing it. The required permissions depend on what changes: changing a property's display settings (`visible`/`description`) requires `item_schemas:manage`; changing a property's type or example, or adding a property, requires `item_schemas:edit`. Adding a property that is already hidden or already has a description requires both.",
      operationId: 'upsertSchema',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type({})) } },
          description: 'OK',
        },
      },
      summary: 'Upsert item schema properties',
      tags: ['Schemas'],
    }),
    validator('param', type({ item_type: 'string' })),
    validator(
      'query',
      type({ 'collection?': 'string', 'environment?': 'string', 'branch?': 'string' }),
    ),
    validator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key/cancel',
    describeRoute({
      description:
        'Cancels sending a scheduled broadcast. The broadcast will return to draft status.\n',
      operationId: 'cancelBroadcast',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ broadcast: BroadcastSchema }).describe(
                  'Wraps the Broadcast response under the `broadcast` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Cancel a scheduled broadcast',
      tags: ['Broadcasts'],
    }),
    validator('param', type({ broadcast_key: 'string' })),
    validator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reusable_requests',
    describeRoute({
      description: 'Returns a paginated list of reusable requests for an environment.',
      operationId: 'listReusableRequests',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  entries: type(ReusableRequestSchema).array().describe('A list of entries.'),
                  page_info: PageInfoSchema,
                }).describe(
                  'A paginated list of ReusableRequest. Contains a list of entries and page information.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List reusable requests',
      tags: ['Reusable requests'],
    }),
    validator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/environments/:environment_slug/defaults',
    describeRoute({
      description:
        'Returns the default settings for an environment. When no defaults have been set, `preference_set` and both timestamps are `null`.',
      operationId: 'getEnvironmentDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EnvironmentDefaultsSchema) } },
          description: 'OK',
        },
      },
      summary: 'Get environment defaults',
      tags: ['Environments'],
    }),
    validator('param', type({ environment_slug: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/environments/:environment_slug/defaults',
    describeRoute({
      description:
        'Creates or replaces the default settings for an environment. The change applies to the environment immediately, including production. It is not committed or promoted, and concurrent writes are last-write-wins. The `preference_set` replaces any existing set in full, and `null` clears it.',
      operationId: 'upsertEnvironmentDefaults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EnvironmentDefaultsSchema) } },
          description: 'OK',
        },
      },
      summary: 'Upsert environment defaults',
      tags: ['Environments'],
    }),
    validator('param', type({ environment_slug: 'string' })),
    validator('json', UpsertEnvironmentDefaultsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/branches',
    describeRoute({
      description:
        'Returns a paginated list of branches. The branches will be returned in order of their last commit time (newest first).',
      operationId: 'listBranches',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  entries: type(BranchSchema).array().describe('A list of entries.'),
                  page_info: PageInfoSchema,
                }).describe(
                  'A paginated list of Branch. Contains a list of entries and page information.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List branches',
      tags: ['Branches'],
    }),
    validator(
      'query',
      type({
        'environment?': 'string',
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/partials/:partial_key/unarchive',
    describeRoute({
      description:
        "Restores an archived partial by its original key, with every copy archived alongside it in\nother environments. The token needs the `partials:manage` permission in every environment\nthat holds a copy of the archived partial.\n\nWhen the key was archived more than once, the most recent archive in the environment is\nrestored.\n\nReturns a 404 when the key isn't archived in the environment, including when an earlier or\nconcurrent request already restored it. Returns a 422 with the code `key_in_use` when a live\npartial uses the key.\n",
      operationId: 'unarchivePartial',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ partial: PartialSchema }).describe(
                  'Wraps the Partial response under the `partial` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Unarchive a partial',
      tags: ['Partials'],
    }),
    validator('param', type({ partial_key: 'string' })),
    validator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reusable_requests/:reusable_request_key',
    describeRoute({
      description: 'Retrieves a reusable request by its key.',
      operationId: 'getReusableRequest',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ReusableRequestSchema) } },
          description: 'OK',
        },
      },
      summary: 'Get a reusable request',
      tags: ['Reusable requests'],
    }),
    validator('param', type({ reusable_request_key: 'string' })),
    validator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reusable_requests/:reusable_request_key',
    describeRoute({
      description:
        "Updates a reusable request of a given key, or creates a new one if it does not yet exist.\n\nThe write targets the environment in the request. Accounts that allow writes in\nevery environment can create and update in that environment. Pass force to\nwrite outside the request's origin environment. When writes are limited to\ndevelopment, this endpoint accepts the development environment unless force\nis set.\n",
      operationId: 'upsertReusableRequest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ reusable_request: ReusableRequestSchema }).describe(
                  'Wraps the ReusableRequest response under the `reusable_request` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Upsert a reusable request',
      tags: ['Reusable requests'],
    }),
    validator('param', type({ reusable_request_key: 'string' })),
    validator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'commit_message?': 'string',
        'allow_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({ reusable_request: ReusableRequestRequestSchema }).describe(
        'Wraps the ReusableRequestRequest request under the reusable_request key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/reusable_requests/:reusable_request_key',
    describeRoute({
      description: 'Archives a reusable request by key across all environments.',
      operationId: 'archiveReusableRequest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  result: type('string').describe('The result of the archive operation.'),
                }).describe('The response from archiving a reusable request.'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Archive a reusable request',
      tags: ['Reusable requests'],
    }),
    validator('param', type({ reusable_request_key: 'string' })),
    validator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/preference_categories',
    describeRoute({
      description:
        "Returns all preference categories in the project's catalog, ordered by name. Preference categories are project-scoped and not tied to an environment.",
      operationId: 'listPreferenceCategories',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PreferenceCategoriesResponseSchema) } },
          description: 'OK',
        },
      },
      summary: 'List preference categories',
      tags: ['Preference categories'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/audit_logs',
    describeRoute({
      description:
        "Returns a paginated list of audit log entries for the current account, across every environment and branch, including account-level entries that have no environment. Entries are ordered from most recent first.\n\nThe list includes user-visible changes and environment merges. Commits are returned by the commits endpoint. Entries outside the account's data retention window are omitted.\n",
      operationId: 'listAuditLogs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  entries: type(AuditLogSchema).array().describe('A list of entries.'),
                  page_info: PageInfoSchema,
                }).describe(
                  'A paginated list of AuditLog. Contains a list of entries and page information.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List audit logs',
      tags: ['Audit logs'],
    }),
    validator(
      'query',
      type({
        'environment?': 'string',
        'action?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'actor_id?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string.uuid'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'resource_type?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type.enumerated(
              'account',
              'account_user',
              'api_key',
              'asset',
              'audience',
              'broadcast',
              'channel',
              'channel_group',
              'email_layout',
              'environment',
              'environment_defaults',
              'event_action_mapping',
              'external_audience',
              'goal',
              'guide',
              'guide_group',
              'invite',
              'member',
              'message_type',
              'object',
              'partial',
              'permission_group',
              'preference_category',
              'preference_center',
              'preference_center_domain',
              'reusable_request',
              'service_token',
              'signing_key',
              'source',
              'subscription',
              'tag',
              'translation',
              'user',
              'variable',
              'view',
              'webhook',
              'workflow',
            ),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type.enumerated(
                  'account',
                  'account_user',
                  'api_key',
                  'asset',
                  'audience',
                  'broadcast',
                  'channel',
                  'channel_group',
                  'email_layout',
                  'environment',
                  'environment_defaults',
                  'event_action_mapping',
                  'external_audience',
                  'goal',
                  'guide',
                  'guide_group',
                  'invite',
                  'member',
                  'message_type',
                  'object',
                  'partial',
                  'permission_group',
                  'preference_category',
                  'preference_center',
                  'preference_center_domain',
                  'reusable_request',
                  'service_token',
                  'signing_key',
                  'source',
                  'subscription',
                  'tag',
                  'translation',
                  'user',
                  'variable',
                  'view',
                  'webhook',
                  'workflow',
                ),
              ).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/email_layouts/:email_layout_key',
    describeRoute({
      description: 'Retrieve an email layout by its key, in a given environment.',
      operationId: 'getEmailLayout',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmailLayoutSchema) } },
          description: 'OK',
        },
      },
      summary: 'Get email layout',
      tags: ['Email layouts'],
    }),
    validator('param', type({ email_layout_key: 'string' })),
    validator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/email_layouts/:email_layout_key',
    describeRoute({
      description:
        "Updates an email layout, or creates a new one if it does not yet exist.\n\nThe write targets the environment in the request. Accounts that allow writes in\nevery environment can create and update in that environment. Pass force to\nwrite outside the request's origin environment. When writes are limited to\ndevelopment, this endpoint accepts the development environment unless force\nis set.\n",
      operationId: 'upsertEmailLayout',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ email_layout: EmailLayoutSchema }).describe(
                  'Wraps the EmailLayout response under the `email_layout` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Upsert email layout',
      tags: ['Email layouts'],
    }),
    validator('param', type({ email_layout_key: 'string' })),
    validator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'commit_message?': 'string',
        'allow_empty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({ email_layout: EmailLayoutRequestSchema }).describe(
        'Wraps the EmailLayoutRequest request under the email_layout key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/goals/:goal_key/attachments/:resource_type/:resource_key',
    describeRoute({
      description:
        "Attaches the goal to a workflow, guide, or broadcast in the given environment, or updates its attribution window. The attachment goes live without a commit: the resource is published in the background, so the response doesn't wait on it. Workflows and guides must have been committed in the environment, and broadcasts must not have been sent. A resource holds one goal, so this replaces any other goal attached to it.",
      operationId: 'attachGoal',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ attachment: GoalResourceAttachmentSchema }).describe(
                  'Wraps the GoalResourceAttachment response under the `attachment` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Attach a goal',
      tags: ['Goals'],
    }),
    validator(
      'param',
      type({
        goal_key: 'string',
        resource_type: "'workflow' | 'guide' | 'broadcast'",
        resource_key: 'string',
      }),
    ),
    validator('query', type({ 'environment?': 'string' })),
    validator(
      'json',
      type({ attachment: GoalAttachmentRequestSchema }).describe(
        'Wraps the GoalAttachmentRequest request under the attachment key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/goals/:goal_key/attachments/:resource_type/:resource_key',
    describeRoute({
      description:
        "Detaches the goal from a workflow, guide, or broadcast in the given environment. The change goes live without a commit: the resource is published in the background, so the response doesn't wait on it. Returns 404 when the goal isn't attached to the resource.",
      operationId: 'detachGoal',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  result: type('string').describe('The result of the detach operation.'),
                }).describe('The response from detaching a goal.'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Detach a goal',
      tags: ['Goals'],
    }),
    validator(
      'param',
      type({
        goal_key: 'string',
        resource_type: "'workflow' | 'guide' | 'broadcast'",
        resource_key: 'string',
      }),
    ),
    validator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key/run',
    describeRoute({
      description:
        'Runs the current version of a broadcast for the provided recipient without publishing the broadcast.',
      operationId: 'runBroadcast',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BroadcastRunResponseSchema) } },
          description: 'OK',
        },
      },
      summary: 'Run a broadcast',
      tags: ['Broadcasts'],
    }),
    validator('param', type({ broadcast_key: 'string' })),
    validator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    validator('json', BroadcastRunRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/partials/preview',
    describeRoute({
      description:
        'Renders a partial in isolation, without requiring the partial to be persisted in Knock.\n\nUseful for iterating on a partial locally and seeing how it renders against\nsample data.\n',
      operationId: 'previewPartial',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PreviewPartialResponseSchema) } },
          description: 'OK',
        },
      },
      summary: 'Preview a partial',
      tags: ['Partials'],
    }),
    validator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    validator('json', PreviewPartialRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/assets/uploads',
    describeRoute({
      description:
        'Returns a time-limited URL for uploading an asset file. PUT the file bytes to upload_url with Content-Type and Content-Length from this response, then create the asset with the returned key. This request does not store an asset. Assets are account-wide and do not require an environment parameter.',
      operationId: 'requestAssetUpload',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(AssetUploadSchema) } },
          description: 'Created',
        },
      },
      summary: 'Request an asset upload',
      tags: ['Assets'],
    }),
    validator('json', AssetUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/warehouses',
    describeRoute({
      description:
        "Returns a paginated list of the project's warehouses. Warehouses are shared by every environment.",
      operationId: 'listWarehouses',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  entries: type(WarehouseSchema).array().describe('A list of entries.'),
                  page_info: PageInfoSchema,
                }).describe(
                  'A paginated list of Warehouse. Contains a list of entries and page information.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List warehouses',
      tags: ['Warehouses'],
    }),
    validator(
      'query',
      type({
        'environment?': 'string',
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/email_layouts/:email_layout_key/validate',
    describeRoute({
      description:
        'Validates an email layout payload without persisting it.\n\nValidation uses the environment in the request. Accounts that allow writes in\nevery environment can validate in that environment. When writes are limited\nto development, this endpoint accepts the development environment.\n',
      operationId: 'validateEmailLayout',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ email_layout: EmailLayoutSchema }).describe(
                  'Wraps the EmailLayout response under the `email_layout` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Validate email layout',
      tags: ['Email layouts'],
    }),
    validator('param', type({ email_layout_key: 'string' })),
    validator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    validator(
      'json',
      type({ email_layout: EmailLayoutRequestSchema }).describe(
        'Wraps the EmailLayoutRequest request under the email_layout key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/reusable_requests/:reusable_request_key/unarchive',
    describeRoute({
      description:
        "Unarchives a reusable request by key, with every copy archived alongside it in other\nenvironments.\n\nReturns a 404 when the key isn't archived, including when an earlier or concurrent request\nalready restored it. Returns a 422 with the code `key_in_use` when a live reusable request\nuses the key.\n",
      operationId: 'unarchiveReusableRequest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ reusable_request: ReusableRequestSchema }).describe(
                  'Wraps the ReusableRequest response under the `reusable_request` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Unarchive a reusable request',
      tags: ['Reusable requests'],
    }),
    validator('param', type({ reusable_request_key: 'string' })),
    validator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/members',
    describeRoute({
      description:
        'Returns a paginated list of members for the current account. Optionally filter by role.',
      operationId: 'listMembers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  entries: type(MemberSchema).array().describe('A list of entries.'),
                  page_info: PageInfoSchema,
                }).describe(
                  'A paginated list of Member. Contains a list of entries and page information.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List members',
      tags: ['Members'],
    }),
    validator(
      'query',
      type({
        'role?': 'string',
        'email?': 'string',
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/workflows/:workflow_key/steps/:step_ref/preview_template',
    describeRoute({
      description: 'Generates a rendered template for a given channel step in a workflow.',
      operationId: 'previewWorkflowTemplate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PreviewWorkflowTemplateResponseSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Preview a workflow template',
      tags: ['Workflows'],
    }),
    validator('param', type({ workflow_key: 'string', step_ref: 'string' })),
    validator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    validator('json', PreviewWorkflowTemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/translations/:locale_code/validate',
    describeRoute({
      description:
        'Validates a translation payload without persisting it.\n\nValidation uses the environment in the request. Accounts that allow writes in\nevery environment can validate in that environment. When writes are limited\nto development, this endpoint accepts the development environment.\n',
      operationId: 'validateTranslation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ translation: TranslationSchema }).describe(
                  'Wraps the Translation response under the `translation` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Validate translation',
      tags: ['Translations'],
    }),
    validator('param', type({ locale_code: 'string' })),
    validator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    validator(
      'json',
      type({ translation: TranslationRequestSchema }).describe(
        'Wraps the TranslationRequest request under the translation key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/warehouse_syncs/:warehouse_sync_key/runs',
    describeRoute({
      description: 'Returns the most recent runs of a warehouse sync, newest first.',
      operationId: 'listWarehouseSyncRuns',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  entries: type(WarehouseSyncRunSchema).array().describe('A list of entries.'),
                  page_info: PageInfoSchema,
                }).describe(
                  'A paginated list of WarehouseSyncRun. Contains a list of entries and page information.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List warehouse sync runs',
      tags: ['Warehouse syncs'],
    }),
    validator('param', type({ warehouse_sync_key: 'string' })),
    validator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/preference_categories/:name',
    describeRoute({
      description:
        'Creates a preference category by name. If a non-archived category with the same name already exists, returns the existing category.',
      operationId: 'upsertPreferenceCategory',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ preference_category: PreferenceCategorySchema }).describe(
                  'Wraps the PreferenceCategory response under the `preference_category` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Upsert a preference category',
      tags: ['Preference categories'],
    }),
    validator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/preference_categories/:name',
    describeRoute({
      description: 'Archives a preference category by name.',
      operationId: 'deletePreferenceCategory',
      responses: { '204': { content: { 'application/json': {} }, description: 'No Content' } },
      summary: 'Delete a preference category',
      tags: ['Preference categories'],
    }),
    validator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/branches/:branch_slug/rebase',
    describeRoute({
      description:
        'Rebases a branch onto the development environment, bringing in new and updated resources while preserving commits made on the branch.',
      operationId: 'rebaseBranch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BranchSchema) } },
          description: 'OK',
        },
      },
      summary: 'Rebase a branch',
      tags: ['Branches'],
    }),
    validator('param', type({ branch_slug: 'string' })),
    validator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/broadcasts',
    describeRoute({
      description:
        'Returns a paginated list of broadcasts available in a given environment. The broadcasts are returned ordered by creation time (newest first).',
      operationId: 'listBroadcasts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  entries: type(BroadcastSchema).array().describe('A list of entries.'),
                  page_info: PageInfoSchema,
                }).describe(
                  'A paginated list of Broadcast. Contains a list of entries and page information.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List broadcasts',
      tags: ['Broadcasts'],
    }),
    validator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/workflows',
    describeRoute({
      description:
        'Returns a paginated list of workflows available in a given environment. The workflows are returned alphabetically by `key`.',
      operationId: 'listWorkflows',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  entries: type(WorkflowSchema).array().describe('A list of entries.'),
                  page_info: PageInfoSchema,
                }).describe(
                  'A paginated list of Workflow. Contains a list of entries and page information.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List workflows',
      tags: ['Workflows'],
    }),
    validator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key/discard',
    describeRoute({
      description:
        "Discards the uncommitted changes to a workflow in a given environment, returning it to its\nlast committed version. Other environments aren't changed.\n\nReturns the workflow unchanged when it has no uncommitted changes. Returns a 422 when the\nworkflow has never been committed, or can't be changed in the environment.\n",
      operationId: 'discardWorkflowChanges',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ workflow: WorkflowSchema }).describe(
                  'Wraps the Workflow response under the `workflow` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: "Discard a workflow's uncommitted changes",
      tags: ['Workflows'],
    }),
    validator('param', type({ workflow_key: 'string' })),
    validator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/guides/:guide_key/validate',
    describeRoute({
      description:
        'Validates a guide payload without persisting it.\n\nValidation uses the environment in the request. Accounts that allow writes in\nevery environment can validate in that environment. When writes are limited\nto development, this endpoint accepts the development environment.\n',
      operationId: 'validateGuide',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ guide: GuideSchema }).describe(
                  'Wraps the Guide response under the `guide` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Validate a guide',
      tags: ['Guides'],
    }),
    validator('param', type({ guide_key: 'string' })),
    validator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    validator(
      'json',
      type({ guide: GuideRequestSchema }).describe(
        'Wraps the GuideRequest request under the guide key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key/run',
    describeRoute({
      description:
        'Runs the latest version of a committed workflow in a given environment using the params provided.',
      operationId: 'runWorkflow',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RunWorkflowResponseSchema) } },
          description: 'OK',
        },
      },
      summary: 'Run a workflow',
      tags: ['Workflows'],
    }),
    validator('param', type({ workflow_key: 'string' })),
    validator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    validator('json', RunWorkflowRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key/send',
    describeRoute({
      description: 'Sends a broadcast immediately or schedules it to send at a future time.\n',
      operationId: 'sendBroadcast',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ broadcast: BroadcastSchema }).describe(
                  'Wraps the Broadcast response under the `broadcast` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Send a broadcast',
      tags: ['Broadcasts'],
    }),
    validator('param', type({ broadcast_key: 'string' })),
    validator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    validator('json', BroadcastSendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/guides/:guide_key/discard',
    describeRoute({
      description:
        "Discards the uncommitted changes to a guide in a given environment, returning it to its last\ncommitted version. Other environments aren't changed.\n\nReturns the guide unchanged when it has no uncommitted changes. Returns a 422 when the guide\nhas never been committed, or can't be changed in the environment.\n",
      operationId: 'discardGuideChanges',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ guide: GuideSchema }).describe(
                  'Wraps the Guide response under the `guide` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: "Discard a guide's uncommitted changes",
      tags: ['Guides'],
    }),
    validator('param', type({ guide_key: 'string' })),
    validator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/broadcasts/:broadcast_key/validate',
    describeRoute({
      description: 'Validates a broadcast payload without persisting it.\n',
      operationId: 'validateBroadcast',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ broadcast: BroadcastSchema }).describe(
                  'Wraps the Broadcast response under the `broadcast` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Validate a broadcast',
      tags: ['Broadcasts'],
    }),
    validator('param', type({ broadcast_key: 'string' })),
    validator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    validator(
      'json',
      type({ broadcast: BroadcastRequestSchema }).describe(
        'Wraps the BroadcastRequest request under the broadcast key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/guides/:guide_key/unarchive',
    describeRoute({
      description:
        "Unarchives the newest archive of a guide by key, with every copy archived alongside it in\nother environments. Each restored copy comes back inactive.\n\nReturns a 404 when the key isn't archived, including when an earlier or concurrent request\nalready restored it. Returns a 422 with the code `key_in_use` when a live guide uses the\nkey.\n",
      operationId: 'unarchiveGuide',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ guide: GuideSchema }).describe(
                  'Wraps the Guide response under the `guide` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Unarchive a guide',
      tags: ['Guides'],
    }),
    validator('param', type({ guide_key: 'string' })),
    validator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/schemas/:item_type/validate',
    describeRoute({
      description:
        'Checks an item schema configuration payload and reports which permissions it would require, without saving any changes.',
      operationId: 'validateSchema',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type({})) } },
          description: 'OK',
        },
      },
      summary: "Validate an item schema's configuration",
      tags: ['Schemas'],
    }),
    validator('param', type({ item_type: 'string' })),
    validator(
      'query',
      type({ 'collection?': 'string', 'environment?': 'string', 'branch?': 'string' }),
    ),
    validator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/channel_groups/:channel_group_key',
    describeRoute({
      description: 'Get a channel group by its key.',
      operationId: 'getChannelGroup',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChannelGroupSchema) } },
          description: 'OK',
        },
      },
      summary: 'Get a channel group',
      tags: ['Channel Groups'],
    }),
    validator('param', type({ channel_group_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/channel_groups/:channel_group_key',
    describeRoute({
      description:
        'Creates or updates a channel group by key. Channel groups are account-wide, so a change takes\neffect immediately in every environment, without a commit.\n\nWhen `operator` is `any` and the group has more than one rule, every rule except the last must\nbe an `if` or `unless` rule. Returns a 422 when an `always` rule comes before the last rule.\n',
      operationId: 'upsertChannelGroup',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ channel_group: ChannelGroupSchema }).describe(
                  'Wraps the ChannelGroup response under the `channel_group` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Upsert a channel group',
      tags: ['Channel Groups'],
    }),
    validator('param', type({ channel_group_key: 'string' })),
    validator(
      'json',
      type({ channel_group: ChannelGroupRequestSchema }).describe(
        'Wraps the ChannelGroupRequest request under the channel_group key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/channel_groups/:channel_group_key',
    describeRoute({
      description:
        "Archives (soft deletes) a channel group by key. Channel groups are account-wide, so this\ndeletes the group in every environment.\n\nReturns a 422 with the code `channel_group_in_use` while a workflow that isn't archived, or a\nbroadcast that hasn't been sent, targets the group in any environment or branch. Knock checks\nboth a workflow's saved changes and its published version. Deleting a group frees its key, so\nupserting the same key afterward creates a new channel group.\n",
      operationId: 'deleteChannelGroup',
      responses: {
        '204': { content: { 'application/json': {} }, description: 'No Content' },
        '422': {
          content: {
            'application/json': {
              schema: resolver(
                type({}).describe(
                  'Returned with the code `channel_group_in_use` when a workflow or unsent broadcast targets the channel group.',
                ),
              ),
            },
          },
          description: 'Unprocessable Entity',
        },
      },
      summary: 'Delete a channel group',
      tags: ['Channel Groups'],
    }),
    validator('param', type({ channel_group_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sources/:key/events',
    describeRoute({
      description: 'Returns known unique events received by a source in the requested environment.',
      operationId: 'listSourceEvents',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SourceEventsResponseSchema) } },
          description: 'OK',
        },
      },
      summary: 'List source events',
      tags: ['Sources'],
    }),
    validator('param', type({ key: 'string' })),
    validator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouse_syncs/:warehouse_sync_key/validate',
    describeRoute({
      description:
        'Checks a warehouse sync payload the way an upsert would, without saving it. Returns the payload as sent.',
      operationId: 'validateWarehouseSync',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ warehouse_sync: WarehouseSyncRequestSchema }).describe(
                  'Wraps the WarehouseSyncRequest response under the `warehouse_sync` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Validate a warehouse sync',
      tags: ['Warehouse syncs'],
    }),
    validator('param', type({ warehouse_sync_key: 'string' })),
    validator('query', type({ 'environment?': 'string' })),
    validator(
      'json',
      type({ warehouse_sync: WarehouseSyncRequestSchema }).describe(
        'Wraps the WarehouseSyncRequest request under the warehouse_sync key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/source_providers',
    describeRoute({
      description: 'Returns the source provider templates available for creating sources.',
      operationId: 'listSourceProviders',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SourceProvidersResponseSchema) } },
          description: 'OK',
        },
      },
      summary: 'List source providers',
      tags: ['Sources'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/audiences/:audience_key/validate',
    describeRoute({
      description: 'Validates an audience payload without persisting it.',
      operationId: 'validateAudience',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ audience: AudienceSchema }).describe(
                  'Wraps the Audience response under the `audience` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Validate an audience',
      tags: ['Audiences'],
    }),
    validator('param', type({ audience_key: 'string' })),
    validator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    validator(
      'json',
      type({ audience: AudienceRequestSchema }).describe(
        'Wraps the AudienceRequest request under the audience key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tags',
    describeRoute({
      description:
        "Returns all tags in the project's catalog, ordered by name. Tags are project-scoped and not tied to an environment.",
      operationId: 'listTags',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TagsResponseSchema) } },
          description: 'OK',
        },
      },
      summary: 'List tags',
      tags: ['Tags'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/preference_center/reset',
    describeRoute({
      description:
        'Resets the preference center configuration for the given environment to the built-in default content. The `enabled` flag is preserved.',
      operationId: 'resetPreferenceCenter',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'config?': type({}).describe('The preference center configuration document.'),
                  'enabled?': type('boolean').describe(
                    'Whether the preference center is enabled for recipients.',
                  ),
                }).describe('The preference center configuration for a single environment.'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Reset preference center configuration to default',
      tags: ['Preference center'],
    }),
    validator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/api_keys/exchange',
    describeRoute({
      description:
        "Given an authenticated service token, exchanges it for an API key that can be used to make requests to the public API. Returns the environment's secret key by default. Pass `type=public` to get its public key instead, for client-side integrations.",
      operationId: 'exchangeForApiKey',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  api_key: type('string').describe(
                    'The API key exchanged from the service token, of the requested `type`.',
                  ),
                }).describe(
                  'Returns an API key that can be used to make requests to the public API.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Exchange for API key',
      tags: ['API keys'],
    }),
    validator('query', type({ 'environment?': 'string', 'type?': "'secret' | 'public'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/webhooks/:id',
    describeRoute({
      description: 'Retrieves a single outbound webhook by its ID.',
      operationId: 'getWebhook',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WebhookSchema) } },
          description: 'OK',
        },
      },
      summary: 'Get a webhook',
      tags: ['Webhooks'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/webhooks/:id',
    describeRoute({
      description: 'Updates an existing outbound webhook.',
      operationId: 'updateWebhook',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ webhook: WebhookSchema }).describe(
                  'Wraps the Webhook response under the `webhook` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Update a webhook',
      tags: ['Webhooks'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'environment?': 'string' })),
    validator(
      'json',
      type({ webhook: WebhookRequestSchema }).describe(
        'Wraps the WebhookRequest request under the webhook key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/webhooks/:id',
    describeRoute({
      description: 'Archives an outbound webhook.',
      operationId: 'archiveWebhook',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  result: type('string').describe('The result of the archive operation.'),
                }).describe('The response from archiving a webhook.'),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Archive a webhook',
      tags: ['Webhooks'],
    }),
    validator('param', type({ id: 'string.uuid' })),
    validator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/warehouse_syncs/:warehouse_sync_key',
    describeRoute({
      description: 'Retrieve a warehouse sync by its key in a given environment.',
      operationId: 'getWarehouseSync',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(WarehouseSyncSchema) } },
          description: 'OK',
        },
      },
      summary: 'Get a warehouse sync',
      tags: ['Warehouse syncs'],
    }),
    validator('param', type({ warehouse_sync_key: 'string' })),
    validator(
      'query',
      type({
        'environment?': 'string',
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/warehouse_syncs/:warehouse_sync_key',
    describeRoute({
      description:
        'Creates a warehouse sync, or saves a new draft of it if it exists. Fields left out keep their current values. Pass `commit=true` to publish the draft. A draft that fails to publish stays saved.',
      operationId: 'upsertWarehouseSync',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ warehouse_sync: WarehouseSyncSchema }).describe(
                  'Wraps the WarehouseSync response under the `warehouse_sync` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Upsert a warehouse sync',
      tags: ['Warehouse syncs'],
    }),
    validator('param', type({ warehouse_sync_key: 'string' })),
    validator(
      'query',
      type({
        'environment?': 'string',
        'commit?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'commit_message?': 'string',
      }),
    ),
    validator(
      'json',
      type({ warehouse_sync: WarehouseSyncRequestSchema }).describe(
        'Wraps the WarehouseSyncRequest request under the warehouse_sync key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/goals/:goal_key/clone',
    describeRoute({
      description: 'Clones a goal into a destination environment.',
      operationId: 'cloneGoal',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ goal: GoalSchema }).describe(
                  'Wraps the Goal response under the `goal` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Clone a goal',
      tags: ['Goals'],
    }),
    validator('param', type({ goal_key: 'string' })),
    validator('query', type({ 'environment?': 'string' })),
    validator(
      'json',
      type({ clone: CloneGoalRequestSchema }).describe(
        'Wraps the CloneGoalRequest request under the clone key.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/workflows/:workflow_key/activate',
    describeRoute({
      description:
        'Activates (or deactivates) a workflow in a given environment. Read more in the [docs](https://docs.knock.app/concepts/workflows#workflow-status).\n\nNote: This immediately enables or disables a workflow in a given environment without needing to go through environment promotion.\n',
      operationId: 'activateWorkflow',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ workflow: WorkflowSchema }).describe(
                  'Wraps the Workflow response under the `workflow` key.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Activate a workflow',
      tags: ['Workflows'],
    }),
    validator('param', type({ workflow_key: 'string' })),
    validator('query', type({ 'environment?': 'string', 'branch?': 'string' })),
    validator(
      'json',
      type({
        status: type('boolean').describe(
          'Whether to activate or deactivate the workflow. Set to `true` by default, which will activate the workflow.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/channels/:channel_key',
    describeRoute({
      description:
        'Returns a channel with all environment-specific settings. Secret values in provider settings are obfuscated unless they are Liquid templates (e.g., `{{ vars.api_key }}`).',
      operationId: 'getChannel',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ChannelSchema) } },
          description: 'OK',
        },
      },
      summary: 'Get a channel',
      tags: ['Channels'],
    }),
    validator('param', type({ channel_key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/email_layouts',
    describeRoute({
      description: 'Returns a paginated list of email layouts available in a given environment.',
      operationId: 'listEmailLayouts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  entries: type(EmailLayoutSchema).array().describe('A list of entries.'),
                  page_info: PageInfoSchema,
                }).describe(
                  'A paginated list of EmailLayout. Contains a list of entries and page information.',
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List email layouts',
      tags: ['Email layouts'],
    }),
    validator(
      'query',
      type({
        'environment?': 'string',
        'branch?': 'string',
        'annotate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'hide_uncommitted_changes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/source_providers/:key',
    describeRoute({
      description: 'Returns a source provider template available for creating sources.',
      operationId: 'getSourceProvider',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SourceProviderResponseSchema) } },
          description: 'OK',
        },
      },
      summary: 'Get a source provider',
      tags: ['Sources'],
    }),
    validator('param', type({ key: 'string' })),
    validator(
      'query',
      type({
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'branding' | 'default_action_mappings' | 'example_payloads' | 'preprocessing_script' | 'static_fields'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/branches/:branch_slug',
    describeRoute({
      description: 'Returns a single branch by the `branch_slug`.',
      operationId: 'getBranch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BranchSchema) } },
          description: 'OK',
        },
      },
      summary: 'Get a branch',
      tags: ['Branches'],
    }),
    validator('param', type({ branch_slug: 'string' })),
    validator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/branches/:branch_slug',
    describeRoute({
      description: 'Creates a new branch off of the development environment with the given slug.',
      operationId: 'createBranch',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(BranchSchema) } },
          description: 'Created',
        },
      },
      summary: 'Create a branch',
      tags: ['Branches'],
    }),
    validator('param', type({ branch_slug: 'string' })),
    validator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/branches/:branch_slug',
    describeRoute({
      description: 'Deletes a branch by the `branch_slug`.',
      operationId: 'deleteBranch',
      responses: { '204': { description: 'No Content' } },
      summary: 'Delete a branch',
      tags: ['Branches'],
    }),
    validator('param', type({ branch_slug: 'string' })),
    validator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sources/:key/logs',
    describeRoute({
      description:
        'Returns event logs received by a source in the requested environment. Supports filtering by date/time, event, and log ID.',
      operationId: 'listSourceLogs',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SourceLogsResponseSchema) } },
          description: 'OK',
        },
      },
      summary: 'List source logs',
      tags: ['Sources'],
    }),
    validator('param', type({ key: 'string' })),
    validator(
      'query',
      type({
        'environment?': 'string',
        'date?': 'string',
        'starting_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'ending_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'event?': 'string',
        'id?': 'string',
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'actions'[]"),
        'after?': 'string',
        'before?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/goals/:goal_key/attachments',
    describeRoute({
      description:
        'Returns the workflows, guides, and broadcasts the goal is attached to in the given environment.',
      operationId: 'listGoalAttachments',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  attachments: type(GoalResourceAttachmentSchema)
                    .array()
                    .describe("The goal's attachments in the environment."),
                }).describe("The goal's attachments in the environment."),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: "List a goal's attachments",
      tags: ['Goals'],
    }),
    validator('param', type({ goal_key: 'string' })),
    validator('query', type({ 'environment?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
