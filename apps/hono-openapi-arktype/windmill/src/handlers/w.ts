import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AssetGraphSchema,
  DbtColumnLineageSchema,
  UserDraftOverlaySchema,
  DraftItemRefSchema,
  UserDraftItemKindSchema,
  FlowValueSchema,
  InputTransformSchema,
  FlowStatusSchema,
  CiTestResultSchema,
  AutoInviteConfigSchema,
  ErrorHandlerConfigSchema,
  SuccessHandlerConfigSchema,
  EditErrorHandlerSchema,
  EditVariableExpirationHandlerSchema,
  VariableExpirationHandlerConfigSchema,
  EditSuccessHandlerSchema,
  EvalSubjectSchema,
  EvalDatasetSchema,
  NewEvalCaseSchema,
  SaveEvalCaseSchema,
  EvalCaseSchema,
  ScorerSchema,
  EvalExperimentSchema,
  ExperimentRowSchema,
  ScorerMeanSchema,
  SlackAgentChannelSchema,
  FlowConversationSchema,
  FlowConversationMessageSchema,
  AIProviderModelSchema,
  AIConfigSchema,
  AISessionBackupListingSchema,
  AISessionBackupSchema,
  AISessionBackupCursorSchema,
  AISessionBackupPushSchema,
  AITokenUsageEventSchema,
  AITokenUsageBucketSchema,
  SharedAiArtifactInfoSchema,
  SharedAiSessionInfoSchema,
  InstanceAISummarySchema,
  WorkspaceDependenciesSchema,
  NewWorkspaceDependenciesSchema,
  RunnableItemSchema,
  ListableScriptSchema,
  ScriptSchema,
  NewScriptSchema,
  ScriptHistorySchema,
  ScriptArgsSchema,
  InputSchema,
  CreateInputSchema,
  UpdateInputSchema,
  RunnableTypeSchema,
  QueuedJobSchema,
  CompletedJobSchema,
  ExportableCompletedJobSchema,
  ExportableQueuedJobSchema,
  JobSchema,
  UserSchema,
  UserUsageSchema,
  EditWorkspaceUserSchema,
  OffboardPreviewSchema,
  OffboardRequestSchema,
  OffboardResponseSchema,
  TruncatedTokenSchema,
  GuestUsageSchema,
  ListableVariableSchema,
  ContextualVariableSchema,
  CreateVariableSchema,
  EditVariableSchema,
  AuditLogSchema,
  TrashItemSchema,
  TrashItemWithDataSchema,
  RecentRunStatusSchema,
  RecentRunHiddenItemSchema,
  RecentRunItemRefsSchema,
  ScriptLangSchema,
  ScriptModuleSchema,
  PreviewSchema,
  PreviewInlineSchema,
  InlineScriptArgsSchema,
  WorkflowTaskSchema,
  WorkflowStatusSchema,
  CreateResourceSchema,
  EditResourceSchema,
  ResourceVersionSchema,
  ListableResourceSchema,
  ResourceTypeSchema,
  EditResourceTypeSchema,
  TriggerHistoryEntrySchema,
  ScheduleSchema,
  ScheduleWJobsSchema,
  NewScheduleSchema,
  EditScheduleSchema,
  JobTriggerKindSchema,
  TriggerModeSchema,
  GenerateOpenapiSpecSchema,
  HttpMethodSchema,
  HttpTriggerSchema,
  NewHttpTriggerSchema,
  EditHttpTriggerSchema,
  TriggersCountSchema,
  WebsocketTriggerSchema,
  NewWebsocketTriggerSchema,
  EditWebsocketTriggerSchema,
  MqttTriggerSchema,
  NewMqttTriggerSchema,
  EditMqttTriggerSchema,
  AmqpTriggerSchema,
  NewAmqpTriggerSchema,
  EditAmqpTriggerSchema,
  GcpTriggerSchema,
  GcpTriggerDataSchema,
  GetAllTopicSubscriptionSchema,
  DeleteGcpSubscriptionSchema,
  AzureArmResourceSchema,
  AzureDeleteSubscriptionSchema,
  AzureTriggerSchema,
  AzureTriggerDataSchema,
  TestAzureConnectionSchema,
  AzureListTopicsSchema,
  AzureListSubscriptionsSchema,
  SqsTriggerSchema,
  DatatableRoleTenantsSchema,
  DatatablePermissionsSchema,
  AclChangeRequestSchema,
  AclPlanSchema,
  DatatableAclInfoSchema,
  NewSqsTriggerSchema,
  EditSqsTriggerSchema,
  SlotSchema,
  SlotListSchema,
  PublicationDataSchema,
  TemplateScriptSchema,
  PostgresTriggerSchema,
  NewPostgresTriggerSchema,
  EditPostgresTriggerSchema,
  KafkaTriggerSchema,
  NewKafkaTriggerSchema,
  EditKafkaTriggerSchema,
  NatsTriggerSchema,
  NewNatsTriggerSchema,
  EditNatsTriggerSchema,
  EmailTriggerSchema,
  NewEmailTriggerSchema,
  EditEmailTriggerSchema,
  PrincipalAccessSchema,
  GroupSchema,
  FolderSchema,
  FolderDefaultPermissionedAsSchema,
  WorkspaceWebhookEventTypeSchema,
  CreateWorkspaceForkSchema,
  WorkspaceSchema,
  DependencyMapSchema,
  DependencyDependentSchema,
  DependentsAmountSchema,
  WorkspaceInviteSchema,
  FlowSchema,
  OpenFlowWPathSchema,
  EditFlowSchema,
  FlowPreviewSchema,
  PolicySchema,
  ListableAppSchema,
  ListableRawAppSchema,
  AppWithLastVersionSchema,
  AppDeployedSchema,
  AppHistorySchema,
  EmbedTokenResponseSchema,
  FlowVersionSchema,
  TokenResponseSchema,
  PolarsClientKwargsSchema,
  DbtWarehousesSchema,
  DbtWarehouseConnectionSchema,
  LargeFileStorageSchema,
  DucklakeSettingsSchema,
  DataTableSettingsSchema,
  DatatableMigrationSchema,
  DatatableMigrationWithStatusSchema,
  DataTableSchemaSchema,
  DataTableTablesSchema,
  DataTableTableSchemaSchema,
  DynamicInputDataSchema,
  WindmillLargeFileSchema,
  StorageFolderSchema,
  StorageFileSchema,
  WindmillFileMetadataSchema,
  WindmillFilePreviewSchema,
  S3ResourceSchema,
  WorkspaceGitSyncSettingsSchema,
  WorkspaceDeployUISettingsSchema,
  RemoteDeployTargetSchema,
  RemoteDeployConnectionSchema,
  RemoteDeployStatusSchema,
  WorkspaceDefaultScriptsSchema,
  GitRepositorySettingsSchema,
  GitlabProjectSchema,
  MetricMetadataSchema,
  ScalarMetricSchema,
  TimeseriesMetricSchema,
  RawScriptForDependenciesSchema,
  ExtendedJobsSchema,
  CriticalAlertSchema,
  CaptureTriggerKindSchema,
  CaptureSchema,
  CaptureConfigSchema,
  OperatorSettingsSchema,
  RoleOverridesSchema,
  WorkspaceRolesSchema,
  WorkspaceComparisonSchema,
  S3ObjectSchema,
  AssetUsageKindSchema,
  AssetUsageAccessTypeSchema,
  AssetKindSchema,
  AssetProgressSchema,
  MaterializedPartitionSchema,
  PartitionsInRangeSchema,
  AssetSchemaVersionSchema,
  DataMetricSchema,
  ContractWarningSchema,
  VolumeSchema,
  ProtectionRulesetSchema,
  ForkRoleMappingSchema,
  ProtectionRulesSchema,
  GuestEntrySchema,
  RuleBypasserGroupsSchema,
  RuleBypasserUsersSchema,
  DeploymentRequestEligibleDeployerSchema,
  DeploymentRequestCommentSchema,
  DeploymentRequestSchema,
  QuotaInfoSchema,
  NativeServiceNameSchema,
  NativeTriggerSchema,
  NativeTriggerWithExternalSchema,
  WorkspaceIntegrationsSchema,
  WorkspaceOAuthConfigSchema,
  NativeTriggerDataSchema,
  NativeTriggerConnectionSchema,
  CreateTriggerResponseSchema,
  NextCloudEventTypeSchema,
  GoogleCalendarEntrySchema,
  GoogleDriveFilesResponseSchema,
  SharedDriveEntrySchema,
  GithubRepoEntrySchema,
  HubProjectSlugSchema,
  PublishDraftBodySchema,
  PublishScriptBodySchema,
  PublishFlowBodySchema,
  PublishAppBodySchema,
  PublishRawAppBodySchema,
  RecordingBodySchema,
  PipelineRecordingBodySchema,
  ProjectLogoBodySchema,
  PublishResourceTypeBodySchema,
  PublishResourcesBodySchema,
  PublishTriggersBodySchema,
  PublishMigrationsBodySchema,
} from '../components'

export const wHandler = new Hono()
  .get(
    '/w/:workspace/audit/get/:id',
    describeRoute({
      summary: 'get audit log (requires admin privilege)',
      operationId: 'getAuditLog',
      tags: ['audit'],
      responses: {
        '200': {
          description: 'an audit log',
          content: { 'application/json': { schema: resolver(AuditLogSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/audit/list',
    describeRoute({
      summary: 'list audit logs (requires admin privilege)',
      operationId: 'listAuditLogs',
      tags: ['audit'],
      responses: {
        '200': {
          description: 'a list of audit logs',
          content: { 'application/json': { schema: resolver(type(AuditLogSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'username?': 'string',
        'operation?': 'string',
        'operations?': 'string',
        'exclude_operations?': 'string',
        'resource?': 'string',
        'action_kind?': "'Create' | 'Update' | 'Delete' | 'Execute'",
        'before_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'before_id_timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'all_workspaces?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'job_id?': 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/trash/list',
    describeRoute({
      summary: 'list the workspace trashbin (requires admin privilege)',
      operationId: 'listTrash',
      tags: ['trash'],
      responses: {
        '200': {
          description: 'the trashed items, most recently deleted first',
          content: { 'application/json': { schema: resolver(type(TrashItemSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'item_kind?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/trash/get/:id',
    describeRoute({
      summary: 'get a trashed item with the data it was deleted with (requires admin privilege)',
      operationId: 'getTrashItem',
      tags: ['trash'],
      responses: {
        '200': {
          description: 'the trashed item',
          content: { 'application/json': { schema: resolver(TrashItemWithDataSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/trash/restore/:id',
    describeRoute({
      summary: 'restore a trashed item to its path (requires admin privilege)',
      operationId: 'restoreTrashItem',
      tags: ['trash'],
      responses: {
        '200': {
          description: 'item restored',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/trash/delete/:id',
    describeRoute({
      summary: 'permanently delete a trashed item (requires admin privilege)',
      operationId: 'permanentlyDeleteTrashItem',
      tags: ['trash'],
      responses: {
        '200': {
          description: 'item permanently deleted',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/trash/empty',
    describeRoute({
      summary: 'permanently delete every item in the workspace trashbin (requires admin privilege)',
      operationId: 'emptyTrash',
      tags: ['trash'],
      responses: {
        '200': {
          description: 'trashbin emptied',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/users/get/:username',
    describeRoute({
      summary: 'get user (require admin privilege)',
      operationId: 'getUser',
      tags: ['user', 'admin'],
      responses: {
        '200': {
          description: 'user created',
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/users/update/:username',
    describeRoute({
      summary: 'update user (require admin privilege)',
      operationId: 'updateUser',
      tags: ['user', 'admin'],
      responses: {
        '200': {
          description: 'edited user',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', username: 'string' })),
    validator('json', EditWorkspaceUserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/users/is_owner/:path',
    describeRoute({
      summary: 'is owner of path',
      operationId: 'isOwnerOfPath',
      tags: ['user'],
      responses: {
        '200': {
          description: 'is owner',
          content: { 'application/json': { schema: resolver(type('boolean')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/users/delete/:username',
    describeRoute({
      summary:
        'delete user (require admin privilege, except for the creator of a fork removing a non-admin member of the fork)',
      operationId: 'deleteUser',
      tags: ['user', 'admin'],
      responses: {
        '200': {
          description: 'delete user',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/users/offboard_preview/:username',
    describeRoute({
      summary: 'preview offboarding for a workspace user (require admin privilege)',
      operationId: 'offboardPreview',
      tags: ['user', 'admin'],
      responses: {
        '200': {
          description: 'offboard preview with object counts',
          content: { 'application/json': { schema: resolver(OffboardPreviewSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/users/offboard/:username',
    describeRoute({
      summary: 'offboard a workspace user (reassign objects, optionally delete user)',
      operationId: 'offboardWorkspaceUser',
      tags: ['user', 'admin'],
      responses: {
        '200': {
          description: 'offboard response with conflicts or summary',
          content: { 'application/json': { schema: resolver(OffboardResponseSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', username: 'string' })),
    validator('json', OffboardRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/users/convert_to_group/:username',
    describeRoute({
      summary: 'convert manual user to group user (require admin privilege)',
      operationId: 'convertUserToGroup',
      tags: ['user', 'admin'],
      responses: {
        '200': {
          description: 'convert user to group user',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_as_superadmin',
    describeRoute({
      summary: 'get workspace as super admin (require to be super admin)',
      operationId: 'getWorkspaceAsSuperAdmin',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'workspace',
          content: { 'application/json': { schema: resolver(WorkspaceSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/create_workspace_fork_branch',
    describeRoute({
      summary: 'create forked workspace branch with git sync',
      operationId: 'createWorkspaceForkGitBranch',
      tags: ['workspace'],
      responses: {
        '201': {
          description: 'forked workspace branch created',
          content: { 'application/json': { schema: resolver(type('string.uuid[]')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', CreateWorkspaceForkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/create_fork',
    describeRoute({
      summary: 'create forked workspace',
      operationId: 'createWorkspaceFork',
      tags: ['workspace'],
      responses: {
        '201': {
          description: 'forked workspace created, or with background set, the id of its creation',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'background?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', CreateWorkspaceForkSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/fork_creation_status/:creation_id',
    describeRoute({
      summary: 'get the status of a fork created in the background',
      operationId: 'getForkCreationStatus',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'fork creation status',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  status: "'running' | 'completed' | 'failed'",
                  'step?': type('string').describe('the part of the copy a running fork is in'),
                  'error?': 'string',
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', creation_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/attach_dev_workspace',
    describeRoute({
      summary: 'attach an existing workspace as the dev workspace of this (prod) workspace',
      operationId: 'attachDevWorkspace',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'dev workspace attached',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        dev_workspace_id: 'string',
        'lock_prod_deploy?': 'boolean',
        'lock_prod_forking?': 'boolean',
        'dev_workspace_label?': type(
          "'dev' | 'qa' | 'test' | 'uat' | 'staging' | 'demo' | 'sandbox' | 'preprod'",
        ).describe(
          "Environment label; also names the branch the dev workspace deploys to. Omitted defaults to 'dev'",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/detach_dev_workspace',
    describeRoute({
      summary: 'detach the dev workspace from this (prod) workspace',
      operationId: 'detachDevWorkspace',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'dev workspace detached',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ dev_workspace_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_dev_workspace',
    describeRoute({
      summary: "this workspace's active canonical dev workspace, if any",
      operationId: 'getDevWorkspace',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'the dev workspace, or null if none',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    id: 'string',
                    name: 'string',
                    'dev_workspace_label?': type('string | null').describe(
                      "Environment label, e.g. 'dev' or 'staging'; null defaults to 'dev'",
                    ),
                  }),
                ).or('null'),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/users/whoami',
    describeRoute({
      summary: 'whoami',
      operationId: 'whoami',
      tags: ['user'],
      responses: {
        '200': {
          description: 'user',
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/github_app/token',
    describeRoute({
      summary:
        'get the git credential for a git-sync job (GitHub App token, or the credential stored for the repository)',
      operationId: 'getGithubAppToken',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'git credential',
          content: { 'application/json': { schema: resolver(type({ token: 'string' })) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ job_token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/github_app/repo_archive/:path',
    describeRoute({
      summary: 'download a gzipped tarball of a GitHub App repository',
      operationId: 'getGithubAppRepoArchive',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'gzipped tarball of the repository at the resolved commit',
          headers: {
            'x-commit-sha': {
              description: 'the commit the archive was taken at',
              schema: { type: 'string' },
            },
          },
          content: { 'application/gzip': { schema: resolver(type('File')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator('query', type({ 'ref?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/github_app/install_from_workspace',
    describeRoute({
      tags: ['Git Sync'],
      summary: 'Install a GitHub installation from another workspace',
      operationId: 'installFromWorkspace',
      responses: { '200': { description: 'Installation successfully copied' } },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        source_workspace_id: type('string').describe(
          'The ID of the workspace containing the installation to copy',
        ),
        installation_id: type('number').describe('The ID of the GitHub installation to copy'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/github_app/installation/:installation_id',
    describeRoute({
      summary: 'Delete a GitHub installation from a workspace',
      operationId: 'deleteFromWorkspace',
      description:
        'Removes a GitHub installation from the specified workspace. Requires admin privileges.',
      tags: ['Git Sync'],
      responses: { '200': { description: 'Installation successfully deleted' } },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        installation_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/github_app/export/:installationId',
    describeRoute({
      summary: 'Export GitHub installation JWT token',
      description: 'Exports the JWT token for a specific GitHub installation in the workspace',
      operationId: 'exportInstallation',
      tags: ['Git Sync'],
      responses: {
        '200': {
          description: 'Successfully exported the JWT token',
          content: { 'application/json': { schema: resolver(type({ 'jwt_token?': 'string' })) } },
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        installationId: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/github_app/import',
    describeRoute({
      summary: 'Import GitHub installation from JWT token',
      description: 'Imports a GitHub installation from a JWT token exported from another instance',
      operationId: 'importInstallation',
      tags: ['Git Sync'],
      responses: { '200': { description: 'Successfully imported the installation' } },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ jwt_token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/git_sync/gitlab/projects',
    describeRoute({
      tags: ['Git Sync'],
      summary: 'List the GitLab projects a token can sync',
      description:
        'Lists the projects the supplied GitLab token can push to, so a git repository resource can be filled in without hand-writing a project path. The token is used for this call only and is never stored. Requires workspace admin.',
      operationId: 'listGitlabProjects',
      responses: {
        '200': {
          description: 'the projects the token can sync',
          content: { 'application/json': { schema: resolver(type(GitlabProjectSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        base_url: type('string').describe('The GitLab instance, e.g. https://gitlab.com'),
        token: type('string').describe(
          'A project access token with the api scope, or a group token that reaches the project',
        ),
        'search?': type('string').describe('Narrow the list to projects matching this text'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/git_sync/credential/origin',
    describeRoute({
      tags: ['Git Sync'],
      summary: "Where a repository's credential comes from",
      description:
        "Whether Windmill holds this repository's access token, and which host it talks to. `held` means this workspace stores it, `borrowed` means an ancestor does and it is not this workspace's to replace. Both absent means the repository authenticates with whatever its URL carries. Returns no secret. Requires workspace admin.",
      operationId: 'getCredentialOrigin',
      responses: {
        '200': {
          description: 'where the credential comes from',
          content: {
            'application/json': {
              schema: resolver(type({ 'origin?': "'held' | 'borrowed'", 'provider?': "'gitlab'" })),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('query', type({ path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/git_sync/credential',
    describeRoute({
      tags: ['Git Sync'],
      summary: 'Store the credential for a git repository',
      description:
        'Stores the access token a git repository authenticates with, so it does not have to be written into the repository URL or a workspace variable. The token is write-only: it is served only to a git-sync job that presents its own job token, and a fork of this workspace reads this copy instead of holding one of its own. Requires workspace admin.',
      operationId: 'setGitCredential',
      responses: {
        '200': {
          description: 'the credential was stored',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        repo_url: type('string').describe(
          'The repository the credential is for, and the key it is stored under. It is served for this repository and no other, so repointing a resource elsewhere cannot carry the token along.',
        ),
        token: type('string').describe('The access token, as pasted'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/github_app/ghes_installation_callback',
    describeRoute({
      summary: 'GHES installation callback',
      description: 'Register a self-managed GitHub App installation from GitHub Enterprise Server',
      operationId: 'ghesInstallationCallback',
      tags: ['Git Sync'],
      responses: { '200': { description: 'GHES installation registered successfully' } },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        installation_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The GitHub App installation ID from GHES'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/invite_user',
    describeRoute({
      summary: 'invite user to workspace',
      operationId: 'inviteUser',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        email: 'string',
        is_admin: 'boolean',
        'operator?': type('boolean').describe(
          'Legacy role selector, true for the `operator` role.',
        ),
        'role?': type('string').describe(
          "The workspace role to give, one of the workspace's roles. Wins over `operator`.",
        ),
        'parent_workspace_id?': 'string | null',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/add_user',
    describeRoute({
      summary:
        'add user to workspace (require admin privilege, except for the creator of a fork adding a developer/admin of its parent workspace as a developer of the fork)',
      operationId: 'addUser',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        email: 'string',
        is_admin: 'boolean',
        'username?': 'string',
        'operator?': type('boolean').describe(
          'Legacy role selector, true for the `operator` role.',
        ),
        'role?': type('string').describe(
          "The workspace role to give, one of the workspace's roles. Wins over `operator`.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/create_service_account',
    describeRoute({
      summary: 'create a service account',
      operationId: 'createServiceAccount',
      tags: ['workspace'],
      responses: {
        '201': {
          description: 'service account created',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        username: 'string',
        'is_admin?': type('boolean').describe(
          'Grant the service account workspace admin. Defaults to false. Cannot be combined with operator=true.',
        ),
        'operator?': type('boolean').describe(
          'Make the service account an operator. Defaults to true for backward compatibility. Set to false to count as a developer (1 seat) instead of 0.5 seat.',
        ),
        'add_to_deployers?': type('boolean').describe(
          'Add the service account to the workspace `wm_deployers` group on creation. Recommended when the account will be used as a CLI sync / CI deploy identity so it can deploy on behalf of other users.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/users/impersonate_service_account',
    describeRoute({
      summary: 'impersonate a service account',
      operationId: 'impersonateServiceAccount',
      tags: ['user'],
      responses: {
        '201': {
          description: 'impersonation token',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/users/exit_impersonation',
    describeRoute({
      summary: 'exit service account impersonation',
      operationId: 'exitImpersonation',
      tags: ['user'],
      responses: {
        '200': {
          description: 'exited impersonation',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/delete_invite',
    describeRoute({
      summary: 'delete user invite',
      operationId: 'delete invite',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ email: 'string', is_admin: 'boolean', operator: 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/archive',
    describeRoute({
      summary: 'archive workspace',
      operationId: 'archiveWorkspace',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/leave',
    describeRoute({
      summary: 'leave workspace',
      operationId: 'leaveWorkspace',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_workspace_name',
    describeRoute({
      summary: 'get workspace name',
      operationId: 'getWorkspaceName',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/change_workspace_name',
    describeRoute({
      summary: 'change workspace name',
      operationId: 'changeWorkspaceName',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ 'new_name?': 'string', username: 'unknown' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/change_workspace_id',
    describeRoute({
      summary: 'change workspace id',
      operationId: 'changeWorkspaceId',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ 'new_id?': 'string', 'new_name?': 'string', username: 'unknown' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/change_workspace_color',
    describeRoute({
      summary: 'change workspace id',
      operationId: 'changeWorkspaceColor',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ 'color?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/users/whois/:username',
    describeRoute({
      summary: 'whois',
      operationId: 'whois',
      tags: ['user'],
      responses: {
        '200': {
          description: 'user',
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/operator_settings',
    describeRoute({
      operationId: 'updateOperatorSettings',
      summary: 'Update operator settings for a workspace',
      description:
        'Updates the operator settings for a specific workspace. Requires workspace admin privileges.',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'Operator settings updated successfully',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', OperatorSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/roles',
    describeRoute({
      operationId: 'listWorkspaceRoles',
      summary: "List the workspace's roles",
      description:
        "The roles members of this workspace can hold, as they apply here (instance definition with the workspace's override applied, then workspace-only roles), the stored overrides, and the caller's own role and capabilities.",
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'workspace roles',
          content: { 'application/json': { schema: resolver(WorkspaceRolesSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/role_overrides',
    describeRoute({
      operationId: 'updateWorkspaceRoleOverrides',
      summary: "Replace the workspace's role overrides",
      description:
        "Replaces the workspace's overrides of instance roles, and its workspace-only roles (EE). Refuses removing a workspace-only role still held or referenced, and a change exceeding an offline license's seat cap. Requires workspace admin privileges.",
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'role overrides updated',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', RoleOverridesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/compare/:target_workspace_id',
    describeRoute({
      operationId: 'compareWorkspaces',
      summary: 'Compare two workspaces',
      description:
        'Compares the current workspace with a target workspace to find differences in scripts, flows, apps, resources, and variables. Returns information about items that are ahead, behind, or in conflict.',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'Workspace comparison results',
          content: { 'application/json': { schema: resolver(WorkspaceComparisonSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', target_workspace_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/seed_full_diff/:target_workspace_id',
    describeRoute({
      operationId: 'seedFullDiffScan',
      summary: 'Seed the diff candidate set against an arbitrary workspace',
      description:
        'Enumerates every item of both workspaces as an undecided diff candidate so `compareWorkspaces` can compare a pair the fork lineage does not track. Requires being an admin of both workspaces, and is rejected for a pair already linked by the lineage (whose diff is tallied continuously). The comparison itself is what compares the candidates, and is the expensive step.',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'Scan seeded',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  candidates: type('number.integer').describe(
                    'Number of candidate items the comparison will evaluate',
                  ),
                  scanned_at: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', target_workspace_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/reset_diff_tally/:fork_workspace_id',
    describeRoute({
      operationId: 'resetDiffTally',
      summary: 'Resets the ahead and behind deployement counter after a deployement',
      description: 'This endpoint should be called after a fork deployement',
      tags: ['workspace'],
      responses: {
        '200': { description: 'status', content: { 'application/json': { schema: {} } } },
      },
    }),
    validator('param', type({ workspace: 'string', fork_workspace_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/list_pending_invites',
    describeRoute({
      summary: 'list pending invites for a workspace',
      operationId: 'listPendingInvites',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'user',
          content: {
            'application/json': { schema: resolver(type(WorkspaceInviteSchema).array()) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_public_settings',
    describeRoute({
      summary: 'get public settings',
      description:
        'Returns the subset of workspace settings safe to expose to any workspace member. The full settings struct is admin-only via `getSettings`.',
      operationId: 'getPublicSettings',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  workspace_id: 'string',
                  'slack_name?': 'string',
                  'slack_team_id?': 'string',
                  'teams_team_id?': 'string',
                  'teams_team_name?': 'string',
                  'teams_team_guid?': 'string',
                  'large_file_storage?': LargeFileStorageSchema,
                  'datatable?': DataTableSettingsSchema,
                  'deploy_ui?': WorkspaceDeployUISettingsSchema,
                  'mute_critical_alerts?': 'boolean',
                  add_admins_and_developers_to_forks: type('boolean').describe(
                    'Whether every new fork of this workspace starts with its admins and developers as members, keeping their role.',
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_settings',
    describeRoute({
      summary: 'get settings (admin only)',
      description:
        'Returns the full workspace settings including admin-managed integration credentials. Admin-only — non-admin callers should use `getPublicSettings`.',
      operationId: 'getSettings',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'workspace_id?': 'string',
                  'slack_name?': 'string',
                  'slack_team_id?': 'string',
                  'slack_command_script?': 'string',
                  'slack_oauth_client_id?': 'string',
                  'slack_oauth_client_secret?': 'string',
                  'teams_team_id?': 'string',
                  'teams_command_script?': 'string',
                  'teams_team_name?': 'string',
                  'teams_team_guid?': 'string',
                  'auto_invite?': AutoInviteConfigSchema,
                  'plan?': 'string',
                  'customer_id?': 'string',
                  'webhook?': 'string',
                  'webhook_events?': type(WorkspaceWebhookEventTypeSchema)
                    .array()
                    .describe('event types the webhook is sent; absent sends every event'),
                  'ai_config?': AIConfigSchema,
                  'error_handler?': ErrorHandlerConfigSchema,
                  'success_handler?': SuccessHandlerConfigSchema,
                  'variable_expiration_handler?': VariableExpirationHandlerConfigSchema,
                  'large_file_storage?': LargeFileStorageSchema,
                  'ducklake?': DucklakeSettingsSchema,
                  'dbt_warehouses?': DbtWarehousesSchema,
                  'datatable?': DataTableSettingsSchema,
                  'git_sync?': WorkspaceGitSyncSettingsSchema,
                  'deploy_ui?': WorkspaceDeployUISettingsSchema,
                  'default_app?': 'string',
                  'default_scripts?': WorkspaceDefaultScriptsSchema,
                  'mute_critical_alerts?': 'boolean',
                  'color?': 'string',
                  'operator_settings?': OperatorSettingsSchema,
                  'public_app_execution_limit_per_minute?': type('number.integer').describe(
                    'Rate limit for public app executions per minute per server. NULL or 0 means disabled.',
                  ),
                  'error_handler_fallback_to_instance_alerts?': type('boolean').describe(
                    'Report failed jobs to the instance critical alert channels when no workspace error handler is set.',
                  ),
                  'guest_jwt_public_key?': type('string').describe(
                    'PEM public key a guest JWT (`jwt_guest_`) is verified against for this workspace. Mutually exclusive with `guest_jwt_jwks_url`.',
                  ),
                  'guest_jwt_jwks_url?': type('string').describe(
                    'JWKS URL a guest JWT (`jwt_guest_`) is verified against for this workspace. Mutually exclusive with `guest_jwt_public_key`.',
                  ),
                  'add_admins_and_developers_to_forks?': type('boolean').describe(
                    'Whether every new fork of this workspace starts with its admins and developers as members, keeping their role.',
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_deploy_to',
    describeRoute({
      summary: 'get the workspace this one deploys into (its fork parent)',
      operationId: 'getDeployTo',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'application/json': { schema: resolver(type({ 'deploy_to?': 'string' })) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/remote_deploy/target',
    describeRoute({
      summary:
        "get the workspace's deploy target on another instance, and the caller's connection to it",
      description:
        "Once connected, deploy calls aimed at the target go through\n`/w/{workspace}/remote_deploy/proxy/{proxy_key}/{route}`, which forwards any method to\n`{base_url}/api/w/{target workspace}/{route}` with the caller's stored token.\n",
      operationId: 'getRemoteDeployTarget',
      tags: ['workspace'],
      responses: {
        '200': {
          description: "remote deploy target and the caller's connection to it",
          content: { 'application/json': { schema: resolver(RemoteDeployStatusSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/remote_deploy/target',
    describeRoute({
      summary: "set or clear the workspace's deploy target on another instance",
      description: 'Changing the target drops every token stored for the previous one.',
      operationId: 'setRemoteDeployTarget',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ 'target?': RemoteDeployTargetSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/remote_deploy/connect',
    describeRoute({
      summary: "store the caller's own token for the remote deploy target",
      description:
        "The token is checked against the target's whoami before it is stored. `target` names the\ntarget the token was obtained for, and the request is refused if the workspace now points\nelsewhere, so a token is never sent to an instance it was not meant for.\n",
      operationId: 'connectRemoteDeploy',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'the stored connection',
          content: { 'application/json': { schema: resolver(RemoteDeployConnectionSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ token: 'string', target: RemoteDeployTargetSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/remote_deploy/disconnect',
    describeRoute({
      summary: "forget the caller's token for the remote deploy target",
      operationId: 'disconnectRemoteDeploy',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/is_premium',
    describeRoute({
      summary: 'get if workspace is premium',
      operationId: 'getIsPremium',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'application/json': { schema: resolver(type('boolean')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/billable_seats',
    describeRoute({
      summary: 'get the billable seats of the workspace the plan is billed on',
      operationId: 'getBillableSeats',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'billable seats',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'developers?': type('number.integer').describe(
                    "Omitted when the seats counted are another workspace's, as they are for a fork resolving to its billing root.",
                  ),
                  'operators?': type('number.integer').describe(
                    "Omitted when the seats counted are another workspace's, as they are for a fork resolving to its billing root.",
                  ),
                  'service_accounts?': type('number.integer').describe(
                    "Enabled service accounts, half a seat each like operators. Omitted when the seats counted are another workspace's, as they are for a fork resolving to its billing root.",
                  ),
                  seats: 'number.integer',
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/premium_info',
    describeRoute({
      summary: 'get premium info',
      operationId: 'getPremiumInfo',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  premium: 'boolean',
                  'usage?': 'number',
                  owner: 'string',
                  'status?': 'string',
                  is_past_due: 'boolean',
                  'is_canceled?': type('boolean').describe(
                    'the team plan was canceled this month; it stays premium until the month ends, capped at max_tolerated_executions',
                  ),
                  'max_tolerated_executions?': 'number',
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'skip_subscription_fetch?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/threshold_alert',
    describeRoute({
      summary: 'get threshold alert info',
      operationId: 'getThresholdAlert',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'threshold_alert_amount?': 'number',
                  'last_alert_sent?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/threshold_alert',
    describeRoute({
      summary: 'set threshold alert info',
      operationId: 'setThresholdAlert',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ 'threshold_alert_amount?': 'number' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/rebuild_dependency_map',
    describeRoute({
      summary: 'rebuild dependency map',
      operationId: 'rebuildDependencyMap',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_dependents/:imported_path',
    describeRoute({
      summary: 'get dependents of an imported path',
      operationId: 'getDependents',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'list of dependents',
          content: {
            'application/json': { schema: resolver(type(DependencyDependentSchema).array()) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', imported_path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_imports/:importer_path',
    describeRoute({
      summary: 'get script imports for an importer path',
      operationId: 'getImports',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'list of imported script paths',
          content: { 'application/json': { schema: resolver(type('string[]')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', importer_path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/get_dependents_amounts',
    describeRoute({
      summary: 'get dependents amounts for multiple imported paths',
      operationId: 'getDependentsAmounts',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'list of dependents amounts',
          content: {
            'application/json': { schema: resolver(type(DependentsAmountSchema).array()) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type('string[]')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_dependency_map',
    describeRoute({
      summary: 'get dependency map',
      operationId: 'getDependencyMap',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'dmap',
          content: { 'application/json': { schema: resolver(type(DependencyMapSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_slack_command',
    describeRoute({
      summary: 'edit slack command',
      operationId: 'editSlackCommand',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ 'slack_command_script?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/slack_oauth_config',
    describeRoute({
      summary: 'get workspace slack oauth config',
      operationId: 'getWorkspaceSlackOauthConfig',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'slack oauth config',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'slack_oauth_client_id?': 'string | null',
                  'slack_oauth_client_secret?':
                    type('string | null').describe('Masked with *** if set'),
                  'slack_signing_secret?': type('string | null').describe('Masked with *** if set'),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/slack_oauth_config',
    describeRoute({
      summary: 'set workspace slack oauth config',
      operationId: 'setWorkspaceSlackOauthConfig',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({ slack_oauth_client_id: 'string', slack_oauth_client_secret: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/workspaces/slack_oauth_config',
    describeRoute({
      summary: 'delete workspace slack oauth config',
      operationId: 'deleteWorkspaceSlackOauthConfig',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/slack_signing_secret',
    describeRoute({
      summary: "set the signing secret of the workspace's own slack app",
      operationId: 'setWorkspaceSlackSigningSecret',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ 'slack_signing_secret?': 'string | null' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_teams_command',
    describeRoute({
      summary: 'edit teams command',
      operationId: 'editTeamsCommand',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ 'slack_command_script?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/available_teams_ids',
    describeRoute({
      summary: 'list available teams ids',
      operationId: 'listAvailableTeamsIds',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'teams?': type(type({ 'team_name?': 'string', 'team_id?': 'string' })).array(),
                  'total_count?': type('number.integer').describe(
                    'Total number of teams across all pages',
                  ),
                  'per_page?': type('number.integer').describe(
                    'Number of teams per page (configurable via TEAMS_PER_PAGE env var)',
                  ),
                  'next_link?': type('string | null').describe(
                    'URL to fetch next page of results. Null if no more pages.',
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('query', type({ 'search?': 'string', 'next_link?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/available_teams_channels',
    describeRoute({
      summary: 'list available channels for a specific team',
      operationId: 'listAvailableTeamsChannels',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'List of channels for the specified team',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'channels?': type(
                    type({ 'channel_name?': 'string', 'channel_id?': 'string' }),
                  ).array(),
                  'total_count?': 'number.integer',
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('query', type({ team_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/connect_teams',
    describeRoute({
      summary: 'connect teams',
      operationId: 'connectTeams',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ 'team_id?': 'string', 'team_name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/connect_slack',
    describeRoute({
      summary: 'connect slack (non-interactive; pre-minted bot token)',
      operationId: 'connectSlack',
      tags: ['workspace'],
      responses: { '200': { description: 'status' } },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        bot_token: type('string').describe('xoxb-... bot token obtained at api.slack.com/apps'),
        team_id: 'string',
        team_name: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/run_slack_message_test_job',
    describeRoute({
      summary: 'run a job that sends a message to Slack',
      operationId: 'runSlackMessageTestJob',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/json': { schema: resolver(type({ 'job_uuid?': 'string' })) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({ 'hub_script_path?': 'string', 'channel?': 'string', 'test_msg?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/run_teams_message_test_job',
    describeRoute({
      summary: 'run a job that sends a message to Teams',
      operationId: 'runTeamsMessageTestJob',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/json': { schema: resolver(type({ 'job_uuid?': 'string' })) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({ 'hub_script_path?': 'string', 'channel?': 'string', 'test_msg?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_auto_invite',
    describeRoute({
      summary: 'edit auto invite',
      operationId: 'editAutoInvite',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        'operator?': 'boolean',
        'role?': type('string').describe(
          "The workspace role to give, one of the workspace's roles. Wins over `operator`.",
        ),
        'invite_all?': 'boolean',
        'auto_add?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_instance_groups',
    describeRoute({
      summary: 'edit instance groups',
      operationId: 'editInstanceGroups',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ 'groups?': 'string[]', 'roles?': type({ '[string]': 'string' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_webhook',
    describeRoute({
      summary: 'edit webhook',
      operationId: 'editWebhook',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        'webhook?': type('string').describe(
          'the URL to POST events to. Omitted or empty removes the webhook.',
        ),
        'events?': type(type(WorkspaceWebhookEventTypeSchema).array())
          .or('null')
          .describe(
            'event types to send, at least one. Omitted keeps the stored filter, null sends every event.\n',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_copilot_config',
    describeRoute({
      summary: 'edit copilot config',
      operationId: 'editCopilotConfig',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  effective_ai_config: AIConfigSchema,
                  has_instance_ai_config: 'boolean',
                  uses_instance_ai_config: 'boolean',
                  'instance_ai_summary?': InstanceAISummarySchema,
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', AIConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/settings_document',
    describeRoute({
      summary: 'get the workspace settings document',
      description:
        "The workspace's settings in the layout of the settings.yaml that `wmill sync` writes. Admin only.",
      operationId: 'getWorkspaceSettingsDocument',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'the settings document',
          content: { 'application/json': { schema: resolver(type('unknown')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('query', type({ 'secrets?': "'redacted' | 'encrypted'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/settings_document',
    describeRoute({
      summary: 'apply a workspace settings document',
      description:
        'Applies a settings document, each setting through the endpoint that owns it. Admin only.',
      operationId: 'applyWorkspaceSettingsDocument',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'the changes, applied unless dry_run',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  changes: type(
                    type({ key: 'string', before: 'unknown', after: 'unknown' }),
                  ).array(),
                  applied: 'boolean',
                  'warnings?': 'string[]',
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        document: type('unknown').describe(
          'The settings to apply, in the layout of the document. A secret given as `__SENSITIVE_AND_UNCHANGED__` keeps its stored value; one prefixed with `$encrypted:` is decrypted with the workspace key.',
        ),
        'replace?': type('boolean').describe(
          'Clear the settings `wmill sync push` clears when settings.yaml omits them. Otherwise a setting the document omits is left as it is.',
        ),
        'dry_run?': type('boolean').describe('Only compute the changes, without applying them.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_copilot_settings_state',
    describeRoute({
      summary: 'get copilot settings state',
      operationId: 'getCopilotSettingsState',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  has_instance_ai_config: 'boolean',
                  uses_instance_ai_config: 'boolean',
                  'instance_ai_summary?': InstanceAISummarySchema,
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_copilot_info',
    describeRoute({
      summary: 'get copilot info',
      operationId: 'getCopilotInfo',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'application/json': { schema: resolver(AIConfigSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_error_handler',
    describeRoute({
      summary: 'edit error handler',
      operationId: 'editErrorHandler',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', EditErrorHandlerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_variable_expiration_handler',
    describeRoute({
      summary: 'edit variable expiration handler',
      operationId: 'editVariableExpirationHandler',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', EditVariableExpirationHandlerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_success_handler',
    describeRoute({
      summary: 'edit success handler',
      operationId: 'editSuccessHandler',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', EditSuccessHandlerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_large_file_storage_config',
    describeRoute({
      summary: 'edit large file storage settings',
      operationId: 'editLargeFileStorageConfig',
      tags: ['workspace'],
      responses: {
        '200': { description: 'status', content: { 'application/json': { schema: {} } } },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ 'large_file_storage?': LargeFileStorageSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_dbt_warehouses',
    describeRoute({
      summary: "edit the workspace's dbt warehouses",
      operationId: 'editDbtWarehouses',
      tags: ['workspace'],
      responses: {
        '200': { description: 'status', content: { 'application/json': { schema: {} } } },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ 'dbt_warehouses?': DbtWarehousesSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/dbt/run_progress',
    describeRoute({
      summary: "record the running job's settled dbt nodes",
      description:
        'Job-scoped: needs a job token, and the job is taken from the token rather than the body. For workers with no database access.',
      operationId: 'recordDbtRunProgress',
      tags: ['dbt'],
      responses: { '200': { description: 'recorded' } },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type(
        type({
          asset_path: 'string',
          status: 'string',
          'row_count?': 'number.integer',
          'error?': 'string',
        }),
      ).array(),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/dbt/warehouse/:name',
    describeRoute({
      summary: 'resolve a dbt warehouse to the connection it names',
      description:
        "Job-scoped: needs a job token, because the response carries the warehouse's credentials. dbt is unpermissioned by design, so a running job reaches any warehouse the workspace configures.",
      operationId: 'getDbtWarehouse',
      tags: ['dbt'],
      responses: {
        '200': {
          description: 'the connection the warehouse names',
          content: { 'application/json': { schema: resolver(DbtWarehouseConnectionSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/dbt/warehouse_exists/:name',
    describeRoute({
      summary: 'check that a dbt warehouse is configured, without resolving it',
      description:
        'Job-scoped: needs a job token. For a project bringing its own `profiles.yml`, which names a warehouse only to say where its assets belong and never opens the connection.',
      operationId: 'dbtWarehouseExists',
      tags: ['dbt'],
      responses: { '200': { description: 'the warehouse is configured' } },
    }),
    validator('param', type({ workspace: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/list_ducklakes',
    describeRoute({
      summary: 'list ducklakes',
      operationId: 'listDucklakes',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'application/json': { schema: resolver(type('string[]')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/data_metrics/list',
    describeRoute({
      summary: 'list declared measures and dimensions on DuckLake tables',
      description:
        "Call this before writing any aggregate query over a DuckLake table. A declared measure is the canonical definition of that number, and reproducing it yourself will silently disagree with it (a `revenue` measure typically excludes refunds or test rows). Filter by `table` for one table's declarations, or by `path_prefix` (e.g. `f/analytics`) for everything declared under a folder; omit both to browse the whole catalog. Results are keyset-paged: a full page may mean more remain, so continue with the `cursor_*` params rather than assuming a measure does not exist. Use each returned `expr` verbatim, and when a measure has a `filter` write it as `expr FILTER (WHERE filter)` so measures with different predicates can share one GROUP BY. If a number you need has no declared measure, write your own aggregate as usual. Results are limited to declarations whose producing script the caller can read.\n",
      operationId: 'listDataMetrics',
      tags: ['data_metric'],
      responses: {
        '200': {
          description: 'declared measures and dimensions',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  metrics: type(DataMetricSchema).array(),
                  'next_cursor?': type({
                    table_path: 'string',
                    kind: 'string',
                    name: 'string',
                    script_path: 'string',
                  }).describe(
                    'Present when more rows may follow: pass its fields back as the `cursor_*` params. Absent means the catalog is exhausted.\n',
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'table?': 'string',
        'path_prefix?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor_table?': 'string',
        'cursor_kind?': 'string',
        'cursor_name?': 'string',
        'cursor_script?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/list_datatables',
    describeRoute({
      summary: 'list Datatables',
      operationId: 'listDataTables',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    name: 'string',
                    resource_type: "'postgres' | 'instance' | 'external_instance'",
                    resource_path: 'string',
                    'governing_workspace_id?': 'string',
                    'database_workspace_id?': type('string').describe(
                      'The workspace owning the database this entry points at, when it is not this workspace.',
                    ),
                    permissioned: 'boolean',
                  }),
                ).array(),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/datatable_permissions/:datatable_name',
    describeRoute({
      summary: 'get who may connect to a data table as which role',
      operationId: 'getDatatablePermissions',
      tags: ['workspace'],
      responses: {
        '200': {
          description: "the data table's roles and their tenants",
          content: { 'application/json': { schema: resolver(DatatablePermissionsSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', datatable_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/datatable_permissions/:datatable_name',
    describeRoute({
      summary: 'set who may connect to a data table as which role',
      operationId: 'setDatatablePermissions',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', datatable_name: 'string' })),
    validator(
      'json',
      type({
        permissioned: 'boolean',
        'default_role?': type('string').describe(
          "The id of one of `roles`, `admin` (the default), or `$none` for no default role: a connection that names no role then holds its viewer's roles only.",
        ),
        'roles?': type(DatatableRoleTenantsSchema).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/datatable_acl/:datatable_name',
    describeRoute({
      summary: "read the owner and grants of an instance data table's database, schema or table",
      operationId: 'getDatatableAcl',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'owner and grants',
          content: { 'application/json': { schema: resolver(DatatableAclInfoSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', datatable_name: 'string' })),
    validator(
      'query',
      type({ kind: "'database' | 'schema' | 'table'", 'schema?': 'string', 'table?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/datatable_acl/:datatable_name/plan',
    describeRoute({
      summary:
        'preview the SQL an ownership or grant change would run (data table administrators only)',
      operationId: 'planDatatableAcl',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'statements that would run, in a single transaction',
          content: { 'application/json': { schema: resolver(AclPlanSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', datatable_name: 'string' })),
    validator('json', AclChangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/datatable_acl/:datatable_name/apply',
    describeRoute({
      summary:
        'run an ownership or grant change exactly as planned (data table administrators only)',
      operationId: 'applyDatatableAcl',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'change applied',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', datatable_name: 'string' })),
    validator('json', AclChangeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/datatable_usable_roles/:datatable_name',
    describeRoute({
      summary: 'list the data table roles the caller may connect as',
      operationId: 'listUsableDatatableRoles',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'usable roles',
          content: {
            'application/json': {
              schema: resolver(
                type({ permissioned: 'boolean', roles: 'string[]', default_role: 'string' }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', datatable_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/list_datatable_schemas',
    describeRoute({
      summary: 'list schemas of all connected Datatables',
      operationId: 'listDataTableSchemas',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'schemas of all datatables',
          content: {
            'application/json': { schema: resolver(type(DataTableSchemaSchema).array()) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/test_datatable_connection/:datatable_name',
    describeRoute({
      summary: "check what the data table's database lets its role do",
      operationId: 'testDataTableConnection',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'connection and privilege report',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  user: 'string',
                  schema: 'string | null',
                  can_create_table: 'boolean',
                  can_create_schema: 'boolean',
                  migrations_table_exists: 'boolean',
                  suggested_grants: 'string[]',
                  'suggested_search_path?': 'string',
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', datatable_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/list_datatable_tables',
    describeRoute({
      summary: 'list tables of all connected Datatables',
      operationId: 'listDataTableTables',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'table metadata of all datatables',
          content: {
            'application/json': { schema: resolver(type(DataTableTablesSchema).array()) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({ 'datatable_name?': 'string', 'role_for?': 'string', 'role?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_datatable_table_schema',
    describeRoute({
      summary: 'get one Datatable table schema',
      operationId: 'getDataTableTableSchema',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'schema of one datatable table',
          content: { 'application/json': { schema: resolver(DataTableTableSchemaSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        datatable_name: 'string',
        schema_name: 'string',
        table_name: 'string',
        'role?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_ducklake_config',
    describeRoute({
      summary: 'edit ducklake settings',
      operationId: 'editDucklakeConfig',
      tags: ['workspace'],
      responses: {
        '200': { description: 'status', content: { 'application/json': { schema: {} } } },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ settings: DucklakeSettingsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_datatable_config',
    describeRoute({
      summary: 'edit datatable settings',
      operationId: 'editDataTableConfig',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'stranded_references?': type(
                    type({ workspace_id: 'string', datatable: 'string' }),
                  )
                    .array()
                    .describe(
                      'Data tables in other workspaces that were governed by one this save deleted and no longer resolve.',
                    ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        settings: DataTableSettingsSchema,
        'renames?': type(type({ from: 'string', to: 'string' }))
          .array()
          .describe('data tables renamed in this save, so their migrations cascade'),
        'deleted_datatables?': type('string[]').describe(
          'data tables removed in this save, so their migrations are deleted',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/run_datatable_migrations/:datatable_name',
    describeRoute({
      summary: 'run pending datatable migrations against a datatable',
      operationId: 'runDatatableMigrations',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'applied migrations',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  applied: type(
                    type({
                      version: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      name: 'string',
                    }),
                  ).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', datatable_name: 'string' })),
    validator(
      'query',
      type({
        'up_to?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'only?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'schema?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/rollback_datatable_migrations/:datatable_name',
    describeRoute({
      summary: 'roll back the most recently applied migration on a datatable',
      operationId: 'rollbackDatatableMigrations',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'rolled back migrations',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  rolled_back: type(
                    type({
                      version: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      name: 'string',
                    }),
                  ).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', datatable_name: 'string' })),
    validator(
      'query',
      type({
        'only?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/list_datatable_migrations',
    describeRoute({
      summary: 'list datatable migrations for a workspace',
      operationId: 'listDatatableMigrations',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'datatable migrations',
          content: {
            'application/json': { schema: resolver(type(DatatableMigrationSchema).array()) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/datatable_migrations_status/:datatable_name',
    describeRoute({
      summary: "list a datatable's migrations with their applied status",
      operationId: 'getDatatableMigrationsStatus',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'migrations with status',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  enabled: 'boolean',
                  migrations: type(DatatableMigrationWithStatusSchema).array(),
                  'error?': 'string',
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', datatable_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/enable_datatable_migrations/:datatable_name',
    describeRoute({
      summary: 'opt a datatable in to migrations (admins / super admins only)',
      operationId: 'enableDatatableMigrations',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', datatable_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/disable_datatable_migrations/:datatable_name',
    describeRoute({
      summary:
        'opt a datatable out of migrations, deleting all of them (admins / super admins only)',
      operationId: 'disableDatatableMigrations',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', datatable_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/create_datatable_migration/:datatable_name',
    describeRoute({
      summary: 'create a single datatable migration (version generated server-side)',
      operationId: 'createDatatableMigration',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'created migration',
          content: { 'application/json': { schema: resolver(DatatableMigrationSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', datatable_name: 'string' })),
    validator('json', type({ name: 'string', code_up: 'string', 'code_down?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/workspaces/delete_datatable_migration/:datatable_name/:timestamp',
    describeRoute({
      summary: 'delete a single datatable migration definition',
      operationId: 'deleteDatatableMigration',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        datatable_name: 'string',
        timestamp: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/upsert_datatable_migration/:datatable_name',
    describeRoute({
      summary: 'insert or update a single datatable migration at an explicit version',
      operationId: 'upsertDatatableMigration',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', datatable_name: 'string' })),
    validator(
      'json',
      type({
        timestamp: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        name: 'string',
        code_up: 'string',
        'code_down?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/generate_initial_datatable_migration/:datatable_name',
    describeRoute({
      summary: 'snapshot the current schema as an already-installed initial migration',
      operationId: 'generateInitialDatatableMigration',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'created migration',
          content: { 'application/json': { schema: resolver(DatatableMigrationSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', datatable_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/create_pg_database',
    describeRoute({
      summary: 'create a new PostgreSQL database for a datatable',
      operationId: 'createPgDatabase',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        source: type('string').describe(
          "Datatable source to determine connection info: 'datatable://name' or '$res:path'",
        ),
        target_dbname: type('string').describe('Name for the new database'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/drop_forked_datatable_databases',
    describeRoute({
      summary: 'drop forked datatable databases',
      operationId: 'dropForkedDatatableDatabases',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'list of errors (empty if all succeeded)',
          content: { 'application/json': { schema: resolver(type('string[]')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ datatable_names: 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/drop_forked_ducklake_namespaces',
    describeRoute({
      summary:
        "drop this fork workspace's ducklake namespaces (catalog metadata schemas + data files)",
      operationId: 'dropForkedDucklakeNamespaces',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'list of errors (empty if all succeeded)',
          content: { 'application/json': { schema: resolver(type('string[]')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/import_pg_database',
    describeRoute({
      summary: 'import a PostgreSQL database from source to target via pg_dump',
      operationId: 'importPgDatabase',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        source: type('string').describe("Source database: 'datatable://name' or '$res:path'"),
        target: type('string').describe("Target database: 'datatable://name' or '$res:path'"),
        'target_dbname_override?': type('string').describe('Override the target database name'),
        fork_behavior: "'schema_only' | 'schema_and_data' | 'keep_original'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/export_pg_schema',
    describeRoute({
      summary: 'export the schema of a PostgreSQL database',
      operationId: 'exportPgSchema',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'schema dump',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        source: type('string').describe("Source database: 'datatable://name' or '$res:path'"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/get_datatable_full_schema',
    describeRoute({
      summary: 'get the full schema of a datatable database as TableEditorValues',
      operationId: 'getDatatableFullSchema',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'Schema as { schema_name: { table_name: TableEditorValues } }',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  '[string]': type({
                    '[string]': type({
                      name: 'string',
                      columns: type(
                        type({
                          name: 'string',
                          datatype: 'string',
                          'primary_key?': 'boolean',
                          'default_value?': 'string',
                          'nullable?': 'boolean',
                        }),
                      ).array(),
                      foreign_keys: type(
                        type({
                          'target_table?': 'string',
                          columns: type(
                            type({ 'source_column?': 'string', 'target_column?': 'string' }),
                          ).array(),
                          on_delete: 'string',
                          on_update: 'string',
                          'fk_constraint_name?': 'string',
                        }),
                      ).array(),
                      'pk_constraint_name?': 'string',
                    }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({ source: type('string').describe("Source datatable, e.g. 'datatable://main'") }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/git_sync_enabled',
    describeRoute({
      summary: 'Check if git sync is available for this workspace',
      operationId: 'getGitSyncEnabled',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'Git sync availability status',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'enabled?': 'boolean',
                  'reason?': 'string | null',
                  'max_repos?': 'number.integer | null',
                  'user_count?': 'number.integer | null',
                  'max_users?': 'number.integer | null',
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/git_sync_deploy_mode',
    describeRoute({
      summary: 'Get how local changes deploy to this workspace via git sync',
      operationId: 'getGitSyncDeployMode',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'Git sync deploy mode',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  configured: type('boolean').describe(
                    'At least one git-sync repository is configured.',
                  ),
                  deploy_on_push: type('boolean').describe(
                    'True means a `git push` is confirmed to deploy via auto-pull: exactly one licensed, deliverable repository tracks the branch. False is *not confirmed* rather than a definite no — it also covers unlicensed, ambiguous (several repos track it), and conservative false-negatives; determine the deploy path another way (CI `git push`, or `wmill sync push`).',
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('query', type({ 'branch?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_git_sync_config',
    describeRoute({
      summary: 'edit workspace git sync settings',
      operationId: 'editWorkspaceGitSyncConfig',
      tags: ['workspace'],
      responses: {
        '200': { description: 'status', content: { 'application/json': { schema: {} } } },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ 'git_sync_settings?': WorkspaceGitSyncSettingsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_git_sync_repository',
    describeRoute({
      summary: 'add or update individual git sync repository',
      operationId: 'editGitSyncRepository',
      tags: ['workspace'],
      responses: {
        '200': { description: 'status', content: { 'application/json': { schema: {} } } },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        git_repo_resource_path: type('string').describe(
          'The resource path of the git repository to update',
        ),
        repository: GitRepositorySettingsSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/workspaces/delete_git_sync_repository',
    describeRoute({
      summary: 'delete individual git sync repository',
      operationId: 'deleteGitSyncRepository',
      tags: ['workspace'],
      responses: {
        '200': { description: 'status', content: { 'application/json': { schema: {} } } },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        git_repo_resource_path: type('string').describe(
          'The resource path of the git repository to delete',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_deploy_ui_config',
    describeRoute({
      summary: 'edit workspace deploy ui settings',
      operationId: 'editWorkspaceDeployUISettings',
      tags: ['workspace'],
      responses: {
        '200': { description: 'status', content: { 'application/json': { schema: {} } } },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ 'deploy_ui_settings?': WorkspaceDeployUISettingsSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_default_app',
    describeRoute({
      summary: 'edit default app for workspace',
      operationId: 'editWorkspaceDefaultApp',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ 'default_app_path?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_add_admins_and_developers_to_forks',
    describeRoute({
      summary: 'choose whether new forks of this workspace start with its admins and developers',
      description:
        "When on, every fork created from this workspace gets the workspace's admins and developers as members, with the role they hold here; operators, disabled users and service accounts are left out. The setting is copied into each fork, so forks of a fork follow it too. Off by default. Workspace-admin gated.",
      operationId: 'editAddAdminsAndDevelopersToForks',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ add_admins_and_developers_to_forks: 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/edit_guest_jwt_key',
    describeRoute({
      summary: 'set the key guest JWTs are verified against for this workspace',
      description:
        "A guest JWT (`jwt_guest_`) is minted by the embedding customer's own backend and verified against this key: a PEM public key (RS/ES family, HS* refused) or a JWKS URL, at most one. Both empty clears the workspace key; off cloud, verification then falls back to the instance issuer (`JWT_EXT_JWKS_URL`) if one is set, else no guest JWT is accepted. Workspace-admin gated. The key is validated before it is stored. Setting a key is refused with a 400 where guests are unavailable (the shared cloud); clearing one always works.",
      operationId: 'editGuestJwtKey',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        'public_key?': type('string').describe('A PEM public key (RS or ES family).'),
        'jwks_url?': type('string').describe('A JWKS URL whose keys are fetched and refreshed.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/guest_usage',
    describeRoute({
      summary: "the instance's standing against the guest allowance",
      description:
        'Instance-wide, since a licence is per instance and one email is one guest however many workspaces it opens. Read by workspace admins and app publishers to see how close the cap (Community and Pro) or the meter (Enterprise) is.',
      operationId: 'getGuestUsage',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'guest usage',
          content: { 'application/json': { schema: resolver(GuestUsageSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/default_scripts',
    describeRoute({
      summary: 'get default scripts for workspace',
      operationId: 'get default scripts',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'application/json': { schema: resolver(WorkspaceDefaultScriptsSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/default_scripts',
    describeRoute({
      summary: 'edit default scripts for workspace',
      operationId: 'editDefaultScripts',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', WorkspaceDefaultScriptsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/set_environment_variable',
    describeRoute({
      summary: 'set environment variable',
      operationId: 'setEnvironmentVariable',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        name: type('string').describe(
          'Environment variable name. New names must be a plain JS identifier (matching ^[A-Za-z_$][A-Za-z0-9_$]*$) since the name is spliced into the NativeTS/Bun worker prologue; otherwise the request is rejected with 400. Existing names can still be updated regardless of shape.',
        ),
        'value?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/encryption_key',
    describeRoute({
      summary: 'retrieves the encryption key for this workspace',
      operationId: 'getWorkspaceEncryptionKey',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'application/json': { schema: resolver(type({ key: 'string' })) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/encryption_key',
    describeRoute({
      summary: 'update the encryption key for this workspace',
      operationId: 'setWorkspaceEncryptionKey',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ new_key: 'string', 'skip_reencrypt?': 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/default_app',
    describeRoute({
      summary: 'get default app for workspace',
      operationId: 'getWorkspaceDefaultApp',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'default_app_path?': 'string', 'default_app_raw?': 'boolean' }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/usage',
    describeRoute({
      summary: 'get usage',
      operationId: 'getWorkspaceUsage',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'usage',
          content: { 'text/plain': { schema: resolver(type('number')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/used_triggers',
    describeRoute({
      summary: 'get used triggers',
      operationId: 'getUsedTriggers',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'status',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  http_routes_used: 'boolean',
                  websocket_used: 'boolean',
                  kafka_used: 'boolean',
                  nats_used: 'boolean',
                  postgres_used: 'boolean',
                  mqtt_used: 'boolean',
                  amqp_used: 'boolean',
                  gcp_used: 'boolean',
                  azure_used: 'boolean',
                  sqs_used: 'boolean',
                  email_used: 'boolean',
                  nextcloud_used: 'boolean',
                  google_used: 'boolean',
                  github_used: 'boolean',
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/users/list',
    describeRoute({
      summary: 'list users',
      operationId: 'listUsers',
      tags: ['user'],
      responses: {
        '200': {
          description: 'user',
          content: { 'application/json': { schema: resolver(type(UserSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/users/list_addable',
    describeRoute({
      summary:
        'list instance users that can still be added to this workspace (require to be super admin)',
      operationId: 'listAddableInstanceUsers',
      tags: ['user'],
      responses: {
        '200': {
          description: 'addable instance users',
          content: {
            'application/json': {
              schema: resolver(type(type({ email: 'string', 'username?': 'string' })).array()),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'search?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/users/list_usage',
    describeRoute({
      summary: 'list users usage',
      operationId: 'listUsersUsage',
      tags: ['user'],
      responses: {
        '200': {
          description: 'user',
          content: { 'application/json': { schema: resolver(type(UserUsageSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/users/list_usernames',
    describeRoute({
      summary: 'list usernames',
      operationId: 'listUsernames',
      tags: ['user'],
      responses: {
        '200': {
          description: 'user',
          content: { 'application/json': { schema: resolver(type('string[]')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/users/username_to_email/:username',
    describeRoute({
      summary: 'get email from username',
      operationId: 'usernameToEmail',
      tags: ['user'],
      responses: {
        '200': {
          description: 'email',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/oidc/token/:audience',
    describeRoute({
      summary: 'get OIDC token (ee only)',
      operationId: 'getOidcToken',
      tags: ['oidc'],
      responses: {
        '200': {
          description: 'new oidc token',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', audience: 'string' })),
    validator(
      'query',
      type({
        'expires_in?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/variables/create',
    describeRoute({
      summary: 'create variable',
      operationId: 'createVariable',
      tags: ['variable'],
      responses: {
        '201': {
          description: 'variable created',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'already_encrypted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', CreateVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/variables/encrypt',
    describeRoute({
      summary: 'encrypt value',
      operationId: 'encryptValue',
      tags: ['variable'],
      responses: {
        '200': {
          description: 'encrypted value',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type('string')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/variables/external_secret_prefixes',
    describeRoute({
      summary: 'list the external secret prefixes allowed for this workspace (admin only)',
      operationId: 'listExternalSecretPrefixes',
      tags: ['variable'],
      responses: {
        '200': {
          description: 'allowed prefixes, such as vault://secret/team',
          content: { 'application/json': { schema: resolver(type('string[]')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/variables/delete/:path',
    describeRoute({
      summary: 'delete variable',
      operationId: 'deleteVariable',
      tags: ['variable'],
      responses: {
        '200': {
          description: 'variable deleted',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/variables/delete_bulk',
    describeRoute({
      summary: 'delete variables in bulk',
      operationId: 'deleteVariablesBulk',
      tags: ['variable'],
      responses: {
        '200': {
          description: 'deleted paths',
          content: { 'application/json': { schema: resolver(type('string[]')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ paths: 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/variables/update/:path',
    describeRoute({
      summary: 'update variable',
      operationId: 'updateVariable',
      tags: ['variable'],
      responses: {
        '200': {
          description: 'variable updated',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'already_encrypted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', EditVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/variables/get/:path',
    describeRoute({
      summary: 'get variable',
      operationId: 'getVariable',
      tags: ['variable'],
      responses: {
        '200': {
          description: 'variable',
          content: {
            'application/json': {
              schema: resolver(type(ListableVariableSchema).and(UserDraftOverlaySchema)),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'decrypt_secret?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_encrypted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'get_draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/variables/get_value/:path',
    describeRoute({
      summary: 'get variable value',
      operationId: 'getVariableValue',
      tags: ['variable'],
      responses: {
        '200': {
          description: 'variable',
          content: { 'application/json': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'allow_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/variables/exists/:path',
    describeRoute({
      summary: 'does variable exists at path',
      operationId: 'existsVariable',
      tags: ['variable'],
      responses: {
        '200': {
          description: 'variable',
          content: { 'application/json': { schema: resolver(type('boolean')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/variables/list',
    describeRoute({
      summary: 'list variables',
      operationId: 'listVariable',
      tags: ['variable'],
      responses: {
        '200': {
          description: 'variable list',
          content: {
            'application/json': { schema: resolver(type(ListableVariableSchema).array()) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'path_start?': 'string',
        'path?': 'string',
        'description?': 'string',
        'value?': 'string',
        'broad_filter?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'label?': 'string',
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/variables/list_contextual',
    describeRoute({
      summary: 'list contextual variables',
      operationId: 'listContextualVariables',
      tags: ['variable'],
      responses: {
        '200': {
          description: 'contextual variable list',
          content: {
            'application/json': { schema: resolver(type(ContextualVariableSchema).array()) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/get_secondary_storage_names',
    describeRoute({
      summary: 'get secondary storage names',
      operationId: 'getSecondaryStorageNames',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'status',
          content: { 'application/json': { schema: resolver(type('string[]')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'include_default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/critical_alerts',
    describeRoute({
      summary: 'Get all critical alerts for this workspace',
      operationId: 'workspaceGetCriticalAlerts',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'Successfully retrieved all critical alerts',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'alerts?': type(CriticalAlertSchema).array(),
                  'total_rows?': type('number.integer').describe(
                    'Total number of rows matching the query.',
                  ),
                  'total_pages?': type('number.integer').describe(
                    'Total number of pages based on the page size.',
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('The page number to retrieve (minimum value is 1)'),
        'page_size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100')
          .describe('Number of alerts per page (maximum is 100)'),
        'acknowledged?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe(
              'Filter by acknowledgment status; true for acknowledged, false for unacknowledged, and omit for all alerts',
            ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/critical_alerts/:id/acknowledge',
    describeRoute({
      summary: 'Acknowledge a critical alert for this workspace',
      operationId: 'workspaceAcknowledgeCriticalAlert',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'Successfully acknowledged the critical alert',
          content: { 'application/json': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/critical_alerts/acknowledge_all',
    describeRoute({
      summary: 'Acknowledge all unacknowledged critical alerts for this workspace',
      operationId: 'workspaceAcknowledgeAllCriticalAlerts',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'Successfully acknowledged all unacknowledged critical alerts.',
          content: { 'application/json': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/critical_alerts/mute',
    describeRoute({
      summary: 'Mute critical alert UI for this workspace',
      operationId: 'workspaceMuteCriticalAlertsUI',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'Successfully updated mute critical alert settings.',
          content: { 'application/json': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        'mute_critical_alerts?': type('boolean').describe(
          'Whether critical alerts should be muted.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/protection_rules',
    describeRoute({
      summary: 'list all protection rules for a workspace',
      operationId: 'listProtectionRules',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'list of protection rules',
          content: {
            'application/json': { schema: resolver(type(ProtectionRulesetSchema).array()) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/protection_rules',
    describeRoute({
      summary: 'create a new protection rule',
      operationId: 'createProtectionRule',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'protection rule created successfully',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '400': { description: 'rule with this name already exists' },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        name: type('string').describe('Unique name for the protection rule'),
        rules: ProtectionRulesSchema,
        bypass_groups: RuleBypasserGroupsSchema,
        bypass_users: RuleBypasserUsersSchema,
        'fork_role_mapping?': ForkRoleMappingSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/password_login_members',
    describeRoute({
      summary: 'list the members other than service accounts that sign in with a password',
      operationId: 'listPasswordLoginMembers',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'members signing in with a password, with their groups',
          content: {
            'application/json': {
              schema: resolver(
                type(type({ username: 'string', email: 'string', groups: 'string[]' })).array(),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/protection_rules/:rule_name',
    describeRoute({
      summary: 'update an existing protection rule',
      operationId: 'updateProtectionRule',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'protection rule updated successfully',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': { description: 'protection rule not found' },
      },
    }),
    validator('param', type({ workspace: 'string', rule_name: 'string' })),
    validator(
      'json',
      type({
        'name?': type('string').describe(
          'New name for the rule. Omit, or pass the current name, to leave it unchanged. The reserved `dev_workspace_lock` rule cannot be renamed, nor can another rule be renamed onto it.',
        ),
        rules: ProtectionRulesSchema,
        bypass_groups: RuleBypasserGroupsSchema,
        bypass_users: RuleBypasserUsersSchema,
        'fork_role_mapping?': ForkRoleMappingSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/workspaces/protection_rules/:rule_name',
    describeRoute({
      summary: 'delete a protection rule',
      operationId: 'deleteProtectionRule',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'protection rule deleted successfully',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': { description: 'protection rule not found' },
      },
    }),
    validator('param', type({ workspace: 'string', rule_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/deployment_request/eligible_deployers',
    describeRoute({
      summary: 'list users eligible to be deployment request assignees',
      description:
        'Returns admins and members of wm_deployers in the parent workspace of the fork at `{workspace}`.',
      operationId: 'listDeploymentRequestEligibleDeployers',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'list of eligible deployers',
          content: {
            'application/json': {
              schema: resolver(type(DeploymentRequestEligibleDeployerSchema).array()),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/deployment_request/open',
    describeRoute({
      summary: 'get the currently open deployment request for this fork',
      operationId: 'getOpenDeploymentRequest',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'the open request or null if none exists',
          content: {
            'application/json': { schema: resolver(type(DeploymentRequestSchema).or('null')) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/deployment_request',
    describeRoute({
      summary: 'create a new deployment request',
      operationId: 'createDeploymentRequest',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'request created',
          content: { 'application/json': { schema: resolver(DeploymentRequestSchema) } },
        },
        '400': { description: 'invalid assignees' },
        '409': { description: 'a deployment request is already open for this fork' },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        assignees: type('string[]').describe(
          'Usernames in the parent workspace. Must be admin or wm_deployers.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/deployment_request/:id/cancel',
    describeRoute({
      summary: 'cancel an open deployment request',
      operationId: 'cancelDeploymentRequest',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'cancelled',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/deployment_request/:id/close_merged',
    describeRoute({
      summary: 'close a deployment request after a successful merge',
      description:
        'Called by the UI after the deploy loop completes. Closes the request and marks every comment obsolete. Idempotent.',
      operationId: 'closeDeploymentRequestMerged',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'closed',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/deployment_request/:id/comment',
    describeRoute({
      summary: 'append a comment to an open deployment request',
      operationId: 'createDeploymentRequestComment',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'comment created',
          content: { 'application/json': { schema: resolver(DeploymentRequestCommentSchema) } },
        },
        '400': { description: 'invalid input or request closed' },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        body: 'string',
        'parent_id?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).or('null'),
        'anchor_kind?': 'string | null',
        'anchor_path?': 'string | null',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/log_feature_usage',
    describeRoute({
      summary: 'log anonymous feature usage telemetry events',
      operationId: 'logFeatureUsage',
      tags: ['workspace'],
      responses: { '204': { description: 'logged' } },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        events: type(
          type({
            feature: 'string',
            kind: 'string',
            'key?': 'string',
            'entity_id?': 'string',
            'value?': 'number.integer',
          }),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/cloud_quotas',
    describeRoute({
      summary: 'get cloud quota usage and limits for workspace',
      operationId: 'getCloudQuotas',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'cloud quota usage and limits',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  scripts: QuotaInfoSchema,
                  flows: QuotaInfoSchema,
                  apps: QuotaInfoSchema,
                  variables: QuotaInfoSchema,
                  resources: QuotaInfoSchema,
                  forks: QuotaInfoSchema,
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/prune_versions',
    describeRoute({
      summary: 'prune old versions of scripts, flows, apps, or resources',
      operationId: 'pruneVersions',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'number of pruned versions',
          content: { 'application/json': { schema: resolver(type({ pruned: 'number.integer' })) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ resource_type: "'scripts' | 'flows' | 'apps' | 'resources'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/list_ws_specific',
    describeRoute({
      summary: 'list all workspace-specific items',
      operationId: 'listWsSpecific',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'list of workspace-specific items',
          content: {
            'application/json': {
              schema: resolver(type(type({ item_kind: 'string', path: 'string' })).array()),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspaces/list_ws_specific_versions',
    describeRoute({
      summary: 'list workspace ids that have a version of the given item',
      operationId: 'listWsSpecificVersions',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'list of workspace ids that have a version of the item',
          content: { 'application/json': { schema: resolver(type('string[]')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('query', type({ kind: "'resource' | 'variable'", path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/set_ws_specific',
    describeRoute({
      summary: 'mark or unmark an item as workspace-specific',
      operationId: 'setWsSpecific',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'workspace-specific flag updated',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({ item_kind: "'resource' | 'variable'", path: 'string', value: 'boolean' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspaces/public_app_rate_limit',
    describeRoute({
      summary: 'Set public app rate limit for this workspace',
      operationId: 'setPublicAppRateLimit',
      tags: ['setting'],
      responses: {
        '200': {
          description: 'Successfully updated public app rate limit settings.',
          content: { 'application/json': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        'public_app_execution_limit_per_minute?': type('number.integer').describe(
          'Rate limit for public app executions per minute per server. NULL or 0 to disable.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/oauth/connect_slack_callback',
    describeRoute({
      summary: 'connect slack callback',
      operationId: 'connectSlackCallback',
      tags: ['oauth'],
      responses: {
        '200': {
          description: 'slack token',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ code: 'string', state: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/oauth/create_account',
    describeRoute({
      summary: 'create OAuth account',
      operationId: 'createAccount',
      tags: ['oauth'],
      responses: {
        '200': {
          description: 'account set',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        refresh_token: type('string').describe(
          'OAuth refresh token. For authorization_code flow, this contains the actual refresh token. For client_credentials flow, this must be set to an empty string.',
        ),
        expires_in: 'number.integer',
        client: 'string',
        'grant_type?': 'string',
        'cc_client_id?': type('string').describe(
          'OAuth client ID for resource-level credentials (client_credentials flow only)',
        ),
        'cc_client_secret?': type('string').describe(
          'OAuth client secret for resource-level credentials (client_credentials flow only)',
        ),
        'cc_instance?': type('string').describe(
          'Instance name for built-in providers whose client-credentials token URL is instance-templated; substituted into the fixed-host registry template server-side (client_credentials flow only). The token URL is never caller-supplied.',
        ),
        'cc_token_url?': type('string').describe(
          'Bring-your-own token endpoint override (client_credentials flow only). Only honored together with cc_client_id/cc_client_secret and mutually exclusive with cc_instance; ignored/rejected on the shared-instance path.',
        ),
        'mcp_server_url?': type('string').describe('MCP server URL for MCP OAuth token refresh'),
        'scopes?': type('string[]').describe(
          'OAuth scopes to use for token refresh. Overrides instance-level scopes.',
        ),
        'variable?': CreateVariableSchema.describe(
          "The variable holding this account's access token. It is created with the account, in one transaction and with the same checks as createVariable, and linked to it so it refreshes through it.",
        ),
        'is_workspace_integration?': type('boolean').describe(
          "Issued by the workspace's own OAuth app, with `client` naming its service (google, github, nextcloud).",
        ),
        'replace?': type('boolean').describe(
          'Reconnect: swap the token and account of the existing variable at variable.path in place, keeping its sharing and description.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/oauth/connect_client_credentials/:client',
    describeRoute({
      summary: 'connect OAuth using client credentials',
      operationId: 'connectClientCredentials',
      tags: ['oauth'],
      responses: {
        '200': {
          description: 'OAuth token response',
          content: { 'application/json': { schema: resolver(TokenResponseSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', client: 'string' })),
    validator(
      'json',
      type({
        'scopes?': 'string[]',
        'cc_client_id?': type('string').describe(
          "OAuth client ID. Omit to use the credentials configured on the provider's instance OAuth entry.",
        ),
        'cc_client_secret?': type('string').describe(
          "OAuth client secret. Omit to use the credentials configured on the provider's instance OAuth entry.",
        ),
        'cc_instance?': type('string').describe(
          'Instance name for built-in providers whose client-credentials token URL is instance-templated; substituted into the fixed-host registry template server-side. The token URL is never caller-supplied.',
        ),
        'cc_token_url?': type('string').describe(
          'Bring-your-own token endpoint override. Only honored together with cc_client_id/cc_client_secret and mutually exclusive with cc_instance; rejected on the shared-instance path.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/oauth/refresh_token/:id',
    describeRoute({
      summary: 'refresh token',
      operationId: 'refreshToken',
      tags: ['oauth'],
      responses: {
        '200': {
          description: 'token refreshed',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', type({ path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/oauth/disconnect/:id',
    describeRoute({
      summary: 'disconnect account',
      operationId: 'disconnectAccount',
      tags: ['oauth'],
      responses: {
        '200': {
          description: 'disconnected client',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/oauth/disconnect_slack',
    describeRoute({
      summary: 'disconnect slack',
      operationId: 'disconnectSlack',
      tags: ['oauth'],
      responses: {
        '200': {
          description: 'disconnected slack',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/oauth/disconnect_teams',
    describeRoute({
      summary: 'disconnect teams',
      operationId: 'disconnectTeams',
      tags: ['oauth'],
      responses: {
        '200': {
          description: 'disconnected teams',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/resources/create',
    describeRoute({
      summary: 'create resource',
      operationId: 'createResource',
      tags: ['resource'],
      responses: {
        '201': {
          description: 'resource created',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'update_if_exists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'skip_ci_tests?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', CreateResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/resources/delete/:path',
    describeRoute({
      summary: 'delete resource',
      operationId: 'deleteResource',
      tags: ['resource'],
      responses: {
        '200': {
          description: 'resource deleted',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/resources/delete_bulk',
    describeRoute({
      summary: 'delete resources in bulk',
      operationId: 'deleteResourcesBulk',
      tags: ['resource'],
      responses: {
        '200': {
          description: 'deleted paths',
          content: { 'application/json': { schema: resolver(type('string[]')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ paths: 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/resources/update/:path',
    describeRoute({
      summary: 'update resource',
      operationId: 'updateResource',
      tags: ['resource'],
      responses: {
        '200': {
          description: 'resource updated',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'skip_ci_tests?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', EditResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/resources/update_value/:path',
    describeRoute({
      summary: 'update resource value',
      operationId: 'updateResourceValue',
      tags: ['resource'],
      responses: {
        '200': {
          description: 'resource value updated',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator('json', type({ 'value?': 'unknown' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/history/p/:path',
    describeRoute({
      summary: 'get resource version history',
      operationId: 'getResourceHistory',
      tags: ['resource'],
      responses: {
        '200': {
          description: 'resource version history',
          content: {
            'application/json': {
              schema: resolver(
                type({ versions: type(ResourceVersionSchema).array(), versioned: 'boolean' }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/resources/history/p/:path',
    describeRoute({
      summary: "clear a resource's past versions, keeping only the current value",
      operationId: 'clearResourceHistory',
      tags: ['resource'],
      responses: {
        '200': {
          description: 'history cleared',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/history/v/:id',
    describeRoute({
      summary: 'get a single resource version, with its value',
      operationId: 'getResourceVersion',
      tags: ['resource'],
      responses: {
        '200': {
          description: 'resource version',
          content: {
            'application/json': {
              schema: resolver(
                type(ResourceVersionSchema).and(
                  type({ 'value?': 'unknown', missing_references: 'string[]' }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/resources/history/restore/v/:id',
    describeRoute({
      summary: 'restore a resource to a previous version',
      operationId: 'restoreResourceVersion',
      tags: ['resource'],
      responses: {
        '200': {
          description: 'resource restored',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/get/:path',
    describeRoute({
      summary: 'get resource',
      operationId: 'getResource',
      tags: ['resource'],
      responses: {
        '200': {
          description: 'resource',
          content: {
            'application/json': {
              schema: resolver(type(ListableResourceSchema).and(UserDraftOverlaySchema)),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'get_draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/get_value_interpolated/:path',
    describeRoute({
      summary: 'get resource interpolated (variables and resources are fully unrolled)',
      operationId: 'getResourceValueInterpolated',
      tags: ['resource'],
      responses: {
        '200': { description: 'resource value', content: { 'application/json': { schema: {} } } },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'job_id?': 'string.uuid',
        'allow_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/get_value/:path',
    describeRoute({
      summary: 'get resource value',
      operationId: 'getResourceValue',
      tags: ['resource'],
      responses: {
        '200': { description: 'resource value', content: { 'application/json': { schema: {} } } },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/git_commit_hash/:path',
    describeRoute({
      summary: 'get git repository latest commit hash',
      operationId: 'getGitCommitHash',
      tags: ['resource'],
      responses: {
        '200': {
          description: 'git commit hash',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  commit_hash: type('string').describe('Latest commit hash from git ls-remote'),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator('query', type({ 'git_ssh_identity?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/exists/:path',
    describeRoute({
      summary: 'does resource exists',
      operationId: 'existsResource',
      tags: ['resource'],
      responses: {
        '200': {
          description: 'does resource exists',
          content: { 'application/json': { schema: resolver(type('boolean')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/list',
    describeRoute({
      summary: 'list resources',
      operationId: 'listResource',
      tags: ['resource'],
      responses: {
        '200': {
          description: 'resource list',
          content: {
            'application/json': { schema: resolver(type(ListableResourceSchema).array()) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'resource_type?': 'string',
        'resource_type_exclude?': 'string',
        'path_start?': 'string',
        'path?': 'string',
        'description?': 'string',
        'value?': 'string',
        'broad_filter?': 'string',
        'label?': 'string',
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'starred_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/list_search',
    describeRoute({
      summary: 'list resources for search',
      operationId: 'listSearchResource',
      tags: ['resource'],
      responses: {
        '200': {
          description: 'resource list',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    path: 'string',
                    value: type('string').describe(
                      'pretty-printed JSON rendering of the resource value, capped at 4000 characters — a search preview, not the value itself (use get_value for that)',
                    ),
                    truncated: type('boolean').describe('whether value was cut short by that cap'),
                  }),
                ).array(),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/resources/mcp_tools/:path',
    describeRoute({
      summary: 'get MCP tools from resource',
      operationId: 'getMcpTools',
      tags: ['resource'],
      responses: {
        '200': {
          description: 'list of MCP tools',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    name: 'string',
                    'description?': 'string',
                    inputSchema: type({}),
                    'annotations?': type({
                      'title?': 'string',
                      'readOnlyHint?': 'boolean',
                      'destructiveHint?': 'boolean',
                      'idempotentHint?': 'boolean',
                      'openWorldHint?': 'boolean',
                    }),
                  }),
                ).array(),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/resources/mcp_call_tool/:path',
    describeRoute({
      summary: 'call a tool on the MCP server described by the resource',
      operationId: 'callMcpTool',
      tags: ['resource'],
      responses: {
        '200': {
          description:
            'the MCP tool result, forwarded verbatim. A tool that ran but failed\nreturns 200 with isError true.\n',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'content?': type(type({})).array(),
                  'structuredContent?': type({}),
                  'isError?': 'boolean',
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'json',
      type({
        tool: 'string',
        'arguments?': type({}),
        'read_only?': type('boolean').describe(
          "set when the caller ran the tool without asking the user to\nconfirm it; the call is refused unless the server's live\nlisting marks the tool read-only\n",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/list_names/:name',
    describeRoute({
      summary: 'list resource names',
      operationId: 'listResourceNames',
      tags: ['resource'],
      responses: {
        '200': {
          description: 'resource list names',
          content: {
            'application/json': {
              schema: resolver(type(type({ name: 'string', path: 'string' })).array()),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/resources/type/create',
    describeRoute({
      summary: 'create resource_type',
      operationId: 'createResourceType',
      tags: ['resource'],
      responses: {
        '201': {
          description: 'resource_type created',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', ResourceTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/file_resource_type_to_file_ext_map',
    describeRoute({
      summary: 'get map from resource type to format extension',
      operationId: 'fileResourceTypeToFileExtMap',
      tags: ['resource'],
      responses: {
        '200': {
          description: 'map from resource type to file resource info',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  '[string]': type({
                    'format_extension?': 'string | null',
                    'is_fileset?': 'boolean',
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/resources/type/delete/:path',
    describeRoute({
      summary: 'delete resource_type',
      operationId: 'deleteResourceType',
      tags: ['resource'],
      responses: {
        '200': {
          description: 'resource_type deleted',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/resources/type/update/:path',
    describeRoute({
      summary: 'update resource_type',
      operationId: 'updateResourceType',
      tags: ['resource'],
      responses: {
        '200': {
          description: 'resource_type updated',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator('json', EditResourceTypeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/type/get/:path',
    describeRoute({
      summary: 'get resource_type',
      operationId: 'getResourceType',
      tags: ['resource'],
      responses: {
        '200': {
          description: 'resource_type deleted',
          content: { 'application/json': { schema: resolver(ResourceTypeSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/type/exists/:path',
    describeRoute({
      summary: 'does resource_type exists',
      operationId: 'existsResourceType',
      tags: ['resource'],
      responses: {
        '200': {
          description: 'does resource_type exist',
          content: { 'application/json': { schema: resolver(type('boolean')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/type/list',
    describeRoute({
      summary: 'list resource_types',
      operationId: 'listResourceType',
      tags: ['resource'],
      responses: {
        '200': {
          description: 'resource_type list',
          content: { 'application/json': { schema: resolver(type(ResourceTypeSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/type/listnames',
    describeRoute({
      summary: 'list resource_types names',
      operationId: 'listResourceTypeNames',
      tags: ['resource'],
      responses: {
        '200': {
          description: 'resource_type list',
          content: { 'application/json': { schema: resolver(type('string[]')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/type/resource_counts',
    describeRoute({
      summary: "count the workspace's resources per resource type",
      operationId: 'listResourceCountsByType',
      tags: ['resource'],
      responses: {
        '200': {
          description: 'resource count per resource_type',
          content: {
            'application/json': {
              schema: resolver(
                type(type({ resource_type: 'string', count: 'number.integer' })).array(),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/resources/type/hub/info',
    describeRoute({
      summary: 'list what the hub knows about its resource types',
      operationId: 'listHubResourceTypeInfo',
      tags: ['resource'],
      responses: {
        '200': {
          description:
            'each hub resource type with its integration and pick count, empty if the hub answers neither read',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    name: 'string',
                    app: type('string').describe(
                      'the integration the resource type belongs to, which is not always its own name',
                    ),
                    picks: 'number.integer',
                  }),
                ).array(),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/resources/type/hub/pick/:name',
    describeRoute({
      summary: 'record a hub resource type pick',
      operationId: 'pickHubResourceType',
      tags: ['resource'],
      responses: {
        '200': {
          description: 'whether the hub recorded the pick',
          content: { 'application/json': { schema: resolver(type({ success: 'boolean' })) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/npm_proxy/config',
    describeRoute({
      summary: 'get npm proxy configuration',
      operationId: 'getNpmProxyConfig',
      tags: ['npm_proxy'],
      responses: {
        '200': {
          description: 'npm proxy configuration',
          content: {
            'application/json': { schema: resolver(type({ registry_configured: 'boolean' })) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/npm_proxy/metadata/:package',
    describeRoute({
      summary: 'get npm package metadata from private registry',
      operationId: 'getNpmPackageMetadata',
      tags: ['npm_proxy'],
      responses: {
        '200': {
          description: 'package metadata',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'tags?': type({ '[string]': 'string' }), 'versions?': 'string[]' }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', package: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/npm_proxy/resolve/:package',
    describeRoute({
      summary: 'resolve npm package version from private registry',
      operationId: 'resolveNpmPackageVersion',
      tags: ['npm_proxy'],
      responses: {
        '200': {
          description: 'resolved version',
          content: {
            'application/json': { schema: resolver(type({ 'version?': 'string | null' })) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', package: 'string' })),
    validator('query', type({ 'tag?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/npm_proxy/filetree/:package/:version',
    describeRoute({
      summary: 'get npm package file tree from private registry',
      operationId: 'getNpmPackageFiletree',
      tags: ['npm_proxy'],
      responses: {
        '200': {
          description: 'package file tree',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'default?': 'string', 'files?': type(type({ 'name?': 'string' })).array() }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', package: 'string', version: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/npm_proxy/file/:package/:version/:filepath',
    describeRoute({
      summary: 'get specific file from npm package in private registry',
      operationId: 'getNpmPackageFile',
      tags: ['npm_proxy'],
      responses: {
        '200': {
          description: 'file content',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({ workspace: 'string', package: 'string', version: 'string', filepath: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/npm_proxy/tarball/:package/:version',
    describeRoute({
      summary: 'get npm package tarball from private registry',
      operationId: 'getNpmPackageTarball',
      tags: ['npm_proxy'],
      responses: {
        '200': {
          description: 'package tarball',
          content: { 'application/octet-stream': { schema: resolver(type('File')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', package: 'string', version: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/embeddings/query_resource_types',
    describeRoute({
      summary: 'query resource types by similarity',
      operationId: 'queryResourceTypes',
      tags: ['resource'],
      responses: {
        '200': {
          description: 'resource type details',
          content: {
            'application/json': {
              schema: resolver(
                type(type({ name: 'string', score: 'number', 'schema?': 'unknown' })).array(),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        text: 'string',
        'limit?': type('string').pipe((data, ctx) => {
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
    '/w/:workspace/scripts/list_search',
    describeRoute({
      summary: 'list scripts for search',
      operationId: 'listSearchScript',
      tags: ['script'],
      responses: {
        '200': {
          description: 'script list',
          content: {
            'application/json': {
              schema: resolver(type(type({ path: 'string', content: 'string' })).array()),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/list',
    describeRoute({
      summary: 'list all scripts',
      operationId: 'listScripts',
      tags: ['script'],
      responses: {
        '200': {
          description: 'All scripts',
          content: { 'application/json': { schema: resolver(type(ListableScriptSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'order_desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'created_by?': 'string',
        'path_start?': 'string',
        'path_exact?': 'string',
        'first_parent_hash?': 'string',
        'last_parent_hash?': 'string',
        'parent_hash?': 'string',
        'show_archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_without_main?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'is_template?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'kinds?': 'string',
        'starred_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'with_deployment_msg?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'languages?': 'string',
        'without_description?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'dedicated_worker?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'label?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/list_paths',
    describeRoute({
      summary: 'list all scripts paths',
      operationId: 'listScriptPaths',
      tags: ['script'],
      responses: {
        '200': {
          description: 'list of script paths',
          content: { 'text/plain': { schema: resolver(type('string[]')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/drafts/list',
    describeRoute({
      summary: 'list every draft the current user has in this workspace, across all kinds',
      operationId: 'listDrafts',
      tags: ['draft'],
      responses: {
        '200': {
          description: "the user's drafts",
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    kind: UserDraftItemKindSchema,
                    path: 'string',
                    'summary?': type('string').describe(
                      "Best-effort, read from the draft JSON's `summary` field when the editor shape carries one, or its `description` for an agent's draft.",
                    ),
                    'draft_path?': type('string').describe(
                      "User-typed friendly path from the draft JSON's `draft_path`, when set and different from the storage path (e.g. a never-deployed item parked at `u/{user}/draft_{uuid}`).",
                    ),
                    'resource_type?': type('string').describe(
                      "A `resource` draft's type, the deployed row's when there is one, else the one the draft names. `ai_agent` marks an agent's draft.",
                    ),
                    draft_only: type('boolean').describe(
                      'No deployed counterpart exists at this path — the draft is the whole item.',
                    ),
                    legacy_draft: type('boolean').describe(
                      'The listed draft is a legacy workspace-level row (email NULL) predating the per-user drafts migration. Only true when no per-user draft exists at this path.',
                    ),
                    created_at: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    can_write: type('boolean').describe(
                      'Whether the current user may deploy/discard this draft (same check the deploy/discard endpoints enforce).',
                    ),
                    mine: type('boolean').describe(
                      "The row belongs to the current user (own draft or the legacy no-owner row) and is therefore actionable. Always true in the default listing; with `all_users=true`, other users' rows are false (view-only).",
                    ),
                    'unchanged_from_parent?': type('boolean').describe(
                      "Only present when `compare_to_workspace` was passed. True when this draft is identical to the parent's draft at the same path/kind/owner (cloned in on fork and never edited here).",
                    ),
                    'draft_users?': type(type({ 'username?': 'string | null' }))
                      .array()
                      .describe(
                        "Draft authors at this (path, kind) — the legacy NULL-email row surfaced as a null username.\nPopulated only for the shared full-page-editor kinds (script/flow/app/raw_app); omitted for\ndrawer kinds, which keep their drafts private. Feeds the Draft badge's owner-avatar circles.\n",
                      ),
                  }),
                ).array(),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'all_users?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'compare_to_workspace?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/drafts/get/:kind/:path',
    describeRoute({
      summary:
        "fetch a single draft's content by workspace username (or the legacy workspace-level row)",
      operationId: 'getDraftForUser',
      tags: ['draft'],
      responses: {
        '200': {
          description: 'draft content',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  value: 'unknown',
                  created_at: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                }),
              ),
            },
          },
        },
        '404': { description: 'no draft for that owner at that path' },
      },
    }),
    validator(
      'param',
      type({ workspace: 'string', kind: UserDraftItemKindSchema, path: 'string' }),
    ),
    validator('query', type({ 'username?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/drafts/get_own/:kind/:path',
    describeRoute({
      summary: "fetch the current user's own draft content at a path (any kind)",
      operationId: 'getOwnDraft',
      tags: ['draft'],
      responses: {
        '200': {
          description: "the user's draft content, or null when none exists",
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    value: 'unknown',
                    created_at: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  }),
                ).or('null'),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({ workspace: 'string', kind: UserDraftItemKindSchema, path: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/drafts/update/:kind/:path',
    describeRoute({
      summary: "upsert (or clear) the current user's draft at a path",
      operationId: 'updateDraft',
      tags: ['draft'],
      responses: {
        '200': {
          description: 'save result',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  status: "'saved' | 'conflict'",
                  current_timestamp: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                  'path?': type('string').describe(
                    '`saved` only, upsert or delete: where the write landed. Differs from the URL path when the item had moved away from it; the editor follows it there. Absent when a delete found nothing to remove and the caller cannot read the path it moved to.',
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({ workspace: 'string', kind: UserDraftItemKindSchema, path: 'string' }),
    ),
    validator(
      'json',
      type({
        'value?': type('unknown | null').describe(
          'Draft content to save. `null` (or omitted) signals a delete — the row is removed under the same conflict rules.',
        ),
        'last_sync?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          "Server timestamp of the client's last known sync for this draft. Omit on first save.",
        ),
        'force?': type('boolean').describe(
          'Skip the conflict check and overwrite the server copy.',
        ),
        'legacy?': type('boolean').describe(
          "Delete-only. Target the legacy workspace-level row (email NULL) instead of the current user's row. Used to discard a legacy draft from the review page.",
        ),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          "Upsert-only override for the stored creation timestamp. Normal saves omit it (stamped server-side); the localStorage→DB migration passes the draft's original write time so migrated drafts keep their age.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/drafts/delete_for_user/:kind/:path',
    describeRoute({
      summary: "delete another user's draft, or every draft at a path (admin only)",
      description:
        "Delete the draft a given user holds at a path, or, without `username`, every draft at that path (the legacy ownerless one and the caller's own included). Workspace admins / superadmins only, and only for script, flow, app and raw_app drafts. Unlike a discard of one's own draft through `drafts/update`, this returns 404 when nothing was deleted.",
      operationId: 'deleteDraftForUser',
      tags: ['draft'],
      responses: {
        '200': {
          description: 'draft(s) deleted',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': { description: 'no matching draft at that path' },
      },
    }),
    validator(
      'param',
      type({ workspace: 'string', kind: UserDraftItemKindSchema, path: 'string' }),
    ),
    validator('query', type({ 'username?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/drafts/move/:kind/:path',
    describeRoute({
      summary: "move the current user's draft-only item to another path",
      description:
        "Relocates the authed user's own draft row, along with both path keys inside its value (the typed path and the mirror the editors keep beside it). Only for draft-only items — a deployed item must be moved through its own deploy endpoint, which carries every draft with it. Restricted to script, flow, app and raw_app; any other kind is rejected with 400, because only these keep their deploy target where this endpoint rewrites it.",
      operationId: 'moveDraft',
      tags: ['draft'],
      responses: {
        '200': {
          description: 'move result',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({ workspace: 'string', kind: "'script' | 'flow' | 'app' | 'raw_app'", path: 'string' }),
    ),
    validator(
      'json',
      type({
        new_path: 'string',
        'summary?': type('string').describe("Also restate the draft's summary."),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/drafts/transfer',
    describeRoute({
      summary:
        "copy the current user's drafts into another workspace of the family and/or remove them here",
      description:
        "In one transaction, copies the authed user's own drafts of `items` into `target_workspace` (another workspace of this one's family, with the same root through `parent_workspace_id`) and, with `remove_from_source`, deletes them here. Without `target_workspace` it only removes. If the user already has a draft of any item in the target, nothing is written and the items are returned in `conflicts`, unless `replace_existing` is set. A user who can only compose flows or apps in the target is held to the same rules as a direct draft save there.",
      operationId: 'transferDrafts',
      tags: ['draft'],
      responses: {
        '200': {
          description: 'transfer result',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  copied: type(DraftItemRefSchema).array(),
                  removed: type(DraftItemRefSchema).array(),
                  conflicts: type(DraftItemRefSchema).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        'target_workspace?': 'string',
        items: type(DraftItemRefSchema).array(),
        'remove_from_source?': 'boolean',
        'replace_existing?': type('boolean').describe(
          "Overwrite the user's own drafts of `items` already in the target instead of returning them as conflicts.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/drafts/migrate_legacy/:kind/:path',
    describeRoute({
      summary: 'resolve a legacy (workspace-level) draft (admin only)',
      description:
        'Delete a legacy draft (email NULL) or assign it to the authed admin as a per-user draft. Workspace admins / superadmins only.',
      operationId: 'migrateLegacyDraft',
      tags: ['draft'],
      responses: {
        '200': {
          description: 'migration result',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({ workspace: 'string', kind: UserDraftItemKindSchema, path: 'string' }),
    ),
    validator(
      'json',
      type({
        action: type("'delete' | 'assign_to_self'").describe(
          'delete the legacy draft, or take ownership of it.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/create',
    describeRoute({
      summary: 'create script',
      description:
        "Creates a new script at a path that does not already hold one.\nSupplying `parent_hash` instead deploys a new version of the script that hash names, and a `path` differing from that version's moves the script there. `POST /w/{workspace}/scripts/update/{path}` does the same, naming the superseded version in its URL.\n",
      operationId: 'createScript',
      tags: ['script'],
      responses: {
        '201': {
          description: 'script created',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'skip_ci_tests?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', NewScriptSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/update/:path',
    describeRoute({
      summary: 'update script',
      description:
        "Deploys a new version of the script at `path`, which must already hold one.\nThe body's `path` is the destination: the same path leaves the script where it\nis, a different one moves it there and archives the old path.\n",
      operationId: 'updateScript',
      tags: ['script'],
      responses: {
        '201': {
          description: 'new script version created',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'skip_ci_tests?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', NewScriptSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/toggle_workspace_error_handler/p/:path',
    describeRoute({
      summary: 'Toggle ON and OFF the workspace error handler for a given script',
      operationId: 'toggleWorkspaceErrorHandlerForScript',
      tags: ['script'],
      responses: {
        '200': {
          description: 'error handler toggled',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator('json', type({ 'muted?': 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workers/custom_tags',
    describeRoute({
      summary: 'get custom tags available for this workspace',
      operationId: 'getCustomTagsForWorkspace',
      tags: ['worker'],
      responses: {
        '200': {
          description: 'list of custom tags for workspace',
          content: { 'application/json': { schema: resolver(type('string[]')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspace_dependencies/create',
    describeRoute({
      summary: 'create workspace dependencies',
      operationId: 'createWorkspaceDependencies',
      tags: ['workspace_dependencies'],
      responses: {
        '201': {
          description: 'workspace dependencies created',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '400': { description: "the body's workspace_id does not match the workspace in the path" },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', NewWorkspaceDependenciesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspace_dependencies/archive/:language',
    describeRoute({
      summary: 'archive workspace dependencies (require admin)',
      operationId: 'archiveWorkspaceDependencies',
      tags: ['workspace_dependencies'],
      responses: {
        '200': { description: 'result', content: { 'application/json': { schema: {} } } },
      },
    }),
    validator('param', type({ workspace: 'string', language: ScriptLangSchema })),
    validator('query', type({ 'name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/workspace_dependencies/delete/:language',
    describeRoute({
      summary: 'delete workspace dependencies (require admin)',
      operationId: 'deleteWorkspaceDependencies',
      tags: ['workspace_dependencies'],
      responses: {
        '200': { description: 'result', content: { 'application/json': { schema: {} } } },
      },
    }),
    validator('param', type({ workspace: 'string', language: ScriptLangSchema })),
    validator('query', type({ 'name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspace_dependencies/list',
    describeRoute({
      summary: 'list all workspace dependencies',
      operationId: 'listWorkspaceDependencies',
      tags: ['workspace_dependencies'],
      responses: {
        '200': {
          description: 'All workspace dependencies',
          content: {
            'application/json': { schema: resolver(type(WorkspaceDependenciesSchema).array()) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/workspace_dependencies/get_latest/:language',
    describeRoute({
      summary: 'get latest workspace dependencies by language and name',
      operationId: 'getLatestWorkspaceDependencies',
      tags: ['workspace_dependencies'],
      responses: {
        '200': {
          description: 'Latest workspace dependencies',
          content: { 'application/json': { schema: resolver(WorkspaceDependenciesSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', language: ScriptLangSchema })),
    validator('query', type({ 'name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/archive/p/:path',
    describeRoute({
      summary: 'archive script by path',
      operationId: 'archiveScriptByPath',
      tags: ['script'],
      responses: {
        '200': {
          description: 'script archived',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/archive/h/:hash',
    describeRoute({
      summary: 'archive script by hash',
      operationId: 'archiveScriptByHash',
      tags: ['script'],
      responses: {
        '200': {
          description: 'script details',
          content: { 'application/json': { schema: resolver(ScriptSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', hash: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/delete/h/:hash',
    describeRoute({
      summary: 'delete script by hash (erase content but keep hash, require admin)',
      operationId: 'deleteScriptByHash',
      tags: ['script'],
      responses: {
        '200': {
          description: 'script details',
          content: { 'application/json': { schema: resolver(ScriptSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', hash: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/delete/p/:path',
    describeRoute({
      summary: 'delete script at a given path (require admin)',
      operationId: 'deleteScriptByPath',
      tags: ['script'],
      responses: {
        '200': {
          description: 'script path',
          content: { 'application/json': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'keep_captures?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/scripts/delete_bulk',
    describeRoute({
      summary: 'delete scripts in bulk',
      operationId: 'deleteScriptsBulk',
      tags: ['script'],
      responses: {
        '200': {
          description: 'deleted paths',
          content: { 'application/json': { schema: resolver(type('string[]')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ paths: 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/get/p/:path',
    describeRoute({
      summary: 'get script by path',
      operationId: 'getScriptByPath',
      tags: ['script'],
      responses: {
        '200': {
          description: 'script details',
          content: {
            'application/json': {
              schema: resolver(type(ScriptSchema).and(UserDraftOverlaySchema)),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'with_starred_info?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'get_draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/get_triggers_count/:path',
    describeRoute({
      summary: 'get triggers count of script',
      operationId: 'getTriggersCountOfScript',
      tags: ['script'],
      responses: {
        '200': {
          description: 'triggers count',
          content: { 'application/json': { schema: resolver(TriggersCountSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/list_tokens/:path',
    describeRoute({
      summary: 'get tokens with script scope',
      operationId: 'listTokensOfScript',
      tags: ['script'],
      responses: {
        '200': {
          description: 'tokens list',
          content: { 'application/json': { schema: resolver(type(TruncatedTokenSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/history/p/:path',
    describeRoute({
      summary: 'get history of a script by path',
      operationId: 'getScriptHistoryByPath',
      tags: ['script'],
      responses: {
        '200': {
          description: 'script history',
          content: { 'application/json': { schema: resolver(type(ScriptHistorySchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/list_paths_from_workspace_runnable/:path',
    describeRoute({
      summary: 'list script paths using provided script as a relative import',
      operationId: 'listScriptPathsFromWorkspaceRunnable',
      tags: ['script'],
      responses: {
        '200': {
          description: 'list of script paths',
          content: { 'application/json': { schema: resolver(type('string[]')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/get_latest_version/:path',
    describeRoute({
      summary: "get scripts's latest version (hash)",
      operationId: 'getScriptLatestVersion',
      tags: ['script'],
      responses: {
        '200': {
          description: 'Script version/hash',
          content: { 'application/json': { schema: resolver(ScriptHistorySchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/history_update/h/:hash/p/:path',
    describeRoute({
      summary: 'update history of a script',
      operationId: 'updateScriptHistory',
      tags: ['script'],
      responses: {
        '200': {
          description: 'success',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', hash: 'string', path: 'string' })),
    validator('json', type({ 'deployment_msg?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/list_dedicated_with_deps',
    describeRoute({
      summary: 'list dedicated worker scripts with workspace dependency annotations',
      operationId: 'listDedicatedWithDeps',
      tags: ['script'],
      responses: {
        '200': {
          description: 'list of dedicated scripts with their workspace dependency names',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    path: 'string',
                    language: type.enumerated(
                      'python3',
                      'deno',
                      'go',
                      'bash',
                      'powershell',
                      'postgresql',
                      'mysql',
                      'bigquery',
                      'snowflake',
                      'mssql',
                      'graphql',
                      'nativets',
                      'bun',
                      'bunnative',
                      'php',
                      'rust',
                      'ansible',
                      'csharp',
                      'oracledb',
                      'duckdb',
                      'java',
                      'ruby',
                    ),
                    workspace_dep_names: 'string[]',
                  }),
                ).array(),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/raw/p/:path',
    describeRoute({
      summary: 'raw script by path',
      operationId: 'rawScriptByPath',
      tags: ['script'],
      responses: {
        '200': {
          description: 'script content',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/exists/p/:path',
    describeRoute({
      summary: 'exists script by path',
      operationId: 'existsScriptByPath',
      tags: ['script'],
      responses: {
        '200': {
          description: 'does it exists',
          content: { 'application/json': { schema: resolver(type('boolean')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/get/h/:hash',
    describeRoute({
      summary: 'get script by hash',
      operationId: 'getScriptByHash',
      tags: ['script'],
      responses: {
        '200': {
          description: 'script details',
          content: { 'application/json': { schema: resolver(ScriptSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', hash: 'string' })),
    validator(
      'query',
      type({
        'with_starred_info?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'authed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/raw/h/:path',
    describeRoute({
      summary: 'raw script by hash',
      operationId: 'rawScriptByHash',
      tags: ['script'],
      responses: {
        '200': {
          description: 'script content',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/deployment_status/h/:hash',
    describeRoute({
      summary: 'get script deployment status',
      operationId: 'getScriptDeploymentStatus',
      tags: ['script'],
      responses: {
        '200': {
          description: 'script details',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'lock?': 'string', 'lock_error_logs?': 'string', 'job_id?': 'string.uuid' }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', hash: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/scripts/ci_test_results/:kind/:path',
    describeRoute({
      summary: 'get CI test results for a script, flow, or resource',
      operationId: 'getCiTestResults',
      tags: ['script'],
      responses: {
        '200': {
          description: 'CI test results',
          content: { 'application/json': { schema: resolver(type(CiTestResultSchema).array()) } },
        },
      },
    }),
    validator(
      'param',
      type({ workspace: 'string', kind: "'script' | 'flow' | 'resource'", path: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/ci_test_results_batch',
    describeRoute({
      summary: 'get CI test results for multiple items',
      operationId: 'getCiTestResultsBatch',
      tags: ['script'],
      responses: {
        '200': {
          description: 'CI test results by item key',
          content: {
            'application/json': {
              schema: resolver(type({ '[string]': type(CiTestResultSchema).array() })),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        items: type(type({ path: 'string', kind: "'script' | 'flow' | 'resource'" })).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/trigger_ci_tests_batch',
    describeRoute({
      summary: 'queue the CI tests of a batch of deploys',
      description:
        'Queues the CI tests of items deployed with `skip_ci_tests`, plus those of the scripts\nimporting them, once nothing those tests read (the tested items, the test scripts and\ntheir imports) still has a dependency job queued or running. While one does, nothing is\nqueued and `pending` lists those paths: call again later, or pass `ignore_pending` to\nqueue them anyway. The tests run as the caller, who must be able to deploy each item.\n',
      operationId: 'triggerCiTestsBatch',
      tags: ['script'],
      responses: {
        '200': {
          description: 'the paths still pending, and the CI test jobs queued',
          content: {
            'application/json': {
              schema: resolver(type({ pending: 'string[]', job_ids: 'string.uuid[]' })),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        items: type(type({ path: 'string', kind: "'script' | 'flow' | 'resource'" })).array(),
        'ignore_pending?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/check_schema_contracts',
    describeRoute({
      summary: "check a script's asset references against captured producer schemas",
      description:
        "Save-time schema-contract check for data pipelines: validates the given\nscript content's asset references (body column reads, `// column` lineage,\n`// data_test relationships`) against the latest captured producer schemas\nand returns warnings. Warnings never block a save/deploy; an asset whose\nproducer declares `on_schema_change=ignore` is suppressed to a single\ninformational entry.\n",
      operationId: 'checkSchemaContracts',
      tags: ['script'],
      responses: {
        '200': {
          description: 'contract warnings (empty when all references match)',
          content: {
            'application/json': {
              schema: resolver(type({ warnings: type(ContractWarningSchema).array() })),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        language: ScriptLangSchema,
        content: 'string',
        'path?': type('string').describe(
          "The script's path. A `// materialize` that names no table writes the\ntable named after the script, so without it such a target is not checked.\n",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/raw_temp/store',
    describeRoute({
      summary: 'store raw script content temporarily for CLI lock generation',
      operationId: 'storeRawScriptTemp',
      tags: ['script'],
      responses: {
        '200': {
          description: 'hash of stored content',
          content: { 'application/json': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type('string')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/scripts/raw_temp/diff',
    describeRoute({
      summary: 'diff local script hashes against deployed versions',
      operationId: 'diffRawScriptsWithDeployed',
      tags: ['script'],
      responses: {
        '200': {
          description: 'list of paths that differ from deployed versions',
          content: { 'application/json': { schema: resolver(type('string[]')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        scripts: type({ '[string]': 'string' }).describe(
          'map of script path to SHA256 content hash',
        ),
        'workspace_deps?': type(
          type({
            path: type('string').describe('CLI path (e.g. dependencies/package.json)'),
            language: ScriptLangSchema,
            'name?': type('string').describe('named workspace dependency (null for default)'),
            hash: type('string').describe('SHA256 content hash'),
          }),
        )
          .array()
          .describe('workspace dependencies to diff'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/list_selected_job_groups',
    describeRoute({
      summary: 'list selected jobs script/flow schemas grouped by (kind, path)',
      operationId: 'listSelectedJobGroups',
      tags: ['job'],
      responses: {
        '200': {
          description: 'result',
          content: {
            'text/plain': {
              schema: resolver(
                type(
                  type({
                    kind: "'script' | 'flow'",
                    script_path: 'string',
                    latest_schema: type({}),
                    schemas: type(
                      type({ schema: type({}), script_hash: 'string', job_ids: 'string[]' }),
                    ).array(),
                  }),
                ).array(),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type('string.uuid[]')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/p/:path',
    describeRoute({
      summary: 'run script by path',
      operationId: 'runScriptByPath',
      tags: ['job'],
      responses: {
        '201': {
          description: 'job created',
          content: { 'text/plain': { schema: resolver(type('string.uuid')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'scheduled_for?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'scheduled_in_secs?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'skip_preprocessor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'parent_job?': 'string.uuid',
        'tag?': 'string',
        'cache_ttl?': 'string',
        'job_id?': 'string.uuid',
        'retry?': 'string',
        'invisible_to_owner?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    validator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/run_wait_result/p/:path',
    describeRoute({
      summary: 'run script by path with get',
      operationId: 'runWaitResultScriptByPathGet',
      tags: ['job'],
      responses: {
        '200': { description: 'job result', content: { 'application/json': { schema: {} } } },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'parent_job?': 'string.uuid',
        'tag?': 'string',
        'cache_ttl?': 'string',
        'job_id?': 'string.uuid',
        'include_header?': 'string',
        'queue_limit?': 'string',
        'payload?': 'string',
        'skip_preprocessor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_wait_result/p/:path',
    describeRoute({
      summary: 'run script by path',
      operationId: 'runWaitResultScriptByPath',
      tags: ['job'],
      responses: {
        '200': { description: 'job result', content: { 'application/json': { schema: {} } } },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'parent_job?': 'string.uuid',
        'tag?': 'string',
        'cache_ttl?': 'string',
        'job_id?': 'string.uuid',
        'include_header?': 'string',
        'queue_limit?': 'string',
        'skip_preprocessor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_wait_result/f/:path',
    describeRoute({
      summary: 'run flow by path and wait until completion',
      operationId: 'runWaitResultFlowByPath',
      tags: ['job'],
      responses: {
        '200': { description: 'job result', content: { 'application/json': { schema: {} } } },
        '409': {
          description:
            'Another run with this `memory_id` is still running (for a chat-enabled flow, the conversation is still answering a message). The body is JSON: `{ "error": string, "running_turn": { "job_id", "user_seq"? } }`, `user_seq` for a chat conversation. Pass `take_over=true` to stop it instead.',
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'include_header?': 'string',
        'queue_limit?': 'string',
        'job_id?': 'string.uuid',
        'skip_preprocessor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'memory_id?': 'string',
        'take_over?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/run_wait_result/fv/:version',
    describeRoute({
      summary: 'run flow by version with GET and wait until completion',
      operationId: 'runWaitResultFlowByVersionGet',
      tags: ['job'],
      responses: {
        '200': { description: 'job result', content: { 'application/json': { schema: {} } } },
        '409': {
          description:
            'Another run with this `memory_id` is still running (for a chat-enabled flow, the conversation is still answering a message). The body is JSON: `{ "error": string, "running_turn": { "job_id", "user_seq"? } }`, `user_seq` for a chat conversation. Pass `take_over=true` to stop it instead.',
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        version: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        'include_header?': 'string',
        'queue_limit?': 'string',
        'payload?': 'string',
        'job_id?': 'string.uuid',
        'skip_preprocessor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'memory_id?': 'string',
        'take_over?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_wait_result/fv/:version',
    describeRoute({
      summary: 'run flow by version and wait until completion',
      operationId: 'runWaitResultFlowByVersion',
      tags: ['job'],
      responses: {
        '200': { description: 'job result', content: { 'application/json': { schema: {} } } },
        '409': {
          description:
            'Another run with this `memory_id` is still running (for a chat-enabled flow, the conversation is still answering a message). The body is JSON: `{ "error": string, "running_turn": { "job_id", "user_seq"? } }`, `user_seq` for a chat conversation. Pass `take_over=true` to stop it instead.',
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        version: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        'include_header?': 'string',
        'queue_limit?': 'string',
        'job_id?': 'string.uuid',
        'skip_preprocessor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'memory_id?': 'string',
        'take_over?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/run_and_stream/f/:path',
    describeRoute({
      summary: 'run flow by path with GET and stream updates via SSE',
      operationId: 'runAndStreamFlowByPathGet',
      tags: ['job'],
      responses: {
        '200': {
          description: 'server-sent events stream of job updates',
          content: { 'text/event-stream': { schema: resolver(type('string')) } },
        },
        '409': {
          description:
            'Another run with this `memory_id` is still running (for a chat-enabled flow, the conversation is still answering a message). The body is JSON: `{ "error": string, "running_turn": { "job_id", "user_seq"? } }`, `user_seq` for a chat conversation. Pass `take_over=true` to stop it instead.',
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'include_header?': 'string',
        'queue_limit?': 'string',
        'payload?': 'string',
        'job_id?': 'string.uuid',
        'skip_preprocessor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'memory_id?': 'string',
        'take_over?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'poll_delay_ms?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_and_stream/f/:path',
    describeRoute({
      summary: 'run flow by path and stream updates via SSE',
      operationId: 'runAndStreamFlowByPath',
      tags: ['job'],
      responses: {
        '200': {
          description: 'server-sent events stream of job updates',
          content: { 'text/event-stream': { schema: resolver(type('string')) } },
        },
        '409': {
          description:
            'Another run with this `memory_id` is still running (for a chat-enabled flow, the conversation is still answering a message). The body is JSON: `{ "error": string, "running_turn": { "job_id", "user_seq"? } }`, `user_seq` for a chat conversation. Pass `take_over=true` to stop it instead.',
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'include_header?': 'string',
        'queue_limit?': 'string',
        'job_id?': 'string.uuid',
        'skip_preprocessor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'memory_id?': 'string',
        'take_over?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'poll_delay_ms?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/run_and_stream/fv/:version',
    describeRoute({
      summary: 'run flow by version with GET and stream updates via SSE',
      operationId: 'runAndStreamFlowByVersionGet',
      tags: ['job'],
      responses: {
        '200': {
          description: 'server-sent events stream of job updates',
          content: { 'text/event-stream': { schema: resolver(type('string')) } },
        },
        '409': {
          description:
            'Another run with this `memory_id` is still running (for a chat-enabled flow, the conversation is still answering a message). The body is JSON: `{ "error": string, "running_turn": { "job_id", "user_seq"? } }`, `user_seq` for a chat conversation. Pass `take_over=true` to stop it instead.',
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        version: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        'include_header?': 'string',
        'queue_limit?': 'string',
        'payload?': 'string',
        'job_id?': 'string.uuid',
        'skip_preprocessor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'memory_id?': 'string',
        'take_over?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'poll_delay_ms?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_and_stream/fv/:version',
    describeRoute({
      summary: 'run flow by version and stream updates via SSE',
      operationId: 'runAndStreamFlowByVersion',
      tags: ['job'],
      responses: {
        '200': {
          description: 'server-sent events stream of job updates',
          content: { 'text/event-stream': { schema: resolver(type('string')) } },
        },
        '409': {
          description:
            'Another run with this `memory_id` is still running (for a chat-enabled flow, the conversation is still answering a message). The body is JSON: `{ "error": string, "running_turn": { "job_id", "user_seq"? } }`, `user_seq` for a chat conversation. Pass `take_over=true` to stop it instead.',
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        version: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        'include_header?': 'string',
        'queue_limit?': 'string',
        'job_id?': 'string.uuid',
        'skip_preprocessor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'memory_id?': 'string',
        'take_over?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'poll_delay_ms?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/run_and_stream/p/:path',
    describeRoute({
      summary: 'run script by path with GET and stream updates via SSE',
      operationId: 'runAndStreamScriptByPathGet',
      tags: ['job'],
      responses: {
        '200': {
          description: 'server-sent events stream of job updates',
          content: { 'text/event-stream': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'parent_job?': 'string.uuid',
        'tag?': 'string',
        'cache_ttl?': 'string',
        'job_id?': 'string.uuid',
        'include_header?': 'string',
        'queue_limit?': 'string',
        'payload?': 'string',
        'skip_preprocessor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'poll_delay_ms?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_and_stream/p/:path',
    describeRoute({
      summary: 'run script by path and stream updates via SSE',
      operationId: 'runAndStreamScriptByPath',
      tags: ['job'],
      responses: {
        '200': {
          description: 'server-sent events stream of job updates',
          content: { 'text/event-stream': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'parent_job?': 'string.uuid',
        'tag?': 'string',
        'cache_ttl?': 'string',
        'job_id?': 'string.uuid',
        'include_header?': 'string',
        'queue_limit?': 'string',
        'skip_preprocessor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'poll_delay_ms?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/run_and_stream/h/:hash',
    describeRoute({
      summary: 'run script by hash with GET and stream updates via SSE',
      operationId: 'runAndStreamScriptByHashGet',
      tags: ['job'],
      responses: {
        '200': {
          description: 'server-sent events stream of job updates',
          content: { 'text/event-stream': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', hash: 'string' })),
    validator(
      'query',
      type({
        'parent_job?': 'string.uuid',
        'tag?': 'string',
        'cache_ttl?': 'string',
        'job_id?': 'string.uuid',
        'include_header?': 'string',
        'queue_limit?': 'string',
        'payload?': 'string',
        'skip_preprocessor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'poll_delay_ms?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_and_stream/h/:hash',
    describeRoute({
      summary: 'run script by hash and stream updates via SSE',
      operationId: 'runAndStreamScriptByHash',
      tags: ['job'],
      responses: {
        '200': {
          description: 'server-sent events stream of job updates',
          content: { 'text/event-stream': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', hash: 'string' })),
    validator(
      'query',
      type({
        'parent_job?': 'string.uuid',
        'tag?': 'string',
        'cache_ttl?': 'string',
        'job_id?': 'string.uuid',
        'include_header?': 'string',
        'queue_limit?': 'string',
        'skip_preprocessor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'poll_delay_ms?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/result_by_id/:flow_job_id/:node_id',
    describeRoute({
      summary: 'get job result by id',
      operationId: 'resultById',
      tags: ['job'],
      responses: {
        '200': { description: 'job result', content: { 'application/json': { schema: {} } } },
      },
    }),
    validator('param', type({ workspace: 'string', flow_job_id: 'string', node_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/flow/nested_approvals/:job_id',
    describeRoute({
      summary: 'list the approvals given in runs nested under a flow run',
      description:
        "List the approval steps that runs nested under a flow run (subflows, branch and loop runs, at any depth) went past, with who approved or rejected each and when. The flow run's own approval steps are not listed: they are in its flow status. Only the runs started by a step that can hold an approval step are read: a subflow, or a loop or branch whose steps hold one.\n",
      operationId: 'listNestedApprovals',
      tags: ['job'],
      responses: {
        '200': {
          description: 'the nested approval steps, oldest first',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  approvals: type(
                    type({
                      job_id: type('string.uuid').describe('the nested run the step belongs to'),
                      subflows: type('string[]').describe(
                        "ids of the subflow steps leading to the nested run, outermost first. Step ids are unique across a flow, loop and branch steps included, so the first one (or the step itself) is a step of the flow run's own graph\n",
                      ),
                      step_id: 'string',
                      'step_summary?': 'string',
                      required_events: type('number.integer').describe(
                        'approvals the step required; fewer approvers means it timed out and the flow continued\n',
                      ),
                      approvers: type(
                        type({
                          resume_id: 'number.integer',
                          approver: 'string',
                          'approved_at?': type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                          'approved?': 'boolean',
                        }),
                      ).array(),
                    }),
                  ).array(),
                  more: type('boolean').describe(
                    "more nested runs than are read, typically a loop with an approval in every iteration: their approvals are on those runs' own pages\n",
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', job_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/flow/approval_step_detail/:job_id/:step_id',
    describeRoute({
      summary: 'get the approval detail of one step of a flow run',
      description:
        "Get the approval state of an approval (suspend) step of a flow run, by the flow run id and the step id, in a single query: where the step stands, its approval settings, the approvals received and, while it waits, whether the caller can approve. Only the run's own steps are searched: for a step inside a branch or loop, pass the id of the branch's or iteration's run.\n",
      operationId: 'getApprovalStepDetail',
      tags: ['job'],
      responses: {
        '200': {
          description: 'approval step detail',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  flow_id: 'string.uuid',
                  step_id: 'string',
                  status: type(
                    "'not_reached' | 'skipped' | 'failed' | 'waiting' | 'resumed' | 'not_resumed'",
                  ).describe(
                    "not_reached: the step's own script has not finished yet. failed: the step failed before asking for approval. waiting: the run is suspended on this step. resumed: the run moved past this step. not_resumed: the run ended while waiting (denied, timed out or cancelled).\n",
                  ),
                  'step_job?': type('string.uuid').describe(
                    'the job of the approval step, once it ran',
                  ),
                  'step_summary?': 'string',
                  required_events: type('number.integer').describe(
                    'number of approvals required to resume',
                  ),
                  'timeout?': type('number.integer').describe(
                    'seconds the run waits for approvals',
                  ),
                  'suspended_until?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('when the wait times out, while waiting'),
                  'form_schema?': type('unknown').describe('form schema for the approval step'),
                  hide_cancel: 'boolean',
                  continue_on_disapprove_timeout: 'boolean',
                  skin: "'detailed' | 'minimal'",
                  'approval_conditions?': type({
                    user_auth_required: 'boolean',
                    user_groups_required: 'string[]',
                    self_approval_disabled: 'boolean',
                  }),
                  'can_approve?': type('boolean').describe(
                    'whether the caller can approve, set only while waiting',
                  ),
                  'description?': type('unknown').describe(
                    "description returned by the approval step's script",
                  ),
                  'default_args?': type('unknown').describe(
                    "default form values returned by the approval step's script",
                  ),
                  'enums?': type('unknown').describe(
                    "form enums returned by the approval step's script",
                  ),
                  approvals: type(
                    type({
                      resume_id: 'number.integer',
                      approver: 'string',
                      'approved?': 'boolean',
                      'value?': 'unknown',
                      'created_at?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    }),
                  )
                    .array()
                    .describe(
                      'approvals received. approved and value are known only while the run is live; a finished run keeps approver names and, for approvals recorded since it was kept, created_at.\n',
                    ),
                  'error?': type('unknown').describe("the run's error, when status is not_resumed"),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', job_id: 'string.uuid', step_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/approvals/waiting',
    describeRoute({
      summary: 'list the runs waiting for an approval the caller can give',
      description:
        'Runs suspended on an approval step the caller can approve, by the same check the approval itself runs, newest first, excluding steps the caller already approved. A step that does not require login is listed only to callers who can read its run.\n',
      operationId: 'listWaitingApprovals',
      tags: ['job'],
      responses: {
        '200': {
          description: "runs waiting for the caller's approval",
          content: {
            'application/json': {
              schema: resolver(
                type({
                  approvals: type(
                    type({
                      job_id: type('string.uuid').describe(
                        'the suspended flow run, the one its approval page takes: the root run, or the branch, loop or subflow run holding the approval step\n',
                      ),
                      'flow_path?': 'string',
                      'flow_summary?': 'string',
                      'step_summary?': 'string',
                      started_by: 'string',
                      created_at: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                      approvals: type('number.integer').describe('approvals received so far'),
                      required_approvals: 'number.integer',
                    }),
                  )
                    .array()
                    .describe('the most recent of the listed runs, at most 100'),
                  total: type('number.integer').describe('how many runs are listed in all'),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/job_view_token/:id',
    describeRoute({
      summary: 'mint a read-only share token for a job',
      description:
        'Returns a stateless `{job_id}.{hmac}` token that grants an authenticated workspace member read access to this job (and its flow subtree) via a `view_token` query param or `X-View-Token` header. Only callable by a user who can already read the job.\n',
      operationId: 'getJobViewToken',
      tags: ['job'],
      responses: {
        '200': {
          description: 'the share read token',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/job_public_view_token/:id',
    describeRoute({
      summary: 'mint a public read-only share token for a job',
      description:
        'Returns a stateless `{job_id}.{hmac}` token that grants anyone holding it — including logged-out visitors, who land on the minimal public run page — read access to this job (and its flow subtree) via a `view_token` query param or `X-View-Token` header. Only callable by a user who can already read the job.\n',
      operationId: 'getJobPublicViewToken',
      tags: ['job'],
      responses: {
        '200': {
          description: 'the public share read token',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/list_paths',
    describeRoute({
      summary: 'list all flow paths',
      operationId: 'listFlowPaths',
      tags: ['flow'],
      responses: {
        '200': {
          description: 'list of flow paths',
          content: { 'text/plain': { schema: resolver(type('string[]')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/list_search',
    describeRoute({
      summary: 'list flows for search',
      operationId: 'listSearchFlow',
      tags: ['flow'],
      responses: {
        '200': {
          description: 'flow list',
          content: {
            'application/json': {
              schema: resolver(type(type({ path: 'string', value: 'unknown' })).array()),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/runnables/list',
    describeRoute({
      summary: 'list runnables (scripts, flows, apps, agents) merged, ordered and keyset-paginated',
      operationId: 'listRunnables',
      tags: ['script'],
      responses: {
        '200': {
          description: 'a page of merged, ordered runnables',
          content: {
            'application/json': {
              schema: resolver(
                type({ items: type(RunnableItemSchema).array(), 'next_cursor?': 'string' }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'order_by?': "'updated' | 'name'",
        'order_desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'kinds?': 'string',
        'show_archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_without_main?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'path_start?': 'string',
        'paths?': 'string',
        'label?': 'string',
        'search?': 'string',
        'search_any_order?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'cursor?': 'string',
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/runnables/counts',
    describeRoute({
      summary: 'count runnables per owner (folder or user space)',
      operationId: 'countRunnablesByOwner',
      tags: ['script'],
      responses: {
        '200': {
          description:
            "number of runnables per owner prefix, empty owners omitted. Excludes data-pipeline member scripts, which are listed as their folder's single pipeline entry rather than as runnables.",
          content: {
            'application/json': {
              schema: resolver(
                type({
                  counts: type({ '[string]': 'number.integer' }).describe(
                    'owner prefix (f/<folder> or u/<user>) to count',
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'kinds?': 'string',
        'include_without_main?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/list',
    describeRoute({
      summary: 'list all flows',
      operationId: 'listFlows',
      tags: ['flow'],
      responses: {
        '200': {
          description: 'All flow',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(FlowSchema).and(
                    type({
                      'draft_only?': 'boolean',
                      'chat_input_enabled?': type('boolean').describe(
                        "`chat_input_enabled` of the flow's value,\nprojected so the list can mark flows that open\nas a chat. Omitted when the value has no such\nfield.\n",
                      ),
                      'is_draft?': type('boolean').describe(
                        'True when the authed user has a draft for this\nflow — either no deployed row exists at this\npath (draft-only) or the user saved a per-user\ndraft on top of the deployed row.\n',
                      ),
                      'draft_path?': type('string').describe(
                        "User-typed path the editor has staged but not\nyet deployed. Sourced from the draft JSON's\n`draft_path` field (the editor only writes it\nwhen the typed path differs from the deployed\none). Lets the home list render the meaningful\nname instead of the autogenerated\n`u/{user}/draft_{uuid}` URL path. Omitted when\nunchanged.\n",
                      ),
                      'draft_users?': type(type({ 'username?': 'string | null' }))
                        .array()
                        .describe(
                          "Workspace users (including the authed user, and\nthe legacy NULL-email row if any) who have a\nper-user draft at this path. Drives the home\npage's user-avatar circles inside the Draft\nbadge. Omitted when no drafts exist.\n",
                        ),
                    }),
                  ),
                ).array(),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'order_desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'created_by?': 'string',
        'path_start?': 'string',
        'path_exact?': 'string',
        'show_archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'starred_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'with_deployment_msg?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'without_description?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'dedicated_worker?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'label?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/history/p/:path',
    describeRoute({
      summary: 'get flow history by path',
      operationId: 'getFlowHistory',
      tags: ['flow'],
      responses: {
        '200': {
          description: 'Flow history',
          content: { 'application/json': { schema: resolver(type(FlowVersionSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/get_latest_version/:path',
    describeRoute({
      summary: "get flow's latest version",
      operationId: 'getFlowLatestVersion',
      tags: ['flow'],
      responses: {
        '200': {
          description: 'Flow version',
          content: { 'application/json': { schema: resolver(FlowVersionSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/list_paths_from_workspace_runnable/:runnable_kind/:path',
    describeRoute({
      summary: 'list flow paths from workspace runnable',
      operationId: 'listFlowPathsFromWorkspaceRunnable',
      tags: ['flow'],
      responses: {
        '200': {
          description: 'list of flow paths',
          content: { 'application/json': { schema: resolver(type('string[]')) } },
        },
      },
    }),
    validator(
      'param',
      type({ workspace: 'string', runnable_kind: "'script' | 'flow'", path: 'string' }),
    ),
    validator(
      'query',
      type({
        'match_path_start?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/list_paths_linking_agent/:path',
    describeRoute({
      summary: 'list flow paths with a step linked to a saved agent',
      operationId: 'listFlowPathsLinkingAgent',
      tags: ['flow'],
      responses: {
        '200': {
          description:
            'paths of the flows linking the `ai_agent` resource, as of their last deploy',
          content: { 'application/json': { schema: resolver(type('string[]')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/get/v/:version',
    describeRoute({
      summary: 'get flow version',
      operationId: 'getFlowVersion',
      tags: ['flow'],
      responses: {
        '200': {
          description: 'flow details',
          content: { 'application/json': { schema: resolver(FlowSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/flows/history_update/v/:version',
    describeRoute({
      summary: 'update flow history',
      operationId: 'updateFlowHistory',
      tags: ['flow'],
      responses: {
        '200': {
          description: 'success',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    validator('json', type({ deployment_msg: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/get/:path',
    describeRoute({
      summary: 'get flow by path',
      operationId: 'getFlowByPath',
      tags: ['flow'],
      responses: {
        '200': {
          description: 'flow details',
          content: {
            'application/json': { schema: resolver(type(FlowSchema).and(UserDraftOverlaySchema)) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'with_starred_info?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'get_draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/deployment_status/p/:path',
    describeRoute({
      summary: 'get flow deployment status',
      operationId: 'getFlowDeploymentStatus',
      tags: ['flow'],
      responses: {
        '200': {
          description: 'flow status',
          content: {
            'application/json': {
              schema: resolver(type({ 'lock_error_logs?': 'string', 'job_id?': 'string.uuid' })),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/get_triggers_count/:path',
    describeRoute({
      summary: 'get triggers count of flow',
      operationId: 'getTriggersCountOfFlow',
      tags: ['flow'],
      responses: {
        '200': {
          description: 'triggers count',
          content: { 'application/json': { schema: resolver(TriggersCountSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/list_tokens/:path',
    describeRoute({
      summary: 'get tokens with flow scope',
      operationId: 'listTokensOfFlow',
      tags: ['flow'],
      responses: {
        '200': {
          description: 'tokens list',
          content: { 'application/json': { schema: resolver(type(TruncatedTokenSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/flows/toggle_workspace_error_handler/:path',
    describeRoute({
      summary: 'Toggle ON and OFF the workspace error handler for a given flow',
      operationId: 'toggleWorkspaceErrorHandlerForFlow',
      tags: ['flow'],
      responses: {
        '200': {
          description: 'error handler toggled',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator('json', type({ 'muted?': 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flows/exists/:path',
    describeRoute({
      summary: 'exists flow by path',
      operationId: 'existsFlowByPath',
      tags: ['flow'],
      responses: {
        '200': {
          description: 'flow details',
          content: { 'application/json': { schema: resolver(type('boolean')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/flows/create',
    describeRoute({
      summary: 'create flow',
      operationId: 'createFlow',
      tags: ['flow'],
      responses: {
        '201': {
          description: 'flow created',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'skip_ci_tests?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type(OpenFlowWPathSchema).and(
        type({
          'deployment_message?': 'string',
          'skip_draft_deletion?': type('boolean').describe(
            'When true (set by the CLI / git sync), deploying this flow does not delete an existing user draft at the same path.',
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/flows/update/:path',
    describeRoute({
      summary: 'update flow',
      operationId: 'updateFlow',
      tags: ['flow'],
      responses: {
        '200': {
          description: 'flow updated',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'skip_ci_tests?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type(EditFlowSchema).and(
        type({
          'deployment_message?': 'string',
          'skip_draft_deletion?': type('boolean').describe(
            'When true (set by the CLI / git sync), deploying this flow does not delete an existing user draft at the same path.',
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/flows/archive/:path',
    describeRoute({
      summary: 'archive flow by path',
      operationId: 'archiveFlowByPath',
      tags: ['flow'],
      responses: {
        '200': {
          description: 'flow archived',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator('json', type({ 'archived?': 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/flows/delete/:path',
    describeRoute({
      summary: 'delete flow by path',
      operationId: 'deleteFlowByPath',
      tags: ['flow'],
      responses: {
        '200': {
          description: 'flow delete',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'keep_captures?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flow_conversations/list',
    describeRoute({
      summary: 'list flow conversations',
      operationId: 'listFlowConversations',
      tags: ['flow_conversations'],
      responses: {
        '200': {
          description: 'flow conversations list',
          content: {
            'application/json': { schema: resolver(type(FlowConversationSchema).array()) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'flow_path?': 'string',
        'kind?': "'test' | 'deployed' | 'all'",
        'mine?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/slack_agents/channels',
    describeRoute({
      summary: "list the Slack channels this workspace's agents are shared in",
      operationId: 'listSlackAgentChannels',
      tags: ['slack_agents'],
      responses: {
        '200': {
          description: "each agent shared in a channel, with whether it is the channel's default",
          content: {
            'application/json': { schema: resolver(type(SlackAgentChannelSchema).array()) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/slack_agents/available_channels',
    describeRoute({
      summary: "list the connected Slack workspace's public channels",
      operationId: 'listAvailableSlackChannels',
      tags: ['slack_agents'],
      responses: {
        '200': {
          description: 'a page of public channels',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  channels: type(type({ id: 'string', name: 'string' })).array(),
                  'next_cursor?': 'string',
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('query', type({ 'cursor?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/slack_agents/status',
    describeRoute({
      summary: 'whether agents can answer in Slack on this instance',
      operationId: 'getSlackAgentsStatus',
      tags: ['slack_agents'],
      responses: {
        '200': {
          description: "the instance's readiness for agents in Slack",
          content: {
            'application/json': {
              schema: resolver(
                type({
                  signing_secret_set: type('boolean').describe(
                    "agents answer in Slack only when the server has the Slack app's signing secret (SLACK_SIGNING_SECRET)",
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/slack_agents/agent_channels/:path',
    describeRoute({
      summary: 'the Slack channels an agent is shared in, and whether the caller can share it',
      operationId: 'getAgentSlackChannels',
      tags: ['slack_agents'],
      responses: {
        '200': {
          description: "the agent's Slack channels",
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'slack_team_name?': type('string').describe(
                    'the connected Slack workspace; absent when Slack is not connected',
                  ),
                  signing_secret_set: type('boolean').describe(
                    "agents answer in Slack only when the server has the Slack app's signing secret (SLACK_SIGNING_SECRET)",
                  ),
                  'bot_name?': type('string').describe(
                    "the bot's Slack handle; absent when Slack can't be reached",
                  ),
                  missing_scopes: type('string[]').describe(
                    "agent scopes the workspace's Slack connection lacks, so it must be reconnected with AI agents enabled",
                  ),
                  'runs_as?': type('string').describe(
                    'who the agent runs as (its on_behalf_of); absent unless it runs on behalf of someone',
                  ),
                  anyone: type('boolean').describe(
                    'whether anyone in its channels can ask it (its slack_anyone, kept only while it runs on behalf of someone), rather than workspace members only',
                  ),
                  can_share: type('boolean').describe(
                    "whether the caller can change the agent's channels, as anyone who can edit it can",
                  ),
                  channels: type(SlackAgentChannelSchema).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/slack_agents/agent_channels/:path',
    describeRoute({
      summary: 'share an agent in a Slack channel, or change how it answers there',
      description:
        "the workspace members in the channel whose Slack email matches and who can read the agent can then ask it, or anyone there when its settings say so (slack_anyone, with run_on_behalf_of). Needs edit access to the agent; making it the channel's default takes an admin.",
      operationId: 'shareAgentInSlackChannel',
      tags: ['slack_agents'],
      responses: {
        '200': {
          description: 'agent shared',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'json',
      type({
        channel_id: 'string',
        channel_name: 'string',
        'is_default?': type('boolean').describe(
          'whether the agent answers bot mentions in the channel that name no agent',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/slack_agents/agent_channels/:path',
    describeRoute({
      summary: 'stop sharing an agent in a Slack channel',
      operationId: 'unshareAgentFromSlackChannel',
      tags: ['slack_agents'],
      responses: {
        '200': {
          description: 'agent no longer shared there',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator('query', type({ channel_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/flow_conversations/update/:conversation_id',
    describeRoute({
      summary: 'rename flow conversation',
      operationId: 'updateFlowConversation',
      tags: ['flow_conversations'],
      responses: {
        '200': {
          description: 'flow conversation updated',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', conversation_id: 'string.uuid' })),
    validator('json', type({ title: type('string').describe("the chat's name") })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/flow_conversations/delete/:conversation_id',
    describeRoute({
      summary: 'delete flow conversation',
      operationId: 'deleteFlowConversation',
      tags: ['flow_conversations'],
      responses: {
        '200': {
          description: 'flow conversation deleted',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', conversation_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/flow_conversations/:conversation_id/messages',
    describeRoute({
      summary: 'list conversation messages',
      operationId: 'listConversationMessages',
      tags: ['flow_conversations'],
      responses: {
        '200': {
          description: 'conversation messages',
          content: {
            'application/json': { schema: resolver(type(FlowConversationMessageSchema).array()) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', conversation_id: 'string.uuid' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'after_seq?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai/complete',
    describeRoute({
      summary: "one text completion with the workspace's AI config",
      description:
        "Sends a system and a user message to the configured provider and returns the text of the answer, with no tools and no streaming. For callers that do not speak a provider's own API through the proxy, such as the CLI and jobs.\n",
      operationId: 'completeAi',
      tags: ['ai'],
      responses: {
        '200': {
          description: 'the answer, and the model that wrote it',
          content: {
            'application/json': {
              schema: resolver(type({ text: 'string', model: AIProviderModelSchema })),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        system: 'string',
        user: 'string',
        'model?': AIProviderModelSchema.describe(
          "defaults to the AI config's default model. Must be enabled in the AI settings, or be the default, metadata or code-completion model.\n",
        ),
        'max_tokens?': 'number.integer',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai/web_search',
    describeRoute({
      summary: "search the web through the workspace's web search API",
      description:
        "Runs a query against the search API (Exa, Tavily, Linkup or DeepSeek) set in the workspace's AI settings, with the key of its resource. The AI chat uses it when the model's provider has no built-in web search.\n",
      operationId: 'aiWebSearch',
      tags: ['ai'],
      responses: {
        '200': {
          description: 'the results, each with an excerpt of its page',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  results: type(
                    type({
                      title: 'string',
                      url: 'string',
                      'published_date?': 'string',
                      content: 'string',
                    }),
                  ).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({ query: 'string', 'max_results?': 'number.integer >= 1 & number.integer <= 10' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai/web_fetch',
    describeRoute({
      summary: "read a web page through the workspace's web search API",
      description:
        "Has the search API set in the workspace's AI settings fetch a page and returns its text as markdown. The page is fetched from the search API's servers, not Windmill's.\n",
      operationId: 'aiWebFetch',
      tags: ['ai'],
      responses: {
        '200': {
          description: "the page's text",
          content: {
            'application/json': {
              schema: resolver(
                type({
                  url: 'string',
                  'title?': 'string',
                  content: 'string',
                  truncated: 'boolean',
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ url: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_evals/datasets/list',
    describeRoute({
      summary: 'list eval datasets',
      operationId: 'listEvalDatasets',
      tags: ['ai_evals'],
      responses: {
        '200': {
          description: 'eval datasets list',
          content: { 'application/json': { schema: resolver(type(EvalDatasetSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai_evals/datasets/create',
    describeRoute({
      summary: 'create an eval dataset',
      operationId: 'createEvalDataset',
      tags: ['ai_evals'],
      responses: {
        '200': {
          description: 'eval dataset created',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        path: type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        'summary?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
        'scorers?': type(type(ScorerSchema).array()).and(type('unknown[] <= 20')),
        'cases?': type(type(NewEvalCaseSchema).array())
          .and(type('unknown[] <= 1000'))
          .describe(
            'The cases to create the dataset holding, so one can be assembled in a single act rather than created empty and filled in afterwards.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_evals/datasets/get/:path',
    describeRoute({
      summary: 'get an eval dataset',
      operationId: 'getEvalDataset',
      tags: ['ai_evals'],
      responses: {
        '200': {
          description: 'eval dataset',
          content: { 'application/json': { schema: resolver(EvalDatasetSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai_evals/datasets/update/:path',
    describeRoute({
      summary: 'update an eval dataset',
      operationId: 'updateEvalDataset',
      tags: ['ai_evals'],
      responses: {
        '200': {
          description: 'eval dataset updated',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'json',
      type({
        'path?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            'Renames the dataset. Its cases and experiments follow through the foreign keys, so a rename keeps the history it already has.\n',
          ),
        'summary?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Left out to keep the stored summary; sent as "" to clear it.'),
        'scorers?': type(type(ScorerSchema).array())
          .and(type('unknown[] <= 20'))
          .describe(
            "Left out to keep the dataset's columns as they are; sent to replace them wholesale.\n",
          ),
        'cases?': type(type(SaveEvalCaseSchema).array())
          .and(type('unknown[] <= 1000'))
          .describe(
            'The cases as they should stand afterwards: all of them, each carrying its id if the dataset already has it. Sent with the rest of an edit so that a rename the dataset refuses refuses the case edits with it.\n',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai_evals/datasets/delete/:path',
    describeRoute({
      summary: 'delete an eval dataset and all its cases',
      description:
        'The cases, the runs and their recorded case sets go with it through the foreign keys; the jobs those runs produced are left alone.\n',
      operationId: 'deleteEvalDataset',
      tags: ['ai_evals'],
      responses: {
        '200': {
          description: 'eval dataset deleted',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_evals/cases/list/:path',
    describeRoute({
      summary: 'list the cases of an eval dataset',
      operationId: 'listEvalCases',
      tags: ['ai_evals'],
      responses: {
        '200': {
          description: 'eval cases',
          content: {
            'application/json': { schema: resolver(type({ cases: type(EvalCaseSchema).array() })) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_evals/subject_state',
    describeRoute({
      summary: 'what the agent under test is right now',
      description:
        'The version it is deployed at. Small on purpose: the results endpoint reports the same thing but harvests scores and reads every job to do it, so it is not something to ask for on its own.\n',
      operationId: 'evalSubjectState',
      tags: ['ai_evals'],
      responses: {
        '200': {
          description: 'the subject as it is now',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'version?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('query', type({ path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_evals/run_payload',
    describeRoute({
      summary: 'the run one iteration of an eval run answered, as its scorers read it',
      operationId: 'evalRunPayload',
      description:
        "Called by the step a run's flow places between the agent and its scorers. Every tool call is enriched with the arguments, result, status and duration of the job that ran it, and with the schema of the script version it ran, none of which the flow itself can read.\n",
      tags: ['ai_evals'],
      responses: {
        '200': {
          description: 'the run and its rendering',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  run: type({}).describe(
                    'The case, the answer, and every tool call the agent made.',
                  ),
                  rendered: type('string').describe('The same run as a judge agent is shown it.'),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('query', type({ job_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_evals/scorer_defaults',
    describeRoute({
      summary: 'what a new judge agent and a new script scorer are created from',
      operationId: 'scorerDefaults',
      tags: ['ai_evals'],
      responses: {
        '200': {
          description: 'scorer defaults',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  judge_prompt: type('string').describe(
                    'The system prompt a judge agent is created with.',
                  ),
                  script_template: 'string',
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_evals/scorers/recent',
    describeRoute({
      summary: 'list the scorers already in use in this workspace, most recent first',
      description:
        'Filtered twice, both times by what the caller can read: the datasets they come from, and the runnables themselves. A scorer they could not run does not appear.\n',
      operationId: 'recentScorers',
      tags: ['ai_evals'],
      responses: {
        '200': {
          description: 'recently used scorers',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(ScorerSchema).and(
                    type({ dataset: type('string').describe('The dataset it is a column of.') }),
                  ),
                ).array(),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('query', type({ 'kind?': "'script' | 'agent'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai_evals/experiments/run',
    describeRoute({
      summary: 'run every case of a dataset as one immutable experiment',
      operationId: 'runExperiment',
      tags: ['ai_evals'],
      responses: {
        '200': {
          description: 'id of the created experiment',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ dataset: 'string', subject: EvalSubjectSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai_evals/experiments/collect',
    describeRoute({
      summary: 'record what a run produced, so it outlives the jobs that produced it',
      description:
        "Called by a run's own flow as its last step. The answers and scores a run produced live in its jobs, which have their own retention; this copies them onto the run's rows. Reading a run does the same, so this is what covers a run nobody opened.\n",
      operationId: 'collectExperiment',
      tags: ['ai_evals'],
      responses: {
        '200': {
          description: "how many of the run's cases are recorded",
          content: { 'application/json': { schema: resolver(type('number.integer')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('query', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_evals/experiments/list_all',
    describeRoute({
      summary: 'list every experiment, across datasets',
      operationId: 'listAllExperiments',
      tags: ['ai_evals'],
      responses: {
        '200': {
          description:
            'The 100 newest experiments, each naming the dataset it is of. Restricted to datasets the caller can read.\n',
          content: { 'application/json': { schema: resolver(type(EvalExperimentSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('query', type({ 'subject_path?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_evals/experiments/results/:path',
    describeRoute({
      summary: "read an experiment's results, one row per case",
      operationId: 'experimentResults',
      tags: ['ai_evals'],
      responses: {
        '200': {
          description: 'experiment results',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  experiment: EvalExperimentSchema,
                  'baseline?': EvalExperimentSchema,
                  scorers: type(ScorerSchema)
                    .array()
                    .describe(
                      'The columns, which belong to the dataset rather than the experiment.',
                    ),
                  rows: type(ExperimentRowSchema).array(),
                  means: type(ScorerMeanSchema).array(),
                  regressed: type('number.integer').describe(
                    'Cells scoring lower than the baseline, across every column.',
                  ),
                  'subject_current_version?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe(
                      'The version the subject is on now. A row that ran against an earlier one describes an agent that no longer exists.\n',
                    ),
                  'subject_deployed_hash?': type('string').describe(
                    'What the agent hashes to as deployed. A run of unsaved edits carrying this hash ran exactly what is deployed now — the edits were saved — so it is a run of that version rather than of edits.\n',
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator('query', type({ id: 'string.uuid', 'baseline?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/path_autocomplete/list_paths',
    describeRoute({
      summary: 'list all paths in a workspace for client-side autocomplete',
      description:
        'Returns the flat list of all item paths visible to the caller across\nscripts, flows, apps, raw apps, variables, and resources. Intended to\nfeed an entirely client-side path autocomplete UI: the frontend fetches\nonce (server caches per caller for 60s) and performs all prefix/segment\ncomputation locally. Capped at 20,000 paths (5,000 per table).\n',
      operationId: 'listPathAutocompletePaths',
      tags: ['path_autocomplete'],
      responses: {
        '200': {
          description: 'deduplicated path list, sorted lexicographically',
          content: { 'application/json': { schema: resolver(type({ paths: 'string[]' })) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/raw_apps/list',
    describeRoute({
      summary: 'list all raw apps',
      operationId: 'listRawApps',
      tags: ['raw_app'],
      responses: {
        '200': {
          description: 'All raw apps',
          content: { 'application/json': { schema: resolver(type(ListableRawAppSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'order_desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'created_by?': 'string',
        'path_start?': 'string',
        'path_exact?': 'string',
        'starred_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'label?': 'string',
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/shared_ui/get',
    describeRoute({
      summary: 'get the workspace shared UI folder (full content)',
      operationId: 'getSharedUi',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'shared UI content',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  files: type({ '[string]': 'string' }),
                  version: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  edited_at: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                  edited_by: 'string',
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/shared_ui/list',
    describeRoute({
      summary: 'list paths/sizes of the workspace shared UI folder',
      operationId: 'listSharedUi',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'shared UI listing',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  paths: 'string[]',
                  sizes: type({
                    '[string]': type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  }),
                  version: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  edited_at: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                  edited_by: 'string',
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/shared_ui/version',
    describeRoute({
      summary: 'get the current version of the workspace shared UI folder',
      operationId: 'getSharedUiVersion',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'shared UI version',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  version: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/w/:workspace/shared_ui',
    describeRoute({
      summary: 'replace the workspace shared UI folder (admin only)',
      operationId: 'updateSharedUi',
      tags: ['workspace'],
      responses: {
        '200': {
          description: 'updated',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ files: type({ '[string]': 'string' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai/usage',
    describeRoute({
      summary: 'list aggregated AI token usage',
      operationId: 'listAiUsage',
      tags: ['ai'],
      responses: {
        '200': {
          description: 'usage buckets',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  buckets: type(AITokenUsageBucketSchema).array(),
                  truncated: type('boolean').describe(
                    'more buckets matched than were returned, so summing them under-reports',
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 365'),
        'group_by?': "'day' | 'user' | 'model'",
        'scope?': "'workspace' | 'self'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai/usage',
    describeRoute({
      summary: 'record AI token usage for the calling user',
      operationId: 'recordAiUsage',
      tags: ['ai'],
      responses: { '204': { description: 'usage recorded' } },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ events: type(AITokenUsageEventSchema).array() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai_session_tools/:name',
    describeRoute({
      summary: "run one of the AI session's tools as the calling user",
      description:
        "The in-app chat's entry to the session toolset the MCP server also serves. Refused for job tokens and scoped tokens.",
      operationId: 'callAiSessionTool',
      tags: ['ai'],
      responses: {
        '200': {
          description: 'what the model reads, and what the chat applies',
          content: {
            'application/json': {
              schema: resolver(type({ text: 'string', is_error: 'boolean', effects: 'unknown[]' })),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', name: 'string' })),
    validator(
      'json',
      type({
        'args?': type('unknown').describe("the tool's arguments, as the model sent them"),
        'context?': type({
          'live_editors?': type(
            type({ kind: 'string', storage_path: 'string', 'effective_path?': 'string' }),
          ).array(),
          'cells?': type(
            type({ kind: 'string', storage_path: 'string', value: 'unknown' }),
          ).array(),
          '+': 'delete',
        }).describe('browser-held state the tool reads'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai_session_tools/secret_request/open',
    describeRoute({
      summary: 'read the secret request a request_secret link carries',
      description:
        "The page an MCP client's request_secret link opens reads the card to draw from the link's signed token. Refused when the token is invalid, expired, or made for another user or workspace.",
      operationId: 'openSecretRequest',
      tags: ['ai'],
      responses: {
        '200': {
          description: "the card's request",
          content: { 'application/json': { schema: resolver(type('unknown')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai/sessions/list',
    describeRoute({
      summary: "list the calling user's AI session backups in the workspace object storage",
      operationId: 'listAiSessionBackups',
      tags: ['ai'],
      responses: {
        '200': {
          description:
            'backups, newest first; `enabled` is false when the workspace has no storage for them',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  enabled: 'boolean',
                  'storage_id?': type('string').describe(
                    'names the storage answered from; sync state recorded against another one is void',
                  ),
                  'backup_generation?': type('number.integer').describe(
                    'bumped by every workspace key rotation; sync state recorded under another one is void',
                  ),
                  'fallback?': type('boolean').describe(
                    "the storage answered from is the instance object store, standing in for a workspace without storage of its own; a removal owed to it is retired by any answer from the workspace's own storage",
                  ),
                  sessions: type(AISessionBackupListingSchema)
                    .array()
                    .describe('the newest 500 at most'),
                  'truncated?': type('boolean').describe(
                    'the user has more sessions than the answer names',
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai/sessions/pull',
    describeRoute({
      summary: 'fetch whole AI session backups',
      operationId: 'pullAiSessionBackups',
      tags: ['ai'],
      responses: {
        '200': {
          description:
            'the backups found; `deferred` lists ids that did not fit the response budget',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  enabled: 'boolean',
                  'storage_id?': 'string',
                  'backup_generation?': 'number.integer',
                  'fallback?': 'boolean',
                  sessions: type(AISessionBackupSchema).array(),
                  deferred: 'string[]',
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        ids: type('string[]').and(type('unknown[] <= 20')),
        'resume?': AISessionBackupCursorSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai/sessions/push',
    describeRoute({
      summary: 'write changed pieces of AI sessions to their backups, and remove deleted ones',
      operationId: 'pushAiSessionBackups',
      tags: ['ai'],
      responses: {
        '200': {
          description: 'one result per session written or removed, in request order',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  enabled: 'boolean',
                  'storage_id?': 'string',
                  'backup_generation?': 'number.integer',
                  'fallback?': 'boolean',
                  results: type(
                    type({
                      id: 'string',
                      'error?': 'string',
                      'needs_whole?': type('boolean').describe(
                        'nothing was written and the session must be pushed whole again; an incremental part found no listed session to ride on (the backup was removed, or a push split over parts is in progress or was abandoned), or a later part of a push split over parts found another push had superseded it',
                      ),
                    }),
                  ).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        owner: type('string').describe(
          "the email the push was prepared for; refused with a 409 when it is not the caller's",
        ),
        'sessions?': type(AISessionBackupPushSchema).array(),
        'removed?': 'string[]',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai/shared_artifacts/share',
    describeRoute({
      summary: 'share an AI session artifact with the workspace',
      description:
        'Stores a read-only copy that any member of the workspace can open by id. Sharing the same artifact again updates that copy, keeps its id, and restarts its retention window.\n',
      operationId: 'shareAiArtifact',
      tags: ['ai'],
      responses: {
        '200': {
          description: 'the shared copy',
          content: { 'application/json': { schema: resolver(SharedAiArtifactInfoSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        artifact_id: type('string').describe("the artifact's id in the author's session"),
        name: 'string',
        kind: "'md' | 'html'",
        version: 'number.integer >= 1',
        content: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai/shared_artifacts/status',
    describeRoute({
      summary: "get the calling user's share of one of their AI session artifacts",
      operationId: 'getAiArtifactShareStatus',
      tags: ['ai'],
      responses: {
        '200': {
          description: 'the live share, if any, and how long shares last',
          content: {
            'application/json': {
              schema: resolver(
                type({ retention_secs: 'number.integer', 'share?': SharedAiArtifactInfoSchema }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('query', type({ artifact_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai/shared_artifacts/list',
    describeRoute({
      summary: "list the workspace's live shared AI session artifacts",
      description:
        'Every share still inside its retention window, newest first, without its content. Capped at 500.\n',
      operationId: 'listSharedAiArtifacts',
      tags: ['ai'],
      responses: {
        '200': {
          description: 'the live shares',
          content: {
            'application/json': { schema: resolver(type(SharedAiArtifactInfoSchema).array()) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai/shared_artifacts/get/:id',
    describeRoute({
      summary: 'get a shared AI session artifact',
      operationId: 'getSharedAiArtifact',
      tags: ['ai'],
      responses: {
        '200': {
          description: 'the shared artifact',
          content: {
            'application/json': {
              schema: resolver(
                type(SharedAiArtifactInfoSchema).and(
                  type({
                    content: 'string',
                    can_unshare: type('boolean').describe(
                      'whether the caller authored the share or is a workspace admin',
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/ai/shared_artifacts/delete/:id',
    describeRoute({
      summary: 'stop sharing an AI session artifact',
      operationId: 'unshareAiArtifact',
      tags: ['ai'],
      responses: {
        '200': {
          description: 'share deleted',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai/shared_sessions/share',
    describeRoute({
      summary: 'share an AI session transcript by link',
      description:
        'Stores a read-only snapshot of the session that members of the workspace can open by id, or anyone with the link once it is public. Sharing the same session again updates that snapshot and keeps its id.\n',
      operationId: 'shareAiSession',
      tags: ['ai'],
      responses: {
        '200': {
          description: 'the shared snapshot',
          content: { 'application/json': { schema: resolver(SharedAiSessionInfoSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        session_id: type('string').describe("the session's id in the author's browser"),
        name: 'string',
        'is_public?': type('boolean').describe(
          'left as it is on an existing share when absent; a new share starts private',
        ),
        message_count: 'number.integer >= 0',
        snapshot: 'unknown',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai/shared_sessions/status',
    describeRoute({
      summary: "get the calling user's share of one of their AI sessions",
      operationId: 'getAiSessionShareStatus',
      tags: ['ai'],
      responses: {
        '200': {
          description: 'the share, if any',
          content: {
            'application/json': { schema: resolver(type({ 'share?': SharedAiSessionInfoSchema })) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('query', type({ session_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai/shared_sessions/list',
    describeRoute({
      summary: "list the caller's shared AI sessions",
      description:
        "The caller's own shares and the ones they opened by link, most recently shared or opened first, without their snapshot. Capped at 500. `session_id` is set on the caller's own shares only, `opened_at` on the others.\n",
      operationId: 'listSharedAiSessions',
      tags: ['ai'],
      responses: {
        '200': {
          description: 'the shares',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(SharedAiSessionInfoSchema).and(
                    type({
                      mine: 'boolean',
                      'session_id?': 'string',
                      'opened_at?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('when the caller last opened this share by link'),
                    }),
                  ),
                ).array(),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/ai/shared_sessions/set_public/:id',
    describeRoute({
      summary: 'make a shared AI session public, or reserve it to workspace members',
      operationId: 'setAiSessionSharePublic',
      tags: ['ai'],
      responses: {
        '200': {
          description: 'the updated share',
          content: { 'application/json': { schema: resolver(SharedAiSessionInfoSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    validator('json', type({ is_public: 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/ai_u/shared_sessions/get/:id',
    describeRoute({
      summary: 'get a shared AI session',
      description:
        'A public share is served without authentication; any other one only to a member of the workspace.\n',
      operationId: 'getSharedAiSession',
      tags: ['ai'],
      responses: {
        '200': {
          description: 'the shared session',
          content: {
            'application/json': {
              schema: resolver(
                type(SharedAiSessionInfoSchema).and(
                  type({
                    snapshot: 'unknown',
                    can_unshare: type('boolean').describe(
                      'whether the caller authored the share or is a workspace admin',
                    ),
                    mine: type('boolean').describe('whether the caller authored the share'),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/ai/shared_sessions/opened/:id',
    describeRoute({
      summary: "remove a shared AI session from the caller's list",
      description: 'The share stays readable by link; opening it again lists it again.\n',
      operationId: 'forgetOpenedAiSession',
      tags: ['ai'],
      responses: {
        '200': {
          description: 'removed from the list',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/ai/shared_sessions/delete/:id',
    describeRoute({
      summary: 'stop sharing an AI session',
      operationId: 'unshareAiSession',
      tags: ['ai'],
      responses: {
        '200': {
          description: 'share deleted',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/get_data/v/:secretWithExtension',
    describeRoute({
      summary: 'get raw app data by',
      operationId: 'getRawAppData',
      tags: ['app'],
      responses: {
        '200': {
          description: 'app details',
          content: {
            'text/javascript': { schema: resolver(type('string')) },
            'text/css': { schema: resolver(type('string')) },
            'text/html': { schema: resolver(type('string')) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', secretWithExtension: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/list_search',
    describeRoute({
      summary: 'list apps for search',
      operationId: 'listSearchApp',
      tags: ['app'],
      responses: {
        '200': {
          description: 'app list',
          content: {
            'application/json': {
              schema: resolver(type(type({ path: 'string', value: 'unknown' })).array()),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/list',
    describeRoute({
      summary: 'list all apps',
      operationId: 'listApps',
      tags: ['app'],
      responses: {
        '200': {
          description: 'All apps',
          content: { 'application/json': { schema: resolver(type(ListableAppSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'order_desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'created_by?': 'string',
        'path_start?': 'string',
        'path_exact?': 'string',
        'starred_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'with_deployment_msg?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'label?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps/create',
    describeRoute({
      summary: 'create app',
      operationId: 'createApp',
      tags: ['app'],
      responses: {
        '201': {
          description: 'app created',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        path: 'string',
        value: 'unknown',
        summary: 'string',
        policy: PolicySchema,
        'deployment_message?': 'string',
        'custom_path?': 'string',
        'preserve_on_behalf_of?': type('boolean').describe(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
        ),
        'labels?': 'string[]',
        'skip_draft_deletion?': type('boolean').describe(
          'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps/create_raw',
    describeRoute({
      summary: 'create app raw',
      operationId: 'createAppRaw',
      tags: ['app'],
      responses: {
        '201': {
          description: 'app created',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'form',
      type({
        'app?': type({
          path: 'string',
          value: 'unknown',
          summary: 'string',
          policy: type({
            'triggerables?': type({ '[string]': type({}) }),
            'triggerables_v2?': type({ '[string]': type({}) }),
            's3_inputs?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            ),
            'allowed_s3_keys?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({ 's3_path?': 'string', 'resource?': 'string' })).array(),
            ),
            'execution_mode?': type("'viewer' | 'publisher' | 'guest' | 'anonymous'").describe(
              "Who may open the app, and who its runnables execute as. Optional, and what omitting it means depends on the operation: creating an app defaults it to `publisher` (runs on behalf of the app's publisher and requires an authenticated viewer), while updating one keeps the mode the app is already deployed under. Neither `anonymous`, which makes the app publicly executable, nor `guest`, which opens it to anyone the identity provider authenticates, is ever assumed. Widening an app to `guest` is gated by the `RestrictGuestAppDeployment` protection rule",
            ),
            'on_behalf_of?': type('string').describe(
              "The user or group the app runs as in anonymous or publisher mode (e.g. 'u/admin' or 'g/mygroup'). The authority for the app's identity.",
            ),
            'on_behalf_of_email?': type('string').describe(
              'Address of `on_behalf_of`, written through from it on every save and returned as stored. Optional; when absent it is derived from `on_behalf_of`. Sending it is optional too; it must name the same account as `on_behalf_of`, and a pair that disagrees is rejected.',
            ),
            'sandbox?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe(
                "Publisher opt-in to app sandbox isolation (alpha). When true the app is isolated from each viewer's Windmill session. When false/absent the app runs same-origin with the session of viewers who are members of the app's workspace; anonymous viewers and everyone else always get the isolated render.\n",
              ),
            'frontend_sdk_scopes?': type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]')
              .describe(
                "Raw apps: author-declared scopes for the frontend SDK token. Takes effect only when `sandbox` is also true — an unsandboxed bundle runs with the viewer's own session, so no token is advertised or minted for it and this list stays inert. On a sandboxed app a non-empty list lets viewers mint (after consenting) a short-lived token carrying their own identity restricted to these scopes, handed to the app bundle so `windmill-client` calls run as the viewer. Must be a subset of the server's curated allowlist (jobs:run, jobs:read, users:read, resources:read, variables:read, flow_conversations:read, flow_conversations:write). Every such token can call whoami without consent, whether `users:read` is declared or not.\n",
              ),
          }),
          'deployment_message?': 'string',
          'custom_path?': 'string',
          'preserve_on_behalf_of?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
            ),
          'labels?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
          'skip_draft_deletion?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
            ),
        }),
        'js?': 'string',
        'css?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/exists/:path',
    describeRoute({
      summary: 'does an app exisst at path',
      operationId: 'existsApp',
      tags: ['app'],
      responses: {
        '200': {
          description: 'app exists',
          content: { 'application/json': { schema: resolver(type('boolean')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/get/p/:path',
    describeRoute({
      summary: 'get app by path',
      operationId: 'getAppByPath',
      tags: ['app'],
      responses: {
        '200': {
          description: 'app details',
          content: {
            'application/json': {
              schema: resolver(type(AppWithLastVersionSchema).and(UserDraftOverlaySchema)),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'with_starred_info?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'get_draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'raw_app?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps/preview_sdk_token',
    describeRoute({
      summary: "mint a frontend SDK token for the raw app editor's preview",
      operationId: 'mintPreviewSdkToken',
      tags: ['app'],
      responses: {
        '200': {
          description: 'the token',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        path: type('string').describe('App being edited; may not be deployed yet.'),
        scopes: type('string[]').describe(
          "Scopes from the policy being edited. Capped by the curated allowlist and by the caller's own scopes, and minted as the caller, so it grants nothing they could not mint themselves.\n",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/embed_token/p/:path',
    describeRoute({
      summary: 'get app embed token by path',
      operationId: 'getAppEmbedTokenByPath',
      tags: ['app'],
      responses: {
        '200': {
          description: 'embed token',
          content: { 'application/json': { schema: resolver(EmbedTokenResponseSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'sdk_consent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/get/lite/:path',
    describeRoute({
      summary: 'get app lite by path',
      operationId: 'getAppLiteByPath',
      tags: ['app'],
      responses: {
        '200': {
          description: 'app lite details',
          content: { 'application/json': { schema: resolver(AppWithLastVersionSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/history/p/:path',
    describeRoute({
      summary: 'get app history by path',
      operationId: 'getAppHistoryByPath',
      tags: ['app'],
      responses: {
        '200': {
          description: 'app history',
          content: { 'application/json': { schema: resolver(type(AppHistorySchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/get_latest_version/:path',
    describeRoute({
      summary: "get apps's latest version",
      operationId: 'getAppLatestVersion',
      tags: ['app'],
      responses: {
        '200': {
          description: 'App version',
          content: { 'application/json': { schema: resolver(AppHistorySchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/list_paths_from_workspace_runnable/:runnable_kind/:path',
    describeRoute({
      summary: 'list app paths from workspace runnable',
      operationId: 'listAppPathsFromWorkspaceRunnable',
      tags: ['app'],
      responses: {
        '200': {
          description: 'list of app paths',
          content: { 'application/json': { schema: resolver(type('string[]')) } },
        },
      },
    }),
    validator(
      'param',
      type({ workspace: 'string', runnable_kind: "'script' | 'flow'", path: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps/history_update/a/:id/v/:version',
    describeRoute({
      summary: 'update app history',
      operationId: 'updateAppHistory',
      tags: ['app'],
      responses: {
        '200': {
          description: 'success',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        version: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('json', type({ 'deployment_msg?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/guest_entry/:path',
    describeRoute({
      summary: 'whether the app behind a share secret admits guests',
      description:
        "Unauthenticated: what a signed-out visitor reads to learn that signing in would let them in. 404 unless the app's execution mode is `guest`, and never on a deployment where guests are unavailable (the shared cloud), so it says nothing about apps that are not open to guests. Discloses only the app path, to a caller already holding the share secret.",
      operationId: 'getGuestEntry',
      tags: ['app'],
      responses: {
        '200': {
          description: 'the app is open to guests',
          content: { 'application/json': { schema: resolver(GuestEntrySchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/public_app/:path',
    describeRoute({
      summary: 'get public app by secret',
      operationId: 'getPublicAppBySecret',
      tags: ['app'],
      responses: {
        '200': {
          description: 'app details',
          content: { 'application/json': { schema: resolver(AppWithLastVersionSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/embed_token/:secret',
    describeRoute({
      summary: 'get app embed token by secret',
      operationId: 'getAppEmbedTokenBySecret',
      tags: ['app'],
      responses: {
        '200': {
          description: 'embed token',
          content: { 'application/json': { schema: resolver(EmbedTokenResponseSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', secret: 'string' })),
    validator(
      'query',
      type({
        'sdk_consent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/public_resource/:path',
    describeRoute({
      summary: 'get public resource',
      operationId: 'get public resource',
      tags: ['app'],
      responses: {
        '200': { description: 'resource value', content: { 'application/json': { schema: {} } } },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/secret_of/:path',
    describeRoute({
      summary: 'get public secret of app',
      operationId: 'getPublicSecretOfApp',
      tags: ['app'],
      responses: {
        '200': {
          description: 'app secret',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/secret_of_latest_version/:path',
    describeRoute({
      summary: 'get public secret of latest version of an app bundle',
      operationId: 'getPublicSecretOfLatestVersionOfApp',
      tags: ['app'],
      responses: {
        '200': {
          description: 'app secret',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/get/v/:id',
    describeRoute({
      summary: 'get app by version',
      operationId: 'getAppByVersion',
      tags: ['app'],
      responses: {
        '200': {
          description: 'app details',
          content: { 'application/json': { schema: resolver(AppWithLastVersionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/apps/delete/:path',
    describeRoute({
      summary: 'delete app',
      operationId: 'deleteApp',
      tags: ['app'],
      responses: {
        '200': {
          description: 'app deleted',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps/update/:path',
    describeRoute({
      summary: 'update app',
      operationId: 'updateApp',
      tags: ['app'],
      responses: {
        '200': {
          description: 'app updated',
          content: { 'application/json': { schema: resolver(AppDeployedSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'json',
      type({
        'path?': 'string',
        'summary?': 'string',
        'value?': 'unknown',
        'policy?': PolicySchema,
        'execution_mode?': type("'viewer' | 'publisher' | 'guest' | 'anonymous'").describe(
          "Changes who may open the app and leaves the rest of the deployed policy, its run-as user included, as it is. Applied under the same lock as a deploy, so neither overwrites the other. Cannot be sent with `policy`, which states its own mode. When the app runs as another user, refused to a caller who is neither an admin nor in 'wm_deployers', and to an operator with builder rights even in 'wm_deployers'; they change the mode by deploying.",
        ),
        'deployment_message?': 'string',
        'custom_path?': 'string',
        'preserve_on_behalf_of?': type('boolean').describe(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
        ),
        'labels?': 'string[]',
        'skip_draft_deletion?': type('boolean').describe(
          'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
        ),
        'allow_kind_change?': type('boolean').describe(
          'When true, this deploy may switch the app between low-code and raw. Without it, deploying a value to an app of the other kind is refused so an app is never converted by accident.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps/create_raw_source',
    describeRoute({
      summary:
        "create a raw app from its sources, compiling them on a worker (which runs the app's own dependencies to do so)",
      operationId: 'createAppRawSource',
      tags: ['app'],
      responses: {
        '201': {
          description: 'app created',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        path: 'string',
        summary: 'string',
        value: type({
          files: type({ '[string]': 'string' }),
          'runnables?': type({}),
          'data?': type({}),
        }).describe(
          "The raw app's value. `files` maps each source path to its content and must contain an entry point; `runnables` and `data` are carried through unchanged.",
        ),
        policy: PolicySchema,
        'deployment_message?': 'string',
        'custom_path?': 'string',
        'preserve_on_behalf_of?': type('boolean').describe(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
        ),
        'labels?': 'string[]',
        'skip_draft_deletion?': type('boolean').describe(
          'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps/update_raw_source/:path',
    describeRoute({
      summary:
        "update a raw app from its sources, compiling them on a worker (which runs the app's own dependencies to do so)",
      operationId: 'updateAppRawSource',
      tags: ['app'],
      responses: {
        '200': {
          description: 'app updated',
          content: { 'application/json': { schema: resolver(AppDeployedSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'json',
      type({
        'path?': 'string',
        'summary?': 'string',
        value: type({
          files: type({ '[string]': 'string' }),
          'runnables?': type({}),
          'data?': type({}),
        }).describe(
          "The raw app's value. `files` maps each source path (e.g. `/index.tsx`, `/App.tsx`, `/package.json`) to its content and must contain an entry point (`/index.tsx`, `/index.ts` or `/index.js`); `runnables` and `data` are carried through unchanged.",
        ),
        'policy?': PolicySchema,
        'deployment_message?': 'string',
        'custom_path?': 'string',
        'preserve_on_behalf_of?': type('boolean').describe(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
        ),
        'labels?': 'string[]',
        'skip_draft_deletion?': type('boolean').describe(
          'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
        ),
        'allow_kind_change?': type('boolean').describe(
          'When true, this deploy may switch the app between low-code and raw. Without it, deploying a value to an app of the other kind is refused so an app is never converted by accident.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps/update_raw/:path',
    describeRoute({
      summary: 'update app',
      operationId: 'updateAppRaw',
      tags: ['app'],
      responses: {
        '200': {
          description: 'app updated',
          content: { 'application/json': { schema: resolver(AppDeployedSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'form',
      type({
        'app?': type({
          'path?': 'string',
          'summary?': 'string',
          'value?': 'unknown',
          'policy?': type({
            'triggerables?': type({ '[string]': type({}) }),
            'triggerables_v2?': type({ '[string]': type({}) }),
            's3_inputs?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({})).array(),
            ),
            'allowed_s3_keys?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type({ 's3_path?': 'string', 'resource?': 'string' })).array(),
            ),
            'execution_mode?': type("'viewer' | 'publisher' | 'guest' | 'anonymous'").describe(
              "Who may open the app, and who its runnables execute as. Optional, and what omitting it means depends on the operation: creating an app defaults it to `publisher` (runs on behalf of the app's publisher and requires an authenticated viewer), while updating one keeps the mode the app is already deployed under. Neither `anonymous`, which makes the app publicly executable, nor `guest`, which opens it to anyone the identity provider authenticates, is ever assumed. Widening an app to `guest` is gated by the `RestrictGuestAppDeployment` protection rule",
            ),
            'on_behalf_of?': type('string').describe(
              "The user or group the app runs as in anonymous or publisher mode (e.g. 'u/admin' or 'g/mygroup'). The authority for the app's identity.",
            ),
            'on_behalf_of_email?': type('string').describe(
              'Address of `on_behalf_of`, written through from it on every save and returned as stored. Optional; when absent it is derived from `on_behalf_of`. Sending it is optional too; it must name the same account as `on_behalf_of`, and a pair that disagrees is rejected.',
            ),
            'sandbox?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe(
                "Publisher opt-in to app sandbox isolation (alpha). When true the app is isolated from each viewer's Windmill session. When false/absent the app runs same-origin with the session of viewers who are members of the app's workspace; anonymous viewers and everyone else always get the isolated render.\n",
              ),
            'frontend_sdk_scopes?': type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]')
              .describe(
                "Raw apps: author-declared scopes for the frontend SDK token. Takes effect only when `sandbox` is also true — an unsandboxed bundle runs with the viewer's own session, so no token is advertised or minted for it and this list stays inert. On a sandboxed app a non-empty list lets viewers mint (after consenting) a short-lived token carrying their own identity restricted to these scopes, handed to the app bundle so `windmill-client` calls run as the viewer. Must be a subset of the server's curated allowlist (jobs:run, jobs:read, users:read, resources:read, variables:read, flow_conversations:read, flow_conversations:write). Every such token can call whoami without consent, whether `users:read` is declared or not.\n",
              ),
          }),
          'deployment_message?': 'string',
          'custom_path?': 'string',
          'preserve_on_behalf_of?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
            ),
          'labels?': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
          'skip_draft_deletion?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
            ),
          'allow_kind_change?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe(
              'When true, this deploy may switch the app between low-code and raw. Without it, deploying a value to an app of the other kind is refused so an app is never converted by accident.',
            ),
        }),
        'js?': 'string',
        'css?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps/custom_path_exists/:custom_path',
    describeRoute({
      summary: 'check if custom path exists',
      operationId: 'customPathExists',
      tags: ['app'],
      responses: {
        '200': {
          description: 'custom path exists',
          content: { 'application/json': { schema: resolver(type('boolean')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', custom_path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps/sign_s3_objects',
    describeRoute({
      summary:
        'sign s3 objects (caller must have S3 read permission on each key); the signed URLs can then be used by anonymous users in public apps',
      operationId: 'signS3Objects',
      tags: ['app'],
      responses: {
        '200': {
          description: 'signed s3 objects',
          content: { 'application/json': { schema: resolver(type(S3ObjectSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        s3_objects: type(S3ObjectSchema).array(),
        'expiry_secs?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'how long the signature stays valid, in seconds. Defaults to 43200 (12h) and is clamped server-side to [60, 604800] (1 minute to 7 days).',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps_u/execute_component/:path',
    describeRoute({
      summary: 'executeComponent',
      operationId: 'executeComponent',
      tags: ['app'],
      responses: {
        '200': {
          description: 'job uuid',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'json',
      type({
        component: 'string',
        'path?': 'string',
        'version?': 'number.integer',
        args: 'unknown',
        'raw_code?': type({
          content: 'string',
          language: 'string',
          'path?': 'string',
          'lock?': 'string',
          'cache_ttl?': 'number.integer',
          'tag?': 'string',
          'modules?': type(type({ '[string]': ScriptModuleSchema }))
            .or('null')
            .describe(
              'Additional modules keyed by relative file path. Honored in preview only: a deployed app runs the modules stored with its runnable.',
            ),
        }),
        'id?': 'number.integer',
        'force_viewer_static_fields?': type({}),
        'force_viewer_one_of_fields?': type({}),
        'force_viewer_allow_user_resources?': 'string[]',
        'force_viewer_sensitive_inputs?': 'string[]',
        'force_viewer_delete_after_secs?': 'number.integer',
        'run_query_params?': type({}).describe('Runnable query parameters'),
        'temp_script_refs?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe(
            'Map of relative-import script path -> temp storage hash. Only honored for inline-script (raw_code) execution so app dev resolves those imports from not-yet-deployed local content.',
          ),
        'on_behalf_of?': type('string | null').describe(
          'Preview mode (force_viewer_static_fields set) only: run as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
        ),
        'viewer_data_access?': type('boolean | null').describe(
          "Preview mode only: the inline runnable's viewer_data_access policy setting (run mode reads it from the deployed policy).",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/apps_u/upload_s3_file/:path',
    describeRoute({
      summary: 'upload s3 file from app',
      operationId: 'uploadS3FileFromApp',
      tags: ['app'],
      responses: {
        '200': {
          description: 'file uploaded',
          content: {
            'application/json': {
              schema: resolver(type({ file_key: 'string', delete_token: 'string' })),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'file_key?': 'string',
        'file_extension?': 'string',
        's3_resource_path?': 'string',
        'resource_type?': 'string',
        'storage?': 'string',
        'content_type?': 'string',
        'content_disposition?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/apps_u/delete_s3_file',
    describeRoute({
      summary: 'delete s3 file from app',
      operationId: 'deleteS3FileFromApp',
      tags: ['app'],
      responses: {
        '200': {
          description: 'file deleted',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('query', type({ delete_token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/load_file_metadata/:path',
    describeRoute({
      summary: 'Load metadata of an s3 file on-behalf of the app author (deployed app)',
      operationId: 'appLoadFileMetadata',
      tags: ['app'],
      responses: {
        '200': {
          description: 'FileMetadata',
          content: { 'application/json': { schema: resolver(WindmillFileMetadataSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({ file_key: 'string', 'storage?': 'string', 'sig?': 'string', 'exp?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/load_file_preview/:path',
    describeRoute({
      summary: 'Load a preview of an s3 file on-behalf of the app author (deployed app)',
      operationId: 'appLoadFilePreview',
      tags: ['app'],
      responses: {
        '200': {
          description: 'FilePreview',
          content: { 'application/json': { schema: resolver(WindmillFilePreviewSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        file_key: 'string',
        'file_size_in_bytes?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'file_mime_type?': 'string',
        'csv_separator?': 'string',
        'csv_has_header?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        read_bytes_from: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        read_bytes_length: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'storage?': 'string',
        'sig?': 'string',
        'exp?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/load_parquet_preview/:path',
    describeRoute({
      summary: 'Load a preview of a parquet file on-behalf of the app author (deployed app)',
      operationId: 'appLoadParquetPreview',
      tags: ['app'],
      responses: { '200': { description: 'Parquet Preview', content: { 'application/json': {} } } },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        file_key: 'string',
        'offset?': type('string').pipe((data, ctx) => {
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
        'sort_col?': 'string',
        'sort_desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search_col?': 'string',
        'search_term?': 'string',
        'storage?': 'string',
        'filters?': 'string',
        'sig?': 'string',
        'exp?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/load_csv_preview/:path',
    describeRoute({
      summary: 'Load a preview of a csv file on-behalf of the app author (deployed app)',
      operationId: 'appLoadCsvPreview',
      tags: ['app'],
      responses: { '200': { description: 'Csv Preview', content: { 'application/json': {} } } },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        file_key: 'string',
        'offset?': type('string').pipe((data, ctx) => {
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
        'sort_col?': 'string',
        'sort_desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search_col?': 'string',
        'search_term?': 'string',
        'storage?': 'string',
        'csv_separator?': 'string',
        'csv_has_header?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filters?': 'string',
        'sig?': 'string',
        'exp?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/load_table_count/:path',
    describeRoute({
      summary: 'Load the table row count on-behalf of the app author (deployed app)',
      operationId: 'appLoadTableCount',
      tags: ['app'],
      responses: {
        '200': {
          description: 'Table count',
          content: { 'application/json': { schema: resolver(type({ 'count?': 'number' })) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        file_key: 'string',
        'search_col?': 'string',
        'search_term?': 'string',
        'storage?': 'string',
        'csv_separator?': 'string',
        'csv_has_header?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filters?': 'string',
        'sig?': 'string',
        'exp?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/apps_u/download_s3_parquet_file_as_csv/:path',
    describeRoute({
      summary: 'Download a parquet s3 file as csv on-behalf of the app author (deployed app)',
      operationId: 'appDownloadS3ParquetFileAsCsv',
      tags: ['app'],
      responses: {
        '200': {
          description: 'The downloaded file',
          content: { 'text/csv': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({ file_key: 'string', 'storage?': 'string', 'sig?': 'string', 'exp?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/f/:path',
    describeRoute({
      summary: 'run flow by path',
      operationId: 'runFlowByPath',
      tags: ['job'],
      responses: {
        '201': {
          description: 'job created',
          content: { 'text/plain': { schema: resolver(type('string.uuid')) } },
        },
        '409': {
          description:
            'Another run with this `memory_id` is still running (for a chat-enabled flow, the conversation is still answering a message). The body is JSON: `{ "error": string, "running_turn": { "job_id", "user_seq"? } }`, `user_seq` for a chat conversation. Pass `take_over=true` to stop it instead.',
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'scheduled_for?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'scheduled_in_secs?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'skip_preprocessor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'parent_job?': 'string.uuid',
        'tag?': 'string',
        'job_id?': 'string.uuid',
        'include_header?': 'string',
        'invisible_to_owner?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'memory_id?': 'string',
        'take_over?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/fv/:version',
    describeRoute({
      summary: 'run flow by version',
      operationId: 'runFlowByVersion',
      tags: ['job'],
      responses: {
        '201': {
          description: 'job created',
          content: { 'text/plain': { schema: resolver(type('string.uuid')) } },
        },
        '409': {
          description:
            'Another run with this `memory_id` is still running (for a chat-enabled flow, the conversation is still answering a message). The body is JSON: `{ "error": string, "running_turn": { "job_id", "user_seq"? } }`, `user_seq` for a chat conversation. Pass `take_over=true` to stop it instead.',
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        version: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        'scheduled_for?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'scheduled_in_secs?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'skip_preprocessor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'parent_job?': 'string.uuid',
        'tag?': 'string',
        'job_id?': 'string.uuid',
        'include_header?': 'string',
        'invisible_to_owner?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'memory_id?': 'string',
        'take_over?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', ScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/batch_rerun_jobs',
    describeRoute({
      summary: 're-run multiple jobs',
      description:
        "Re-runs each job and marks every failed or canceled original that was re-run as resolved, with the new job's id in its note. Operators re-run without resolving.",
      operationId: 'batchReRunJobs',
      tags: ['job'],
      responses: {
        '201': {
          description:
            "stream of created job uuids separated by \\n. Lines may start with 'Error:'",
          content: { 'text/event-stream': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        job_ids: 'string[]',
        script_options_by_path: type({
          '[string]': type({
            'input_transforms?': type({ '[string]': InputTransformSchema }),
            'use_latest_version?': 'boolean',
          }),
        }),
        flow_options_by_path: type({
          '[string]': type({
            'input_transforms?': type({ '[string]': InputTransformSchema }),
            'use_latest_version?': 'boolean',
          }),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/restart/f/:id',
    describeRoute({
      summary: 'restart a completed flow at a given step',
      operationId: 'restartFlowAtStep',
      tags: ['job'],
      responses: {
        '201': {
          description: 'job created',
          content: { 'text/plain': { schema: resolver(type('string.uuid')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    validator(
      'query',
      type({
        'scheduled_for?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'scheduled_in_secs?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'parent_job?': 'string.uuid',
        'tag?': 'string',
        'job_id?': 'string.uuid',
        'include_header?': 'string',
        'invisible_to_owner?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    validator(
      'json',
      type({
        step_id: type('string').describe(
          'top-level step id to restart the flow from (or the outermost container when restarting at a nested step)',
        ),
        'branch_or_iteration_n?': type('number.integer').describe(
          'for branchall or loop at the top level, the iteration at which the flow should restart (optional)',
        ),
        'flow_version?': type('number.integer').describe(
          'specific flow version to use for restart (optional, uses current version if not specified)',
        ),
        'failed_only?': type('boolean').describe(
          'for a parallel for-loop or branch-all at the restart point (`step_id`, or the last `nested_path` entry), keep the iterations (branches) that succeeded and rerun only the others from their first step, each in its original position. Cannot be combined with an iteration to restart at on that same step.',
        ),
        'from_failed_step?': type('boolean').describe(
          'with `failed_only`, resume each failed iteration (branch) at the step where it failed, keeping the steps before it, rather than rerunning it from its first step.',
        ),
        'nested_path?': type(
          type({
            step_id: type('string').describe('step id at this nesting level'),
            'branch_or_iteration_n?': type('number.integer').describe(
              'for ForLoop containers, the iteration to restart at (0-based; iterations 0..n-1 are preserved)',
            ),
          }),
        )
          .array()
          .describe(
            "path of additional steps to descend into AFTER `step_id`. Each entry represents one level of nesting inside the spawned child of the previous level's container (BranchOne / sequential ForLoop iteration / Subflow). When non-empty, the actual restart point is the LAST entry's step_id.",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/h/:hash',
    describeRoute({
      summary: 'run script by hash',
      operationId: 'runScriptByHash',
      tags: ['job'],
      responses: {
        '201': {
          description: 'job created',
          content: { 'text/plain': { schema: resolver(type('string.uuid')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', hash: 'string' })),
    validator(
      'query',
      type({
        'scheduled_for?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'scheduled_in_secs?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'skip_preprocessor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'parent_job?': 'string.uuid',
        'tag?': 'string',
        'cache_ttl?': 'string',
        'job_id?': 'string.uuid',
        'retry?': 'string',
        'include_header?': 'string',
        'invisible_to_owner?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    validator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/preview',
    describeRoute({
      summary: 'run script preview',
      operationId: 'runScriptPreview',
      tags: ['job'],
      responses: {
        '201': {
          description: 'job created',
          content: { 'text/plain': { schema: resolver(type('string.uuid')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'include_header?': 'string',
        'invisible_to_owner?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'timeout?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'job_id?': 'string.uuid',
      }),
    ),
    validator('json', PreviewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_inline/preview',
    describeRoute({
      summary: 'run script preview without starting a new job',
      operationId: 'runScriptPreviewInline',
      tags: ['job'],
      responses: {
        '200': { description: 'script result', content: { 'application/json': { schema: {} } } },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', PreviewInlineSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_inline/p/:path',
    describeRoute({
      summary: 'run script by path without starting a new job',
      operationId: 'runScriptByPathInline',
      tags: ['job'],
      responses: {
        '200': { description: 'script result', content: { 'application/json': { schema: {} } } },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator('json', InlineScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_inline/h/:hash',
    describeRoute({
      summary: 'run script by hash without starting a new job',
      operationId: 'runScriptByHashInline',
      tags: ['job'],
      responses: {
        '200': { description: 'script result', content: { 'application/json': { schema: {} } } },
      },
    }),
    validator('param', type({ workspace: 'string', hash: 'string' })),
    validator('json', InlineScriptArgsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_wait_result/preview',
    describeRoute({
      summary: 'run script preview and wait for result',
      operationId: 'runScriptPreviewAndWaitResult',
      tags: ['job'],
      responses: {
        '200': { description: 'job result', content: { 'application/json': { schema: {} } } },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', PreviewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/workflow_as_code/:job_id/:entrypoint',
    describeRoute({
      summary: 'run code-workflow task',
      operationId: 'runCodeWorkflowTask',
      tags: ['job'],
      responses: {
        '201': {
          description: 'job created',
          content: { 'text/plain': { schema: resolver(type('string.uuid')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', job_id: 'string', entrypoint: 'string' })),
    validator('json', WorkflowTaskSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/dependencies',
    describeRoute({
      summary: 'run a one-off dependencies job',
      operationId: 'runRawScriptDependencies',
      tags: ['job'],
      responses: {
        '201': {
          description: 'dependency job result',
          content: { 'application/json': { schema: resolver(type({ lock: 'string' })) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({ raw_scripts: type(RawScriptForDependenciesSchema).array(), entrypoint: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/dependencies_async',
    describeRoute({
      summary: 'queue a one-off dependencies job and return the job uuid',
      operationId: 'runRawScriptDependenciesAsync',
      tags: ['job'],
      responses: {
        '201': {
          description: 'dependency job created',
          content: { 'text/plain': { schema: resolver(type('string.uuid')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({ raw_scripts: type(RawScriptForDependenciesSchema).array(), entrypoint: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/flow_dependencies_async',
    describeRoute({
      summary: 'queue a one-off flow dependencies job and return the job uuid',
      operationId: 'runFlowDependenciesAsync',
      tags: ['job'],
      responses: {
        '201': {
          description: 'flow dependencies job created',
          content: { 'text/plain': { schema: resolver(type('string.uuid')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ path: 'string', flow_value: FlowValueSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/flow_test/:path',
    describeRoute({
      summary: 'run a deployed flow with some steps overridden, for tests',
      description:
        'Runs the latest deployed version of the flow as a flow preview, with each step named in `steps` either mocked (`{"return_value": ...}`) or replaced by a function of the code of `caller_job_id` (`{"function": "<name>"}`), called with the step\'s inputs. Needs the same rights as a flow preview.',
      operationId: 'runFlowTest',
      tags: ['job'],
      responses: {
        '201': {
          description: 'job created',
          content: { 'text/plain': { schema: resolver(type('string.uuid')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator('query', type({ 'job_id?': 'string.uuid' })),
    validator(
      'json',
      type({
        'args?': ScriptArgsSchema,
        'steps?': type({
          '[string]': type({
            'return_value?': type('unknown').describe('the step is skipped and returns this value'),
            'function?': type('string').describe(
              'name of a function of the code of `caller_job_id` that runs instead of the step (exported, in TypeScript)',
            ),
          }),
        }).describe(
          'step id -> override. A step inside a subflow is named by the path of step ids to it, `sub:inner` for step `inner` of the subflow that step `sub` calls.',
        ),
        'caller_job_id?': type('string.uuid').describe(
          'the job whose code defines the replacing functions, usually the calling test; a script run or a script preview. Required with a `function` override.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/preview_flow',
    describeRoute({
      summary: 'run flow preview',
      operationId: 'runFlowPreview',
      tags: ['job'],
      responses: {
        '201': {
          description: 'job created',
          content: { 'text/plain': { schema: resolver(type('string.uuid')) } },
        },
        '409': {
          description:
            'Another run with this `memory_id` is still running (for a chat-enabled flow, the conversation is still answering a message). The body is JSON: `{ "error": string, "running_turn": { "job_id", "user_seq"? } }`, `user_seq` for a chat conversation. Pass `take_over=true` to stop it instead.',
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'include_header?': 'string',
        'invisible_to_owner?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'job_id?': 'string.uuid',
        'memory_id?': 'string',
        'take_over?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', FlowPreviewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/agent/:path',
    describeRoute({
      summary: 'run a saved AI agent',
      description:
        "Runs the `ai_agent` resource at `path` as stored, for any caller who can read it\n(operators included). The run is the caller's, or the agent's `on_behalf_of` when its\n`run_on_behalf_of` is set; the caller's inputs may then not reference variables or\nresources. With `memory_id`, the run is a turn\nof the caller's conversation with the agent; without, a single run.\n",
      operationId: 'runAgent',
      tags: ['job'],
      responses: {
        '201': {
          description: 'job created',
          content: { 'text/plain': { schema: resolver(type('string.uuid')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'memory_id?': 'string',
        'take_over?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator(
      'json',
      type({
        'user_message?': 'string',
        'user_attachments?': 'unknown[]',
        'previous_messages?': type('unknown[]').describe(
          "The history to answer from, as chat messages, when the agent's memory is off.\nAn agent with managed memory reads its conversation instead and ignores this.\n",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run_wait_result/preview_flow',
    describeRoute({
      summary: 'run flow preview and wait for result',
      operationId: 'runFlowPreviewAndWaitResult',
      tags: ['job'],
      responses: {
        '200': { description: 'job result', content: { 'application/json': { schema: {} } } },
        '409': {
          description:
            'Another run with this `memory_id` is still running (for a chat-enabled flow, the conversation is still answering a message). The body is JSON: `{ "error": string, "running_turn": { "job_id", "user_seq"? } }`, `user_seq` for a chat conversation. Pass `take_over=true` to stop it instead.',
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'memory_id?': 'string',
        'take_over?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', FlowPreviewSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/run/dynamic_select',
    describeRoute({
      summary: 'run dynamic select helper function',
      operationId: 'runDynamicSelect',
      tags: ['job'],
      responses: {
        '201': {
          description: 'dynamic select job created',
          content: { 'text/plain': { schema: resolver(type('string.uuid')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', DynamicInputDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/queue/list',
    describeRoute({
      summary: 'list all queued jobs',
      operationId: 'listQueue',
      tags: ['job'],
      responses: {
        '200': {
          description: 'All queued jobs',
          content: { 'application/json': { schema: resolver(type(QueuedJobSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'order_desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'created_by?': 'string',
        'parent_job?': 'string.uuid',
        'worker?': 'string',
        'script_path_exact?': 'string',
        'script_path_start?': 'string',
        'schedule_path?': 'string',
        'trigger_path?': 'string',
        'trigger_kind?': 'string',
        'script_hash?': 'string',
        'started_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'started_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'success?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'scheduled_for_before_now?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'job_kinds?': 'string',
        'suspended?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'running?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'args?': 'string',
        'result?': 'string',
        'allow_wildcards?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tag?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'all_workspaces?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_not_schedule?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/queue/count',
    describeRoute({
      summary: 'get queue count',
      operationId: 'getQueueCount',
      tags: ['job'],
      responses: {
        '200': {
          description: 'queue count',
          content: {
            'application/json': {
              schema: resolver(
                type({ database_length: 'number.integer', 'suspended?': 'number.integer' }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'all_workspaces?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/oldest',
    describeRoute({
      summary: 'get the creation date of the oldest job',
      operationId: 'getOldestJob',
      tags: ['job'],
      responses: {
        '200': {
          description: 'creation date of the oldest job, absent when there is none',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'created_at?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'all_workspaces?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/completed/count',
    describeRoute({
      summary: 'get completed count',
      operationId: 'getCompletedCount',
      tags: ['job'],
      responses: {
        '200': {
          description: 'completed count',
          content: {
            'application/json': { schema: resolver(type({ database_length: 'number.integer' })) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/completed/count_jobs',
    describeRoute({
      summary: 'count number of completed jobs with filter',
      operationId: 'countCompletedJobs',
      tags: ['job'],
      responses: {
        '200': {
          description: 'Count of completed jobs',
          content: { 'application/json': { schema: resolver(type('number.integer')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'completed_after_s_ago?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'success?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tags?': 'string',
        'all_workspaces?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/list_filtered_uuids',
    describeRoute({
      summary: 'get the ids of all jobs matching the given filters',
      operationId: 'listFilteredJobsUuids',
      tags: ['job'],
      responses: {
        '200': {
          description: 'uuids of jobs',
          content: { 'application/json': { schema: resolver(type('string[]')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'order_desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'created_by?': 'string',
        'label?': 'string',
        'worker?': 'string',
        'parent_job?': 'string.uuid',
        'script_path_exact?': 'string',
        'script_path_start?': 'string',
        'schedule_path?': 'string',
        'script_hash?': 'string',
        'started_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'started_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'completed_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'completed_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_before_queue?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_after_queue?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'running?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'scheduled_for_before_now?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'job_kinds?': 'string',
        'suspended?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'args?': 'string',
        'tag?': 'string',
        'result?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'is_skipped?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'resolved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_flow_step?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'has_null_parent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'success?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'status?': "'success' | 'failure' | 'canceled' | 'skipped'",
        'all_workspaces?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_not_schedule?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/queue/list_filtered_uuids',
    describeRoute({
      summary: 'get the ids of all queued jobs matching the given filters',
      operationId: 'listFilteredQueueUuids',
      tags: ['job'],
      responses: {
        '200': {
          description: 'uuids of jobs',
          content: { 'application/json': { schema: resolver(type('string[]')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'order_desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'created_by?': 'string',
        'parent_job?': 'string.uuid',
        'script_path_exact?': 'string',
        'script_path_start?': 'string',
        'schedule_path?': 'string',
        'script_hash?': 'string',
        'started_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'started_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'success?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'scheduled_for_before_now?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'job_kinds?': 'string',
        'suspended?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'running?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'args?': 'string',
        'result?': 'string',
        'allow_wildcards?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tag?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'concurrency_key?': 'string',
        'has_null_parent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'all_workspaces?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_not_schedule?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/queue/run_now/:id',
    describeRoute({
      summary: 'start a queued job scheduled for later now',
      description:
        "Moves the start of a queued job that is waiting for a future time (scheduled, debounced,\nre-scheduled by a concurrency limit, or a flow step waiting on a sleep or a retry delay)\nto now, keeping the same job id. A job with a\nconcurrency limit is still checked against its limit when it is pulled. A schedule's\nupcoming tick is refused, since the schedule would queue that tick again.\n",
      operationId: 'runQueuedJobNow',
      tags: ['job'],
      responses: {
        '200': {
          description: 'job id',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/queue/cancel_selection',
    describeRoute({
      summary: 'cancel jobs based on the given uuids',
      operationId: 'cancelSelection',
      tags: ['job'],
      responses: {
        '200': {
          description: 'uuids of canceled jobs',
          content: { 'application/json': { schema: resolver(type('string[]')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'force_cancel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'all_workspaces?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', type('string[]')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/get_otel_traces/:id',
    describeRoute({
      summary: 'get OpenTelemetry traces for a job',
      operationId: 'getJobOtelTraces',
      tags: ['job'],
      responses: {
        '200': {
          description: 'list of OTEL Span objects (compatible with OpenTelemetry Span proto)',
          content: { 'application/json': { schema: resolver(type(type({})).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/trigger/:trigger_kind/resume_suspended_trigger_jobs/:trigger_path',
    describeRoute({
      summary: 'resume all suspended jobs for a specific trigger',
      operationId: 'resumeSuspendedTriggerJobs',
      tags: ['trigger'],
      responses: {
        '200': {
          description: 'confirmation message',
          content: { 'application/json': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({ workspace: 'string', trigger_kind: JobTriggerKindSchema, trigger_path: 'string' }),
    ),
    validator(
      'json',
      type({
        'job_ids?': type('string.uuid[]').describe(
          'Optional list of specific job UUIDs to reassign. If not provided, all suspended jobs for the trigger will be reassigned.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/trigger/:trigger_kind/cancel_suspended_trigger_jobs/:trigger_path',
    describeRoute({
      summary: 'cancel all suspended jobs for a specific trigger',
      operationId: 'cancelSuspendedTriggerJobs',
      tags: ['trigger'],
      responses: {
        '200': {
          description: 'confirmation message',
          content: { 'application/json': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({ workspace: 'string', trigger_kind: JobTriggerKindSchema, trigger_path: 'string' }),
    ),
    validator(
      'json',
      type({
        'job_ids?': type('string.uuid[]').describe(
          'Optional list of specific job UUIDs to cancel. If not provided, all suspended jobs for the trigger will be canceled.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/completed/list',
    describeRoute({
      summary: 'list all completed jobs',
      operationId: 'listCompletedJobs',
      tags: ['job'],
      responses: {
        '200': {
          description: 'All completed jobs',
          content: { 'application/json': { schema: resolver(type(CompletedJobSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'order_desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'created_by?': 'string',
        'label?': 'string',
        'worker?': 'string',
        'parent_job?': 'string.uuid',
        'script_path_exact?': 'string',
        'script_path_start?': 'string',
        'schedule_path?': 'string',
        'script_hash?': 'string',
        'started_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'started_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'success?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'status?': "'success' | 'failure' | 'canceled' | 'skipped'",
        'job_kinds?': 'string',
        'args?': 'string',
        'result?': 'string',
        'allow_wildcards?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tag?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'is_skipped?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'resolved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_flow_step?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'has_null_parent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_not_schedule?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/completed/export',
    describeRoute({
      summary: 'export all completed jobs for backup/migration',
      operationId: 'exportCompletedJobs',
      tags: ['job'],
      responses: {
        '200': {
          description: 'All completed jobs exported',
          content: {
            'application/json': { schema: resolver(type(ExportableCompletedJobSchema).array()) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/completed/import',
    describeRoute({
      summary: 'import completed jobs from backup/migration',
      operationId: 'importCompletedJobs',
      tags: ['job'],
      responses: {
        '200': {
          description: 'Successfully imported completed jobs',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type(ExportableCompletedJobSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/queue/export',
    describeRoute({
      summary: 'export all queued jobs for backup/migration',
      operationId: 'exportQueuedJobs',
      tags: ['job'],
      responses: {
        '200': {
          description: 'All queued jobs exported',
          content: {
            'application/json': { schema: resolver(type(ExportableQueuedJobSchema).array()) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/queue/import',
    describeRoute({
      summary: 'import queued jobs from backup/migration',
      operationId: 'importQueuedJobs',
      tags: ['job'],
      responses: {
        '200': {
          description: 'Successfully imported queued jobs',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type(ExportableQueuedJobSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/delete',
    describeRoute({
      summary: 'delete jobs by IDs from all related tables',
      operationId: 'deleteJobs',
      tags: ['job'],
      responses: {
        '200': {
          description: 'Successfully deleted jobs',
          content: {
            'text/plain': {
              schema: resolver(type('string').describe('Summary of deleted jobs and rows')),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type('string.uuid[]').describe('Array of job IDs to delete')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/recent_runs',
    describeRoute({
      summary: 'list what ran recently, one entry per script, flow or agent',
      operationId: 'listRecentRuns',
      tags: ['job'],
      responses: {
        '200': {
          description:
            'runs that completed in the window or are running, grouped by item, newest run first',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  window_hours: 'number.integer',
                  capped: type('boolean').describe(
                    'the window holds more runs than were read, so counts cover the newest ones only',
                  ),
                  total_runs: 'number.integer',
                  failed_runs: 'number.integer',
                  failing_items: 'number.integer',
                  running_items: 'number.integer',
                  items: type(
                    type({
                      path: 'string',
                      kind: "'script' | 'flow' | 'agent'",
                      'summary?': 'string',
                      status: RecentRunStatusSchema,
                      failed_runs: type('number.integer').describe(
                        'unresolved failed runs of the item over the whole window, not only those in runs',
                      ),
                      'failed_run_ids?': type('string.uuid[]').describe(
                        'the ids of those failed runs, only for the item named by failed_ids_kind and failed_ids_path',
                      ),
                      runs: type(
                        type({
                          id: 'string.uuid',
                          status: RecentRunStatusSchema,
                          ran_at: type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ).describe(
                            'when the run started, or was created for one that has not reported a start',
                          ),
                          'duration_ms?': 'number.integer',
                        }),
                      ).array(),
                    }),
                  ).array(),
                  hidden_items: type(RecentRunHiddenItemSchema)
                    .array()
                    .describe(
                      'the items the caller hid, within the folder, whether or not they ran in the window; their runs are left out of items and of every count',
                    ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'folder?': 'string',
        'failed_ids_kind?': "'script' | 'flow' | 'agent'",
        'failed_ids_path?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/recent_runs/hide',
    describeRoute({
      summary: "hide items from the caller's recently run list",
      operationId: 'hideRecentRunItems',
      tags: ['job'],
      responses: {
        '200': {
          description: 'items hidden',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', RecentRunItemRefsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/recent_runs/unhide',
    describeRoute({
      summary: "bring items back to the caller's recently run list",
      operationId: 'unhideRecentRunItems',
      tags: ['job'],
      responses: {
        '200': {
          description: 'items brought back',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', RecentRunItemRefsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/list',
    describeRoute({
      summary: 'list all jobs',
      operationId: 'listJobs',
      tags: ['job'],
      responses: {
        '200': {
          description: 'All jobs',
          content: { 'application/json': { schema: resolver(type(JobSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'created_by?': 'string',
        'label?': 'string',
        'worker?': 'string',
        'parent_job?': 'string.uuid',
        'script_path_exact?': 'string',
        'script_path_start?': 'string',
        'schedule_path?': 'string',
        'script_hash?': 'string',
        'started_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'started_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'completed_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'completed_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_before_queue?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_after_queue?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'running?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'scheduled_for_before_now?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'job_kinds?': 'string',
        'suspended?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'args?': 'string',
        'tag?': 'string',
        'result?': 'string',
        'allow_wildcards?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'trigger_kind?': 'string',
        'is_skipped?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'resolved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_flow_step?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'has_null_parent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'success?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'status?': "'success' | 'failure' | 'canceled' | 'skipped'",
        'all_workspaces?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_not_schedule?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'excludes_entrypoint_override?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'broad_filter?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get/:id',
    describeRoute({
      summary: 'get job',
      operationId: 'getJob',
      tags: ['job'],
      responses: {
        '200': {
          description: 'job details',
          content: { 'application/json': { schema: resolver(JobSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    validator(
      'query',
      type({
        'no_logs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'no_code?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'approval_token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_root_job_id/:id',
    describeRoute({
      summary: 'get root job id',
      operationId: 'getRootJobId',
      tags: ['job'],
      responses: {
        '200': {
          description: 'get root job id',
          content: { 'application/json': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/worker_is_draining/:id',
    describeRoute({
      summary: 'whether the worker running this job is draining',
      description:
        'True once the worker running the job has received its shutdown signal. The worker\nstill waits for the job to finish, so a long-running job can poll this to exit early.\nFalse when the job is not currently running on a worker.\n',
      operationId: 'workerIsDraining',
      tags: ['job'],
      responses: {
        '200': {
          description: 'whether the worker running this job is draining',
          content: { 'application/json': { schema: resolver(type('boolean')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_logs/:id',
    describeRoute({
      summary: 'get job logs',
      operationId: 'getJobLogs',
      tags: ['job'],
      responses: {
        '200': {
          description: 'job details',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    validator(
      'query',
      type({
        'remove_ansi_warnings?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_flow_all_logs/:id',
    describeRoute({
      summary: 'get all logs for a flow job',
      operationId: 'getFlowAllLogs',
      tags: ['job'],
      responses: {
        '200': {
          description: 'concatenated logs of all flow steps',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_flow_all_logs_structured/:id',
    describeRoute({
      summary: 'get all logs for a flow job in a structured format',
      operationId: 'getFlowAllLogsStructured',
      tags: ['job'],
      responses: {
        '200': {
          description: 'structured logs of all flow steps, one entry per job',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    job_id: 'string',
                    label: type('string').describe(
                      "human-readable label describing the job's position in the flow tree",
                    ),
                    kind: type('string').describe('job kind (script, flow, forloopflow, ...)'),
                    'flow_step_id?': 'string | null',
                    'step_path?': type('string | null').describe(
                      'materialized step path (e.g. "a/b")',
                    ),
                    depth: type('number.integer').describe(
                      'depth in the flow tree (0 for the root flow job)',
                    ),
                    'parent_module_type?': type('string | null').describe(
                      'parent module type (forloopflow, branchall, ...)',
                    ),
                    sibling_index: type('number.integer').describe(
                      '1-based index of this job among siblings sharing the same step',
                    ),
                    sibling_count: type('number.integer').describe(
                      'total number of siblings sharing the same step',
                    ),
                    logs: 'string',
                  }),
                ).array(),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_flow_all_results/:id',
    describeRoute({
      summary: "get statuses and truncated results for all jobs of a flow job's execution tree",
      operationId: 'getFlowAllResults',
      tags: ['job'],
      responses: {
        '200': {
          description:
            "per-job statuses and truncated results of the flow's execution tree, or the single resolved entry when step is provided",
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'enclosing_job?': type('string.uuid').describe(
                    'set when the requested job is itself a step of a larger flow run; id of the flow run directly enclosing it',
                  ),
                  entries: type(
                    type({
                      job_id: 'string',
                      label: type('string').describe(
                        "human-readable label describing the job's position in the flow tree",
                      ),
                      kind: type('string').describe('job kind (script, flow, forloopflow, ...)'),
                      'flow_step_id?': 'string | null',
                      'step_path?': type('string | null').describe(
                        'materialized step path (e.g. "a/b")',
                      ),
                      depth: type('number.integer').describe(
                        'depth in the flow tree (0 for the root flow job)',
                      ),
                      'parent_module_type?': type('string | null').describe(
                        'parent module type (forloopflow, branchall, ...)',
                      ),
                      sibling_index: type('number.integer').describe(
                        '1-based index of this job among siblings sharing the same step',
                      ),
                      sibling_count: type('number.integer').describe(
                        'total number of siblings sharing the same step',
                      ),
                      status:
                        "'success' | 'failure' | 'canceled' | 'skipped' | 'suspended' | 'running' | 'queued'",
                      'success?': 'boolean',
                      'duration_ms?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      'started_at?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                      'result_prefix?': type('string').describe(
                        'result JSON text truncated to the per-entry budget; absent until the job has completed',
                      ),
                      'result_length?': type('number.integer').describe(
                        'full length in characters of the result JSON text (greater than the prefix length when truncated)',
                      ),
                    }),
                  ).array(),
                  'truncated?': type('boolean').describe(
                    'true when the tree has more jobs than the entry cap; entries then hold the depth-first prefix',
                  ),
                  'scope_filtered?': type('boolean').describe(
                    "true when the caller's token is tag-scoped; steps running on other tags are omitted",
                  ),
                  'step_error?': type('string').describe(
                    'set when step was provided but could not be resolved; a diagnostic listing available step ids or iteration statuses',
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    validator(
      'query',
      type({
        'max_result_len?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'step?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_completed_logs_tail/:id',
    describeRoute({
      summary: 'get completed job logs tail',
      operationId: 'getCompletedJobLogsTail',
      tags: ['job'],
      responses: {
        '200': {
          description: 'completed job logs tail',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_args/:id',
    describeRoute({
      summary: 'get job args',
      operationId: 'getJobArgs',
      tags: ['job'],
      responses: {
        '200': { description: 'job args', content: { 'application/json': { schema: {} } } },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs_u/queue/get_started_at_by_ids',
    describeRoute({
      summary: 'get started at by ids',
      operationId: 'getStartedAtByIds',
      tags: ['job'],
      responses: {
        '200': {
          description: 'started at by ids',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).array(),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type('string[]')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/getupdate/:id',
    describeRoute({
      summary: 'get job updates',
      operationId: 'getJobUpdates',
      tags: ['job'],
      responses: {
        '200': {
          description: 'job details',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'running?': 'boolean',
                  'completed?': 'boolean',
                  'new_logs?': 'string',
                  'log_offset?': 'number.integer',
                  'mem_peak?': 'number.integer',
                  'progress?': 'number.integer',
                  'stream_offset?': 'number.integer',
                  'new_result_stream?': 'string',
                  'flow_status?': FlowStatusSchema,
                  'workflow_as_code_status?': WorkflowStatusSchema,
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    validator(
      'query',
      type({
        'running?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'log_offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'stream_offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'get_progress?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'no_logs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/getupdate_sse/:id',
    describeRoute({
      summary: 'get job updates via server-sent events',
      operationId: 'getJobUpdatesSSE',
      tags: ['job'],
      responses: {
        '200': {
          description: 'server-sent events stream of job updates',
          content: { 'text/event-stream': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    validator(
      'query',
      type({
        'running?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'log_offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'stream_offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'get_progress?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'only_result?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'no_logs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fast?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_log_file/:path',
    describeRoute({
      summary: 'get log file from object store',
      operationId: 'getLogFileFromStore',
      tags: ['job'],
      responses: {
        '200': {
          description: 'job log',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_flow_debug_info/:id',
    describeRoute({
      summary: 'get flow debug info',
      operationId: 'getFlowDebugInfo',
      tags: ['job'],
      responses: {
        '200': {
          description: 'flow debug info details',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/completed/get/:id',
    describeRoute({
      summary: 'get completed job',
      operationId: 'getCompletedJob',
      tags: ['job'],
      responses: {
        '200': {
          description: 'job details',
          content: { 'application/json': { schema: resolver(CompletedJobSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/completed/get_result/:id',
    describeRoute({
      summary: 'get completed job result',
      operationId: 'getCompletedJobResult',
      tags: ['job'],
      responses: {
        '200': { description: 'result', content: { 'application/json': { schema: {} } } },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    validator(
      'query',
      type({
        'suspended_job?': 'string',
        'resume_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'secret?': 'string',
        'approver?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/completed/get_result_shape/:id',
    describeRoute({
      summary: "get the outline of a completed job's result",
      description:
        "The JSON length and keys of a completed job's result, or of the value at `json_path`\nin it, and the same for each of the first 100 elements of a list. Lets a viewer offer\nthe parts of a result too large to send inline without reading all of it.\n",
      operationId: 'getCompletedJobResultShape',
      tags: ['job'],
      responses: {
        '200': {
          description: 'result outline',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  type: type('string').describe(
                    'the JSON type of the value (object, array, string, ...)',
                  ),
                  length: type('number.integer').describe("characters in the value's JSON text"),
                  'keys?': type('string[]').describe('up to 20 of the keys, for an object'),
                  'item_count?': type('number.integer').describe(
                    'the number of elements, for a list',
                  ),
                  'items?': type(type({ length: 'number.integer', 'keys?': 'string[]' }))
                    .array()
                    .describe('the first 100 elements, for a list'),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    validator('query', type({ 'json_path?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/completed/get_result_maybe/:id',
    describeRoute({
      summary: 'get completed job result if job is completed',
      operationId: 'getCompletedJobResultMaybe',
      tags: ['job'],
      responses: {
        '200': {
          description: 'result',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  completed: 'boolean',
                  result: 'unknown',
                  'success?': 'boolean',
                  'started?': 'boolean',
                  'is_skipped?': type('boolean').describe(
                    'set when the job is completed; true if it ended as skipped (also counted as success)',
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    validator(
      'query',
      type({
        'get_started?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'wait_for_child?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/completed/get_timing/:id',
    describeRoute({
      summary: 'get completed job timing',
      operationId: 'getCompletedJobTiming',
      tags: ['job'],
      responses: {
        '200': {
          description: 'job timing details',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  created_at: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                  'started_at?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                  'duration_ms?': 'number.integer',
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/dispatch_events/:id',
    describeRoute({
      summary: 'list asset-trigger dispatch events for a producer job',
      description:
        "Returns the chronological log of decisions the asset-trigger dispatcher made after this producer job completed. Each row is one (subscriber, asset write) decision: `dispatched` (with `child_job_id`), `join_pending` (with `received_inputs` / `required_inputs` / `partition`), or `skipped` (with `reason`). Rows are reaped automatically when the producer's `v2_job` row is deleted by the retention sweep.\n",
      operationId: 'listDispatchEvents',
      tags: ['job'],
      responses: {
        '200': {
          description: 'dispatch events for this producer job',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    subscriber_path: 'string',
                    asset_kind:
                      "'s3object' | 'resource' | 'variable' | 'ducklake' | 'datatable' | 'volume' | 'dbt'",
                    asset_path: 'string',
                    outcome: "'dispatched' | 'join_pending' | 'skipped'",
                    'child_job_id?': 'string.uuid',
                    'partition?': 'string',
                    'received_inputs?': 'number.integer',
                    'required_inputs?': 'number.integer',
                    'debounce_s?': 'number.integer',
                    'reason?': 'string',
                    created_at: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  }),
                ).array(),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/asset_dispatch_edges',
    describeRoute({
      summary: 'list asset-cascade producer→child job edges for a folder',
      description:
        "Returns the `dispatched` asset-trigger edges (producer job → child job) whose subscriber lives under `path_start`. Lets a pipeline view reconstruct the cascade tree of a folder by job id and group connected runs. Visibility follows the producer job's RLS.\n",
      operationId: 'listAssetDispatchEdges',
      tags: ['job'],
      responses: {
        '200': {
          description: 'asset-cascade edges for the folder',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    producer_job_id: 'string.uuid',
                    'child_job_id?': type('string.uuid').describe(
                      'Set for `dispatched`; absent for `join_pending` inputs.',
                    ),
                    subscriber_path: 'string',
                    outcome: "'dispatched' | 'join_pending'",
                    asset_kind:
                      "'s3object' | 'resource' | 'variable' | 'ducklake' | 'datatable' | 'volume' | 'dbt'",
                    asset_path: 'string',
                    created_at: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  }),
                ).array(),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        path_start: 'string',
        'created_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/completed/delete/:id',
    describeRoute({
      summary: 'delete completed job (erase content but keep run id)',
      operationId: 'deleteCompletedJob',
      tags: ['job'],
      responses: {
        '200': {
          description: 'job details',
          content: { 'application/json': { schema: resolver(CompletedJobSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/completed/resolve',
    describeRoute({
      summary: 'mark failed or canceled jobs as resolved',
      description:
        'Marks failed or canceled jobs as handled so triage surfaces stop showing them as unhandled. The job status itself is unchanged. Returns the ids actually resolved: ids that are not visible to the caller or neither failed nor were canceled are silently skipped.',
      operationId: 'resolveCompletedJobs',
      tags: ['job'],
      responses: {
        '200': {
          description: 'ids of the jobs that were resolved',
          content: { 'application/json': { schema: resolver(type('string.uuid[]')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        job_ids: type('string.uuid[]').and(type('unknown[] <= 1000')),
        'note?': type('string')
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
          .describe(
            "a person's explanation of why the failure is considered handled. Enterprise-only: ignored outside enterprise",
          ),
        'superseded_by?': type('string.uuid').describe(
          "id of a later successful run of the same runnable that supersedes the failure. Verified server-side, and the resulting note is the server's own wording, so it is recorded regardless of licence. A claim that cannot be verified resolves nothing",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/completed/unresolve',
    describeRoute({
      summary: 'remove the resolution of failed jobs',
      operationId: 'unresolveCompletedJobs',
      tags: ['job'],
      responses: {
        '200': {
          description: 'ids of the jobs that were unresolved',
          content: { 'application/json': { schema: resolver(type('string.uuid[]')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ job_ids: type('string.uuid[]').and(type('unknown[] <= 1000')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs_u/queue/cancel/:id',
    describeRoute({
      summary: 'cancel queued or running job',
      operationId: 'cancelQueuedJob',
      tags: ['job'],
      responses: {
        '200': {
          description: 'job canceled',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    validator('json', type({ 'reason?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs_u/queue/cancel_persistent/:path',
    describeRoute({
      summary: 'cancel all queued jobs for persistent script',
      operationId: 'cancelPersistentQueuedJobs',
      tags: ['job'],
      responses: {
        '200': {
          description: 'persistent job scaled down to zero',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator('json', type({ 'reason?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs_u/queue/force_cancel/:id',
    describeRoute({
      summary: 'force cancel queued job',
      operationId: 'forceCancelQueuedJob',
      tags: ['job'],
      responses: {
        '200': {
          description: 'job canceled',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    validator('json', type({ 'reason?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/queue/position/:scheduled_for',
    describeRoute({
      summary: 'get queue position for a job',
      operationId: 'getQueuePosition',
      tags: ['job'],
      responses: {
        '200': {
          description: 'queue position information',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'position?': type('number.integer').describe(
                    'The position in queue (1-based), null if not in queue or already running',
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        scheduled_for: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('The scheduled for timestamp in milliseconds'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/queue/scheduled_for/:id',
    describeRoute({
      summary: 'get scheduled for timestamp for a job',
      operationId: 'getScheduledFor',
      tags: ['job'],
      responses: {
        '200': {
          description: 'scheduled for timestamp',
          content: { 'application/json': { schema: resolver(type('number.integer')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/job_signature/:id/:resume_id',
    describeRoute({
      summary: 'create an HMac signature given a job id and a resume id',
      operationId: 'createJobSignature',
      tags: ['job'],
      responses: {
        '200': {
          description: 'job signature',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        id: 'string.uuid',
        resume_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('query', type({ 'approver?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/resume_urls/:id/:resume_id',
    describeRoute({
      summary: 'get resume urls given a job_id, resume_id and a nonce to resume a flow',
      operationId: 'getResumeUrls',
      tags: ['job'],
      responses: {
        '200': {
          description: 'url endpoints',
          content: {
            'application/json': {
              schema: resolver(
                type({ approvalPage: 'string', resume: 'string', cancel: 'string' }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        id: 'string.uuid',
        resume_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'approver?': 'string',
        'flow_level?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/wac_approval_urls/:id/:step_key',
    describeRoute({
      summary:
        'get the resume urls bound to a specific wait_for_approval step of a workflow-as-code job',
      operationId: 'getWacApprovalUrls',
      tags: ['job'],
      responses: {
        '200': {
          description: 'url endpoints',
          content: {
            'application/json': {
              schema: resolver(
                type({ approvalPage: 'string', resume: 'string', cancel: 'string' }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid', step_key: 'string' })),
    validator('query', type({ 'approver?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/slack_approval/:id',
    describeRoute({
      summary: 'generate interactive slack approval for suspended job',
      operationId: 'getSlackApprovalPayload',
      tags: ['job'],
      responses: { '200': { description: 'Interactive slack approval message sent successfully' } },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    validator(
      'query',
      type({
        'approver?': 'string',
        'message?': 'string',
        slack_resource_path: 'string',
        channel_id: 'string',
        flow_step_id: 'string',
        'default_args_json?': 'string',
        'dynamic_enums_json?': 'string',
        'resume_button_text?': 'string',
        'cancel_button_text?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/teams_approval/:id',
    describeRoute({
      summary: 'generate interactive teams approval for suspended job',
      operationId: 'getTeamsApprovalPayload',
      tags: ['job'],
      responses: { '200': { description: 'Interactive slack approval message sent successfully' } },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    validator(
      'query',
      type({
        'approver?': 'string',
        'message?': 'string',
        team_name: 'string',
        channel_name: 'string',
        flow_step_id: 'string',
        'default_args_json?': 'string',
        'dynamic_enums_json?': 'string',
        'resume_button_text?': 'string',
        'cancel_button_text?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs_u/flow/resume_suspended/:job_id',
    describeRoute({
      summary: 'resume or cancel a suspended flow/WAC job',
      description:
        'Resume or cancel a suspended flow/WAC job. Uses approval rules to determine authorization. Either a valid approval_token or an authenticated session is required.\n',
      operationId: 'resumeSuspended',
      tags: ['job'],
      responses: {
        '201': {
          description: 'job resumed',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', job_id: 'string.uuid' })),
    validator(
      'json',
      type({
        'payload?': type('unknown').describe(
          "payload to send to the resumed job. On a denial, a string `reason` in it is shown in the step's error and the audit log.\n",
        ),
        'approval_token?': type('string').describe('approval token for unauthenticated access'),
        'approved?': type('boolean').describe(
          'whether to approve (true) or cancel (false) the job',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/flow/approval_info/:job_id',
    describeRoute({
      summary: 'get approval info for a suspended flow/WAC job',
      description:
        'Get approval info for a suspended flow/WAC job. Returns form schema, approval rules, and whether the current user can approve. Either a valid token query parameter or an authenticated session is required.\n',
      operationId: 'getApprovalInfo',
      tags: ['job'],
      responses: {
        '200': {
          description: 'approval info',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  flow_id: 'string.uuid',
                  'form_schema?': type('unknown').describe('form schema for the approval step'),
                  'description?': type('unknown').describe('description of the approval step'),
                  'approval_conditions?': type({
                    user_auth_required: 'boolean',
                    user_groups_required: 'string[]',
                    self_approval_disabled: 'boolean',
                  }),
                  can_approve: type('boolean').describe(
                    'whether the current user/token holder can approve',
                  ),
                  user_auth_required: type('boolean').describe(
                    'whether user authentication is required to approve',
                  ),
                  'hide_cancel?': type('boolean').describe(
                    'whether to hide the cancel button in the UI',
                  ),
                  skin: type("'detailed' | 'minimal'").describe(
                    'how the approval page presents the request',
                  ),
                  'step_summary?': type('string').describe(
                    'summary of the approval step, for the page title',
                  ),
                  'flow_summary?': type('string').describe(
                    'summary of the flow or workflow the approval belongs to',
                  ),
                  'required_events?': type('number.integer').describe(
                    'approvals the step requires; absent for a workflow as code',
                  ),
                  approvers: type(
                    type({
                      resume_id: 'number.integer',
                      approver: 'string',
                      'approved_at?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                      'approved?': 'boolean',
                    }),
                  ).array(),
                  'view_token?': type('string').describe(
                    "Share-read-link token for the flow. An authenticated workspace member can append it as a `view_token` query param on the run page to read a flow they don't otherwise have access to.",
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', job_id: 'string.uuid' })),
    validator('query', type({ 'token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/resume/:id/:resume_id/:signature',
    describeRoute({
      summary: 'resume a job for a suspended flow',
      operationId: 'resumeSuspendedJobGet',
      tags: ['job'],
      responses: {
        '201': {
          description: 'job resumed',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        id: 'string.uuid',
        resume_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        signature: 'string',
      }),
    ),
    validator('query', type({ 'payload?': 'string', 'approver?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs_u/resume/:id/:resume_id/:signature',
    describeRoute({
      summary: 'resume a job for a suspended flow',
      operationId: 'resumeSuspendedJobPost',
      tags: ['job'],
      responses: {
        '201': {
          description: 'job resumed',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        id: 'string.uuid',
        resume_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        signature: 'string',
      }),
    ),
    validator('query', type({ 'approver?': 'string' })),
    validator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/flow/user_states/:id/:key',
    describeRoute({
      summary: 'get flow user state at a given key',
      operationId: 'getFlowUserState',
      tags: ['job'],
      responses: {
        '200': {
          description: 'flow user state updated',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid', key: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/flow/user_states/:id/:key',
    describeRoute({
      summary: 'set flow user state at a given key',
      operationId: 'setFlowUserState',
      tags: ['job'],
      responses: {
        '200': {
          description: 'flow user state updated',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid', key: 'string' })),
    validator('json', type('unknown')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs/flow/resume/:id',
    describeRoute({
      summary: 'resume a job for a suspended flow as an owner',
      operationId: 'resumeSuspendedFlowAsOwner',
      tags: ['job'],
      responses: {
        '201': {
          description: 'job resumed',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    validator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/cancel/:id/:resume_id/:signature',
    describeRoute({
      summary: 'cancel a job for a suspended flow',
      operationId: 'cancelSuspendedJobGet',
      tags: ['job'],
      responses: {
        '201': {
          description: 'job canceled',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        id: 'string.uuid',
        resume_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        signature: 'string',
      }),
    ),
    validator('query', type({ 'approver?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/jobs_u/cancel/:id/:resume_id/:signature',
    describeRoute({
      summary: 'cancel a job for a suspended flow',
      operationId: 'cancelSuspendedJobPost',
      tags: ['job'],
      responses: {
        '201': {
          description: 'job canceled',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        id: 'string.uuid',
        resume_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        signature: 'string',
      }),
    ),
    validator('query', type({ 'approver?': 'string' })),
    validator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs_u/get_flow/:id/:resume_id/:signature',
    describeRoute({
      summary: 'get parent flow job of suspended job',
      operationId: 'getSuspendedJobFlow',
      tags: ['job'],
      responses: {
        '200': {
          description: 'parent flow details',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  job: JobSchema,
                  approvers: type(
                    type({
                      resume_id: 'number.integer',
                      approver: 'string',
                      'approved_at?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                      'approved?': 'boolean',
                    }),
                  ).array(),
                  'view_token?': type('string').describe(
                    "Share-read-link token for the parent flow. An authenticated workspace member can append it as a `view_token` query param on the run page to read a flow they don't otherwise have access to.",
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        id: 'string.uuid',
        resume_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        signature: 'string',
      }),
    ),
    validator('query', type({ 'approver?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/schedules/create',
    describeRoute({
      summary: 'create schedule',
      operationId: 'createSchedule',
      tags: ['schedule'],
      responses: {
        '201': {
          description: 'schedule created',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', NewScheduleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/schedules/update/:path',
    describeRoute({
      summary: 'update schedule',
      operationId: 'updateSchedule',
      tags: ['schedule'],
      responses: {
        '200': {
          description: 'schedule updated',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator('json', EditScheduleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/schedules/setenabled/:path',
    describeRoute({
      summary: 'set enabled schedule',
      operationId: 'setScheduleEnabled',
      tags: ['schedule'],
      responses: {
        '200': {
          description: 'schedule enabled set',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'json',
      type({
        enabled: 'boolean',
        'force?': type('boolean').describe(
          'Bypass the parent-state conflict warning when enabling a schedule in a fork whose parent has the same path enabled.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/schedules/delete/:path',
    describeRoute({
      summary: 'delete schedule',
      operationId: 'deleteSchedule',
      tags: ['schedule'],
      responses: {
        '200': {
          description: 'schedule deleted',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/schedules/get/:path',
    describeRoute({
      summary: 'get schedule',
      operationId: 'getSchedule',
      tags: ['schedule'],
      responses: {
        '200': {
          description: 'schedule deleted',
          content: {
            'application/json': {
              schema: resolver(type(ScheduleSchema).and(UserDraftOverlaySchema)),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'get_draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/schedules/exists/:path',
    describeRoute({
      summary: 'does schedule exists',
      operationId: 'existsSchedule',
      tags: ['schedule'],
      responses: {
        '200': {
          description: 'schedule exists',
          content: { 'application/json': { schema: resolver(type('boolean')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/schedules/list',
    describeRoute({
      summary: 'list schedules',
      operationId: 'listSchedules',
      tags: ['schedule'],
      responses: {
        '200': {
          description: 'schedule list',
          content: { 'application/json': { schema: resolver(type(ScheduleSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'args?': 'string',
        'path?': 'string',
        'is_flow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'path_start?': 'string',
        'schedule_path?': 'string',
        'description?': 'string',
        'summary?': 'string',
        'broad_filter?': 'string',
        'label?': 'string',
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/schedules/list_with_jobs',
    describeRoute({
      summary: 'list schedules with last 20 jobs',
      operationId: 'listSchedulesWithJobs',
      tags: ['schedule'],
      responses: {
        '200': {
          description: 'schedule list',
          content: { 'application/json': { schema: resolver(type(ScheduleWJobsSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/schedules/setdefaulthandler',
    describeRoute({
      summary: 'Set default error or recoevery handler',
      operationId: 'setDefaultErrorOrRecoveryHandler',
      tags: ['schedule'],
      responses: { '201': { description: 'default error handler set' } },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        handler_type: "'error' | 'recovery' | 'success'",
        override_existing: 'boolean',
        'path?': 'string',
        'extra_args?': type({}),
        'number_of_occurence?': 'number.integer',
        'number_of_occurence_exact?': 'boolean',
        'workspace_handler_muted?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/openapi/generate',
    describeRoute({
      summary: 'generate openapi spec from http routes/webhook',
      operationId: 'generateOpenapiSpec',
      tags: ['openapi'],
      responses: {
        '200': {
          description: 'openapi spec',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', GenerateOpenapiSpecSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/openapi/download',
    describeRoute({
      summary: 'Download the OpenAPI v3.1 spec as a file',
      operationId: 'DownloadOpenapiSpec',
      tags: ['openapi'],
      responses: {
        '200': {
          description: 'Downloaded OpenAPI spec',
          content: { 'application/octet-stream': { schema: resolver(type('File')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', GenerateOpenapiSpecSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/http_triggers/create_many',
    describeRoute({
      summary: 'create many HTTP triggers',
      operationId: 'createHttpTriggers',
      tags: ['http_trigger'],
      responses: {
        '201': {
          description: 'http trigger created',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type(NewHttpTriggerSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/http_triggers/create',
    describeRoute({
      summary: 'create http trigger',
      operationId: 'createHttpTrigger',
      tags: ['http_trigger'],
      responses: {
        '201': {
          description: 'http trigger created',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', NewHttpTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/http_triggers/update/:path',
    describeRoute({
      summary: 'update http trigger',
      operationId: 'updateHttpTrigger',
      tags: ['http_trigger'],
      responses: {
        '200': {
          description: 'http trigger updated',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator('json', EditHttpTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/http_triggers/delete/:path',
    describeRoute({
      summary: 'delete http trigger',
      operationId: 'deleteHttpTrigger',
      tags: ['http_trigger'],
      responses: {
        '200': {
          description: 'http trigger deleted',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/http_triggers/get/:path',
    describeRoute({
      summary: 'get http trigger',
      operationId: 'getHttpTrigger',
      tags: ['http_trigger'],
      responses: {
        '200': {
          description: 'http trigger deleted',
          content: {
            'application/json': {
              schema: resolver(type(HttpTriggerSchema).and(UserDraftOverlaySchema)),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'get_draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/http_triggers/list',
    describeRoute({
      summary: 'list http triggers',
      operationId: 'listHttpTriggers',
      tags: ['http_trigger'],
      responses: {
        '200': {
          description: 'http trigger list',
          content: { 'application/json': { schema: resolver(type(HttpTriggerSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'path?': 'string',
        'is_flow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'path_start?': 'string',
        'label?': 'string',
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/http_triggers/exists/:path',
    describeRoute({
      summary: 'does http trigger exists',
      operationId: 'existsHttpTrigger',
      tags: ['http_trigger'],
      responses: {
        '200': {
          description: 'http trigger exists',
          content: { 'application/json': { schema: resolver(type('boolean')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/http_triggers/route_exists',
    describeRoute({
      summary: 'does route exists',
      operationId: 'existsRoute',
      tags: ['http_trigger'],
      responses: {
        '200': {
          description: 'route exists',
          content: { 'application/json': { schema: resolver(type('boolean')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        route_path: 'string',
        http_method: HttpMethodSchema,
        'trigger_path?': 'string',
        'workspaced_route?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/http_triggers/setmode/:path',
    describeRoute({
      summary: 'enable/disable http trigger',
      operationId: 'setHttpTriggerMode',
      tags: ['http_trigger'],
      responses: {
        '200': {
          description: 'http trigger enable/disable',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'json',
      type({
        mode: TriggerModeSchema,
        'force?': type('boolean').describe(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/websocket_triggers/create',
    describeRoute({
      summary: 'create websocket trigger',
      operationId: 'createWebsocketTrigger',
      tags: ['websocket_trigger'],
      responses: {
        '201': {
          description: 'websocket trigger created',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', NewWebsocketTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/websocket_triggers/update/:path',
    describeRoute({
      summary: 'update websocket trigger',
      operationId: 'updateWebsocketTrigger',
      tags: ['websocket_trigger'],
      responses: {
        '200': {
          description: 'websocket trigger updated',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator('json', EditWebsocketTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/websocket_triggers/delete/:path',
    describeRoute({
      summary: 'delete websocket trigger',
      operationId: 'deleteWebsocketTrigger',
      tags: ['websocket_trigger'],
      responses: {
        '200': {
          description: 'websocket trigger deleted',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/websocket_triggers/get/:path',
    describeRoute({
      summary: 'get websocket trigger',
      operationId: 'getWebsocketTrigger',
      tags: ['websocket_trigger'],
      responses: {
        '200': {
          description: 'websocket trigger deleted',
          content: {
            'application/json': {
              schema: resolver(type(WebsocketTriggerSchema).and(UserDraftOverlaySchema)),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'get_draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/websocket_triggers/list',
    describeRoute({
      summary: 'list websocket triggers',
      operationId: 'listWebsocketTriggers',
      tags: ['websocket_trigger'],
      responses: {
        '200': {
          description: 'websocket trigger list',
          content: {
            'application/json': { schema: resolver(type(WebsocketTriggerSchema).array()) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'path?': 'string',
        'is_flow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'path_start?': 'string',
        'label?': 'string',
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/websocket_triggers/exists/:path',
    describeRoute({
      summary: 'does websocket trigger exists',
      operationId: 'existsWebsocketTrigger',
      tags: ['websocket_trigger'],
      responses: {
        '200': {
          description: 'websocket trigger exists',
          content: { 'application/json': { schema: resolver(type('boolean')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/websocket_triggers/setmode/:path',
    describeRoute({
      summary: 'set enabled websocket trigger',
      operationId: 'setWebsocketTriggerMode',
      tags: ['websocket_trigger'],
      responses: {
        '200': {
          description: 'websocket trigger enabled set',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'json',
      type({
        mode: TriggerModeSchema,
        'force?': type('boolean').describe(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/websocket_triggers/test',
    describeRoute({
      summary: 'test websocket connection',
      operationId: 'testWebsocketConnection',
      tags: ['websocket_trigger'],
      responses: {
        '200': {
          description: 'successfuly connected to websocket',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        url: 'string',
        'url_runnable_args?': ScriptArgsSchema,
        can_return_message: 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/kafka_triggers/create',
    describeRoute({
      summary: 'create kafka trigger',
      operationId: 'createKafkaTrigger',
      tags: ['kafka_trigger'],
      responses: {
        '201': {
          description: 'kafka trigger created',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', NewKafkaTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/kafka_triggers/update/:path',
    describeRoute({
      summary: 'update kafka trigger',
      operationId: 'updateKafkaTrigger',
      tags: ['kafka_trigger'],
      responses: {
        '200': {
          description: 'kafka trigger updated',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator('json', EditKafkaTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/kafka_triggers/delete/:path',
    describeRoute({
      summary: 'delete kafka trigger',
      operationId: 'deleteKafkaTrigger',
      tags: ['kafka_trigger'],
      responses: {
        '200': {
          description: 'kafka trigger deleted',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/kafka_triggers/get/:path',
    describeRoute({
      summary: 'get kafka trigger',
      operationId: 'getKafkaTrigger',
      tags: ['kafka_trigger'],
      responses: {
        '200': {
          description: 'kafka trigger deleted',
          content: {
            'application/json': {
              schema: resolver(type(KafkaTriggerSchema).and(UserDraftOverlaySchema)),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'get_draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/kafka_triggers/list',
    describeRoute({
      summary: 'list kafka triggers',
      operationId: 'listKafkaTriggers',
      tags: ['kafka_trigger'],
      responses: {
        '200': {
          description: 'kafka trigger list',
          content: { 'application/json': { schema: resolver(type(KafkaTriggerSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'path?': 'string',
        'is_flow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'path_start?': 'string',
        'label?': 'string',
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/kafka_triggers/exists/:path',
    describeRoute({
      summary: 'does kafka trigger exists',
      operationId: 'existsKafkaTrigger',
      tags: ['kafka_trigger'],
      responses: {
        '200': {
          description: 'kafka trigger exists',
          content: { 'application/json': { schema: resolver(type('boolean')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/kafka_triggers/setmode/:path',
    describeRoute({
      summary: 'set enabled kafka trigger',
      operationId: 'setKafkaTriggerMode',
      tags: ['kafka_trigger'],
      responses: {
        '200': {
          description: 'kafka trigger enabled set',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'json',
      type({
        mode: TriggerModeSchema,
        'force?': type('boolean').describe(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/kafka_triggers/test',
    describeRoute({
      summary: 'test kafka connection',
      operationId: 'testKafkaConnection',
      tags: ['kafka_trigger'],
      responses: {
        '200': {
          description: 'successfuly connected to kafka brokers',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ connection: type({}) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/kafka_triggers/reset_offsets/:path',
    describeRoute({
      summary: 'reset kafka trigger offsets to earliest',
      operationId: 'resetKafkaOffsets',
      tags: ['kafka_trigger'],
      responses: { '200': { description: 'kafka trigger offsets reset successfully' } },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/kafka_triggers/commit_offsets/:path',
    describeRoute({
      summary: 'commit kafka offsets for a specific trigger',
      operationId: 'commitKafkaOffsets',
      tags: ['kafka_trigger'],
      responses: { '200': { description: 'kafka offsets committed successfully' } },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'json',
      type({
        topic: 'string',
        partition: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        offset: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/nats_triggers/create',
    describeRoute({
      summary: 'create nats trigger',
      operationId: 'createNatsTrigger',
      tags: ['nats_trigger'],
      responses: {
        '201': {
          description: 'nats trigger created',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', NewNatsTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/nats_triggers/update/:path',
    describeRoute({
      summary: 'update nats trigger',
      operationId: 'updateNatsTrigger',
      tags: ['nats_trigger'],
      responses: {
        '200': {
          description: 'nats trigger updated',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator('json', EditNatsTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/nats_triggers/delete/:path',
    describeRoute({
      summary: 'delete nats trigger',
      operationId: 'deleteNatsTrigger',
      tags: ['nats_trigger'],
      responses: {
        '200': {
          description: 'nats trigger deleted',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/nats_triggers/get/:path',
    describeRoute({
      summary: 'get nats trigger',
      operationId: 'getNatsTrigger',
      tags: ['nats_trigger'],
      responses: {
        '200': {
          description: 'nats trigger deleted',
          content: {
            'application/json': {
              schema: resolver(type(NatsTriggerSchema).and(UserDraftOverlaySchema)),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'get_draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/nats_triggers/list',
    describeRoute({
      summary: 'list nats triggers',
      operationId: 'listNatsTriggers',
      tags: ['nats_trigger'],
      responses: {
        '200': {
          description: 'nats trigger list',
          content: { 'application/json': { schema: resolver(type(NatsTriggerSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'path?': 'string',
        'is_flow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'path_start?': 'string',
        'label?': 'string',
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/nats_triggers/exists/:path',
    describeRoute({
      summary: 'does nats trigger exists',
      operationId: 'existsNatsTrigger',
      tags: ['nats_trigger'],
      responses: {
        '200': {
          description: 'nats trigger exists',
          content: { 'application/json': { schema: resolver(type('boolean')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/nats_triggers/setmode/:path',
    describeRoute({
      summary: 'set enabled nats trigger',
      operationId: 'setNatsTriggerMode',
      tags: ['nats_trigger'],
      responses: {
        '200': {
          description: 'nats trigger enabled set',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'json',
      type({
        mode: TriggerModeSchema,
        'force?': type('boolean').describe(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/nats_triggers/test',
    describeRoute({
      summary: 'test NATS connection',
      operationId: 'testNatsConnection',
      tags: ['nats_trigger'],
      responses: {
        '200': {
          description: 'successfuly connected to NATS servers',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ connection: type({}) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/sqs_triggers/create',
    describeRoute({
      summary: 'create sqs trigger',
      operationId: 'createSqsTrigger',
      tags: ['sqs_trigger'],
      responses: {
        '201': {
          description: 'sqs trigger created',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', NewSqsTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/sqs_triggers/update/:path',
    describeRoute({
      summary: 'update sqs trigger',
      operationId: 'updateSqsTrigger',
      tags: ['sqs_trigger'],
      responses: {
        '200': {
          description: 'sqs trigger updated',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator('json', EditSqsTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/sqs_triggers/delete/:path',
    describeRoute({
      summary: 'delete sqs trigger',
      operationId: 'deleteSqsTrigger',
      tags: ['sqs_trigger'],
      responses: {
        '200': {
          description: 'sqs trigger deleted',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/sqs_triggers/get/:path',
    describeRoute({
      summary: 'get sqs trigger',
      operationId: 'getSqsTrigger',
      tags: ['sqs_trigger'],
      responses: {
        '200': {
          description: 'sqs trigger deleted',
          content: {
            'application/json': {
              schema: resolver(type(SqsTriggerSchema).and(UserDraftOverlaySchema)),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'get_draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/sqs_triggers/list',
    describeRoute({
      summary: 'list sqs triggers',
      operationId: 'listSqsTriggers',
      tags: ['sqs_trigger'],
      responses: {
        '200': {
          description: 'sqs trigger list',
          content: { 'application/json': { schema: resolver(type(SqsTriggerSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'path?': 'string',
        'is_flow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'path_start?': 'string',
        'label?': 'string',
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/sqs_triggers/exists/:path',
    describeRoute({
      summary: 'does sqs trigger exists',
      operationId: 'existsSqsTrigger',
      tags: ['sqs_trigger'],
      responses: {
        '200': {
          description: 'sqs trigger exists',
          content: { 'application/json': { schema: resolver(type('boolean')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/sqs_triggers/setmode/:path',
    describeRoute({
      summary: 'set enabled sqs trigger',
      operationId: 'setSqsTriggerMode',
      tags: ['sqs_trigger'],
      responses: {
        '200': {
          description: 'sqs trigger enabled set',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'json',
      type({
        mode: TriggerModeSchema,
        'force?': type('boolean').describe(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/sqs_triggers/test',
    describeRoute({
      summary: 'test sqs connection',
      operationId: 'testSqsConnection',
      tags: ['sqs_trigger'],
      responses: {
        '200': {
          description: 'successfuly connected to sqs',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ connection: type({}) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/integrations/list',
    describeRoute({
      summary: 'list available native trigger services',
      operationId: 'listNativeTriggerServices',
      tags: ['workspace_integration'],
      responses: {
        '200': {
          description: 'native trigger services list',
          content: {
            'application/json': { schema: resolver(type(WorkspaceIntegrationsSchema).array()) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/integrations/workspace_apps',
    describeRoute({
      summary: 'list the services this workspace has its own OAuth app for',
      operationId: 'listNativeTriggerWorkspaceApps',
      tags: ['workspace_integration'],
      responses: {
        '200': {
          description: 'services with a workspace OAuth app',
          content: {
            'application/json': { schema: resolver(type(NativeServiceNameSchema).array()) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/integrations/:service_name/required_scopes',
    describeRoute({
      summary: "list the scopes the service's triggers need",
      operationId: 'getNativeTriggerRequiredScopes',
      tags: ['workspace_integration'],
      responses: {
        '200': {
          description: "scopes a connection made for the service's triggers requests",
          content: { 'application/json': { schema: resolver(type('string[]')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', service_name: NativeServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/integrations/:service_name/exists',
    describeRoute({
      summary: 'check if integrations for a particular service exists',
      operationId: 'checkIfNativeTriggersServiceExists',
      tags: ['workspace_integration'],
      responses: {
        '200': {
          description: 'integration exists',
          content: { 'application/json': { schema: resolver(type('boolean')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', service_name: NativeServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/native_triggers/integrations/:service_name/create',
    describeRoute({
      summary: 'create native trigger service',
      operationId: 'createNativeTriggerService',
      tags: ['workspace_integration'],
      responses: {
        '201': {
          description: 'native trigger service created',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', service_name: NativeServiceNameSchema })),
    validator('json', WorkspaceOAuthConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/native_triggers/integrations/:service_name/generate_connect_url',
    describeRoute({
      summary: 'generate the authorize url of a connect made with the workspace OAuth app',
      operationId: 'generateNativeTriggerServiceConnectUrl',
      tags: ['workspace_integration'],
      responses: {
        '200': {
          description: 'native trigger service connect url',
          content: { 'application/json': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', service_name: NativeServiceNameSchema })),
    validator('json', type({ 'scopes?': 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/integrations/:service_name/instance_sharing_available',
    describeRoute({
      summary: 'check if instance-level credential sharing is available for a service',
      operationId: 'checkInstanceSharingAvailable',
      tags: ['workspace_integration'],
      responses: {
        '200': {
          description: 'whether instance sharing is available',
          content: { 'application/json': { schema: resolver(type('boolean')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', service_name: NativeServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/integrations/:service_name/connections',
    describeRoute({
      summary: 'list the native trigger connections of a service the caller can use',
      operationId: 'listNativeTriggerConnections',
      tags: ['workspace_integration'],
      responses: {
        '200': {
          description: 'connections',
          content: {
            'application/json': { schema: resolver(type(NativeTriggerConnectionSchema).array()) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', service_name: NativeServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/native_triggers/integrations/:service_name/connections/delete',
    describeRoute({
      summary: 'disconnect a native trigger connection and delete the triggers using it',
      operationId: 'deleteNativeTriggerConnection',
      tags: ['workspace_integration'],
      responses: {
        '200': {
          description: 'connection deleted',
          content: { 'application/json': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', service_name: NativeServiceNameSchema })),
    validator('query', type({ path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/native_triggers/integrations/:service_name/workspace_connection',
    describeRoute({
      summary:
        'share a connection of this service with every member of the workspace (admin only), or stop sharing',
      operationId: 'setNativeTriggerWorkspaceConnection',
      tags: ['workspace_integration'],
      responses: {
        '200': {
          description: 'workspace connection updated',
          content: { 'application/json': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', service_name: NativeServiceNameSchema })),
    validator(
      'json',
      type({
        'path?': type('string | null').describe('The connection to share, or null to stop sharing'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/native_triggers/integrations/:service_name/delete',
    describeRoute({
      summary: 'delete native trigger service',
      operationId: 'deleteNativeTriggerService',
      tags: ['workspace_integration'],
      responses: {
        '200': {
          description: 'native trigger service deleted',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', service_name: NativeServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/native_triggers/integrations/:service_name/callback',
    describeRoute({
      summary: 'exchange the code of a connect made with the workspace OAuth app',
      operationId: 'nativeTriggerServiceCallback',
      tags: ['workspace_integration'],
      responses: {
        '200': {
          description: 'the token, to save like any connected resource',
          content: { 'application/json': { schema: resolver(TokenResponseSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', service_name: NativeServiceNameSchema })),
    validator('json', type({ code: 'string', state: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/native_triggers/:service_name/create',
    describeRoute({
      summary: 'create native trigger',
      description:
        'Creates a new native trigger for the specified service.\nRequires write access to the script or flow that the trigger will be associated with.\n',
      operationId: 'createNativeTrigger',
      tags: ['native_trigger'],
      responses: {
        '201': {
          description: 'native trigger created',
          content: { 'application/json': { schema: resolver(CreateTriggerResponseSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', service_name: NativeServiceNameSchema })),
    validator('json', NativeTriggerDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/native_triggers/:service_name/update/:external_id',
    describeRoute({
      summary: 'update native trigger',
      description:
        'Updates an existing native trigger.\nRequires write access to the script or flow that the trigger is associated with.\n',
      operationId: 'updateNativeTrigger',
      tags: ['native_trigger'],
      responses: {
        '200': {
          description: 'native trigger updated',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({ workspace: 'string', service_name: NativeServiceNameSchema, external_id: 'string' }),
    ),
    validator('json', NativeTriggerDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/:service_name/get/:external_id',
    describeRoute({
      summary: 'get native trigger',
      description:
        'Retrieves a native trigger by its external ID.\nRequires write access to the script or flow that the trigger is associated with.\n',
      operationId: 'getNativeTrigger',
      tags: ['native_trigger'],
      responses: {
        '200': {
          description: 'native trigger with external configuration',
          content: { 'application/json': { schema: resolver(NativeTriggerWithExternalSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({ workspace: 'string', service_name: NativeServiceNameSchema, external_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/native_triggers/:service_name/delete/:external_id',
    describeRoute({
      summary: 'delete native trigger',
      description:
        'Deletes a native trigger by its external ID.\nRequires write access to the script or flow that the trigger is associated with.\n',
      operationId: 'deleteNativeTrigger',
      tags: ['native_trigger'],
      responses: {
        '200': {
          description: 'native trigger deleted',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({ workspace: 'string', service_name: NativeServiceNameSchema, external_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/native_triggers/:service_name/setenabled/:external_id',
    describeRoute({
      summary: 'set enabled state of native trigger',
      description:
        'Enables or disables a native trigger. A disabled trigger stays registered on the\nexternal service but starts no job when it fires.\nRequires write access to the script or flow that the trigger is associated with.\n',
      operationId: 'setNativeTriggerEnabled',
      tags: ['native_trigger'],
      responses: {
        '200': {
          description: 'native trigger enabled state updated',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({ workspace: 'string', service_name: NativeServiceNameSchema, external_id: 'string' }),
    ),
    validator('json', type({ enabled: 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/:service_name/list',
    describeRoute({
      summary: 'list native triggers',
      description: 'Lists all native triggers for the specified service in the workspace.',
      operationId: 'listNativeTriggers',
      tags: ['native_trigger'],
      responses: {
        '200': {
          description: 'native triggers list',
          content: { 'application/json': { schema: resolver(type(NativeTriggerSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', service_name: NativeServiceNameSchema })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'path?': 'string',
        'is_flow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'label?': 'string',
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/:service_name/exists/:external_id',
    describeRoute({
      summary: 'check if native trigger exists',
      description: 'Checks if a native trigger with the given external ID exists.',
      operationId: 'existsNativeTrigger',
      tags: ['native_trigger'],
      responses: {
        '200': {
          description: 'whether the native trigger exists',
          content: { 'application/json': { schema: resolver(type('boolean')) } },
        },
      },
    }),
    validator(
      'param',
      type({ workspace: 'string', service_name: NativeServiceNameSchema, external_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/native_triggers/:service_name/sync',
    describeRoute({
      summary: 'sync native triggers with external service',
      operationId: 'syncNativeTriggers',
      tags: ['native_trigger'],
      responses: { '200': { description: 'sync completed successfully' } },
    }),
    validator('param', type({ workspace: 'string', service_name: NativeServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/nextcloud/events',
    describeRoute({
      summary: 'list available NextCloud events',
      operationId: 'listNextCloudEvents',
      tags: ['native_trigger'],
      responses: {
        '200': {
          description: 'list of available NextCloud events',
          content: {
            'application/json': { schema: resolver(type(NextCloudEventTypeSchema).array()) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('query', type({ 'connection_path?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/google/calendars',
    describeRoute({
      summary: 'list Google Calendars for the authenticated user',
      operationId: 'listGoogleCalendars',
      tags: ['native_trigger'],
      responses: {
        '200': {
          description: 'list of Google Calendars',
          content: {
            'application/json': { schema: resolver(type(GoogleCalendarEntrySchema).array()) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('query', type({ 'connection_path?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/google/drive/files',
    describeRoute({
      summary: 'list or search Google Drive files',
      operationId: 'listGoogleDriveFiles',
      tags: ['native_trigger'],
      responses: {
        '200': {
          description: 'list of Google Drive files',
          content: { 'application/json': { schema: resolver(GoogleDriveFilesResponseSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'connection_path?': 'string',
        'q?': 'string',
        'parent_id?': 'string',
        'page_token?': 'string',
        'shared_with_me?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/google/drive/shared_drives',
    describeRoute({
      summary: 'list shared drives accessible to the user',
      operationId: 'listGoogleSharedDrives',
      tags: ['native_trigger'],
      responses: {
        '200': {
          description: 'list of shared drives',
          content: {
            'application/json': { schema: resolver(type(SharedDriveEntrySchema).array()) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('query', type({ 'connection_path?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/native_triggers/github/repos',
    describeRoute({
      summary: 'list GitHub repositories accessible to the user',
      operationId: 'listGithubRepos',
      tags: ['native_trigger'],
      responses: {
        '200': {
          description: 'list of GitHub repositories',
          content: {
            'application/json': { schema: resolver(type(GithubRepoEntrySchema).array()) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('query', type({ 'connection_path?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/mqtt_triggers/create',
    describeRoute({
      summary: 'create mqtt trigger',
      operationId: 'createMqttTrigger',
      tags: ['mqtt_trigger'],
      responses: {
        '201': {
          description: 'mqtt trigger created',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', NewMqttTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/mqtt_triggers/update/:path',
    describeRoute({
      summary: 'update mqtt trigger',
      operationId: 'updateMqttTrigger',
      tags: ['mqtt_trigger'],
      responses: {
        '200': {
          description: 'mqtt trigger updated',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator('json', EditMqttTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/mqtt_triggers/delete/:path',
    describeRoute({
      summary: 'delete mqtt trigger',
      operationId: 'deleteMqttTrigger',
      tags: ['mqtt_trigger'],
      responses: {
        '200': {
          description: 'mqtt trigger deleted',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/mqtt_triggers/get/:path',
    describeRoute({
      summary: 'get mqtt trigger',
      operationId: 'getMqttTrigger',
      tags: ['mqtt_trigger'],
      responses: {
        '200': {
          description: 'mqtt trigger deleted',
          content: {
            'application/json': {
              schema: resolver(type(MqttTriggerSchema).and(UserDraftOverlaySchema)),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'get_draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/mqtt_triggers/list',
    describeRoute({
      summary: 'list mqtt triggers',
      operationId: 'listMqttTriggers',
      tags: ['mqtt_trigger'],
      responses: {
        '200': {
          description: 'mqtt trigger list',
          content: { 'application/json': { schema: resolver(type(MqttTriggerSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'path?': 'string',
        'is_flow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'path_start?': 'string',
        'label?': 'string',
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/mqtt_triggers/exists/:path',
    describeRoute({
      summary: 'does mqtt trigger exists',
      operationId: 'existsMqttTrigger',
      tags: ['mqtt_trigger'],
      responses: {
        '200': {
          description: 'mqtt trigger exists',
          content: { 'application/json': { schema: resolver(type('boolean')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/mqtt_triggers/setmode/:path',
    describeRoute({
      summary: 'set enabled mqtt trigger',
      operationId: 'setMqttTriggerMode',
      tags: ['mqtt_trigger'],
      responses: {
        '200': {
          description: 'mqtt trigger enabled set',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'json',
      type({
        mode: TriggerModeSchema,
        'force?': type('boolean').describe(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/mqtt_triggers/test',
    describeRoute({
      summary: 'test mqtt connection',
      operationId: 'testMqttConnection',
      tags: ['mqtt_trigger'],
      responses: {
        '200': {
          description: 'successfully connected to mqtt',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ connection: type({}) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/amqp_triggers/create',
    describeRoute({
      summary: 'create amqp trigger',
      operationId: 'createAmqpTrigger',
      tags: ['amqp_trigger'],
      responses: {
        '201': {
          description: 'amqp trigger created',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', NewAmqpTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/amqp_triggers/update/:path',
    describeRoute({
      summary: 'update amqp trigger',
      operationId: 'updateAmqpTrigger',
      tags: ['amqp_trigger'],
      responses: {
        '200': {
          description: 'amqp trigger updated',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator('json', EditAmqpTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/amqp_triggers/delete/:path',
    describeRoute({
      summary: 'delete amqp trigger',
      operationId: 'deleteAmqpTrigger',
      tags: ['amqp_trigger'],
      responses: {
        '200': {
          description: 'amqp trigger deleted',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/amqp_triggers/get/:path',
    describeRoute({
      summary: 'get amqp trigger',
      operationId: 'getAmqpTrigger',
      tags: ['amqp_trigger'],
      responses: {
        '200': {
          description: 'amqp trigger retrieved',
          content: {
            'application/json': {
              schema: resolver(type(AmqpTriggerSchema).and(UserDraftOverlaySchema)),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'get_draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/amqp_triggers/list',
    describeRoute({
      summary: 'list amqp triggers',
      operationId: 'listAmqpTriggers',
      tags: ['amqp_trigger'],
      responses: {
        '200': {
          description: 'amqp trigger list',
          content: { 'application/json': { schema: resolver(type(AmqpTriggerSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'path?': 'string',
        'is_flow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'path_start?': 'string',
        'label?': 'string',
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/amqp_triggers/exists/:path',
    describeRoute({
      summary: 'does amqp trigger exists',
      operationId: 'existsAmqpTrigger',
      tags: ['amqp_trigger'],
      responses: {
        '200': {
          description: 'amqp trigger exists',
          content: { 'application/json': { schema: resolver(type('boolean')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/amqp_triggers/setmode/:path',
    describeRoute({
      summary: 'set enabled amqp trigger',
      operationId: 'setAmqpTriggerMode',
      tags: ['amqp_trigger'],
      responses: {
        '200': {
          description: 'amqp trigger enabled set',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'json',
      type({
        mode: TriggerModeSchema,
        'force?': type('boolean').describe(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/amqp_triggers/test',
    describeRoute({
      summary: 'test amqp connection',
      operationId: 'testAmqpConnection',
      tags: ['amqp_trigger'],
      responses: {
        '200': {
          description: 'successfully connected to amqp',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        amqp_resource_path: type('string').describe(
          'Path to the AMQP resource containing broker connection configuration',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/gcp_triggers/create',
    describeRoute({
      summary: 'create gcp trigger',
      operationId: 'createGcpTrigger',
      tags: ['gcp_trigger'],
      responses: {
        '201': {
          description: 'gcp trigger created',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', GcpTriggerDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/gcp_triggers/update/:path',
    describeRoute({
      summary: 'update gcp trigger',
      operationId: 'updateGcpTrigger',
      tags: ['gcp_trigger'],
      responses: {
        '200': {
          description: 'gcp trigger updated',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator('json', GcpTriggerDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/gcp_triggers/delete/:path',
    describeRoute({
      summary: 'delete gcp trigger',
      operationId: 'deleteGcpTrigger',
      tags: ['gcp_trigger'],
      responses: {
        '200': {
          description: 'gcp trigger deleted',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/gcp_triggers/get/:path',
    describeRoute({
      summary: 'get gcp trigger',
      operationId: 'getGcpTrigger',
      tags: ['gcp_trigger'],
      responses: {
        '200': {
          description: 'gcp trigger deleted',
          content: {
            'application/json': {
              schema: resolver(type(GcpTriggerSchema).and(UserDraftOverlaySchema)),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'get_draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/gcp_triggers/list',
    describeRoute({
      summary: 'list gcp triggers',
      operationId: 'listGcpTriggers',
      tags: ['gcp_trigger'],
      responses: {
        '200': {
          description: 'gcp trigger list',
          content: { 'application/json': { schema: resolver(type(GcpTriggerSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'path?': 'string',
        'is_flow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'path_start?': 'string',
        'label?': 'string',
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/gcp_triggers/exists/:path',
    describeRoute({
      summary: 'does gcp trigger exists',
      operationId: 'existsGcpTrigger',
      tags: ['gcp_trigger'],
      responses: {
        '200': {
          description: 'gcp trigger exists',
          content: { 'application/json': { schema: resolver(type('boolean')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/gcp_triggers/setmode/:path',
    describeRoute({
      summary: 'set enabled gcp trigger',
      operationId: 'setGcpTriggerMode',
      tags: ['gcp_trigger'],
      responses: {
        '200': {
          description: 'gcp trigger enabled set',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'json',
      type({
        mode: TriggerModeSchema,
        'force?': type('boolean').describe(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/gcp_triggers/test',
    describeRoute({
      summary: 'test gcp connection',
      operationId: 'testGcpConnection',
      tags: ['gcp_trigger'],
      responses: {
        '200': {
          description: 'try to connect to a gcp broker',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ connection: type({}) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/gcp_triggers/subscriptions/delete/:path',
    describeRoute({
      summary: 'delete gcp trigger',
      operationId: 'deleteGcpSubscription',
      tags: ['gcp_trigger'],
      responses: {
        '200': {
          description: 'gcp trigger deleted',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator('json', DeleteGcpSubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/gcp_triggers/subscriptions/delete',
    describeRoute({
      summary:
        "delete a subscription reachable with the instance's application default credentials",
      operationId: 'deleteGcpSubscriptionWithDefaultCredentials',
      tags: ['gcp_trigger'],
      responses: {
        '200': {
          description: 'gcp trigger deleted',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', DeleteGcpSubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/gcp_triggers/topics/list/:path',
    describeRoute({
      summary: 'list all topics of google cloud service',
      operationId: 'listGoogleTopics',
      tags: ['gcp_trigger'],
      responses: {
        '200': {
          description: 'get all google topics',
          content: { 'application/json': { schema: resolver(type('string[]')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator('query', type({ 'project_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/gcp_triggers/topics/list',
    describeRoute({
      summary: "list all topics reachable with the instance's application default credentials",
      operationId: 'listGoogleTopicsWithDefaultCredentials',
      tags: ['gcp_trigger'],
      responses: {
        '200': {
          description: 'get all google topics',
          content: { 'application/json': { schema: resolver(type('string[]')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('query', type({ 'project_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/gcp_triggers/subscriptions/list/:path',
    describeRoute({
      summary: 'list all subscription of a give topic from google cloud service',
      operationId: 'listAllTGoogleTopicSubscriptions',
      tags: ['gcp_trigger'],
      responses: {
        '200': {
          description: 'get all google topic subscriptions name',
          content: { 'application/json': { schema: resolver(type('string[]')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator('json', GetAllTopicSubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/gcp_triggers/subscriptions/list',
    describeRoute({
      summary:
        "list all subscriptions of a topic reachable with the instance's application default credentials",
      operationId: 'listAllTGoogleTopicSubscriptionsWithDefaultCredentials',
      tags: ['gcp_trigger'],
      responses: {
        '200': {
          description: 'get all google topic subscriptions name',
          content: { 'application/json': { schema: resolver(type('string[]')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', GetAllTopicSubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/azure_triggers/create',
    describeRoute({
      summary: 'create an Azure Event Grid trigger',
      operationId: 'createAzureTrigger',
      tags: ['azure_trigger'],
      responses: {
        '201': {
          description: 'azure trigger created',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', AzureTriggerDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/azure_triggers/update/:path',
    describeRoute({
      summary: 'update an Azure Event Grid trigger',
      operationId: 'updateAzureTrigger',
      tags: ['azure_trigger'],
      responses: {
        '200': {
          description: 'azure trigger updated',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator('json', AzureTriggerDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/azure_triggers/delete/:path',
    describeRoute({
      summary: 'delete an Azure Event Grid trigger',
      operationId: 'deleteAzureTrigger',
      tags: ['azure_trigger'],
      responses: {
        '200': {
          description: 'azure trigger deleted',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/azure_triggers/get/:path',
    describeRoute({
      summary: 'get an Azure Event Grid trigger',
      operationId: 'getAzureTrigger',
      tags: ['azure_trigger'],
      responses: {
        '200': {
          description: 'azure trigger',
          content: {
            'application/json': {
              schema: resolver(type(AzureTriggerSchema).and(UserDraftOverlaySchema)),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'get_draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/azure_triggers/list',
    describeRoute({
      summary: 'list azure triggers',
      operationId: 'listAzureTriggers',
      tags: ['azure_trigger'],
      responses: {
        '200': {
          description: 'azure trigger list',
          content: { 'application/json': { schema: resolver(type(AzureTriggerSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'path?': 'string',
        'is_flow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'path_start?': 'string',
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/azure_triggers/exists/:path',
    describeRoute({
      summary: 'check whether an azure trigger exists',
      operationId: 'existsAzureTrigger',
      tags: ['azure_trigger'],
      responses: {
        '200': {
          description: 'true/false',
          content: { 'application/json': { schema: resolver(type('boolean')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/azure_triggers/setmode/:path',
    describeRoute({
      summary: 'set azure trigger mode',
      operationId: 'setAzureTriggerMode',
      tags: ['azure_trigger'],
      responses: {
        '200': {
          description: 'trigger mode updated',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'json',
      type({
        mode: TriggerModeSchema,
        'force?': type('boolean').describe(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/azure_triggers/test',
    describeRoute({
      summary: 'test Azure service principal connection',
      operationId: 'testAzureConnection',
      tags: ['azure_trigger'],
      responses: {
        '200': {
          description: 'connection successful',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', TestAzureConnectionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/azure_triggers/namespaces/topics/list/:path',
    describeRoute({
      summary: 'list topics under an Event Grid Namespace',
      operationId: 'listAzureNamespaceTopics',
      tags: ['azure_trigger'],
      responses: {
        '200': {
          description: 'topic list',
          content: { 'application/json': { schema: resolver(type(type({})).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator('json', AzureListTopicsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/azure_triggers/namespaces/subscriptions/list/:path',
    describeRoute({
      summary: 'list subscriptions under a Namespace topic',
      operationId: 'listAzureNamespaceSubscriptions',
      tags: ['azure_trigger'],
      responses: {
        '200': {
          description: 'subscription list',
          content: { 'application/json': { schema: resolver(type(type({})).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator('json', AzureListSubscriptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/azure_triggers/subscriptions/delete/:path',
    describeRoute({
      summary: 'delete an Event Grid subscription on Azure',
      operationId: 'deleteAzureSubscription',
      tags: ['azure_trigger'],
      responses: {
        '200': {
          description: 'subscription deleted',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator('json', AzureDeleteSubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/azure_triggers/namespaces/list/:path',
    describeRoute({
      summary: 'list Event Grid Namespaces the service principal can access',
      operationId: 'listAzureNamespaces',
      tags: ['azure_trigger'],
      responses: {
        '200': {
          description: 'namespace list',
          content: {
            'application/json': { schema: resolver(type(AzureArmResourceSchema).array()) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/azure_triggers/basic/topics/list/:path',
    describeRoute({
      summary: 'list Basic Event Grid topics + system topics the service principal can access',
      operationId: 'listAzureBasicTopics',
      tags: ['azure_trigger'],
      responses: {
        '200': {
          description: 'topic list',
          content: {
            'application/json': { schema: resolver(type(AzureArmResourceSchema).array()) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/postgres_triggers/postgres/version/:path',
    describeRoute({
      summary: 'get postgres version',
      operationId: 'getPostgresVersion',
      tags: ['postgres_trigger'],
      responses: {
        '200': {
          description: 'postgres version',
          content: { 'application/json': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/postgres_triggers/is_valid_postgres_configuration/:path',
    describeRoute({
      summary: 'check if postgres configuration is set to logical',
      operationId: 'isValidPostgresConfiguration',
      tags: ['postgres_trigger'],
      responses: {
        '200': {
          description: 'boolean that indicates if postgres is set to logical level or not',
          content: { 'application/json': { schema: resolver(type('boolean')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/postgres_triggers/create_template_script',
    describeRoute({
      summary: 'create template script',
      operationId: 'createTemplateScript',
      tags: ['postgres_trigger'],
      responses: {
        '200': {
          description: 'custom id to retrieve template script',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', TemplateScriptSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/postgres_triggers/get_template_script/:id',
    describeRoute({
      summary: 'get template script',
      operationId: 'getTemplateScript',
      tags: ['postgres_trigger'],
      responses: {
        '200': {
          description: 'template script',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/postgres_triggers/slot/list/:path',
    describeRoute({
      summary: 'list postgres replication slot',
      operationId: 'listPostgresReplicationSlot',
      tags: ['postgres_trigger'],
      responses: {
        '200': {
          description: 'list postgres slot',
          content: { 'application/json': { schema: resolver(type(SlotListSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/postgres_triggers/slot/create/:path',
    describeRoute({
      summary: 'create replication slot for postgres',
      operationId: 'createPostgresReplicationSlot',
      tags: ['postgres_trigger'],
      responses: {
        '201': {
          description: 'slot created',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator('json', SlotSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/postgres_triggers/slot/delete/:path',
    describeRoute({
      summary: 'delete postgres replication slot',
      operationId: 'deletePostgresReplicationSlot',
      tags: ['postgres_trigger'],
      responses: {
        '200': {
          description: 'postgres replication slot deleted',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator('json', SlotSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/postgres_triggers/publication/list/:path',
    describeRoute({
      summary: 'list postgres publication',
      operationId: 'listPostgresPublication',
      tags: ['postgres_trigger'],
      responses: {
        '200': {
          description: 'database publication list',
          content: { 'application/json': { schema: resolver(type('string[]')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/postgres_triggers/publication/get/:publication/:path',
    describeRoute({
      summary: 'get postgres publication',
      operationId: 'getPostgresPublication',
      tags: ['postgres_trigger'],
      responses: {
        '200': {
          description: 'postgres publication get',
          content: { 'application/json': { schema: resolver(PublicationDataSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string', publication: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/postgres_triggers/publication/create/:publication/:path',
    describeRoute({
      summary: 'create publication for postgres',
      operationId: 'createPostgresPublication',
      tags: ['postgres_trigger'],
      responses: {
        '201': {
          description: 'publication created',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string', publication: 'string' })),
    validator('json', PublicationDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/postgres_triggers/publication/update/:publication/:path',
    describeRoute({
      summary: 'update publication for postgres',
      operationId: 'updatePostgresPublication',
      tags: ['postgres_trigger'],
      responses: {
        '201': {
          description: 'publication updated',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string', publication: 'string' })),
    validator('json', PublicationDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/postgres_triggers/publication/delete/:publication/:path',
    describeRoute({
      summary: 'delete postgres publication',
      operationId: 'deletePostgresPublication',
      tags: ['postgres_trigger'],
      responses: {
        '200': {
          description: 'postgres publication deleted',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string', publication: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/postgres_triggers/create',
    describeRoute({
      summary: 'create postgres trigger',
      operationId: 'createPostgresTrigger',
      tags: ['postgres_trigger'],
      responses: {
        '201': {
          description: 'postgres trigger created',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', NewPostgresTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/postgres_triggers/update/:path',
    describeRoute({
      summary: 'update postgres trigger',
      operationId: 'updatePostgresTrigger',
      tags: ['postgres_trigger'],
      responses: {
        '200': {
          description: 'postgres trigger updated',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator('json', EditPostgresTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/postgres_triggers/delete/:path',
    describeRoute({
      summary: 'delete postgres trigger',
      operationId: 'deletePostgresTrigger',
      tags: ['postgres_trigger'],
      responses: {
        '200': {
          description: 'postgres trigger deleted',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/postgres_triggers/get/:path',
    describeRoute({
      summary: 'get postgres trigger',
      operationId: 'getPostgresTrigger',
      tags: ['postgres_trigger'],
      responses: {
        '200': {
          description: 'get postgres trigger',
          content: {
            'application/json': {
              schema: resolver(type(PostgresTriggerSchema).and(UserDraftOverlaySchema)),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'get_draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/postgres_triggers/list',
    describeRoute({
      summary: 'list postgres triggers',
      operationId: 'listPostgresTriggers',
      tags: ['postgres_trigger'],
      responses: {
        '200': {
          description: 'postgres trigger list',
          content: {
            'application/json': { schema: resolver(type(PostgresTriggerSchema).array()) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'path?': 'string',
        'is_flow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'path_start?': 'string',
        'label?': 'string',
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/postgres_triggers/exists/:path',
    describeRoute({
      summary: 'does postgres trigger exists',
      operationId: 'existsPostgresTrigger',
      tags: ['postgres_trigger'],
      responses: {
        '200': {
          description: 'postgres trigger exists',
          content: { 'application/json': { schema: resolver(type('boolean')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/postgres_triggers/setmode/:path',
    describeRoute({
      summary: 'set enabled postgres trigger',
      operationId: 'setPostgresTriggerMode',
      tags: ['postgres_trigger'],
      responses: {
        '200': {
          description: 'postgres trigger enabled set',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'json',
      type({
        mode: TriggerModeSchema,
        'force?': type('boolean').describe(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/postgres_triggers/test',
    describeRoute({
      summary: 'test postgres connection',
      operationId: 'testPostgresConnection',
      tags: ['postgres_trigger'],
      responses: {
        '200': {
          description: 'successfuly connected to postgres',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ database: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/email_triggers/create',
    describeRoute({
      summary: 'create email trigger',
      operationId: 'createEmailTrigger',
      tags: ['email_trigger'],
      responses: {
        '201': {
          description: 'email trigger created',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', NewEmailTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/email_triggers/update/:path',
    describeRoute({
      summary: 'update email trigger',
      operationId: 'updateEmailTrigger',
      tags: ['email_trigger'],
      responses: {
        '200': {
          description: 'email trigger updated',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator('json', EditEmailTriggerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/email_triggers/delete/:path',
    describeRoute({
      summary: 'delete email trigger',
      operationId: 'deleteEmailTrigger',
      tags: ['email_trigger'],
      responses: {
        '200': {
          description: 'email trigger deleted',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/email_triggers/get/:path',
    describeRoute({
      summary: 'get email trigger',
      operationId: 'getEmailTrigger',
      tags: ['email_trigger'],
      responses: {
        '200': {
          description: 'email trigger retrieved',
          content: {
            'application/json': {
              schema: resolver(type(EmailTriggerSchema).and(UserDraftOverlaySchema)),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'get_draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/email_triggers/list',
    describeRoute({
      summary: 'list email triggers',
      operationId: 'listEmailTriggers',
      tags: ['email_trigger'],
      responses: {
        '200': {
          description: 'email trigger list',
          content: { 'application/json': { schema: resolver(type(EmailTriggerSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'path?': 'string',
        'is_flow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'path_start?': 'string',
        'label?': 'string',
        'include_draft_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/email_triggers/exists/:path',
    describeRoute({
      summary: 'does email trigger exists',
      operationId: 'existsEmailTrigger',
      tags: ['email_trigger'],
      responses: {
        '200': {
          description: 'email trigger exists',
          content: { 'application/json': { schema: resolver(type('boolean')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/email_triggers/local_part_exists',
    describeRoute({
      summary: 'does email local part exists',
      operationId: 'existsEmailLocalPart',
      tags: ['email_trigger'],
      responses: {
        '200': {
          description: 'email local part exists',
          content: { 'application/json': { schema: resolver(type('boolean')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        local_part: 'string',
        'workspaced_local_part?': 'boolean',
        'trigger_path?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/email_triggers/setmode/:path',
    describeRoute({
      summary: 'enable/disable email trigger',
      operationId: 'setEmailTriggerMode',
      tags: ['email_trigger'],
      responses: {
        '200': {
          description: 'email trigger enable/disable',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'json',
      type({
        mode: TriggerModeSchema,
        'force?': type('boolean').describe(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/groups/list',
    describeRoute({
      summary: 'list groups',
      operationId: 'listGroups',
      tags: ['group'],
      responses: {
        '200': {
          description: 'group list',
          content: { 'application/json': { schema: resolver(type(GroupSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/groups/listnames',
    describeRoute({
      summary: 'list group names',
      operationId: 'listGroupNames',
      tags: ['group'],
      responses: {
        '200': {
          description: 'group list',
          content: { 'application/json': { schema: resolver(type('string[]')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'only_member_of?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/groups/create',
    describeRoute({
      summary: 'create group',
      operationId: 'createGroup',
      tags: ['group'],
      responses: {
        '200': {
          description: 'group created',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ name: 'string', 'summary?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/groups/update/:name',
    describeRoute({
      summary: 'update group',
      operationId: 'updateGroup',
      tags: ['group'],
      responses: {
        '200': {
          description: 'group updated',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', name: 'string' })),
    validator('json', type({ 'summary?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/groups/delete/:name',
    describeRoute({
      summary: 'delete group',
      operationId: 'deleteGroup',
      tags: ['group'],
      responses: {
        '200': {
          description: 'group deleted',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/groups/get/:name',
    describeRoute({
      summary: 'get group',
      operationId: 'getGroup',
      tags: ['group'],
      responses: {
        '200': {
          description: 'group',
          content: { 'application/json': { schema: resolver(GroupSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/groups/adduser/:name',
    describeRoute({
      summary: 'add user to group',
      operationId: 'addUserToGroup',
      tags: ['group'],
      responses: {
        '200': {
          description: 'user added to group',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', name: 'string' })),
    validator('json', type({ 'username?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/groups/removeuser/:name',
    describeRoute({
      summary: 'remove user to group',
      operationId: 'removeUserToGroup',
      tags: ['group'],
      responses: {
        '200': {
          description: 'user removed from group',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', name: 'string' })),
    validator('json', type({ 'username?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/groups_history/get/:name',
    describeRoute({
      summary: 'get group permission history',
      operationId: 'getGroupPermissionHistory',
      tags: ['group'],
      responses: {
        '200': {
          description: 'group permission history',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'id?': 'number.integer',
                    'changed_by?': 'string',
                    'changed_at?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    'change_type?': 'string',
                    'member_affected?': 'string | null',
                  }),
                ).array(),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', name: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/triggers_history/list',
    describeRoute({
      summary: 'list the history of schedule and trigger modifications',
      operationId: 'listTriggerHistory',
      tags: ['trigger'],
      responses: {
        '200': {
          description: 'trigger history',
          content: {
            'application/json': { schema: resolver(type(TriggerHistoryEntrySchema).array()) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'trigger_kind?': 'string',
        'path?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/folders/list',
    describeRoute({
      summary: 'list folders',
      operationId: 'listFolders',
      tags: ['folder'],
      responses: {
        '200': {
          description: 'folder list',
          content: { 'application/json': { schema: resolver(type(FolderSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/folders/listnames',
    describeRoute({
      summary: 'list folder names',
      operationId: 'listFolderNames',
      tags: ['folder'],
      responses: {
        '200': {
          description: 'folder list',
          content: { 'application/json': { schema: resolver(type('string[]')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'only_member_of?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/folders/create',
    describeRoute({
      summary: 'create folder',
      operationId: 'createFolder',
      tags: ['folder'],
      responses: {
        '200': {
          description: 'folder created',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        name: 'string',
        'display_name?': type('string').describe('Defaults to the name.'),
        'summary?': 'string',
        'owners?': 'string[]',
        'extra_perms?': type({ '[string]': 'boolean' }),
        'default_permissioned_as?': FolderDefaultPermissionedAsSchema,
        'labels?': 'string[]',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/folders/update/:name',
    describeRoute({
      summary: 'update folder',
      operationId: 'updateFolder',
      tags: ['folder'],
      responses: {
        '200': {
          description: 'folder updated',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', name: 'string' })),
    validator(
      'json',
      type({
        'summary?': 'string',
        'display_name?': 'string',
        'owners?': 'string[]',
        'extra_perms?': type({ '[string]': 'boolean' }),
        'default_permissioned_as?': FolderDefaultPermissionedAsSchema,
        'labels?': 'string[]',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/folders/delete/:name',
    describeRoute({
      summary: 'delete folder',
      operationId: 'deleteFolder',
      tags: ['folder'],
      responses: {
        '200': {
          description: 'folder deleted',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/folders/get/:name',
    describeRoute({
      summary: 'get folder',
      operationId: 'getFolder',
      tags: ['folder'],
      responses: {
        '200': {
          description: 'folder',
          content: { 'application/json': { schema: resolver(FolderSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/folders/exists/:name',
    describeRoute({
      summary: 'exists folder',
      operationId: 'existsFolder',
      tags: ['folder'],
      responses: {
        '200': {
          description: 'folder exists',
          content: { 'application/json': { schema: resolver(type('boolean')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/folders/getusage/:name',
    describeRoute({
      summary: 'get folder usage',
      operationId: 'getFolderUsage',
      tags: ['folder'],
      responses: {
        '200': {
          description: 'folder',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  scripts: 'number',
                  flows: 'number',
                  apps: 'number',
                  resources: type('number').describe('resources other than AI agents'),
                  agents: type('number').describe('saved AI agents (resources of type `ai_agent`)'),
                  variables: 'number',
                  schedules: 'number',
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/folders/addowner/:name',
    describeRoute({
      summary: 'add owner to folder',
      operationId: 'addOwnerToFolder',
      tags: ['folder'],
      responses: {
        '200': {
          description: 'owner added to folder',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', name: 'string' })),
    validator('json', type({ owner: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/folders/removeowner/:name',
    describeRoute({
      summary: 'remove owner to folder',
      operationId: 'removeOwnerToFolder',
      tags: ['folder'],
      responses: {
        '200': {
          description: 'owner removed from folder',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', name: 'string' })),
    validator('json', type({ owner: 'string', 'write?': 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/folders_history/get/:name',
    describeRoute({
      summary: 'get folder permission history',
      operationId: 'getFolderPermissionHistory',
      tags: ['folder'],
      responses: {
        '200': {
          description: 'folder permission history',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'id?': 'number.integer',
                    'changed_by?': 'string',
                    'changed_at?': type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    'change_type?': 'string',
                    'affected?': 'string | null',
                  }),
                ).array(),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', name: 'string' })),
    validator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/access/get',
    describeRoute({
      summary: 'list what a workspace member or group can reach, and why',
      description:
        'Workspace admins can query any principal; other members only themselves and the groups\nthey belong to. An admin principal reaches everything, so `items` is empty.\n',
      operationId: 'getPrincipalAccess',
      tags: ['granular_acl'],
      responses: {
        '200': {
          description: "the principal's access",
          content: { 'application/json': { schema: resolver(PrincipalAccessSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('query', type({ principal: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/acls/get/:kind/:path',
    describeRoute({
      summary: 'get granular acls',
      operationId: 'getGranularAcls',
      tags: ['granular_acl'],
      responses: {
        '200': {
          description: 'acls',
          content: { 'application/json': { schema: resolver(type({ '[string]': 'boolean' })) } },
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        path: 'string',
        kind: type.enumerated(
          'script',
          'group_',
          'resource',
          'schedule',
          'variable',
          'flow',
          'folder',
          'app',
          'raw_app',
          'http_trigger',
          'websocket_trigger',
          'kafka_trigger',
          'nats_trigger',
          'postgres_trigger',
          'mqtt_trigger',
          'amqp_trigger',
          'gcp_trigger',
          'azure_trigger',
          'sqs_trigger',
          'email_trigger',
          'volume',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/acls/add/:kind/:path',
    describeRoute({
      summary: 'add granular acls',
      operationId: 'addGranularAcls',
      tags: ['granular_acl'],
      responses: {
        '200': {
          description: 'granular acl added',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        path: 'string',
        kind: type.enumerated(
          'script',
          'group_',
          'resource',
          'schedule',
          'variable',
          'flow',
          'folder',
          'app',
          'raw_app',
          'http_trigger',
          'websocket_trigger',
          'kafka_trigger',
          'nats_trigger',
          'postgres_trigger',
          'mqtt_trigger',
          'amqp_trigger',
          'gcp_trigger',
          'azure_trigger',
          'sqs_trigger',
          'email_trigger',
          'volume',
        ),
      }),
    ),
    validator('json', type({ owner: 'string', 'write?': 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/acls/remove/:kind/:path',
    describeRoute({
      summary: 'remove granular acls',
      operationId: 'removeGranularAcls',
      tags: ['granular_acl'],
      responses: {
        '200': {
          description: 'granular acl removed',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        path: 'string',
        kind: type.enumerated(
          'script',
          'group_',
          'resource',
          'schedule',
          'variable',
          'flow',
          'folder',
          'app',
          'raw_app',
          'http_trigger',
          'websocket_trigger',
          'kafka_trigger',
          'nats_trigger',
          'postgres_trigger',
          'mqtt_trigger',
          'amqp_trigger',
          'gcp_trigger',
          'azure_trigger',
          'sqs_trigger',
          'email_trigger',
          'volume',
        ),
      }),
    ),
    validator('json', type({ owner: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/capture/set_config',
    describeRoute({
      summary: 'set capture config',
      operationId: 'setCaptureConfig',
      tags: ['capture'],
      responses: {
        '200': {
          description: 'capture config set',
          content: { 'application/json': { schema: resolver(type({})) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        trigger_kind: CaptureTriggerKindSchema,
        path: 'string',
        is_flow: 'boolean',
        'trigger_config?': type({}),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/capture/ping_config/:trigger_kind/:runnable_kind/:path',
    describeRoute({
      summary: 'ping capture config',
      operationId: 'pingCaptureConfig',
      tags: ['capture'],
      responses: { '200': { description: 'capture config pinged' } },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        trigger_kind: CaptureTriggerKindSchema,
        runnable_kind: "'script' | 'flow'",
        path: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/capture/get_configs/:runnable_kind/:path',
    describeRoute({
      summary: 'get capture configs for a script or flow',
      operationId: 'getCaptureConfigs',
      tags: ['capture'],
      responses: {
        '200': {
          description: 'capture configs for a script or flow',
          content: { 'application/json': { schema: resolver(type(CaptureConfigSchema).array()) } },
        },
      },
    }),
    validator(
      'param',
      type({ workspace: 'string', runnable_kind: "'script' | 'flow'", path: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/capture/list/:runnable_kind/:path',
    describeRoute({
      summary: 'list captures for a script or flow',
      operationId: 'listCaptures',
      tags: ['capture'],
      responses: {
        '200': {
          description: 'list of captures for a script or flow',
          content: { 'application/json': { schema: resolver(type(CaptureSchema).array()) } },
        },
      },
    }),
    validator(
      'param',
      type({ workspace: 'string', runnable_kind: "'script' | 'flow'", path: 'string' }),
    ),
    validator(
      'query',
      type({
        'trigger_kind?': CaptureTriggerKindSchema,
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/capture/move/:runnable_kind/:path',
    describeRoute({
      summary: 'move captures and configs for a script or flow',
      operationId: 'moveCapturesAndConfigs',
      tags: ['capture'],
      responses: {
        '200': {
          description: 'captures and configs moved',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({ workspace: 'string', runnable_kind: "'script' | 'flow'", path: 'string' }),
    ),
    validator('json', type({ 'new_path?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/capture/:id',
    describeRoute({
      summary: 'get a capture',
      operationId: 'getCapture',
      tags: ['capture'],
      responses: {
        '200': {
          description: 'capture',
          content: { 'application/json': { schema: resolver(CaptureSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/capture/:id',
    describeRoute({
      summary: 'delete a capture',
      operationId: 'deleteCapture',
      tags: ['capture'],
      responses: { '200': { description: 'capture deleted' } },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/favorites/star',
    describeRoute({
      summary: 'star item',
      operationId: 'star',
      tags: ['favorite'],
      responses: { '200': { description: 'star item' } },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        'path?': 'string',
        'favorite_kind?': "'flow' | 'app' | 'script' | 'raw_app' | 'asset' | 'agent'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/favorites/unstar',
    describeRoute({
      summary: 'unstar item',
      operationId: 'unstar',
      tags: ['favorite'],
      responses: { '200': { description: 'unstar item' } },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({
        'path?': 'string',
        'favorite_kind?': "'flow' | 'app' | 'script' | 'raw_app' | 'asset' | 'agent'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/inputs/history',
    describeRoute({
      summary: 'List Inputs used in previously completed jobs',
      operationId: 'getInputHistory',
      tags: ['input'],
      responses: {
        '200': {
          description: 'Input history for completed jobs',
          content: { 'application/json': { schema: resolver(type(InputSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'runnable_id?': 'string',
        'runnable_type?': RunnableTypeSchema,
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'args?': 'string',
        'include_preview?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/inputs/:jobOrInputId/args',
    describeRoute({
      summary: 'Get args from history or saved input',
      operationId: 'getArgsFromHistoryOrSavedInput',
      tags: ['input'],
      responses: {
        '200': { description: 'args', content: { 'application/json': { schema: {} } } },
      },
    }),
    validator('param', type({ workspace: 'string', jobOrInputId: 'string' })),
    validator(
      'query',
      type({
        'input?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'allow_large?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/inputs/list',
    describeRoute({
      summary: 'List saved Inputs for a Runnable',
      operationId: 'listInputs',
      tags: ['input'],
      responses: {
        '200': {
          description: 'Saved Inputs for a Runnable',
          content: { 'application/json': { schema: resolver(type(InputSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'runnable_id?': 'string',
        'runnable_type?': RunnableTypeSchema,
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/inputs/create',
    describeRoute({
      summary: 'Create an Input for future use in a script or flow',
      operationId: 'createInput',
      tags: ['input'],
      responses: {
        '201': {
          description: 'Input created',
          content: { 'text/plain': { schema: resolver(type('string.uuid')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('query', type({ 'runnable_id?': 'string', 'runnable_type?': RunnableTypeSchema })),
    validator('json', CreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/inputs/update',
    describeRoute({
      summary: 'Update an Input',
      operationId: 'updateInput',
      tags: ['input'],
      responses: {
        '201': {
          description: 'Input updated',
          content: { 'text/plain': { schema: resolver(type('string.uuid')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', UpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/inputs/delete/:input',
    describeRoute({
      summary: 'Delete a Saved Input',
      operationId: 'deleteInput',
      tags: ['input'],
      responses: {
        '200': {
          description: 'Input deleted',
          content: { 'text/plain': { schema: resolver(type('string.uuid')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', input: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/job_helpers/duckdb_connection_settings',
    describeRoute({
      summary:
        'Converts an S3 resource to the set of instructions necessary to connect DuckDB to an S3 bucket',
      operationId: 'duckdbConnectionSettings',
      tags: ['helpers'],
      responses: {
        '200': {
          description: 'Connection settings',
          content: {
            'application/json': {
              schema: resolver(type({ 'connection_settings_str?': 'string' })),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ 's3_resource?': S3ResourceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/job_helpers/v2/duckdb_connection_settings',
    describeRoute({
      summary:
        'Converts an S3 resource to the set of instructions necessary to connect DuckDB to an S3 bucket',
      operationId: 'duckdbConnectionSettingsV2',
      tags: ['helpers'],
      responses: {
        '200': {
          description: 'Connection settings',
          content: {
            'application/json': {
              schema: resolver(
                type({ connection_settings_str: 'string', 'azure_container_path?': 'string' }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ 's3_resource_path?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/job_helpers/polars_connection_settings',
    describeRoute({
      summary:
        'Converts an S3 resource to the set of arguments necessary to connect Polars to an S3 bucket',
      operationId: 'polarsConnectionSettings',
      tags: ['helpers'],
      responses: {
        '200': {
          description: 'Connection settings',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  endpoint_url: 'string',
                  'key?': 'string',
                  'secret?': 'string',
                  use_ssl: 'boolean',
                  cache_regions: 'boolean',
                  client_kwargs: PolarsClientKwargsSchema,
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ 's3_resource?': S3ResourceSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/job_helpers/v2/polars_connection_settings',
    describeRoute({
      summary:
        'Converts an S3 resource to the set of arguments necessary to connect Polars to an S3 bucket',
      operationId: 'polarsConnectionSettingsV2',
      tags: ['helpers'],
      responses: {
        '200': {
          description: 'Connection settings',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  s3fs_args: type({
                    endpoint_url: 'string',
                    'key?': 'string',
                    'secret?': 'string',
                    use_ssl: 'boolean',
                    cache_regions: 'boolean',
                    client_kwargs: PolarsClientKwargsSchema,
                  }),
                  storage_options: type({
                    aws_endpoint_url: 'string',
                    'aws_access_key_id?': 'string',
                    'aws_secret_access_key?': 'string',
                    aws_region: 'string',
                    aws_allow_http: 'string',
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ 's3_resource_path?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/job_helpers/v2/s3_resource_info',
    describeRoute({
      summary:
        'Returns the s3 resource associated to the provided path, or the workspace default S3 resource',
      operationId: 's3ResourceInfo',
      tags: ['helpers'],
      responses: {
        '200': {
          description: 'Connection settings',
          content: { 'application/json': { schema: resolver(S3ResourceSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ 's3_resource_path?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/v2/s3_proxy_bucket',
    describeRoute({
      summary:
        'Returns the bucket S3 clients name to reach a workspace storage through the S3 proxy, or null when that storage is not S3',
      operationId: 's3ProxyBucket',
      tags: ['helpers'],
      responses: {
        '200': {
          description: "The storage's bucket",
          content: {
            'application/json': { schema: resolver(type({ 'bucket?': 'string | null' })) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('query', type({ 'storage?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/test_connection',
    describeRoute({
      summary: 'Test connection to the workspace object storage',
      operationId: 'datasetStorageTestConnection',
      tags: ['helpers'],
      responses: {
        '200': {
          description: 'Connection settings',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('query', type({ 'storage?': 'string', 's3_resource_path?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/storage_usage',
    describeRoute({
      summary:
        'Get the storage usage of the workspace object storage, per configured storage. On Community Edition, also returns the workspace storage quota.',
      operationId: 'getStorageUsage',
      tags: ['helpers'],
      responses: {
        '200': {
          description: 'Storage usage',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  total_bytes: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  'quota_bytes?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe(
                      'only present on Community Edition, where workspace storage is capped',
                    ),
                  storages: type(
                    type({
                      storage: 'string',
                      bytes: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      computed_at: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    }),
                  ).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/list_stored_files',
    describeRoute({
      summary: 'List the file keys available in a workspace object storage',
      operationId: 'listStoredFiles',
      tags: ['helpers'],
      responses: {
        '200': {
          description: 'List of file keys',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'next_marker?': 'string',
                  windmill_large_files: type(WindmillLargeFileSchema).array(),
                  'restricted_access?': 'boolean',
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        max_keys: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'marker?': 'string',
        'prefix?': 'string',
        'search?': 'string',
        'storage?': 'string',
        's3_resource_path?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/list_stored_files_paged',
    describeRoute({
      summary: 'List one page of a single folder level in a workspace object storage',
      operationId: 'listStoredFilesPaged',
      tags: ['helpers'],
      responses: {
        '200': {
          description: 'One page of folders and files at this level',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  folders: type(StorageFolderSchema).array(),
                  files: type(StorageFileSchema).array(),
                  'next_page_token?': type('string').describe(
                    'When set, more entries remain at this level',
                  ),
                  restricted_access: 'boolean',
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'prefix?': 'string',
        'max_keys?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page_token?': 'string',
        'storage?': 'string',
        's3_resource_path?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/load_file_metadata',
    describeRoute({
      summary: 'Load metadata of the file',
      operationId: 'loadFileMetadata',
      tags: ['helpers'],
      responses: {
        '200': {
          description: 'FileMetadata',
          content: { 'application/json': { schema: resolver(WindmillFileMetadataSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({ file_key: 'string', 'storage?': 'string', 's3_resource_path?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/load_file_preview',
    describeRoute({
      summary: 'Load a preview of the file',
      operationId: 'loadFilePreview',
      tags: ['helpers'],
      responses: {
        '200': {
          description: 'FilePreview',
          content: { 'application/json': { schema: resolver(WindmillFilePreviewSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        file_key: 'string',
        'file_size_in_bytes?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'file_mime_type?': 'string',
        'csv_separator?': 'string',
        'csv_has_header?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'read_bytes_from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'read_bytes_length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'storage?': 'string',
        's3_resource_path?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/list_git_repo_files',
    describeRoute({
      summary:
        'List the file keys available in instance object storage with resource-based access control',
      operationId: 'listGitRepoFiles',
      tags: ['helpers'],
      responses: {
        '200': {
          description: 'List of file keys',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'next_marker?': 'string',
                  windmill_large_files: type(WindmillLargeFileSchema).array(),
                  'restricted_access?': 'boolean',
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        max_keys: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'marker?': 'string',
        'prefix?': type('string').describe(
          'Must follow format gitrepos/{workspace_id}/{resource_path}/...',
        ),
        'storage?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/load_git_repo_file_preview',
    describeRoute({
      summary: 'Load a preview of a file from instance storage with resource-based access control',
      operationId: 'loadGitRepoFilePreview',
      tags: ['helpers'],
      responses: {
        '200': {
          description: 'FilePreview',
          content: { 'application/json': { schema: resolver(WindmillFilePreviewSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        file_key: type('string').describe(
          'Must follow format gitrepos/{workspace_id}/{resource_path}/...',
        ),
        'file_size_in_bytes?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'file_mime_type?': 'string',
        'csv_separator?': 'string',
        'csv_has_header?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'read_bytes_from?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'read_bytes_length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'storage?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/load_git_repo_file_metadata',
    describeRoute({
      summary: 'Load file metadata from instance storage with resource-based access control',
      operationId: 'loadGitRepoFileMetadata',
      tags: ['helpers'],
      responses: {
        '200': {
          description: 'FileMetadata',
          content: { 'application/json': { schema: resolver(WindmillFileMetadataSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        file_key: type('string').describe(
          'Must follow format gitrepos/{workspace_id}/{resource_path}/...',
        ),
        'storage?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/check_s3_folder_exists',
    describeRoute({
      summary: 'Check if S3 path exists and is a folder',
      operationId: 'checkS3FolderExists',
      tags: ['helpers'],
      responses: {
        '200': {
          description: 'S3 folder existence check result',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  exists: type('boolean').describe('Whether the path exists'),
                  is_folder: type('boolean').describe(
                    'Whether the path is a folder (true) or file (false)',
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('query', type({ file_key: 'string', 'marker_file?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/load_parquet_preview/:path',
    describeRoute({
      summary: 'Load a preview of a parquet file',
      operationId: 'loadParquetPreview',
      tags: ['helpers'],
      responses: {
        '200': {
          description:
            'Parquet Preview: `columns`, `column_types` (Arrow type names) and `rows`.\n',
          content: { 'application/json': {} },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'offset?': type('string').pipe((data, ctx) => {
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
        'sort_col?': 'string',
        'sort_desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search_col?': 'string',
        'search_term?': 'string',
        'storage?': 'string',
        's3_resource_path?': 'string',
        'filters?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/load_table_count/:path',
    describeRoute({
      summary: 'Load the table row count',
      operationId: 'loadTableRowCount',
      tags: ['helpers'],
      responses: {
        '200': {
          description: 'Table count',
          content: { 'application/json': { schema: resolver(type({ 'count?': 'number' })) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'search_col?': 'string',
        'search_term?': 'string',
        'storage?': 'string',
        's3_resource_path?': 'string',
        'csv_separator?': 'string',
        'csv_has_header?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filters?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/load_csv_preview/:path',
    describeRoute({
      summary: 'Load a preview of a csv file',
      operationId: 'loadCsvPreview',
      tags: ['helpers'],
      responses: {
        '200': {
          description:
            'Csv Preview: `columns`, `column_types` (Arrow type names), `rows`, and the `csv_separator` the file was read with, guessed from its first bytes when none is given. A `.jsonl` or `.ndjson` file is read as newline-delimited JSON.\n',
          content: { 'application/json': {} },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    validator(
      'query',
      type({
        'offset?': type('string').pipe((data, ctx) => {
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
        'sort_col?': 'string',
        'sort_desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search_col?': 'string',
        'search_term?': 'string',
        'storage?': 'string',
        's3_resource_path?': 'string',
        'csv_separator?': 'string',
        'csv_has_header?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filters?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/job_helpers/delete_s3_file',
    describeRoute({
      summary: 'Permanently delete file from S3',
      operationId: 'deleteS3File',
      tags: ['helpers'],
      responses: {
        '200': { description: 'Confirmation', content: { 'application/json': { schema: {} } } },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({ file_key: 'string', 'storage?': 'string', 's3_resource_path?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/move_s3_file',
    describeRoute({
      summary: 'Move a S3 file from one path to the other within the same bucket',
      operationId: 'moveS3File',
      tags: ['helpers'],
      responses: {
        '200': { description: 'Confirmation', content: { 'application/json': { schema: {} } } },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        src_file_key: 'string',
        dest_file_key: 'string',
        'storage?': 'string',
        's3_resource_path?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/job_helpers/upload_s3_file',
    describeRoute({
      summary: 'Upload file to S3 bucket',
      operationId: 'fileUpload',
      tags: ['helpers'],
      responses: {
        '200': {
          description: 'File upload status',
          content: { 'application/json': { schema: resolver(type({ file_key: 'string' })) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'file_key?': 'string',
        'file_extension?': 'string',
        's3_resource_path?': 'string',
        'resource_type?': 'string',
        'storage?': 'string',
        'content_type?': 'string',
        'content_disposition?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/job_helpers/upload_git_repo_file_to_instance_storage',
    describeRoute({
      summary: 'Upload a file to the instance storage gitrepos section for viewing',
      operationId: 'gitRepoViewerFileUpload',
      tags: ['helpers'],
      responses: {
        '200': {
          description: 'File upload status',
          content: { 'application/json': { schema: resolver(type({ file_key: 'string' })) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'file_key?': 'string',
        'file_extension?': 'string',
        's3_resource_path?': 'string',
        'resource_type?': 'string',
        'storage?': 'string',
        'content_type?': 'string',
        'content_disposition?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/download_s3_file',
    describeRoute({
      summary: 'Download file from S3 bucket',
      operationId: 'fileDownload',
      tags: ['helpers'],
      responses: {
        '200': {
          description: 'Chunk of the downloaded file',
          content: { 'application/octet-stream': { schema: resolver(type('File')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        file_key: 'string',
        's3_resource_path?': 'string',
        'resource_type?': 'string',
        'storage?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_helpers/download_s3_parquet_file_as_csv',
    describeRoute({
      summary: 'Download file to S3 bucket',
      operationId: 'fileDownloadParquetAsCsv',
      tags: ['helpers'],
      responses: {
        '200': {
          description: 'The downloaded file',
          content: { 'text/csv': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({ file_key: 'string', 's3_resource_path?': 'string', 'resource_type?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/job_metrics/get/:id',
    describeRoute({
      summary: 'get job metrics',
      operationId: 'getJobMetrics',
      tags: ['metrics'],
      responses: {
        '200': {
          description: 'job details',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'metrics_metadata?': type(MetricMetadataSchema).array(),
                  'scalar_metrics?': type(ScalarMetricSchema).array(),
                  'timeseries_metrics?': type(TimeseriesMetricSchema).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    validator(
      'json',
      type({
        'timeseries_max_datapoints?': 'number.integer',
        'from_timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to_timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/job_metrics/set_progress/:id',
    describeRoute({
      summary: 'set job metrics',
      operationId: 'setJobProgress',
      tags: ['metrics'],
      responses: {
        '200': {
          description: 'Job progress updated',
          content: { 'application/json': { schema: {} } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    validator('json', type({ 'percent?': 'number.integer', 'flow_job_id?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/job_metrics/get_progress/:id',
    describeRoute({
      summary: 'get job progress',
      operationId: 'getJobProgress',
      tags: ['metrics'],
      responses: {
        '200': {
          description: 'job progress between 0 and 99',
          content: { 'application/json': { schema: resolver(type('number.integer')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/concurrency_groups/list_jobs',
    describeRoute({
      summary: 'Get intervals of job runtime concurrency',
      operationId: 'listExtendedJobs',
      tags: ['concurrencyGroups', 'job'],
      responses: {
        '200': {
          description: 'time',
          content: { 'application/json': { schema: resolver(ExtendedJobsSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'concurrency_key?': 'string',
        'row_limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'created_by?': 'string',
        'label?': 'string',
        'parent_job?': 'string.uuid',
        'script_path_exact?': 'string',
        'script_path_start?': 'string',
        'schedule_path?': 'string',
        'script_hash?': 'string',
        'started_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'started_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'running?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'scheduled_for_before_now?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'completed_before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'completed_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_before_queue?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_after_queue?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'job_kinds?': 'string',
        'args?': 'string',
        'tag?': 'string',
        'result?': 'string',
        'allow_wildcards?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'trigger_kind?': 'string',
        'is_skipped?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'resolved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_flow_step?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'has_null_parent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'success?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'status?': "'success' | 'failure' | 'canceled' | 'skipped'",
        'all_workspaces?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_not_schedule?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/assets/list',
    describeRoute({
      summary: 'List all assets in the workspace with cursor pagination',
      operationId: 'listAssets',
      tags: ['asset'],
      responses: {
        '200': {
          description: 'paginated assets in the workspace',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  assets: type(
                    type({
                      path: 'string',
                      kind: AssetKindSchema,
                      usages: type(
                        type({
                          path: 'string',
                          kind: AssetUsageKindSchema,
                          'access_type?': AssetUsageAccessTypeSchema,
                          'columns?': type({ '[string]': AssetUsageAccessTypeSchema }).describe(
                            'The columns used (for tables)',
                          ),
                          'created_at?': type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ).describe('When the asset was detected'),
                          'metadata?': type({
                            'runnable_path?': type('string').describe(
                              "The path of the script/flow that was run (only present when kind is 'job')",
                            ),
                            'job_kind?': type('string').describe(
                              "The kind of job (script, flow, preview, etc.) (only present when kind is 'job')",
                            ),
                          }),
                        }),
                      ).array(),
                      'metadata?': type({
                        'resource_type?': type('string').describe(
                          "The type of the resource (only present when kind is 'resource')",
                        ),
                      }),
                    }),
                  ).array(),
                  'next_cursor?': type(
                    type({
                      'created_at?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Timestamp to use for next page'),
                      'id?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('ID to use for next page'),
                    }),
                  )
                    .or('null')
                    .describe('Cursor for the next page (null if no more pages)'),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'cursor_created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'cursor_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'asset_path?': 'string',
        'usage_path?': 'string',
        'asset_kinds?': 'string',
        'path?': 'string',
        'columns?': 'string',
        'broad_filter?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/assets/list_by_usages',
    describeRoute({
      summary: 'List all assets used by given usages paths',
      operationId: 'listAssetsByUsage',
      tags: ['asset'],
      responses: {
        '200': {
          description: 'all assets used by the given usage paths, in the same order',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(
                    type({
                      path: 'string',
                      kind: AssetKindSchema,
                      'access_type?': AssetUsageAccessTypeSchema,
                    }),
                  ).array(),
                ).array(),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'json',
      type({ usages: type(type({ path: 'string', kind: AssetUsageKindSchema })).array() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/assets/list_favorites',
    describeRoute({
      summary: 'List all favorite assets for the authenticated user',
      operationId: 'listFavoriteAssets',
      tags: ['asset'],
      responses: {
        '200': {
          description: 'list of favorite assets',
          content: {
            'application/json': {
              schema: resolver(
                type(type({ path: type('string').describe('The asset path') })).array(),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/assets/graph',
    describeRoute({
      summary: 'Get the workspace-wide asset <-> runnable graph',
      operationId: 'getAssetsGraph',
      tags: ['asset'],
      responses: {
        '200': {
          description: 'asset graph nodes, lineage edges and trigger edges',
          content: { 'application/json': { schema: resolver(AssetGraphSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({ 'asset_kinds?': 'string', 'folder?': 'string', 'dbt_script_hash?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/assets/column_lineage',
    describeRoute({
      summary: 'Column-level lineage of a set of dbt relations',
      description:
        "The direct (`copy` / `mod`) column-to-column lineage the given relations' columns sit in — the connected component around them, from the engine's static analysis. Not their own edges, which would stop one hop out since a column trace walks transitively, and not a whole project's, which carries model families the selection cannot reach.\nSeveral relations, answered as one union, because one selection reaches several: a script's output column can derive from columns of several dbt models. Unpinned, the component crosses projects — a relation one project produces is another's source — and the caller's access is decided again for every project it reaches, so a trace ends where their grants do. A pinned answer, by version here or by job on the run route, is one project's.\nIts own endpoint rather than a field on the asset graph: the graph is folder-wide and polled by a run page, while this is rendered for one selection at a time. Empty for projects that did not opt into the analysis pass (`column_lineage: true`), which is the ordinary case. The indirect `scan` kind is stored but never served: it reaches every output column of its model.\n",
      operationId: 'getDbtColumnLineage',
      tags: ['asset'],
      responses: {
        '200': {
          description: "the relations' column-level lineage",
          content: { 'application/json': { schema: resolver(DbtColumnLineageSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        asset_path: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('1 <= unknown[] <= 1000')),
        ),
        'dbt_script_hash?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/assets/macros',
    describeRoute({
      summary: 'List every workspace DuckDB macro (deployed `// macros` libraries)',
      operationId: 'listWorkspaceMacros',
      tags: ['asset'],
      responses: {
        '200': {
          description: 'all registry macros, ordered by provider then name',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    name: 'string',
                    params: type('string').describe('verbatim parameter list'),
                    body: type('string').describe('verbatim body after AS [TABLE]'),
                    is_table: 'boolean',
                    provider_path: type('string').describe(
                      'path of the `// macros` library script',
                    ),
                  }),
                ).array(),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/assets/pipelines',
    describeRoute({
      summary: 'List folders that contain at least one pipeline-member script',
      operationId: 'listPipelineFolders',
      tags: ['asset'],
      responses: {
        '200': {
          description: 'folders containing pipeline scripts, with their script counts',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    folder: type('string').describe('The folder name (without the `f/` prefix)'),
                    script_count: type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .describe('Number of pipeline-member scripts in the folder'),
                  }),
                ).array(),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/assets/partitions',
    describeRoute({
      summary: 'List materialized partitions for a ducklake asset',
      operationId: 'listAssetPartitions',
      tags: ['asset'],
      responses: {
        '200': {
          description: 'per-partition materialization status',
          content: {
            'application/json': { schema: resolver(type(MaterializedPartitionSchema).array()) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('query', type({ path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/dbt_resumable/:id',
    describeRoute({
      summary: 'Whether a dbt retry by this caller would resume this run',
      description:
        "One failed run is saved per script per execution principal, so a `retry` resumes that one — not necessarily the run being looked at. Answers about THIS run alone: its own id when a retry submitted by this caller would resume it, null otherwise (a later run holds the state, the run left nothing to rebuild, or the caller's runs execute as another principal). Authorized through the job, like `run_progress`.\n",
      operationId: 'getDbtResumable',
      tags: ['job'],
      responses: {
        '200': {
          description: "this job's id when a retry would resume it, or null",
          content: { 'application/json': { schema: resolver(type('string.uuid | null')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/dbt_resumable_script/p/:path',
    describeRoute({
      summary: 'Which run a dbt retry of this script would resume for the caller',
      description:
        "A `retry` requires `dbt_retry_job`, and the run form has no job id to hand. Returns the one the caller's own retry would land on — the saved failure for the principal the run would execute as, which is the script's author for an `on_behalf_of` script and the caller otherwise — and only when that run is one the caller may read. Null when there is nothing to resume, or nothing this caller may be told about.\n",
      operationId: 'getDbtResumableForScript',
      tags: ['job'],
      responses: {
        '200': {
          description: 'the job id a retry would resume, or null',
          content: { 'application/json': { schema: resolver(type('string.uuid | null')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/dbt_graph/:id',
    describeRoute({
      summary: 'Get the asset graph as one run saw it',
      description:
        "The workspace asset graph with its dbt half pinned to what a single run built. Only a dynamic descriptor (a `{{ }}` placeholder in `vars`) leaves a per-run snapshot; without one for this job the pinned version's own graph answers, so a run page may use this route unconditionally. Authorized through the job, the same gate as `run_progress` — pinning to a run is job-scoped, which is why `assets/graph` cannot do it.\n",
      operationId: 'getDbtRunGraph',
      tags: ['job'],
      responses: {
        '200': {
          description: 'asset graph nodes, lineage edges and trigger edges',
          content: { 'application/json': { schema: resolver(AssetGraphSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    validator(
      'query',
      type({ 'asset_kinds?': 'string', 'folder?': 'string', 'dbt_script_hash?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/dbt_column_lineage/:id',
    describeRoute({
      summary: "Get relations' project column lineage as one run saw it",
      description:
        "The same answer as `assets/column_lineage`, for the project version a single job ran — including the dbt editor's parse of its own buffer, whose graph belongs to that job and is reachable no other way. One project answers here, the one the run is of, since the graph this annotates is that project's too. Authorized through the job, the same gate as `dbt_graph`. Reaching the run is not on its own enough to read the project: a caller with no access to the script gets its relations and `ref()` edges from `dbt_graph` and an empty answer here, exactly as that endpoint redacts the model's SQL.\n",
      operationId: 'getDbtRunColumnLineage',
      tags: ['job'],
      responses: {
        '200': {
          description: "the relations' column-level lineage",
          content: { 'application/json': { schema: resolver(DbtColumnLineageSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    validator(
      'query',
      type({
        asset_path: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('1 <= unknown[] <= 1000')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/run_progress/:id',
    describeRoute({
      summary: 'List the per-relation progress one job has recorded so far',
      description:
        'Live materialization state for the relations a single job writes, keyed by relation. Polled while a run is in flight so a graph can move a node as its model completes. Authorized through the job, so a caller who may not read it is refused rather than told the run has no progress. An empty list means the job exists and has recorded nothing yet, or is unknown to this workspace.\n',
      operationId: 'getRunProgress',
      tags: ['job'],
      responses: {
        '200': {
          description: 'per-relation status for this run',
          content: { 'application/json': { schema: resolver(type(AssetProgressSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/jobs/run_assets/:id',
    describeRoute({
      summary: 'List the assets a run touched at runtime',
      description:
        'Assets detected while the run executed (SDK S3 calls, resources passed as arguments), aggregated over the job and all of its child jobs so a flow or workflow-as-code run reports what its steps and tasks touched. Authorized through the job, the same gate as `run_progress`. Recording is asynchronous, so an asset can take a few minutes after the run to appear, and only the most recent runs that touched an asset keep that record. A run that fans out can touch more assets than one response should carry, so the list is capped and `truncated` says when it was cut.\n',
      operationId: 'listRunAssets',
      tags: ['job'],
      responses: {
        '200': {
          description: 'assets this run and its child jobs touched',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  truncated: type('boolean').describe(
                    'whether the run touched more assets than are listed',
                  ),
                  assets: type(
                    type({
                      path: 'string',
                      kind: AssetKindSchema,
                      'access_type?': AssetUsageAccessTypeSchema,
                    }),
                  ).array(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string', id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/assets/partitions_in_range',
    describeRoute({
      summary:
        'List expected partitions of a ducklake asset in a date range with their materialization status (enterprise)',
      operationId: 'listAssetPartitionsInRange',
      tags: ['asset'],
      responses: {
        '200': {
          description:
            'expected partitions in range with per-slice status — the missing/failed subset is the backfill worklist',
          content: { 'application/json': { schema: resolver(PartitionsInRangeSchema) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator(
      'query',
      type({
        path: 'string',
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/assets/asset_schemas',
    describeRoute({
      summary: 'List captured output-schema versions for a ducklake asset',
      operationId: 'listAssetSchemas',
      tags: ['asset'],
      responses: {
        '200': {
          description: 'captured schema versions, newest first',
          content: {
            'application/json': { schema: resolver(type(AssetSchemaVersionSchema).array()) },
          },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('query', type({ path: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/volumes/list',
    describeRoute({
      summary: 'List all volumes in the workspace',
      operationId: 'listVolumes',
      tags: ['volume'],
      responses: {
        '200': {
          description: 'list of volumes',
          content: { 'application/json': { schema: resolver(type(VolumeSchema).array()) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/volumes/storage',
    describeRoute({
      summary: 'Get the volume storage name (secondary storage) or null for primary',
      operationId: 'getVolumeStorage',
      tags: ['volume'],
      responses: {
        '200': {
          description: 'volume storage name or null',
          content: { 'application/json': { schema: resolver(type('string | null')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/volumes/create',
    describeRoute({
      summary: 'Create a new volume',
      operationId: 'createVolume',
      tags: ['volume'],
      responses: {
        '200': {
          description: 'volume created',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('json', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/w/:workspace/volumes/delete/:name',
    describeRoute({
      summary: 'Delete a volume (admin only)',
      operationId: 'deleteVolume',
      tags: ['volume'],
      responses: {
        '200': {
          description: 'volume deleted',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/publish_draft',
    describeRoute({
      summary: 'create or update a hub project draft',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      operationId: 'publishHubDraft',
      tags: ['hubPublish'],
      responses: {
        '200': {
          description: 'raw Hub response body (status code is passed through from the Hub)',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('query', type({ folder: 'string' })),
    validator('json', PublishDraftBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/scripts',
    describeRoute({
      summary: 'publish a script to a hub project',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      operationId: 'publishHubScript',
      tags: ['hubPublish'],
      responses: {
        '200': {
          description: 'raw Hub response body (status code is passed through from the Hub)',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('query', type({ folder: 'string' })),
    validator('json', PublishScriptBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/flows',
    describeRoute({
      summary: 'publish a flow to a hub project',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      operationId: 'publishHubFlow',
      tags: ['hubPublish'],
      responses: {
        '200': {
          description: 'raw Hub response body (status code is passed through from the Hub)',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('query', type({ folder: 'string' })),
    validator('json', PublishFlowBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/apps',
    describeRoute({
      summary: 'publish an app to a hub project',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      operationId: 'publishHubApp',
      tags: ['hubPublish'],
      responses: {
        '200': {
          description: 'raw Hub response body (status code is passed through from the Hub)',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('query', type({ folder: 'string' })),
    validator('json', PublishAppBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/raw_apps',
    describeRoute({
      summary: 'publish a raw app to a hub project',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      operationId: 'publishHubRawApp',
      tags: ['hubPublish'],
      responses: {
        '200': {
          description: 'raw Hub response body (status code is passed through from the Hub)',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('query', type({ folder: 'string' })),
    validator('json', PublishRawAppBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/raw_apps/:id/recording',
    describeRoute({
      summary: 'attach a recorded session to a hub raw app',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      operationId: 'publishHubRawAppRecording',
      tags: ['hubPublish'],
      responses: {
        '200': {
          description: 'raw Hub response body (status code is passed through from the Hub)',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('query', type({ folder: 'string' })),
    validator('json', RecordingBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/scripts/:ask_id/recording',
    describeRoute({
      summary: 'attach a recording to a hub script',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      operationId: 'publishHubScriptRecording',
      tags: ['hubPublish'],
      responses: {
        '200': {
          description: 'raw Hub response body (status code is passed through from the Hub)',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        ask_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('query', type({ folder: 'string' })),
    validator('json', RecordingBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/flows/:flow_id/recording',
    describeRoute({
      summary: 'attach a recording to a hub flow',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      operationId: 'publishHubFlowRecording',
      tags: ['hubPublish'],
      responses: {
        '200': {
          description: 'raw Hub response body (status code is passed through from the Hub)',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        flow_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('query', type({ folder: 'string' })),
    validator('json', RecordingBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/projects/:slug/pipeline_recording',
    describeRoute({
      summary: 'attach a data-pipeline recording to a hub project',
      description:
        "Requires the caller to be a workspace admin. A data-pipeline recording is\nscoped to the whole project (a folder cascade), not a single item. Forwards\nthe request to the configured Hub scoped to the `{workspace}:{folder}`\nsource and returns the Hub's status code and raw response body.\n",
      operationId: 'publishHubPipelineRecording',
      tags: ['hubPublish'],
      responses: {
        '200': {
          description: 'raw Hub response body (status code is passed through from the Hub)',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', slug: HubProjectSlugSchema })),
    validator('query', type({ folder: 'string' })),
    validator('json', PipelineRecordingBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/resource_types',
    describeRoute({
      summary: 'publish a resource type to a hub project',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      operationId: 'publishHubResourceType',
      tags: ['hubPublish'],
      responses: {
        '200': {
          description: 'raw Hub response body (status code is passed through from the Hub)',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('query', type({ folder: 'string' })),
    validator('json', PublishResourceTypeBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/resources',
    describeRoute({
      summary: 'publish resource placeholders to a hub project',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      operationId: 'publishHubResources',
      tags: ['hubPublish'],
      responses: {
        '200': {
          description: 'raw Hub response body (status code is passed through from the Hub)',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('query', type({ folder: 'string' })),
    validator('json', PublishResourcesBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/triggers',
    describeRoute({
      summary: 'publish triggers to a hub project',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      operationId: 'publishHubTriggers',
      tags: ['hubPublish'],
      responses: {
        '200': {
          description: 'raw Hub response body (status code is passed through from the Hub)',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('query', type({ folder: 'string' })),
    validator('json', PublishTriggersBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/migrations',
    describeRoute({
      summary: 'publish data table migrations to a hub project',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      operationId: 'publishHubMigrations',
      tags: ['hubPublish'],
      responses: {
        '200': {
          description: 'raw Hub response body (status code is passed through from the Hub)',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('query', type({ folder: 'string' })),
    validator('json', PublishMigrationsBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/hub/projects/:slug/export',
    describeRoute({
      summary: 'export a hub project',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub and returns the Hub's status code and raw response body.\nThe folder scope is only needed to re-export the caller's own draft;\napproved projects are public, so it is optional here.\n",
      operationId: 'getHubProjectExport',
      tags: ['hubPublish'],
      responses: {
        '200': {
          description: 'raw Hub response body (status code is passed through from the Hub)',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        slug: type('string')
          .and(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
    validator(
      'query',
      type({
        'folder?': 'string',
        'version?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/projects/:slug/logo',
    describeRoute({
      summary: "set or clear a hub project's custom logo",
      description:
        "Requires the caller to be a workspace admin. Sets the project's custom\nlogo (base64 png/svg, decoded size max 512KB) or clears it when `logo`\nis null; the `logo` field itself is required so an empty body cannot\nclear the logo by accident. Forwards the request to the configured Hub\nscoped to the `{workspace}:{folder}` source and returns the Hub's\nstatus code and raw response body.\n",
      operationId: 'publishHubProjectLogo',
      tags: ['hubPublish'],
      responses: {
        '200': {
          description: 'raw Hub response body (status code is passed through from the Hub)',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string', slug: HubProjectSlugSchema })),
    validator('query', type({ folder: 'string' })),
    validator('json', ProjectLogoBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/projects/:slug/submit',
    describeRoute({
      summary: 'submit a hub project draft for review',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      operationId: 'submitHubProject',
      tags: ['hubPublish'],
      responses: {
        '200': {
          description: 'raw Hub response body (status code is passed through from the Hub)',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        slug: type('string')
          .and(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
    validator('query', type({ folder: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/projects/:slug/withdraw',
    describeRoute({
      summary: 'take a hub project submission back out of review',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body. Everything pushed for the\nsubmission is kept, so it can be fixed and submitted again.\n",
      operationId: 'withdrawHubProject',
      tags: ['hubPublish'],
      responses: {
        '200': {
          description: 'raw Hub response body (status code is passed through from the Hub)',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        slug: type('string')
          .and(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
    validator('query', type({ folder: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/w/:workspace/hub/projects/:slug/discard_update',
    describeRoute({
      summary: 'discard the pending update to a published hub project',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body. The published project is\nleft untouched.\n",
      operationId: 'discardHubProjectUpdate',
      tags: ['hubPublish'],
      responses: {
        '200': {
          description: 'raw Hub response body (status code is passed through from the Hub)',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator(
      'param',
      type({
        workspace: 'string',
        slug: type('string')
          .and(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
    validator('query', type({ folder: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/hub/projects',
    describeRoute({
      summary: "list the hub's published projects",
      description:
        "Forwards to the configured Hub's public project catalogue and returns its\nstatus code and raw response body. Readable by any workspace member: the\nlisting is not workspace-scoped, and it is proxied only because the Hub's\nlisting endpoint sends no CORS header. Refused with 400 when the instance\nhas the Hub disabled, in which case no outbound request is made.\n",
      operationId: 'listHubProjects',
      tags: ['hubPublish'],
      responses: {
        '200': {
          description: 'raw Hub response body (status code is passed through from the Hub)',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '400': { description: 'the Hub is disabled on this instance' },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/w/:workspace/hub/project',
    describeRoute({
      summary: 'get the hub project linked to a workspace folder',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      operationId: 'getHubProjectBySource',
      tags: ['hubPublish'],
      responses: {
        '200': {
          description: 'raw Hub response body (status code is passed through from the Hub)',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    validator('param', type({ workspace: 'string' })),
    validator('query', type({ folder: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
