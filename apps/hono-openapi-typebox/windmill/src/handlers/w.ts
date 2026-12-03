import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AuditLogSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AuditLogSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          before: Type.Optional(Type.String({ format: 'date-time' })),
          after: Type.Optional(Type.String({ format: 'date-time' })),
          username: Type.Optional(Type.String()),
          operation: Type.Optional(Type.String()),
          operations: Type.Optional(Type.String()),
          exclude_operations: Type.Optional(Type.String()),
          resource: Type.Optional(Type.String()),
          action_kind: Type.Optional(
            Type.Union([
              Type.Literal('Create'),
              Type.Literal('Update'),
              Type.Literal('Delete'),
              Type.Literal('Execute'),
            ]),
          ),
          before_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          before_id_timestamp: Type.Optional(Type.String({ format: 'date-time' })),
          all_workspaces: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          job_id: Type.Optional(Type.String({ format: 'uuid' })),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TrashItemSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          item_kind: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TrashItemWithDataSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), username: Type.String() })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), username: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(EditWorkspaceUserSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), username: Type.String() })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OffboardPreviewSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), username: Type.String() })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OffboardResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), username: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(OffboardRequestSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), username: Type.String() })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WorkspaceSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(Type.String({ format: 'uuid' })))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(CreateWorkspaceForkSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          background: Type.Optional(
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
    ),
    validator('json', toStandardSchemaV1(CreateWorkspaceForkSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Union([
                      Type.Literal('running'),
                      Type.Literal('completed'),
                      Type.Literal('failed'),
                    ]),
                    step: Type.Optional(
                      Type.String({ description: 'the part of the copy a running fork is in' }),
                    ),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), creation_id: Type.String({ format: 'uuid' }) }),
      ),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          dev_workspace_id: Type.String(),
          lock_prod_deploy: Type.Optional(Type.Boolean()),
          lock_prod_forking: Type.Optional(Type.Boolean()),
          dev_workspace_label: Type.Optional(
            Type.Union(
              [
                Type.Literal('dev'),
                Type.Literal('qa'),
                Type.Literal('test'),
                Type.Literal('uat'),
                Type.Literal('staging'),
                Type.Literal('demo'),
                Type.Literal('sandbox'),
                Type.Literal('preprod'),
              ],
              {
                description:
                  "Environment label; also names the branch the dev workspace deploys to. Omitted defaults to 'dev'",
              },
            ),
          ),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({ dev_workspace_id: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      id: Type.String(),
                      name: Type.String(),
                      dev_workspace_label: Type.Optional(
                        Type.Union([
                          Type.String({
                            description:
                              "Environment label, e.g. 'dev' or 'staging'; null defaults to 'dev'",
                          }),
                          Type.Null(),
                        ]),
                      ),
                    }),
                    Type.Null(),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ token: Type.String() }))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({ job_token: Type.String() }))),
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
          content: { 'application/gzip': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ ref: Type.Optional(Type.String()) }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          source_workspace_id: Type.String({
            description: 'The ID of the workspace containing the installation to copy',
          }),
          installation_id: Type.Number({
            description: 'The ID of the GitHub installation to copy',
          }),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          installation_id: Codec(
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
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ jwt_token: Type.Optional(Type.String()) })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          installationId: Codec(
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({ jwt_token: Type.String() }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(GitlabProjectSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          base_url: Type.String({ description: 'The GitLab instance, e.g. https://gitlab.com' }),
          token: Type.String({
            description:
              'A project access token with the api scope, or a group token that reaches the project',
          }),
          search: Type.Optional(
            Type.String({ description: 'Narrow the list to projects matching this text' }),
          ),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    origin: Type.Optional(
                      Type.Union([Type.Literal('held'), Type.Literal('borrowed')]),
                    ),
                    provider: Type.Optional(Type.Literal('gitlab')),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ path: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          repo_url: Type.String({
            description:
              'The repository the credential is for, and the key it is stored under. It is served for this repository and no other, so repointing a resource elsewhere cannot carry the token along.',
          }),
          token: Type.String({ description: 'The access token, as pasted' }),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          installation_id: Type.Integer({
            description: 'The GitHub App installation ID from GHES',
          }),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          email: Type.String(),
          is_admin: Type.Boolean(),
          operator: Type.Optional(
            Type.Boolean({ description: 'Legacy role selector, true for the `operator` role.' }),
          ),
          role: Type.Optional(
            Type.String({
              description:
                "The workspace role to give, one of the workspace's roles. Wins over `operator`.",
            }),
          ),
          parent_workspace_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          email: Type.String(),
          is_admin: Type.Boolean(),
          username: Type.Optional(Type.String()),
          operator: Type.Optional(
            Type.Boolean({ description: 'Legacy role selector, true for the `operator` role.' }),
          ),
          role: Type.Optional(
            Type.String({
              description:
                "The workspace role to give, one of the workspace's roles. Wins over `operator`.",
            }),
          ),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          is_admin: Type.Optional(
            Type.Boolean({
              description:
                'Grant the service account workspace admin. Defaults to false. Cannot be combined with operator=true.',
            }),
          ),
          operator: Type.Optional(
            Type.Boolean({
              description:
                'Make the service account an operator. Defaults to true for backward compatibility. Set to false to count as a developer (1 seat) instead of 0.5 seat.',
            }),
          ),
          add_to_deployers: Type.Optional(
            Type.Boolean({
              description:
                'Add the service account to the workspace `wm_deployers` group on creation. Recommended when the account will be used as a CLI sync / CI deploy identity so it can deploy on behalf of other users.',
            }),
          ),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ email: Type.String(), is_admin: Type.Boolean(), operator: Type.Boolean() }),
      ),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ new_name: Type.Optional(Type.String()), username: Type.Unknown() }),
      ),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          new_id: Type.Optional(Type.String()),
          new_name: Type.Optional(Type.String()),
          username: Type.Unknown(),
        }),
      ),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({ color: Type.Optional(Type.String()) }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), username: Type.String() })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(OperatorSettingsSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WorkspaceRolesSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(RoleOverridesSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WorkspaceComparisonSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), target_workspace_id: Type.String() }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    candidates: Type.Integer({
                      description: 'Number of candidate items the comparison will evaluate',
                    }),
                    scanned_at: Type.String({ format: 'date-time' }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), target_workspace_id: Type.String() }),
      ),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), fork_workspace_id: Type.String() }),
      ),
    ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(WorkspaceInviteSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    workspace_id: Type.String(),
                    slack_name: Type.Optional(Type.String()),
                    slack_team_id: Type.Optional(Type.String()),
                    teams_team_id: Type.Optional(Type.String()),
                    teams_team_name: Type.Optional(Type.String()),
                    teams_team_guid: Type.Optional(Type.String()),
                    large_file_storage: Type.Optional(LargeFileStorageSchema),
                    datatable: Type.Optional(DataTableSettingsSchema),
                    deploy_ui: Type.Optional(WorkspaceDeployUISettingsSchema),
                    mute_critical_alerts: Type.Optional(Type.Boolean()),
                    add_admins_and_developers_to_forks: Type.Boolean({
                      description:
                        'Whether every new fork of this workspace starts with its admins and developers as members, keeping their role.',
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    workspace_id: Type.Optional(Type.String()),
                    slack_name: Type.Optional(Type.String()),
                    slack_team_id: Type.Optional(Type.String()),
                    slack_command_script: Type.Optional(Type.String()),
                    slack_oauth_client_id: Type.Optional(Type.String()),
                    slack_oauth_client_secret: Type.Optional(Type.String()),
                    teams_team_id: Type.Optional(Type.String()),
                    teams_command_script: Type.Optional(Type.String()),
                    teams_team_name: Type.Optional(Type.String()),
                    teams_team_guid: Type.Optional(Type.String()),
                    auto_invite: Type.Optional(AutoInviteConfigSchema),
                    plan: Type.Optional(Type.String()),
                    customer_id: Type.Optional(Type.String()),
                    webhook: Type.Optional(Type.String()),
                    webhook_events: Type.Optional(
                      Type.Array(WorkspaceWebhookEventTypeSchema, {
                        description: 'event types the webhook is sent; absent sends every event',
                      }),
                    ),
                    ai_config: Type.Optional(AIConfigSchema),
                    error_handler: Type.Optional(ErrorHandlerConfigSchema),
                    success_handler: Type.Optional(SuccessHandlerConfigSchema),
                    variable_expiration_handler: Type.Optional(
                      VariableExpirationHandlerConfigSchema,
                    ),
                    large_file_storage: Type.Optional(LargeFileStorageSchema),
                    ducklake: Type.Optional(DucklakeSettingsSchema),
                    dbt_warehouses: Type.Optional(DbtWarehousesSchema),
                    datatable: Type.Optional(DataTableSettingsSchema),
                    git_sync: Type.Optional(WorkspaceGitSyncSettingsSchema),
                    deploy_ui: Type.Optional(WorkspaceDeployUISettingsSchema),
                    default_app: Type.Optional(Type.String()),
                    default_scripts: Type.Optional(WorkspaceDefaultScriptsSchema),
                    mute_critical_alerts: Type.Optional(Type.Boolean()),
                    color: Type.Optional(Type.String()),
                    operator_settings: Type.Optional(OperatorSettingsSchema),
                    public_app_execution_limit_per_minute: Type.Optional(
                      Type.Integer({
                        description:
                          'Rate limit for public app executions per minute per server. NULL or 0 means disabled.',
                      }),
                    ),
                    error_handler_fallback_to_instance_alerts: Type.Optional(
                      Type.Boolean({
                        description:
                          'Report failed jobs to the instance critical alert channels when no workspace error handler is set.',
                      }),
                    ),
                    guest_jwt_public_key: Type.Optional(
                      Type.String({
                        description:
                          'PEM public key a guest JWT (`jwt_guest_`) is verified against for this workspace. Mutually exclusive with `guest_jwt_jwks_url`.',
                      }),
                    ),
                    guest_jwt_jwks_url: Type.Optional(
                      Type.String({
                        description:
                          'JWKS URL a guest JWT (`jwt_guest_`) is verified against for this workspace. Mutually exclusive with `guest_jwt_public_key`.',
                      }),
                    ),
                    add_admins_and_developers_to_forks: Type.Optional(
                      Type.Boolean({
                        description:
                          'Whether every new fork of this workspace starts with its admins and developers as members, keeping their role.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ deploy_to: Type.Optional(Type.String()) })),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(RemoteDeployStatusSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ target: Type.Optional(RemoteDeployTargetSchema) })),
    ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RemoteDeployConnectionSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ token: Type.String(), target: RemoteDeployTargetSchema })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    developers: Type.Optional(
                      Type.Integer({
                        description:
                          "Omitted when the seats counted are another workspace's, as they are for a fork resolving to its billing root.",
                      }),
                    ),
                    operators: Type.Optional(
                      Type.Integer({
                        description:
                          "Omitted when the seats counted are another workspace's, as they are for a fork resolving to its billing root.",
                      }),
                    ),
                    service_accounts: Type.Optional(
                      Type.Integer({
                        description:
                          "Enabled service accounts, half a seat each like operators. Omitted when the seats counted are another workspace's, as they are for a fork resolving to its billing root.",
                      }),
                    ),
                    seats: Type.Integer(),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    premium: Type.Boolean(),
                    usage: Type.Optional(Type.Number()),
                    owner: Type.String(),
                    status: Type.Optional(Type.String()),
                    is_past_due: Type.Boolean(),
                    is_canceled: Type.Optional(
                      Type.Boolean({
                        description:
                          'the team plan was canceled this month; it stays premium until the month ends, capped at max_tolerated_executions',
                      }),
                    ),
                    max_tolerated_executions: Type.Optional(Type.Number()),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          skip_subscription_fetch: Type.Optional(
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
                toStandardSchemaV1(
                  Type.Object({
                    threshold_alert_amount: Type.Optional(Type.Number()),
                    last_alert_sent: Type.Optional(Type.String({ format: 'date-time' })),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ threshold_alert_amount: Type.Optional(Type.Number()) })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DependencyDependentSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), imported_path: Type.String() })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), importer_path: Type.String() })),
    ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DependentsAmountSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Array(Type.String()))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DependencyMapSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ slack_command_script: Type.Optional(Type.String()) })),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    slack_oauth_client_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    slack_oauth_client_secret: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'Masked with *** if set' }),
                        Type.Null(),
                      ]),
                    ),
                    slack_signing_secret: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'Masked with *** if set' }),
                        Type.Null(),
                      ]),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          slack_oauth_client_id: Type.String(),
          slack_oauth_client_secret: Type.String(),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          slack_signing_secret: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        }),
      ),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ slack_command_script: Type.Optional(Type.String()) })),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    teams: Type.Optional(
                      Type.Array(
                        Type.Object({
                          team_name: Type.Optional(Type.String()),
                          team_id: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    total_count: Type.Optional(
                      Type.Integer({ description: 'Total number of teams across all pages' }),
                    ),
                    per_page: Type.Optional(
                      Type.Integer({
                        description:
                          'Number of teams per page (configurable via TEAMS_PER_PAGE env var)',
                      }),
                    ),
                    next_link: Type.Optional(
                      Type.Union([
                        Type.String({
                          description: 'URL to fetch next page of results. Null if no more pages.',
                        }),
                        Type.Null(),
                      ]),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          search: Type.Optional(Type.String()),
          next_link: Type.Optional(Type.String()),
        }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    channels: Type.Optional(
                      Type.Array(
                        Type.Object({
                          channel_name: Type.Optional(Type.String()),
                          channel_id: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                    total_count: Type.Optional(Type.Integer()),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ team_id: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          team_id: Type.Optional(Type.String()),
          team_name: Type.Optional(Type.String()),
        }),
      ),
    ),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          bot_token: Type.String({
            description: 'xoxb-... bot token obtained at api.slack.com/apps',
          }),
          team_id: Type.String(),
          team_name: Type.String(),
        }),
      ),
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
          content: {
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ job_uuid: Type.Optional(Type.String()) })),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          hub_script_path: Type.Optional(Type.String()),
          channel: Type.Optional(Type.String()),
          test_msg: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'text/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ job_uuid: Type.Optional(Type.String()) })),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          hub_script_path: Type.Optional(Type.String()),
          channel: Type.Optional(Type.String()),
          test_msg: Type.Optional(Type.String()),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          operator: Type.Optional(Type.Boolean()),
          role: Type.Optional(
            Type.String({
              description:
                "The workspace role to give, one of the workspace's roles. Wins over `operator`.",
            }),
          ),
          invite_all: Type.Optional(Type.Boolean()),
          auto_add: Type.Optional(Type.Boolean()),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          groups: Type.Optional(Type.Array(Type.String())),
          roles: Type.Optional(Type.Record(Type.String(), Type.String())),
        }),
      ),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          webhook: Type.Optional(
            Type.String({
              description: 'the URL to POST events to. Omitted or empty removes the webhook.',
            }),
          ),
          events: Type.Optional(
            Type.Union([
              Type.Array(WorkspaceWebhookEventTypeSchema, {
                description:
                  'event types to send, at least one. Omitted keeps the stored filter, null sends every event.\n',
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    effective_ai_config: AIConfigSchema,
                    has_instance_ai_config: Type.Boolean(),
                    uses_instance_ai_config: Type.Boolean(),
                    instance_ai_summary: Type.Optional(InstanceAISummarySchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(AIConfigSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Any())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          secrets: Type.Optional(Type.Union([Type.Literal('redacted'), Type.Literal('encrypted')])),
        }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    changes: Type.Array(
                      Type.Object({ key: Type.String(), before: Type.Any(), after: Type.Any() }),
                    ),
                    applied: Type.Boolean(),
                    warnings: Type.Optional(Type.Array(Type.String())),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          document: Type.Any({
            description:
              'The settings to apply, in the layout of the document. A secret given as `__SENSITIVE_AND_UNCHANGED__` keeps its stored value; one prefixed with `$encrypted:` is decrypted with the workspace key.',
          }),
          replace: Type.Optional(
            Type.Boolean({
              description:
                'Clear the settings `wmill sync push` clears when settings.yaml omits them. Otherwise a setting the document omits is left as it is.',
            }),
          ),
          dry_run: Type.Optional(
            Type.Boolean({ description: 'Only compute the changes, without applying them.' }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    has_instance_ai_config: Type.Boolean(),
                    uses_instance_ai_config: Type.Boolean(),
                    instance_ai_summary: Type.Optional(InstanceAISummarySchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AIConfigSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(EditErrorHandlerSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(EditVariableExpirationHandlerSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(EditSuccessHandlerSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ large_file_storage: Type.Optional(LargeFileStorageSchema) }),
      ),
    ),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ dbt_warehouses: Type.Optional(DbtWarehousesSchema) })),
    ),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Array(
          Type.Object({
            asset_path: Type.String(),
            status: Type.String(),
            row_count: Type.Optional(Type.Integer()),
            error: Type.Optional(Type.String()),
          }),
        ),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DbtWarehouseConnectionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), name: Type.String() })),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), name: Type.String() })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    metrics: Type.Array(DataMetricSchema),
                    next_cursor: Type.Optional(
                      Type.Object(
                        {
                          table_path: Type.String(),
                          kind: Type.String(),
                          name: Type.String(),
                          script_path: Type.String(),
                        },
                        {
                          description:
                            'Present when more rows may follow: pass its fields back as the `cursor_*` params. Absent means the catalog is exhausted.\n',
                        },
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          table: Type.Optional(Type.String()),
          path_prefix: Type.Optional(Type.String()),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor_table: Type.Optional(Type.String()),
          cursor_kind: Type.Optional(Type.String()),
          cursor_name: Type.Optional(Type.String()),
          cursor_script: Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      name: Type.String(),
                      resource_type: Type.Union([
                        Type.Literal('postgres'),
                        Type.Literal('instance'),
                        Type.Literal('external_instance'),
                      ]),
                      resource_path: Type.String(),
                      governing_workspace_id: Type.Optional(Type.String()),
                      database_workspace_id: Type.Optional(
                        Type.String({
                          description:
                            'The workspace owning the database this entry points at, when it is not this workspace.',
                        }),
                      ),
                      permissioned: Type.Boolean(),
                    }),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DatatablePermissionsSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), datatable_name: Type.String() })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), datatable_name: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          permissioned: Type.Boolean(),
          default_role: Type.Optional(
            Type.String({
              description:
                "The id of one of `roles`, `admin` (the default), or `$none` for no default role: a connection that names no role then holds its viewer's roles only.",
            }),
          ),
          roles: Type.Optional(Type.Array(DatatableRoleTenantsSchema)),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DatatableAclInfoSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), datatable_name: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          kind: Type.Union([
            Type.Literal('database'),
            Type.Literal('schema'),
            Type.Literal('table'),
          ]),
          schema: Type.Optional(Type.String()),
          table: Type.Optional(Type.String()),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AclPlanSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), datatable_name: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(AclChangeRequestSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), datatable_name: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(AclChangeRequestSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    permissioned: Type.Boolean(),
                    roles: Type.Array(Type.String()),
                    default_role: Type.String(),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), datatable_name: Type.String() })),
    ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DataTableSchemaSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    user: Type.String(),
                    schema: Type.Union([Type.String(), Type.Null()]),
                    can_create_table: Type.Boolean(),
                    can_create_schema: Type.Boolean(),
                    migrations_table_exists: Type.Boolean(),
                    suggested_grants: Type.Array(Type.String()),
                    suggested_search_path: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), datatable_name: Type.String() })),
    ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DataTableTablesSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          datatable_name: Type.Optional(Type.String()),
          role_for: Type.Optional(Type.String()),
          role: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DataTableTableSchemaSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          datatable_name: Type.String(),
          schema_name: Type.String(),
          table_name: Type.String(),
          role: Type.Optional(Type.String()),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({ settings: DucklakeSettingsSchema }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    stranded_references: Type.Optional(
                      Type.Array(
                        Type.Object({ workspace_id: Type.String(), datatable: Type.String() }),
                        {
                          description:
                            'Data tables in other workspaces that were governed by one this save deleted and no longer resolve.',
                        },
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          settings: DataTableSettingsSchema,
          renames: Type.Optional(
            Type.Array(Type.Object({ from: Type.String(), to: Type.String() }), {
              description: 'data tables renamed in this save, so their migrations cascade',
            }),
          ),
          deleted_datatables: Type.Optional(
            Type.Array(Type.String(), {
              description: 'data tables removed in this save, so their migrations are deleted',
            }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    applied: Type.Array(
                      Type.Object({ version: Type.Integer(), name: Type.String() }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), datatable_name: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          up_to: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          only: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          schema: Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    rolled_back: Type.Array(
                      Type.Object({ version: Type.Integer(), name: Type.String() }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), datatable_name: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          only: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(DatatableMigrationSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    enabled: Type.Boolean(),
                    migrations: Type.Array(DatatableMigrationWithStatusSchema),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), datatable_name: Type.String() })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), datatable_name: Type.String() })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), datatable_name: Type.String() })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DatatableMigrationSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), datatable_name: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String(),
          code_up: Type.String(),
          code_down: Type.Optional(Type.String()),
        }),
      ),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          datatable_name: Type.String(),
          timestamp: Codec(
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), datatable_name: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          timestamp: Type.Integer(),
          name: Type.String(),
          code_up: Type.String(),
          code_down: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DatatableMigrationSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), datatable_name: Type.String() })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          source: Type.String({
            description:
              "Datatable source to determine connection info: 'datatable://name' or '$res:path'",
          }),
          target_dbname: Type.String({ description: 'Name for the new database' }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ datatable_names: Type.Array(Type.String()) })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          source: Type.String({
            description: "Source database: 'datatable://name' or '$res:path'",
          }),
          target: Type.String({
            description: "Target database: 'datatable://name' or '$res:path'",
          }),
          target_dbname_override: Type.Optional(
            Type.String({ description: 'Override the target database name' }),
          ),
          fork_behavior: Type.Union([
            Type.Literal('schema_only'),
            Type.Literal('schema_and_data'),
            Type.Literal('keep_original'),
          ]),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          source: Type.String({
            description: "Source database: 'datatable://name' or '$res:path'",
          }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Record(
                    Type.String(),
                    Type.Record(
                      Type.String(),
                      Type.Object({
                        name: Type.String(),
                        columns: Type.Array(
                          Type.Object({
                            name: Type.String(),
                            datatype: Type.String(),
                            primary_key: Type.Optional(Type.Boolean()),
                            default_value: Type.Optional(Type.String()),
                            nullable: Type.Optional(Type.Boolean()),
                          }),
                        ),
                        foreign_keys: Type.Array(
                          Type.Object({
                            target_table: Type.Optional(Type.String()),
                            columns: Type.Array(
                              Type.Object({
                                source_column: Type.Optional(Type.String()),
                                target_column: Type.Optional(Type.String()),
                              }),
                            ),
                            on_delete: Type.String(),
                            on_update: Type.String(),
                            fk_constraint_name: Type.Optional(Type.String()),
                          }),
                        ),
                        pk_constraint_name: Type.Optional(Type.String()),
                      }),
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          source: Type.String({ description: "Source datatable, e.g. 'datatable://main'" }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    enabled: Type.Optional(Type.Boolean()),
                    reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    max_repos: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                    user_count: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                    max_users: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    configured: Type.Boolean({
                      description: 'At least one git-sync repository is configured.',
                    }),
                    deploy_on_push: Type.Boolean({
                      description:
                        'True means a `git push` is confirmed to deploy via auto-pull: exactly one licensed, deliverable repository tracks the branch. False is *not confirmed* rather than a definite no — it also covers unlicensed, ambiguous (several repos track it), and conservative false-negatives; determine the deploy path another way (CI `git push`, or `wmill sync push`).',
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ branch: Type.Optional(Type.String()) }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ git_sync_settings: Type.Optional(WorkspaceGitSyncSettingsSchema) }),
      ),
    ),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          git_repo_resource_path: Type.String({
            description: 'The resource path of the git repository to update',
          }),
          repository: GitRepositorySettingsSchema,
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          git_repo_resource_path: Type.String({
            description: 'The resource path of the git repository to delete',
          }),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ deploy_ui_settings: Type.Optional(WorkspaceDeployUISettingsSchema) }),
      ),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ default_app_path: Type.Optional(Type.String()) })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ add_admins_and_developers_to_forks: Type.Boolean() })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          public_key: Type.Optional(
            Type.String({ description: 'A PEM public key (RS or ES family).' }),
          ),
          jwks_url: Type.Optional(
            Type.String({ description: 'A JWKS URL whose keys are fetched and refreshed.' }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GuestUsageSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WorkspaceDefaultScriptsSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(WorkspaceDefaultScriptsSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            description:
              'Environment variable name. New names must be a plain JS identifier (matching ^[A-Za-z_$][A-Za-z0-9_$]*$) since the name is spliced into the NativeTS/Bun worker prologue; otherwise the request is rejected with 400. Existing names can still be updated regardless of shape.',
          }),
          value: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ key: Type.String() }))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ new_key: Type.String(), skip_reencrypt: Type.Optional(Type.Boolean()) }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    default_app_path: Type.Optional(Type.String()),
                    default_app_raw: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.Number())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    http_routes_used: Type.Boolean(),
                    websocket_used: Type.Boolean(),
                    kafka_used: Type.Boolean(),
                    nats_used: Type.Boolean(),
                    postgres_used: Type.Boolean(),
                    mqtt_used: Type.Boolean(),
                    amqp_used: Type.Boolean(),
                    gcp_used: Type.Boolean(),
                    azure_used: Type.Boolean(),
                    sqs_used: Type.Boolean(),
                    email_used: Type.Boolean(),
                    nextcloud_used: Type.Boolean(),
                    google_used: Type.Boolean(),
                    github_used: Type.Boolean(),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(UserSchema))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({ email: Type.String(), username: Type.Optional(Type.String()) }),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          search: Type.Optional(Type.String()),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(UserUsageSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), username: Type.String() })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), audience: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          expires_in: Type.Optional(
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          already_encrypted: Type.Optional(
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
    ),
    validator('json', toStandardSchemaV1(CreateVariableSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.String())),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({ paths: Type.Array(Type.String()) }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          already_encrypted: Type.Optional(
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
    ),
    validator('json', toStandardSchemaV1(EditVariableSchema)),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([ListableVariableSchema, UserDraftOverlaySchema]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          decrypt_secret: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_encrypted: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          get_draft: Type.Optional(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allow_cache: Type.Optional(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ListableVariableSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          path_start: Type.Optional(Type.String()),
          path: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          value: Type.Optional(Type.String()),
          broad_filter: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          label: Type.Optional(Type.String()),
          include_draft_only: Type.Optional(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ContextualVariableSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_default: Type.Optional(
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
                toStandardSchemaV1(
                  Type.Object({
                    alerts: Type.Optional(Type.Array(CriticalAlertSchema)),
                    total_rows: Type.Optional(
                      Type.Integer({
                        description: 'Total number of rows matching the query.',
                        examples: [100],
                      }),
                    ),
                    total_pages: Type.Optional(
                      Type.Integer({
                        description: 'Total number of pages based on the page size.',
                        examples: [10],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          acknowledged: Type.Optional(
            Type.Union([
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
              Type.Null(),
            ]),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.String({ examples: ['Critical alert acknowledged'] })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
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
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({ examples: ['All unacknowledged critical alerts acknowledged'] }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
                    examples: [
                      'Updated mute critical alert UI settings for workspace: workspace_id',
                    ],
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          mute_critical_alerts: Type.Optional(
            Type.Boolean({
              description: 'Whether critical alerts should be muted.',
              examples: [true],
            }),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ProtectionRulesetSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '400': { description: 'rule with this name already exists' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            description: 'Unique name for the protection rule',
            examples: ['Production Protection'],
          }),
          rules: ProtectionRulesSchema,
          bypass_groups: RuleBypasserGroupsSchema,
          bypass_users: RuleBypasserUsersSchema,
          fork_role_mapping: Type.Optional(ForkRoleMappingSchema),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      username: Type.String(),
                      email: Type.String(),
                      groups: Type.Array(Type.String()),
                    }),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '404': { description: 'protection rule not found' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), rule_name: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(
            Type.String({
              description:
                'New name for the rule. Omit, or pass the current name, to leave it unchanged. The reserved `dev_workspace_lock` rule cannot be renamed, nor can another rule be renamed onto it.',
            }),
          ),
          rules: ProtectionRulesSchema,
          bypass_groups: RuleBypasserGroupsSchema,
          bypass_users: RuleBypasserUsersSchema,
          fork_role_mapping: Type.Optional(ForkRoleMappingSchema),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '404': { description: 'protection rule not found' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), rule_name: Type.String() })),
    ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Array(DeploymentRequestEligibleDeployerSchema)),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Union([DeploymentRequestSchema, Type.Null()])),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeploymentRequestSchema)) },
          },
        },
        '400': { description: 'invalid assignees' },
        '409': { description: 'a deployment request is already open for this fork' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          assignees: Type.Array(Type.String(), {
            description: 'Usernames in the parent workspace. Must be admin or wm_deployers.',
          }),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeploymentRequestCommentSchema)),
            },
          },
        },
        '400': { description: 'invalid input or request closed' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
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
        Type.Object({
          body: Type.String(),
          parent_id: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
          anchor_kind: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          anchor_path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          events: Type.Array(
            Type.Object({
              feature: Type.String(),
              kind: Type.String(),
              key: Type.Optional(Type.String()),
              entity_id: Type.Optional(Type.String()),
              value: Type.Optional(Type.Integer()),
            }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    scripts: QuotaInfoSchema,
                    flows: QuotaInfoSchema,
                    apps: QuotaInfoSchema,
                    variables: QuotaInfoSchema,
                    resources: QuotaInfoSchema,
                    forks: QuotaInfoSchema,
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ pruned: Type.Integer() }))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          resource_type: Type.Union([
            Type.Literal('scripts'),
            Type.Literal('flows'),
            Type.Literal('apps'),
            Type.Literal('resources'),
          ]),
        }),
      ),
    ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(Type.Object({ item_kind: Type.String(), path: Type.String() })),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          kind: Type.Union([Type.Literal('resource'), Type.Literal('variable')]),
          path: Type.String(),
        }),
      ),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          item_kind: Type.Union([Type.Literal('resource'), Type.Literal('variable')]),
          path: Type.String(),
          value: Type.Boolean(),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({
                    examples: ['Updated public app rate limit for workspace: workspace_id'],
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          public_app_execution_limit_per_minute: Type.Optional(
            Type.Integer({
              description:
                'Rate limit for public app executions per minute per server. NULL or 0 to disable.',
              examples: [100],
            }),
          ),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ code: Type.String(), state: Type.String() })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          refresh_token: Type.String({
            description:
              'OAuth refresh token. For authorization_code flow, this contains the actual refresh token. For client_credentials flow, this must be set to an empty string.',
          }),
          expires_in: Type.Integer(),
          client: Type.String(),
          grant_type: Type.Optional(Type.String({ default: 'authorization_code' })),
          cc_client_id: Type.Optional(
            Type.String({
              description:
                'OAuth client ID for resource-level credentials (client_credentials flow only)',
            }),
          ),
          cc_client_secret: Type.Optional(
            Type.String({
              description:
                'OAuth client secret for resource-level credentials (client_credentials flow only)',
            }),
          ),
          cc_instance: Type.Optional(
            Type.String({
              description:
                'Instance name for built-in providers whose client-credentials token URL is instance-templated; substituted into the fixed-host registry template server-side (client_credentials flow only). The token URL is never caller-supplied.',
            }),
          ),
          cc_token_url: Type.Optional(
            Type.String({
              description:
                'Bring-your-own token endpoint override (client_credentials flow only). Only honored together with cc_client_id/cc_client_secret and mutually exclusive with cc_instance; ignored/rejected on the shared-instance path.',
            }),
          ),
          mcp_server_url: Type.Optional(
            Type.String({ description: 'MCP server URL for MCP OAuth token refresh' }),
          ),
          scopes: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'OAuth scopes to use for token refresh. Overrides instance-level scopes.',
            }),
          ),
          variable: Type.Optional(CreateVariableSchema),
          is_workspace_integration: Type.Optional(
            Type.Boolean({
              description:
                "Issued by the workspace's own OAuth app, with `client` naming its service (google, github, nextcloud).",
            }),
          ),
          replace: Type.Optional(
            Type.Boolean({
              description:
                'Reconnect: swap the token and account of the existing variable at variable.path in place, keeping its sharing and description.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TokenResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), client: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          scopes: Type.Optional(Type.Array(Type.String())),
          cc_client_id: Type.Optional(
            Type.String({
              description:
                "OAuth client ID. Omit to use the credentials configured on the provider's instance OAuth entry.",
            }),
          ),
          cc_client_secret: Type.Optional(
            Type.String({
              description:
                "OAuth client secret. Omit to use the credentials configured on the provider's instance OAuth entry.",
            }),
          ),
          cc_instance: Type.Optional(
            Type.String({
              description:
                'Instance name for built-in providers whose client-credentials token URL is instance-templated; substituted into the fixed-host registry template server-side. The token URL is never caller-supplied.',
            }),
          ),
          cc_token_url: Type.Optional(
            Type.String({
              description:
                'Bring-your-own token endpoint override. Only honored together with cc_client_id/cc_client_secret and mutually exclusive with cc_instance; rejected on the shared-instance path.',
            }),
          ),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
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
    validator('json', toStandardSchemaV1(Type.Object({ path: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          update_if_exists: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          skip_ci_tests: Type.Optional(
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
    ),
    validator('json', toStandardSchemaV1(CreateResourceSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({ paths: Type.Array(Type.String()) }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          skip_ci_tests: Type.Optional(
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
    ),
    validator('json', toStandardSchemaV1(EditResourceSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ value: Type.Optional(Type.Any()) }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    versions: Type.Array(ResourceVersionSchema),
                    versioned: Type.Boolean(),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    ResourceVersionSchema,
                    Type.Object({
                      value: Type.Optional(Type.Any()),
                      missing_references: Type.Array(Type.String()),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([ListableResourceSchema, UserDraftOverlaySchema]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          get_draft: Type.Optional(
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          job_id: Type.Optional(Type.String({ format: 'uuid' })),
          allow_cache: Type.Optional(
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    commit_hash: Type.String({
                      description: 'Latest commit hash from git ls-remote',
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ git_ssh_identity: Type.Optional(Type.String()) })),
    ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ListableResourceSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          resource_type: Type.Optional(Type.String()),
          resource_type_exclude: Type.Optional(Type.String()),
          path_start: Type.Optional(Type.String()),
          path: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          value: Type.Optional(Type.String()),
          broad_filter: Type.Optional(Type.String()),
          label: Type.Optional(Type.String()),
          include_draft_only: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          starred_only: Type.Optional(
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      path: Type.String(),
                      value: Type.String({
                        description:
                          'pretty-printed JSON rendering of the resource value, capped at 4000 characters — a search preview, not the value itself (use get_value for that)',
                      }),
                      truncated: Type.Boolean({
                        description: 'whether value was cut short by that cap',
                      }),
                    }),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      name: Type.String(),
                      description: Type.Optional(Type.String()),
                      inputSchema: Type.Object({}),
                      annotations: Type.Optional(
                        Type.Object({
                          title: Type.Optional(Type.String()),
                          readOnlyHint: Type.Optional(Type.Boolean()),
                          destructiveHint: Type.Optional(Type.Boolean()),
                          idempotentHint: Type.Optional(Type.Boolean()),
                          openWorldHint: Type.Optional(Type.Boolean()),
                        }),
                      ),
                    }),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    content: Type.Optional(Type.Array(Type.Object({}))),
                    structuredContent: Type.Optional(Type.Object({})),
                    isError: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          tool: Type.String(),
          arguments: Type.Optional(Type.Object({})),
          read_only: Type.Optional(
            Type.Boolean({
              description:
                "set when the caller ran the tool without asking the user to\nconfirm it; the call is refused unless the server's live\nlisting marks the tool read-only\n",
            }),
          ),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(Type.Object({ name: Type.String(), path: Type.String() })),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), name: Type.String() })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(ResourceTypeSchema)),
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
                toStandardSchemaV1(
                  Type.Record(
                    Type.String(),
                    Type.Object({
                      format_extension: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      is_fileset: Type.Optional(Type.Boolean()),
                    }),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(EditResourceTypeSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResourceTypeSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ResourceTypeSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Array(Type.Object({ resource_type: Type.String(), count: Type.Integer() })),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      name: Type.String(),
                      app: Type.String({
                        description:
                          'the integration the resource type belongs to, which is not always its own name',
                      }),
                      picks: Type.Integer(),
                    }),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ success: Type.Boolean() }))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), name: Type.String() })),
    ),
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
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ registry_configured: Type.Boolean() })),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    tags: Type.Optional(Type.Record(Type.String(), Type.String())),
                    versions: Type.Optional(Type.Array(Type.String())),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), package: Type.String() })),
    ),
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
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ version: Type.Optional(Type.Union([Type.String(), Type.Null()])) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), package: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ tag: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    default: Type.Optional(Type.String()),
                    files: Type.Optional(
                      Type.Array(Type.Object({ name: Type.Optional(Type.String()) })),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), package: Type.String(), version: Type.String() }),
      ),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          package: Type.String(),
          version: Type.String(),
          filepath: Type.String(),
        }),
      ),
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
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), package: Type.String(), version: Type.String() }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      name: Type.String(),
                      score: Type.Number(),
                      schema: Type.Optional(Type.Any()),
                    }),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          text: Type.String(),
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
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(Type.Object({ path: Type.String(), content: Type.String() })),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ListableScriptSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order_desc: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          created_by: Type.Optional(Type.String()),
          path_start: Type.Optional(Type.String()),
          path_exact: Type.Optional(Type.String()),
          first_parent_hash: Type.Optional(Type.String()),
          last_parent_hash: Type.Optional(Type.String()),
          parent_hash: Type.Optional(Type.String()),
          show_archived: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_without_main: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_draft_only: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          is_template: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          kinds: Type.Optional(Type.String()),
          starred_only: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          with_deployment_msg: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          languages: Type.Optional(Type.String()),
          without_description: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          dedicated_worker: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          label: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      kind: UserDraftItemKindSchema,
                      path: Type.String(),
                      summary: Type.Optional(
                        Type.String({
                          description:
                            "Best-effort, read from the draft JSON's `summary` field when the editor shape carries one, or its `description` for an agent's draft.",
                        }),
                      ),
                      draft_path: Type.Optional(
                        Type.String({
                          description:
                            "User-typed friendly path from the draft JSON's `draft_path`, when set and different from the storage path (e.g. a never-deployed item parked at `u/{user}/draft_{uuid}`).",
                        }),
                      ),
                      resource_type: Type.Optional(
                        Type.String({
                          description:
                            "A `resource` draft's type, the deployed row's when there is one, else the one the draft names. `ai_agent` marks an agent's draft.",
                        }),
                      ),
                      draft_only: Type.Boolean({
                        description:
                          'No deployed counterpart exists at this path — the draft is the whole item.',
                      }),
                      legacy_draft: Type.Boolean({
                        description:
                          'The listed draft is a legacy workspace-level row (email NULL) predating the per-user drafts migration. Only true when no per-user draft exists at this path.',
                      }),
                      created_at: Type.String({ format: 'date-time' }),
                      can_write: Type.Boolean({
                        description:
                          'Whether the current user may deploy/discard this draft (same check the deploy/discard endpoints enforce).',
                      }),
                      mine: Type.Boolean({
                        description:
                          "The row belongs to the current user (own draft or the legacy no-owner row) and is therefore actionable. Always true in the default listing; with `all_users=true`, other users' rows are false (view-only).",
                      }),
                      unchanged_from_parent: Type.Optional(
                        Type.Boolean({
                          description:
                            "Only present when `compare_to_workspace` was passed. True when this draft is identical to the parent's draft at the same path/kind/owner (cloned in on fork and never edited here).",
                        }),
                      ),
                      draft_users: Type.Optional(
                        Type.Array(
                          Type.Object({
                            username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          }),
                          {
                            description:
                              "Draft authors at this (path, kind) — the legacy NULL-email row surfaced as a null username.\nPopulated only for the shared full-page-editor kinds (script/flow/app/raw_app); omitted for\ndrawer kinds, which keep their drafts private. Feeds the Draft badge's owner-avatar circles.\n",
                          },
                        ),
                      ),
                    }),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          all_users: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          compare_to_workspace: Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    value: Type.Any(),
                    created_at: Type.String({ format: 'date-time' }),
                  }),
                ),
              ),
            },
          },
        },
        '404': { description: 'no draft for that owner at that path' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          kind: UserDraftItemKindSchema,
          path: Type.String(),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ username: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      value: Type.Any(),
                      created_at: Type.String({ format: 'date-time' }),
                    }),
                    Type.Null(),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          kind: UserDraftItemKindSchema,
          path: Type.String(),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Union([Type.Literal('saved'), Type.Literal('conflict')]),
                    current_timestamp: Type.String({ format: 'date-time' }),
                    path: Type.Optional(
                      Type.String({
                        description:
                          '`saved` only, upsert or delete: where the write landed. Differs from the URL path when the item had moved away from it; the editor follows it there. Absent when a delete found nothing to remove and the caller cannot read the path it moved to.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          kind: UserDraftItemKindSchema,
          path: Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          value: Type.Optional(
            Type.Union([
              Type.Any({
                description:
                  'Draft content to save. `null` (or omitted) signals a delete — the row is removed under the same conflict rules.',
              }),
              Type.Null(),
            ]),
          ),
          last_sync: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                "Server timestamp of the client's last known sync for this draft. Omit on first save.",
            }),
          ),
          force: Type.Optional(
            Type.Boolean({ description: 'Skip the conflict check and overwrite the server copy.' }),
          ),
          legacy: Type.Optional(
            Type.Boolean({
              description:
                "Delete-only. Target the legacy workspace-level row (email NULL) instead of the current user's row. Used to discard a legacy draft from the review page.",
            }),
          ),
          created_at: Type.Optional(
            Type.String({
              format: 'date-time',
              description:
                "Upsert-only override for the stored creation timestamp. Normal saves omit it (stamped server-side); the localStorage→DB migration passes the draft's original write time so migrated drafts keep their age.",
            }),
          ),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '404': { description: 'no matching draft at that path' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          kind: UserDraftItemKindSchema,
          path: Type.String(),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ username: Type.Optional(Type.String()) }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          kind: Type.Union([
            Type.Literal('script'),
            Type.Literal('flow'),
            Type.Literal('app'),
            Type.Literal('raw_app'),
          ]),
          path: Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          new_path: Type.String(),
          summary: Type.Optional(Type.String({ description: "Also restate the draft's summary." })),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    copied: Type.Array(DraftItemRefSchema),
                    removed: Type.Array(DraftItemRefSchema),
                    conflicts: Type.Array(DraftItemRefSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          target_workspace: Type.Optional(Type.String()),
          items: Type.Array(DraftItemRefSchema),
          remove_from_source: Type.Optional(Type.Boolean()),
          replace_existing: Type.Optional(
            Type.Boolean({
              description:
                "Overwrite the user's own drafts of `items` already in the target instead of returning them as conflicts.",
            }),
          ),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          kind: UserDraftItemKindSchema,
          path: Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          action: Type.Union([Type.Literal('delete'), Type.Literal('assign_to_self')], {
            description: 'delete the legacy draft, or take ownership of it.',
          }),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          skip_ci_tests: Type.Optional(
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
    ),
    validator('json', toStandardSchemaV1(NewScriptSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          skip_ci_tests: Type.Optional(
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
    ),
    validator('json', toStandardSchemaV1(NewScriptSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ muted: Type.Optional(Type.Boolean()) }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '400': { description: "the body's workspace_id does not match the workspace in the path" },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(NewWorkspaceDependenciesSchema)),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), language: ScriptLangSchema })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ name: Type.Optional(Type.String()) }))),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), language: ScriptLangSchema })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ name: Type.Optional(Type.String()) }))),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(WorkspaceDependenciesSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WorkspaceDependenciesSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), language: ScriptLangSchema })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ name: Type.Optional(Type.String()) }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ScriptSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), hash: Type.String() })),
    ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ScriptSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), hash: Type.String() })),
    ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          keep_captures: Type.Optional(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({ paths: Type.Array(Type.String()) }))),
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
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([ScriptSchema, UserDraftOverlaySchema])),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          with_starred_info: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          get_draft: Type.Optional(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TriggersCountSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TruncatedTokenSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ScriptHistorySchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ScriptHistorySchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), hash: Type.String(), path: Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ deployment_msg: Type.Optional(Type.String()) })),
    ),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      path: Type.String(),
                      language: Type.Union([
                        Type.Literal('python3'),
                        Type.Literal('deno'),
                        Type.Literal('go'),
                        Type.Literal('bash'),
                        Type.Literal('powershell'),
                        Type.Literal('postgresql'),
                        Type.Literal('mysql'),
                        Type.Literal('bigquery'),
                        Type.Literal('snowflake'),
                        Type.Literal('mssql'),
                        Type.Literal('graphql'),
                        Type.Literal('nativets'),
                        Type.Literal('bun'),
                        Type.Literal('bunnative'),
                        Type.Literal('php'),
                        Type.Literal('rust'),
                        Type.Literal('ansible'),
                        Type.Literal('csharp'),
                        Type.Literal('oracledb'),
                        Type.Literal('duckdb'),
                        Type.Literal('java'),
                        Type.Literal('ruby'),
                      ]),
                      workspace_dep_names: Type.Array(Type.String()),
                    }),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ScriptSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), hash: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          with_starred_info: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          authed: Type.Optional(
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    lock: Type.Optional(Type.String()),
                    lock_error_logs: Type.Optional(Type.String()),
                    job_id: Type.Optional(Type.String({ format: 'uuid' })),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), hash: Type.String() })),
    ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CiTestResultSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          kind: Type.Union([
            Type.Literal('script'),
            Type.Literal('flow'),
            Type.Literal('resource'),
          ]),
          path: Type.String(),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Record(Type.String(), Type.Array(CiTestResultSchema))),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          items: Type.Array(
            Type.Object({
              path: Type.String(),
              kind: Type.Union([
                Type.Literal('script'),
                Type.Literal('flow'),
                Type.Literal('resource'),
              ]),
            }),
          ),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    pending: Type.Array(Type.String()),
                    job_ids: Type.Array(Type.String({ format: 'uuid' })),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          items: Type.Array(
            Type.Object({
              path: Type.String(),
              kind: Type.Union([
                Type.Literal('script'),
                Type.Literal('flow'),
                Type.Literal('resource'),
              ]),
            }),
          ),
          ignore_pending: Type.Optional(Type.Boolean()),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Object({ warnings: Type.Array(ContractWarningSchema) })),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          language: ScriptLangSchema,
          content: Type.String(),
          path: Type.Optional(
            Type.String({
              description:
                "The script's path. A `// materialize` that names no table writes the\ntable named after the script, so without it such a target is not checked.\n",
            }),
          ),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.String())),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          scripts: Type.Record(Type.String(), Type.String(), {
            description: 'map of script path to SHA256 content hash',
          }),
          workspace_deps: Type.Optional(
            Type.Array(
              Type.Object({
                path: Type.String({ description: 'CLI path (e.g. dependencies/package.json)' }),
                language: ScriptLangSchema,
                name: Type.Optional(
                  Type.String({ description: 'named workspace dependency (null for default)' }),
                ),
                hash: Type.String({ description: 'SHA256 content hash' }),
              }),
              { description: 'workspace dependencies to diff' },
            ),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      kind: Type.Union([Type.Literal('script'), Type.Literal('flow')]),
                      script_path: Type.String(),
                      latest_schema: Type.Object({}),
                      schemas: Type.Array(
                        Type.Object({
                          schema: Type.Object({}),
                          script_hash: Type.String(),
                          job_ids: Type.Array(Type.String()),
                        }),
                      ),
                    }),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Array(Type.String({ format: 'uuid' })))),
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
          content: {
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.String({ format: 'uuid' }))) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          scheduled_for: Type.Optional(Type.String({ format: 'date-time' })),
          scheduled_in_secs: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          skip_preprocessor: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          parent_job: Type.Optional(Type.String({ format: 'uuid' })),
          tag: Type.Optional(Type.String()),
          cache_ttl: Type.Optional(Type.String()),
          job_id: Type.Optional(Type.String({ format: 'uuid' })),
          retry: Type.Optional(Type.String()),
          invisible_to_owner: Type.Optional(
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
    ),
    validator('json', toStandardSchemaV1(ScriptArgsSchema)),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          parent_job: Type.Optional(Type.String({ format: 'uuid' })),
          tag: Type.Optional(Type.String()),
          cache_ttl: Type.Optional(Type.String()),
          job_id: Type.Optional(Type.String({ format: 'uuid' })),
          include_header: Type.Optional(Type.String()),
          queue_limit: Type.Optional(Type.String()),
          payload: Type.Optional(Type.String()),
          skip_preprocessor: Type.Optional(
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          parent_job: Type.Optional(Type.String({ format: 'uuid' })),
          tag: Type.Optional(Type.String()),
          cache_ttl: Type.Optional(Type.String()),
          job_id: Type.Optional(Type.String({ format: 'uuid' })),
          include_header: Type.Optional(Type.String()),
          queue_limit: Type.Optional(Type.String()),
          skip_preprocessor: Type.Optional(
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
    ),
    validator('json', toStandardSchemaV1(ScriptArgsSchema)),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_header: Type.Optional(Type.String()),
          queue_limit: Type.Optional(Type.String()),
          job_id: Type.Optional(Type.String({ format: 'uuid' })),
          skip_preprocessor: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          memory_id: Type.Optional(Type.String()),
          take_over: Type.Optional(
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
    ),
    validator('json', toStandardSchemaV1(ScriptArgsSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          version: Codec(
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
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_header: Type.Optional(Type.String()),
          queue_limit: Type.Optional(Type.String()),
          payload: Type.Optional(Type.String()),
          job_id: Type.Optional(Type.String({ format: 'uuid' })),
          skip_preprocessor: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          memory_id: Type.Optional(Type.String()),
          take_over: Type.Optional(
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
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          version: Codec(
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
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_header: Type.Optional(Type.String()),
          queue_limit: Type.Optional(Type.String()),
          job_id: Type.Optional(Type.String({ format: 'uuid' })),
          skip_preprocessor: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          memory_id: Type.Optional(Type.String()),
          take_over: Type.Optional(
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
    ),
    validator('json', toStandardSchemaV1(ScriptArgsSchema)),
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
          content: { 'text/event-stream': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '409': {
          description:
            'Another run with this `memory_id` is still running (for a chat-enabled flow, the conversation is still answering a message). The body is JSON: `{ "error": string, "running_turn": { "job_id", "user_seq"? } }`, `user_seq` for a chat conversation. Pass `take_over=true` to stop it instead.',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_header: Type.Optional(Type.String()),
          queue_limit: Type.Optional(Type.String()),
          payload: Type.Optional(Type.String()),
          job_id: Type.Optional(Type.String({ format: 'uuid' })),
          skip_preprocessor: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          memory_id: Type.Optional(Type.String()),
          take_over: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          poll_delay_ms: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: { 'text/event-stream': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '409': {
          description:
            'Another run with this `memory_id` is still running (for a chat-enabled flow, the conversation is still answering a message). The body is JSON: `{ "error": string, "running_turn": { "job_id", "user_seq"? } }`, `user_seq` for a chat conversation. Pass `take_over=true` to stop it instead.',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_header: Type.Optional(Type.String()),
          queue_limit: Type.Optional(Type.String()),
          job_id: Type.Optional(Type.String({ format: 'uuid' })),
          skip_preprocessor: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          memory_id: Type.Optional(Type.String()),
          take_over: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          poll_delay_ms: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ScriptArgsSchema)),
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
          content: { 'text/event-stream': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '409': {
          description:
            'Another run with this `memory_id` is still running (for a chat-enabled flow, the conversation is still answering a message). The body is JSON: `{ "error": string, "running_turn": { "job_id", "user_seq"? } }`, `user_seq` for a chat conversation. Pass `take_over=true` to stop it instead.',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          version: Codec(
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
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_header: Type.Optional(Type.String()),
          queue_limit: Type.Optional(Type.String()),
          payload: Type.Optional(Type.String()),
          job_id: Type.Optional(Type.String({ format: 'uuid' })),
          skip_preprocessor: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          memory_id: Type.Optional(Type.String()),
          take_over: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          poll_delay_ms: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: { 'text/event-stream': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '409': {
          description:
            'Another run with this `memory_id` is still running (for a chat-enabled flow, the conversation is still answering a message). The body is JSON: `{ "error": string, "running_turn": { "job_id", "user_seq"? } }`, `user_seq` for a chat conversation. Pass `take_over=true` to stop it instead.',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          version: Codec(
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
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_header: Type.Optional(Type.String()),
          queue_limit: Type.Optional(Type.String()),
          job_id: Type.Optional(Type.String({ format: 'uuid' })),
          skip_preprocessor: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          memory_id: Type.Optional(Type.String()),
          take_over: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          poll_delay_ms: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ScriptArgsSchema)),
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
          content: { 'text/event-stream': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          parent_job: Type.Optional(Type.String({ format: 'uuid' })),
          tag: Type.Optional(Type.String()),
          cache_ttl: Type.Optional(Type.String()),
          job_id: Type.Optional(Type.String({ format: 'uuid' })),
          include_header: Type.Optional(Type.String()),
          queue_limit: Type.Optional(Type.String()),
          payload: Type.Optional(Type.String()),
          skip_preprocessor: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          poll_delay_ms: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: { 'text/event-stream': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          parent_job: Type.Optional(Type.String({ format: 'uuid' })),
          tag: Type.Optional(Type.String()),
          cache_ttl: Type.Optional(Type.String()),
          job_id: Type.Optional(Type.String({ format: 'uuid' })),
          include_header: Type.Optional(Type.String()),
          queue_limit: Type.Optional(Type.String()),
          skip_preprocessor: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          poll_delay_ms: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ScriptArgsSchema)),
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
          content: { 'text/event-stream': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), hash: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          parent_job: Type.Optional(Type.String({ format: 'uuid' })),
          tag: Type.Optional(Type.String()),
          cache_ttl: Type.Optional(Type.String()),
          job_id: Type.Optional(Type.String({ format: 'uuid' })),
          include_header: Type.Optional(Type.String()),
          queue_limit: Type.Optional(Type.String()),
          payload: Type.Optional(Type.String()),
          skip_preprocessor: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          poll_delay_ms: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: { 'text/event-stream': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), hash: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          parent_job: Type.Optional(Type.String({ format: 'uuid' })),
          tag: Type.Optional(Type.String()),
          cache_ttl: Type.Optional(Type.String()),
          job_id: Type.Optional(Type.String({ format: 'uuid' })),
          include_header: Type.Optional(Type.String()),
          queue_limit: Type.Optional(Type.String()),
          skip_preprocessor: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          poll_delay_ms: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ScriptArgsSchema)),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          flow_job_id: Type.String(),
          node_id: Type.String(),
        }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    approvals: Type.Array(
                      Type.Object({
                        job_id: Type.String({
                          format: 'uuid',
                          description: 'the nested run the step belongs to',
                        }),
                        subflows: Type.Array(Type.String(), {
                          description:
                            "ids of the subflow steps leading to the nested run, outermost first. Step ids are unique across a flow, loop and branch steps included, so the first one (or the step itself) is a step of the flow run's own graph\n",
                        }),
                        step_id: Type.String(),
                        step_summary: Type.Optional(Type.String()),
                        required_events: Type.Integer({
                          description:
                            'approvals the step required; fewer approvers means it timed out and the flow continued\n',
                        }),
                        approvers: Type.Array(
                          Type.Object({
                            resume_id: Type.Integer(),
                            approver: Type.String(),
                            approved_at: Type.Optional(Type.String({ format: 'date-time' })),
                            approved: Type.Optional(Type.Boolean()),
                          }),
                        ),
                      }),
                    ),
                    more: Type.Boolean({
                      description:
                        "more nested runs than are read, typically a loop with an approval in every iteration: their approvals are on those runs' own pages\n",
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), job_id: Type.String({ format: 'uuid' }) }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    flow_id: Type.String({ format: 'uuid' }),
                    step_id: Type.String(),
                    status: Type.Union(
                      [
                        Type.Literal('not_reached'),
                        Type.Literal('skipped'),
                        Type.Literal('failed'),
                        Type.Literal('waiting'),
                        Type.Literal('resumed'),
                        Type.Literal('not_resumed'),
                      ],
                      {
                        description:
                          "not_reached: the step's own script has not finished yet. failed: the step failed before asking for approval. waiting: the run is suspended on this step. resumed: the run moved past this step. not_resumed: the run ended while waiting (denied, timed out or cancelled).\n",
                      },
                    ),
                    step_job: Type.Optional(
                      Type.String({
                        format: 'uuid',
                        description: 'the job of the approval step, once it ran',
                      }),
                    ),
                    step_summary: Type.Optional(Type.String()),
                    required_events: Type.Integer({
                      description: 'number of approvals required to resume',
                    }),
                    timeout: Type.Optional(
                      Type.Integer({ description: 'seconds the run waits for approvals' }),
                    ),
                    suspended_until: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'when the wait times out, while waiting',
                      }),
                    ),
                    form_schema: Type.Optional(
                      Type.Any({ description: 'form schema for the approval step' }),
                    ),
                    hide_cancel: Type.Boolean(),
                    continue_on_disapprove_timeout: Type.Boolean(),
                    skin: Type.Union([Type.Literal('detailed'), Type.Literal('minimal')]),
                    approval_conditions: Type.Optional(
                      Type.Object({
                        user_auth_required: Type.Boolean(),
                        user_groups_required: Type.Array(Type.String()),
                        self_approval_disabled: Type.Boolean(),
                      }),
                    ),
                    can_approve: Type.Optional(
                      Type.Boolean({
                        description: 'whether the caller can approve, set only while waiting',
                      }),
                    ),
                    description: Type.Optional(
                      Type.Any({
                        description: "description returned by the approval step's script",
                      }),
                    ),
                    default_args: Type.Optional(
                      Type.Any({
                        description: "default form values returned by the approval step's script",
                      }),
                    ),
                    enums: Type.Optional(
                      Type.Any({
                        description: "form enums returned by the approval step's script",
                      }),
                    ),
                    approvals: Type.Array(
                      Type.Object({
                        resume_id: Type.Integer(),
                        approver: Type.String(),
                        approved: Type.Optional(Type.Boolean()),
                        value: Type.Optional(Type.Any()),
                        created_at: Type.Optional(Type.String({ format: 'date-time' })),
                      }),
                      {
                        description:
                          'approvals received. approved and value are known only while the run is live; a finished run keeps approver names and, for approvals recorded since it was kept, created_at.\n',
                      },
                    ),
                    error: Type.Optional(
                      Type.Any({ description: "the run's error, when status is not_resumed" }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          job_id: Type.String({ format: 'uuid' }),
          step_id: Type.String(),
        }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    approvals: Type.Array(
                      Type.Object({
                        job_id: Type.String({
                          format: 'uuid',
                          description:
                            'the suspended flow run, the one its approval page takes: the root run, or the branch, loop or subflow run holding the approval step\n',
                        }),
                        flow_path: Type.Optional(Type.String()),
                        flow_summary: Type.Optional(Type.String()),
                        step_summary: Type.Optional(Type.String()),
                        started_by: Type.String(),
                        created_at: Type.String({ format: 'date-time' }),
                        approvals: Type.Integer({ description: 'approvals received so far' }),
                        required_approvals: Type.Integer(),
                      }),
                      { description: 'the most recent of the listed runs, at most 100' },
                    ),
                    total: Type.Integer({ description: 'how many runs are listed in all' }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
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
          content: {
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(Type.Object({ path: Type.String(), value: Type.Any() })),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    items: Type.Array(RunnableItemSchema),
                    next_cursor: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          order_by: Type.Optional(Type.Union([Type.Literal('updated'), Type.Literal('name')])),
          order_desc: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          kinds: Type.Optional(Type.String()),
          show_archived: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_without_main: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          path_start: Type.Optional(Type.String()),
          paths: Type.Optional(Type.String()),
          label: Type.Optional(Type.String()),
          search: Type.Optional(Type.String()),
          search_any_order: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
          include_draft_only: Type.Optional(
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
                toStandardSchemaV1(
                  Type.Object({
                    counts: Type.Record(Type.String(), Type.Integer(), {
                      description: 'owner prefix (f/<folder> or u/<user>) to count',
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          kinds: Type.Optional(Type.String()),
          include_without_main: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_draft_only: Type.Optional(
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Intersect([
                      FlowSchema,
                      Type.Object({
                        draft_only: Type.Optional(Type.Boolean()),
                        chat_input_enabled: Type.Optional(
                          Type.Boolean({
                            description:
                              "`chat_input_enabled` of the flow's value,\nprojected so the list can mark flows that open\nas a chat. Omitted when the value has no such\nfield.\n",
                          }),
                        ),
                        is_draft: Type.Optional(
                          Type.Boolean({
                            description:
                              'True when the authed user has a draft for this\nflow — either no deployed row exists at this\npath (draft-only) or the user saved a per-user\ndraft on top of the deployed row.\n',
                          }),
                        ),
                        draft_path: Type.Optional(
                          Type.String({
                            description:
                              "User-typed path the editor has staged but not\nyet deployed. Sourced from the draft JSON's\n`draft_path` field (the editor only writes it\nwhen the typed path differs from the deployed\none). Lets the home list render the meaningful\nname instead of the autogenerated\n`u/{user}/draft_{uuid}` URL path. Omitted when\nunchanged.\n",
                          }),
                        ),
                        draft_users: Type.Optional(
                          Type.Array(
                            Type.Object({
                              username: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            }),
                            {
                              description:
                                "Workspace users (including the authed user, and\nthe legacy NULL-email row if any) who have a\nper-user draft at this path. Drives the home\npage's user-avatar circles inside the Draft\nbadge. Omitted when no drafts exist.\n",
                            },
                          ),
                        ),
                      }),
                    ]),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order_desc: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          created_by: Type.Optional(Type.String()),
          path_start: Type.Optional(Type.String()),
          path_exact: Type.Optional(Type.String()),
          show_archived: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          starred_only: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_draft_only: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          with_deployment_msg: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          without_description: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          dedicated_worker: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          label: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(FlowVersionSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FlowVersionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          runnable_kind: Type.Union([Type.Literal('script'), Type.Literal('flow')]),
          path: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          match_path_start: Type.Optional(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FlowSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          version: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          version: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ deployment_msg: Type.String() }))),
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
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([FlowSchema, UserDraftOverlaySchema])),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          with_starred_info: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          get_draft: Type.Optional(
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    lock_error_logs: Type.Optional(Type.String()),
                    job_id: Type.Optional(Type.String({ format: 'uuid' })),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TriggersCountSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TruncatedTokenSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ muted: Type.Optional(Type.Boolean()) }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          skip_ci_tests: Type.Optional(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Intersect([
          OpenFlowWPathSchema,
          Type.Object({
            deployment_message: Type.Optional(Type.String()),
            skip_draft_deletion: Type.Optional(
              Type.Boolean({
                description:
                  'When true (set by the CLI / git sync), deploying this flow does not delete an existing user draft at the same path.',
              }),
            ),
          }),
        ]),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          skip_ci_tests: Type.Optional(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Intersect([
          EditFlowSchema,
          Type.Object({
            deployment_message: Type.Optional(Type.String()),
            skip_draft_deletion: Type.Optional(
              Type.Boolean({
                description:
                  'When true (set by the CLI / git sync), deploying this flow does not delete an existing user draft at the same path.',
              }),
            ),
          }),
        ]),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ archived: Type.Optional(Type.Boolean()) }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          keep_captures: Type.Optional(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(FlowConversationSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          flow_path: Type.Optional(Type.String()),
          kind: Type.Optional(
            Type.Union([Type.Literal('test'), Type.Literal('deployed'), Type.Literal('all')]),
          ),
          mine: Type.Optional(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SlackAgentChannelSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    channels: Type.Array(Type.Object({ id: Type.String(), name: Type.String() })),
                    next_cursor: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ cursor: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    signing_secret_set: Type.Boolean({
                      description:
                        "agents answer in Slack only when the server has the Slack app's signing secret (SLACK_SIGNING_SECRET)",
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    slack_team_name: Type.Optional(
                      Type.String({
                        description:
                          'the connected Slack workspace; absent when Slack is not connected',
                      }),
                    ),
                    signing_secret_set: Type.Boolean({
                      description:
                        "agents answer in Slack only when the server has the Slack app's signing secret (SLACK_SIGNING_SECRET)",
                    }),
                    bot_name: Type.Optional(
                      Type.String({
                        description: "the bot's Slack handle; absent when Slack can't be reached",
                      }),
                    ),
                    missing_scopes: Type.Array(Type.String(), {
                      description:
                        "agent scopes the workspace's Slack connection lacks, so it must be reconnected with AI agents enabled",
                    }),
                    runs_as: Type.Optional(
                      Type.String({
                        description:
                          'who the agent runs as (its on_behalf_of); absent unless it runs on behalf of someone',
                      }),
                    ),
                    anyone: Type.Boolean({
                      description:
                        'whether anyone in its channels can ask it (its slack_anyone, kept only while it runs on behalf of someone), rather than workspace members only',
                    }),
                    can_share: Type.Boolean({
                      description:
                        "whether the caller can change the agent's channels, as anyone who can edit it can",
                    }),
                    channels: Type.Array(SlackAgentChannelSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          channel_id: Type.String(),
          channel_name: Type.String(),
          is_default: Type.Optional(
            Type.Boolean({
              description:
                'whether the agent answers bot mentions in the channel that name no agent',
            }),
          ),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ channel_id: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), conversation_id: Type.String({ format: 'uuid' }) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ title: Type.String({ description: "the chat's name" }) })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), conversation_id: Type.String({ format: 'uuid' }) }),
      ),
    ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(FlowConversationMessageSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), conversation_id: Type.String({ format: 'uuid' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          after_seq: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ text: Type.String(), model: AIProviderModelSchema }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          system: Type.String(),
          user: Type.String(),
          model: Type.Optional(AIProviderModelSchema),
          max_tokens: Type.Optional(Type.Integer()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    results: Type.Array(
                      Type.Object({
                        title: Type.String(),
                        url: Type.String(),
                        published_date: Type.Optional(Type.String()),
                        content: Type.String(),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          query: Type.String(),
          max_results: Type.Optional(Type.Integer({ minimum: 1, maximum: 10 })),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    url: Type.String(),
                    title: Type.Optional(Type.String()),
                    content: Type.String(),
                    truncated: Type.Boolean(),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({ url: Type.String() }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(EvalDatasetSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          path: Type.String({ maxLength: 255 }),
          summary: Type.Optional(Type.String({ maxLength: 1000 })),
          scorers: Type.Optional(Type.Array(ScorerSchema, { maxItems: 20 })),
          cases: Type.Optional(
            Type.Array(NewEvalCaseSchema, {
              maxItems: 1000,
              description:
                'The cases to create the dataset holding, so one can be assembled in a single act rather than created empty and filled in afterwards.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EvalDatasetSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          path: Type.Optional(
            Type.String({
              maxLength: 255,
              description:
                'Renames the dataset. Its cases and experiments follow through the foreign keys, so a rename keeps the history it already has.\n',
            }),
          ),
          summary: Type.Optional(
            Type.String({
              maxLength: 1000,
              description: 'Left out to keep the stored summary; sent as "" to clear it.',
            }),
          ),
          scorers: Type.Optional(
            Type.Array(ScorerSchema, {
              maxItems: 20,
              description:
                "Left out to keep the dataset's columns as they are; sent to replace them wholesale.\n",
            }),
          ),
          cases: Type.Optional(
            Type.Array(SaveEvalCaseSchema, {
              maxItems: 1000,
              description:
                'The cases as they should stand afterwards: all of them, each carrying its id if the dataset already has it. Sent with the rest of an edit so that a rename the dataset refuses refuses the case edits with it.\n',
            }),
          ),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ cases: Type.Array(EvalCaseSchema) })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
                toStandardSchemaV1(Type.Object({ version: Type.Optional(Type.Integer()) })),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ path: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    run: Type.Object(
                      {},
                      { description: 'The case, the answer, and every tool call the agent made.' },
                    ),
                    rendered: Type.String({
                      description: 'The same run as a judge agent is shown it.',
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ job_id: Type.String({ format: 'uuid' }) })),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    judge_prompt: Type.String({
                      description: 'The system prompt a judge agent is created with.',
                    }),
                    script_template: Type.String(),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Intersect([
                      ScorerSchema,
                      Type.Object({
                        dataset: Type.String({ description: 'The dataset it is a column of.' }),
                      }),
                    ]),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          kind: Type.Optional(Type.Union([Type.Literal('script'), Type.Literal('agent')])),
        }),
      ),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ dataset: Type.String(), subject: EvalSubjectSchema })),
    ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(EvalExperimentSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ subject_path: Type.Optional(Type.String()) })),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    experiment: EvalExperimentSchema,
                    baseline: Type.Optional(EvalExperimentSchema),
                    scorers: Type.Array(ScorerSchema, {
                      description:
                        'The columns, which belong to the dataset rather than the experiment.',
                    }),
                    rows: Type.Array(ExperimentRowSchema),
                    means: Type.Array(ScorerMeanSchema),
                    regressed: Type.Integer({
                      description: 'Cells scoring lower than the baseline, across every column.',
                    }),
                    subject_current_version: Type.Optional(
                      Type.Integer({
                        description:
                          'The version the subject is on now. A row that ran against an earlier one describes an agent that no longer exists.\n',
                      }),
                    ),
                    subject_deployed_hash: Type.Optional(
                      Type.String({
                        description:
                          'What the agent hashes to as deployed. A run of unsaved edits carrying this hash ran exactly what is deployed now — the edits were saved — so it is a run of that version rather than of edits.\n',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String({ format: 'uuid' }),
          baseline: Type.Optional(Type.String({ format: 'uuid' })),
        }),
      ),
    ),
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
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ paths: Type.Array(Type.String()) })),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          force: Type.Optional(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ListableRawAppSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order_desc: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          created_by: Type.Optional(Type.String()),
          path_start: Type.Optional(Type.String()),
          path_exact: Type.Optional(Type.String()),
          starred_only: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          label: Type.Optional(Type.String()),
          include_draft_only: Type.Optional(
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
                toStandardSchemaV1(
                  Type.Object({
                    files: Type.Record(Type.String(), Type.String()),
                    version: Type.Integer(),
                    edited_at: Type.String({ format: 'date-time' }),
                    edited_by: Type.String(),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    paths: Type.Array(Type.String()),
                    sizes: Type.Record(Type.String(), Type.Integer()),
                    version: Type.Integer(),
                    edited_at: Type.String({ format: 'date-time' }),
                    edited_by: Type.String(),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(Type.Object({ version: Type.Integer() }))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ files: Type.Record(Type.String(), Type.String()) })),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    buckets: Type.Array(AITokenUsageBucketSchema),
                    truncated: Type.Boolean({
                      description:
                        'more buckets matched than were returned, so summing them under-reports',
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          days: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 365,
                () => 'must be <= 365',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          group_by: Type.Optional(
            Type.Union([Type.Literal('day'), Type.Literal('user'), Type.Literal('model')]),
          ),
          scope: Type.Optional(Type.Union([Type.Literal('workspace'), Type.Literal('self')])),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ events: Type.Array(AITokenUsageEventSchema) })),
    ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    text: Type.String(),
                    is_error: Type.Boolean(),
                    effects: Type.Array(Type.Any()),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), name: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          args: Type.Optional(
            Type.Any({ description: "the tool's arguments, as the model sent them" }),
          ),
          context: Type.Optional(
            Type.Object(
              {
                live_editors: Type.Optional(
                  Type.Array(
                    Type.Object({
                      kind: Type.String(),
                      storage_path: Type.String(),
                      effective_path: Type.Optional(Type.String()),
                    }),
                  ),
                ),
                cells: Type.Optional(
                  Type.Array(
                    Type.Object({
                      kind: Type.String(),
                      storage_path: Type.String(),
                      value: Type.Any(),
                    }),
                  ),
                ),
              },
              { description: 'browser-held state the tool reads' },
            ),
          ),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Any())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    enabled: Type.Boolean(),
                    storage_id: Type.Optional(
                      Type.String({
                        description:
                          'names the storage answered from; sync state recorded against another one is void',
                      }),
                    ),
                    backup_generation: Type.Optional(
                      Type.Integer({
                        description:
                          'bumped by every workspace key rotation; sync state recorded under another one is void',
                      }),
                    ),
                    fallback: Type.Optional(
                      Type.Boolean({
                        description:
                          "the storage answered from is the instance object store, standing in for a workspace without storage of its own; a removal owed to it is retired by any answer from the workspace's own storage",
                      }),
                    ),
                    sessions: Type.Array(AISessionBackupListingSchema, {
                      description: 'the newest 500 at most',
                    }),
                    truncated: Type.Optional(
                      Type.Boolean({
                        description: 'the user has more sessions than the answer names',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    enabled: Type.Boolean(),
                    storage_id: Type.Optional(Type.String()),
                    backup_generation: Type.Optional(Type.Integer()),
                    fallback: Type.Optional(Type.Boolean()),
                    sessions: Type.Array(AISessionBackupSchema),
                    deferred: Type.Array(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          ids: Type.Array(Type.String(), { maxItems: 20 }),
          resume: Type.Optional(AISessionBackupCursorSchema),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    enabled: Type.Boolean(),
                    storage_id: Type.Optional(Type.String()),
                    backup_generation: Type.Optional(Type.Integer()),
                    fallback: Type.Optional(Type.Boolean()),
                    results: Type.Array(
                      Type.Object({
                        id: Type.String(),
                        error: Type.Optional(Type.String()),
                        needs_whole: Type.Optional(
                          Type.Boolean({
                            description:
                              'nothing was written and the session must be pushed whole again; an incremental part found no listed session to ride on (the backup was removed, or a push split over parts is in progress or was abandoned), or a later part of a push split over parts found another push had superseded it',
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          owner: Type.String({
            description:
              "the email the push was prepared for; refused with a 409 when it is not the caller's",
          }),
          sessions: Type.Optional(Type.Array(AISessionBackupPushSchema)),
          removed: Type.Optional(Type.Array(Type.String())),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SharedAiArtifactInfoSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          artifact_id: Type.String({ description: "the artifact's id in the author's session" }),
          name: Type.String(),
          kind: Type.Union([Type.Literal('md'), Type.Literal('html')]),
          version: Type.Integer({ minimum: 1 }),
          content: Type.String(),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    retention_secs: Type.Integer(),
                    share: Type.Optional(SharedAiArtifactInfoSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ artifact_id: Type.String() }))),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SharedAiArtifactInfoSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    SharedAiArtifactInfoSchema,
                    Type.Object({
                      content: Type.String(),
                      can_unshare: Type.Boolean({
                        description:
                          'whether the caller authored the share or is a workspace admin',
                      }),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SharedAiSessionInfoSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          session_id: Type.String({ description: "the session's id in the author's browser" }),
          name: Type.String(),
          is_public: Type.Optional(
            Type.Boolean({
              description:
                'left as it is on an existing share when absent; a new share starts private',
            }),
          ),
          message_count: Type.Integer({ minimum: 0 }),
          snapshot: Type.Any(),
        }),
      ),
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
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ share: Type.Optional(SharedAiSessionInfoSchema) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ session_id: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Intersect([
                      SharedAiSessionInfoSchema,
                      Type.Object({
                        mine: Type.Boolean(),
                        session_id: Type.Optional(Type.String()),
                        opened_at: Type.Optional(
                          Type.String({
                            format: 'date-time',
                            description: 'when the caller last opened this share by link',
                          }),
                        ),
                      }),
                    ]),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SharedAiSessionInfoSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ is_public: Type.Boolean() }))),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    SharedAiSessionInfoSchema,
                    Type.Object({
                      snapshot: Type.Any(),
                      can_unshare: Type.Boolean({
                        description:
                          'whether the caller authored the share or is a workspace admin',
                      }),
                      mine: Type.Boolean({ description: 'whether the caller authored the share' }),
                    }),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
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
            'text/javascript': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/css': { schema: resolver(toStandardSchemaV1(Type.String())) },
            'text/html': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), secretWithExtension: Type.String() }),
      ),
    ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(Type.Object({ path: Type.String(), value: Type.Any() })),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ListableAppSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order_desc: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          created_by: Type.Optional(Type.String()),
          path_start: Type.Optional(Type.String()),
          path_exact: Type.Optional(Type.String()),
          starred_only: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          include_draft_only: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          with_deployment_msg: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          label: Type.Optional(Type.String()),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          path: Type.String(),
          value: Type.Any(),
          summary: Type.String(),
          policy: PolicySchema,
          deployment_message: Type.Optional(Type.String()),
          custom_path: Type.Optional(Type.String()),
          preserve_on_behalf_of: Type.Optional(
            Type.Boolean({
              description:
                "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
            }),
          ),
          labels: Type.Optional(Type.Array(Type.String())),
          skip_draft_deletion: Type.Optional(
            Type.Boolean({
              description:
                'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
            }),
          ),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          app: Type.Optional(
            Type.Object({
              path: Type.String(),
              value: Type.Any(),
              summary: Type.String(),
              policy: Type.Object({
                triggerables: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
                triggerables_v2: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
                s3_inputs: Type.Optional(Type.Array(Type.Object({}))),
                allowed_s3_keys: Type.Optional(
                  Type.Array(
                    Type.Object({
                      s3_path: Type.Optional(Type.String()),
                      resource: Type.Optional(Type.String()),
                    }),
                  ),
                ),
                execution_mode: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('viewer'),
                      Type.Literal('publisher'),
                      Type.Literal('guest'),
                      Type.Literal('anonymous'),
                    ],
                    {
                      description:
                        "Who may open the app, and who its runnables execute as. Optional, and what omitting it means depends on the operation: creating an app defaults it to `publisher` (runs on behalf of the app's publisher and requires an authenticated viewer), while updating one keeps the mode the app is already deployed under. Neither `anonymous`, which makes the app publicly executable, nor `guest`, which opens it to anyone the identity provider authenticates, is ever assumed. Widening an app to `guest` is gated by the `RestrictGuestAppDeployment` protection rule",
                    },
                  ),
                ),
                on_behalf_of: Type.Optional(
                  Type.String({
                    description:
                      "The user or group the app runs as in anonymous or publisher mode (e.g. 'u/admin' or 'g/mygroup'). The authority for the app's identity.",
                  }),
                ),
                on_behalf_of_email: Type.Optional(
                  Type.String({
                    description:
                      'Address of `on_behalf_of`, written through from it on every save and returned as stored. Optional; when absent it is derived from `on_behalf_of`. Sending it is optional too; it must name the same account as `on_behalf_of`, and a pair that disagrees is rejected.',
                  }),
                ),
                sandbox: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                frontend_sdk_scopes: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      "Raw apps: author-declared scopes for the frontend SDK token. Takes effect only when `sandbox` is also true — an unsandboxed bundle runs with the viewer's own session, so no token is advertised or minted for it and this list stays inert. On a sandboxed app a non-empty list lets viewers mint (after consenting) a short-lived token carrying their own identity restricted to these scopes, handed to the app bundle so `windmill-client` calls run as the viewer. Must be a subset of the server's curated allowlist (jobs:run, jobs:read, users:read, resources:read, variables:read, flow_conversations:read, flow_conversations:write). Every such token can call whoami without consent, whether `users:read` is declared or not.\n",
                  }),
                ),
              }),
              deployment_message: Type.Optional(Type.String()),
              custom_path: Type.Optional(Type.String()),
              preserve_on_behalf_of: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              labels: Type.Optional(Type.Array(Type.String())),
              skip_draft_deletion: Type.Optional(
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
          js: Type.Optional(Type.String()),
          css: Type.Optional(Type.String()),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([AppWithLastVersionSchema, UserDraftOverlaySchema]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          with_starred_info: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          get_draft: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          raw_app: Type.Optional(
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          path: Type.String({ description: 'App being edited; may not be deployed yet.' }),
          scopes: Type.Array(Type.String(), {
            description:
              "Scopes from the policy being edited. Capped by the curated allowlist and by the caller's own scopes, and minted as the caller, so it grants nothing they could not mint themselves.\n",
          }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EmbedTokenResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sdk_consent: Type.Optional(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppWithLastVersionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AppHistorySchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppHistorySchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          runnable_kind: Type.Union([Type.Literal('script'), Type.Literal('flow')]),
          path: Type.String(),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          version: Codec(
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
      toStandardSchemaV1(Type.Object({ deployment_msg: Type.Optional(Type.String()) })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GuestEntrySchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppWithLastVersionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EmbedTokenResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), secret: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sdk_consent: Type.Optional(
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppWithLastVersionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppDeployedSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          path: Type.Optional(Type.String()),
          summary: Type.Optional(Type.String()),
          value: Type.Optional(Type.Any()),
          policy: Type.Optional(PolicySchema),
          execution_mode: Type.Optional(
            Type.Union(
              [
                Type.Literal('viewer'),
                Type.Literal('publisher'),
                Type.Literal('guest'),
                Type.Literal('anonymous'),
              ],
              {
                description:
                  "Changes who may open the app and leaves the rest of the deployed policy, its run-as user included, as it is. Applied under the same lock as a deploy, so neither overwrites the other. Cannot be sent with `policy`, which states its own mode. When the app runs as another user, refused to a caller who is neither an admin nor in 'wm_deployers', and to an operator with builder rights even in 'wm_deployers'; they change the mode by deploying.",
              },
            ),
          ),
          deployment_message: Type.Optional(Type.String()),
          custom_path: Type.Optional(Type.String()),
          preserve_on_behalf_of: Type.Optional(
            Type.Boolean({
              description:
                "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
            }),
          ),
          labels: Type.Optional(Type.Array(Type.String())),
          skip_draft_deletion: Type.Optional(
            Type.Boolean({
              description:
                'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
            }),
          ),
          allow_kind_change: Type.Optional(
            Type.Boolean({
              description:
                'When true, this deploy may switch the app between low-code and raw. Without it, deploying a value to an app of the other kind is refused so an app is never converted by accident.',
            }),
          ),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          path: Type.String(),
          summary: Type.String(),
          value: Type.Object(
            {
              files: Type.Record(Type.String(), Type.String()),
              runnables: Type.Optional(Type.Object({})),
              data: Type.Optional(Type.Object({})),
            },
            {
              description:
                "The raw app's value. `files` maps each source path to its content and must contain an entry point; `runnables` and `data` are carried through unchanged.",
            },
          ),
          policy: PolicySchema,
          deployment_message: Type.Optional(Type.String()),
          custom_path: Type.Optional(Type.String()),
          preserve_on_behalf_of: Type.Optional(
            Type.Boolean({
              description:
                "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
            }),
          ),
          labels: Type.Optional(Type.Array(Type.String())),
          skip_draft_deletion: Type.Optional(
            Type.Boolean({
              description:
                'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppDeployedSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          path: Type.Optional(Type.String()),
          summary: Type.Optional(Type.String()),
          value: Type.Object(
            {
              files: Type.Record(Type.String(), Type.String()),
              runnables: Type.Optional(Type.Object({})),
              data: Type.Optional(Type.Object({})),
            },
            {
              description:
                "The raw app's value. `files` maps each source path (e.g. `/index.tsx`, `/App.tsx`, `/package.json`) to its content and must contain an entry point (`/index.tsx`, `/index.ts` or `/index.js`); `runnables` and `data` are carried through unchanged.",
            },
          ),
          policy: Type.Optional(PolicySchema),
          deployment_message: Type.Optional(Type.String()),
          custom_path: Type.Optional(Type.String()),
          preserve_on_behalf_of: Type.Optional(
            Type.Boolean({
              description:
                "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
            }),
          ),
          labels: Type.Optional(Type.Array(Type.String())),
          skip_draft_deletion: Type.Optional(
            Type.Boolean({
              description:
                'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
            }),
          ),
          allow_kind_change: Type.Optional(
            Type.Boolean({
              description:
                'When true, this deploy may switch the app between low-code and raw. Without it, deploying a value to an app of the other kind is refused so an app is never converted by accident.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppDeployedSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          app: Type.Optional(
            Type.Object({
              path: Type.Optional(Type.String()),
              summary: Type.Optional(Type.String()),
              value: Type.Optional(Type.Any()),
              policy: Type.Optional(
                Type.Object({
                  triggerables: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
                  triggerables_v2: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
                  s3_inputs: Type.Optional(Type.Array(Type.Object({}))),
                  allowed_s3_keys: Type.Optional(
                    Type.Array(
                      Type.Object({
                        s3_path: Type.Optional(Type.String()),
                        resource: Type.Optional(Type.String()),
                      }),
                    ),
                  ),
                  execution_mode: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('viewer'),
                        Type.Literal('publisher'),
                        Type.Literal('guest'),
                        Type.Literal('anonymous'),
                      ],
                      {
                        description:
                          "Who may open the app, and who its runnables execute as. Optional, and what omitting it means depends on the operation: creating an app defaults it to `publisher` (runs on behalf of the app's publisher and requires an authenticated viewer), while updating one keeps the mode the app is already deployed under. Neither `anonymous`, which makes the app publicly executable, nor `guest`, which opens it to anyone the identity provider authenticates, is ever assumed. Widening an app to `guest` is gated by the `RestrictGuestAppDeployment` protection rule",
                      },
                    ),
                  ),
                  on_behalf_of: Type.Optional(
                    Type.String({
                      description:
                        "The user or group the app runs as in anonymous or publisher mode (e.g. 'u/admin' or 'g/mygroup'). The authority for the app's identity.",
                    }),
                  ),
                  on_behalf_of_email: Type.Optional(
                    Type.String({
                      description:
                        'Address of `on_behalf_of`, written through from it on every save and returned as stored. Optional; when absent it is derived from `on_behalf_of`. Sending it is optional too; it must name the same account as `on_behalf_of`, and a pair that disagrees is rejected.',
                    }),
                  ),
                  sandbox: Type.Optional(
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  ),
                  frontend_sdk_scopes: Type.Optional(
                    Type.Array(Type.String(), {
                      description:
                        "Raw apps: author-declared scopes for the frontend SDK token. Takes effect only when `sandbox` is also true — an unsandboxed bundle runs with the viewer's own session, so no token is advertised or minted for it and this list stays inert. On a sandboxed app a non-empty list lets viewers mint (after consenting) a short-lived token carrying their own identity restricted to these scopes, handed to the app bundle so `windmill-client` calls run as the viewer. Must be a subset of the server's curated allowlist (jobs:run, jobs:read, users:read, resources:read, variables:read, flow_conversations:read, flow_conversations:write). Every such token can call whoami without consent, whether `users:read` is declared or not.\n",
                    }),
                  ),
                }),
              ),
              deployment_message: Type.Optional(Type.String()),
              custom_path: Type.Optional(Type.String()),
              preserve_on_behalf_of: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              labels: Type.Optional(Type.Array(Type.String())),
              skip_draft_deletion: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              allow_kind_change: Type.Optional(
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
          js: Type.Optional(Type.String()),
          css: Type.Optional(Type.String()),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), custom_path: Type.String() })),
    ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(S3ObjectSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          s3_objects: Type.Array(S3ObjectSchema),
          expiry_secs: Type.Optional(
            Type.Integer({
              description:
                'how long the signature stays valid, in seconds. Defaults to 43200 (12h) and is clamped server-side to [60, 604800] (1 minute to 7 days).',
            }),
          ),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          component: Type.String(),
          path: Type.Optional(Type.String()),
          version: Type.Optional(Type.Integer()),
          args: Type.Any(),
          raw_code: Type.Optional(
            Type.Object({
              content: Type.String(),
              language: Type.String(),
              path: Type.Optional(Type.String()),
              lock: Type.Optional(Type.String()),
              cache_ttl: Type.Optional(Type.Integer()),
              tag: Type.Optional(Type.String()),
              modules: Type.Optional(
                Type.Union([
                  Type.Record(Type.String(), ScriptModuleSchema, {
                    description:
                      'Additional modules keyed by relative file path. Honored in preview only: a deployed app runs the modules stored with its runnable.',
                  }),
                  Type.Null(),
                ]),
              ),
            }),
          ),
          id: Type.Optional(Type.Integer()),
          force_viewer_static_fields: Type.Optional(Type.Object({})),
          force_viewer_one_of_fields: Type.Optional(Type.Object({})),
          force_viewer_allow_user_resources: Type.Optional(Type.Array(Type.String())),
          force_viewer_sensitive_inputs: Type.Optional(Type.Array(Type.String())),
          force_viewer_delete_after_secs: Type.Optional(Type.Integer()),
          run_query_params: Type.Optional(
            Type.Object({}, { description: 'Runnable query parameters' }),
          ),
          temp_script_refs: Type.Optional(
            Type.Union([
              Type.Record(Type.String(), Type.String(), {
                description:
                  'Map of relative-import script path -> temp storage hash. Only honored for inline-script (raw_code) execution so app dev resolves those imports from not-yet-deployed local content.',
              }),
              Type.Null(),
            ]),
          ),
          on_behalf_of: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Preview mode (force_viewer_static_fields set) only: run as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
              }),
              Type.Null(),
            ]),
          ),
          viewer_data_access: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  "Preview mode only: the inline runnable's viewer_data_access policy setting (run mode reads it from the deployed policy).",
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ file_key: Type.String(), delete_token: Type.String() }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          file_key: Type.Optional(Type.String()),
          file_extension: Type.Optional(Type.String()),
          s3_resource_path: Type.Optional(Type.String()),
          resource_type: Type.Optional(Type.String()),
          storage: Type.Optional(Type.String()),
          content_type: Type.Optional(Type.String()),
          content_disposition: Type.Optional(Type.String()),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ delete_token: Type.String() }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WindmillFileMetadataSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          file_key: Type.String(),
          storage: Type.Optional(Type.String()),
          sig: Type.Optional(Type.String()),
          exp: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WindmillFilePreviewSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          file_key: Type.String(),
          file_size_in_bytes: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          file_mime_type: Type.Optional(Type.String()),
          csv_separator: Type.Optional(Type.String()),
          csv_has_header: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          read_bytes_from: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          read_bytes_length: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          storage: Type.Optional(Type.String()),
          sig: Type.Optional(Type.String()),
          exp: Type.Optional(Type.String()),
        }),
      ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          file_key: Type.String(),
          offset: Type.Optional(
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
          sort_col: Type.Optional(Type.String()),
          sort_desc: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          search_col: Type.Optional(Type.String()),
          search_term: Type.Optional(Type.String()),
          storage: Type.Optional(Type.String()),
          filters: Type.Optional(Type.String()),
          sig: Type.Optional(Type.String()),
          exp: Type.Optional(Type.String()),
        }),
      ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          file_key: Type.String(),
          offset: Type.Optional(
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
          sort_col: Type.Optional(Type.String()),
          sort_desc: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          search_col: Type.Optional(Type.String()),
          search_term: Type.Optional(Type.String()),
          storage: Type.Optional(Type.String()),
          csv_separator: Type.Optional(Type.String()),
          csv_has_header: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          filters: Type.Optional(Type.String()),
          sig: Type.Optional(Type.String()),
          exp: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ count: Type.Optional(Type.Number()) })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          file_key: Type.String(),
          search_col: Type.Optional(Type.String()),
          search_term: Type.Optional(Type.String()),
          storage: Type.Optional(Type.String()),
          csv_separator: Type.Optional(Type.String()),
          csv_has_header: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          filters: Type.Optional(Type.String()),
          sig: Type.Optional(Type.String()),
          exp: Type.Optional(Type.String()),
        }),
      ),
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
          content: { 'text/csv': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          file_key: Type.String(),
          storage: Type.Optional(Type.String()),
          sig: Type.Optional(Type.String()),
          exp: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.String({ format: 'uuid' }))) },
          },
        },
        '409': {
          description:
            'Another run with this `memory_id` is still running (for a chat-enabled flow, the conversation is still answering a message). The body is JSON: `{ "error": string, "running_turn": { "job_id", "user_seq"? } }`, `user_seq` for a chat conversation. Pass `take_over=true` to stop it instead.',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          scheduled_for: Type.Optional(Type.String({ format: 'date-time' })),
          scheduled_in_secs: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          skip_preprocessor: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          parent_job: Type.Optional(Type.String({ format: 'uuid' })),
          tag: Type.Optional(Type.String()),
          job_id: Type.Optional(Type.String({ format: 'uuid' })),
          include_header: Type.Optional(Type.String()),
          invisible_to_owner: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          memory_id: Type.Optional(Type.String()),
          take_over: Type.Optional(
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
    ),
    validator('json', toStandardSchemaV1(ScriptArgsSchema)),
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
          content: {
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.String({ format: 'uuid' }))) },
          },
        },
        '409': {
          description:
            'Another run with this `memory_id` is still running (for a chat-enabled flow, the conversation is still answering a message). The body is JSON: `{ "error": string, "running_turn": { "job_id", "user_seq"? } }`, `user_seq` for a chat conversation. Pass `take_over=true` to stop it instead.',
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          version: Codec(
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
      'query',
      toStandardSchemaV1(
        Type.Object({
          scheduled_for: Type.Optional(Type.String({ format: 'date-time' })),
          scheduled_in_secs: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          skip_preprocessor: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          parent_job: Type.Optional(Type.String({ format: 'uuid' })),
          tag: Type.Optional(Type.String()),
          job_id: Type.Optional(Type.String({ format: 'uuid' })),
          include_header: Type.Optional(Type.String()),
          invisible_to_owner: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          memory_id: Type.Optional(Type.String()),
          take_over: Type.Optional(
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
    ),
    validator('json', toStandardSchemaV1(ScriptArgsSchema)),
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
          content: { 'text/event-stream': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          job_ids: Type.Array(Type.String()),
          script_options_by_path: Type.Record(
            Type.String(),
            Type.Object({
              input_transforms: Type.Optional(Type.Record(Type.String(), InputTransformSchema)),
              use_latest_version: Type.Optional(Type.Boolean()),
            }),
          ),
          flow_options_by_path: Type.Record(
            Type.String(),
            Type.Object({
              input_transforms: Type.Optional(Type.Record(Type.String(), InputTransformSchema)),
              use_latest_version: Type.Optional(Type.Boolean()),
            }),
          ),
        }),
      ),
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
          content: {
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.String({ format: 'uuid' }))) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          scheduled_for: Type.Optional(Type.String({ format: 'date-time' })),
          scheduled_in_secs: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          parent_job: Type.Optional(Type.String({ format: 'uuid' })),
          tag: Type.Optional(Type.String()),
          job_id: Type.Optional(Type.String({ format: 'uuid' })),
          include_header: Type.Optional(Type.String()),
          invisible_to_owner: Type.Optional(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          step_id: Type.String({
            description:
              'top-level step id to restart the flow from (or the outermost container when restarting at a nested step)',
          }),
          branch_or_iteration_n: Type.Optional(
            Type.Integer({
              description:
                'for branchall or loop at the top level, the iteration at which the flow should restart (optional)',
            }),
          ),
          flow_version: Type.Optional(
            Type.Integer({
              description:
                'specific flow version to use for restart (optional, uses current version if not specified)',
            }),
          ),
          failed_only: Type.Optional(
            Type.Boolean({
              description:
                'for a parallel for-loop or branch-all at the restart point (`step_id`, or the last `nested_path` entry), keep the iterations (branches) that succeeded and rerun only the others from their first step, each in its original position. Cannot be combined with an iteration to restart at on that same step.',
            }),
          ),
          from_failed_step: Type.Optional(
            Type.Boolean({
              description:
                'with `failed_only`, resume each failed iteration (branch) at the step where it failed, keeping the steps before it, rather than rerunning it from its first step.',
            }),
          ),
          nested_path: Type.Optional(
            Type.Array(
              Type.Object({
                step_id: Type.String({ description: 'step id at this nesting level' }),
                branch_or_iteration_n: Type.Optional(
                  Type.Integer({
                    description:
                      'for ForLoop containers, the iteration to restart at (0-based; iterations 0..n-1 are preserved)',
                  }),
                ),
              }),
              {
                description:
                  "path of additional steps to descend into AFTER `step_id`. Each entry represents one level of nesting inside the spawned child of the previous level's container (BranchOne / sequential ForLoop iteration / Subflow). When non-empty, the actual restart point is the LAST entry's step_id.",
              },
            ),
          ),
        }),
      ),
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
          content: {
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.String({ format: 'uuid' }))) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), hash: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          scheduled_for: Type.Optional(Type.String({ format: 'date-time' })),
          scheduled_in_secs: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          skip_preprocessor: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          parent_job: Type.Optional(Type.String({ format: 'uuid' })),
          tag: Type.Optional(Type.String()),
          cache_ttl: Type.Optional(Type.String()),
          job_id: Type.Optional(Type.String({ format: 'uuid' })),
          retry: Type.Optional(Type.String()),
          include_header: Type.Optional(Type.String()),
          invisible_to_owner: Type.Optional(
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
    ),
    validator('json', toStandardSchemaV1(Type.Object({}))),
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
          content: {
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.String({ format: 'uuid' }))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_header: Type.Optional(Type.String()),
          invisible_to_owner: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          timeout: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          job_id: Type.Optional(Type.String({ format: 'uuid' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PreviewSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(PreviewInlineSchema)),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(InlineScriptArgsSchema)),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), hash: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(InlineScriptArgsSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(PreviewSchema)),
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
          content: {
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.String({ format: 'uuid' }))) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), job_id: Type.String(), entrypoint: Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(WorkflowTaskSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ lock: Type.String() }))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          raw_scripts: Type.Array(RawScriptForDependenciesSchema),
          entrypoint: Type.String(),
        }),
      ),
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
          content: {
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.String({ format: 'uuid' }))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          raw_scripts: Type.Array(RawScriptForDependenciesSchema),
          entrypoint: Type.String(),
        }),
      ),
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
          content: {
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.String({ format: 'uuid' }))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ path: Type.String(), flow_value: FlowValueSchema })),
    ),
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
          content: {
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.String({ format: 'uuid' }))) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ job_id: Type.Optional(Type.String({ format: 'uuid' })) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          args: Type.Optional(ScriptArgsSchema),
          steps: Type.Optional(
            Type.Record(
              Type.String(),
              Type.Object({
                return_value: Type.Optional(
                  Type.Any({ description: 'the step is skipped and returns this value' }),
                ),
                function: Type.Optional(
                  Type.String({
                    description:
                      'name of a function of the code of `caller_job_id` that runs instead of the step (exported, in TypeScript)',
                  }),
                ),
              }),
              {
                description:
                  'step id -> override. A step inside a subflow is named by the path of step ids to it, `sub:inner` for step `inner` of the subflow that step `sub` calls.',
              },
            ),
          ),
          caller_job_id: Type.Optional(
            Type.String({
              format: 'uuid',
              description:
                'the job whose code defines the replacing functions, usually the calling test; a script run or a script preview. Required with a `function` override.',
            }),
          ),
        }),
      ),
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
          content: {
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.String({ format: 'uuid' }))) },
          },
        },
        '409': {
          description:
            'Another run with this `memory_id` is still running (for a chat-enabled flow, the conversation is still answering a message). The body is JSON: `{ "error": string, "running_turn": { "job_id", "user_seq"? } }`, `user_seq` for a chat conversation. Pass `take_over=true` to stop it instead.',
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include_header: Type.Optional(Type.String()),
          invisible_to_owner: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          job_id: Type.Optional(Type.String({ format: 'uuid' })),
          memory_id: Type.Optional(Type.String()),
          take_over: Type.Optional(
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
    ),
    validator('json', toStandardSchemaV1(FlowPreviewSchema)),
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
          content: {
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.String({ format: 'uuid' }))) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          memory_id: Type.Optional(Type.String()),
          take_over: Type.Optional(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          user_message: Type.Optional(Type.String()),
          user_attachments: Type.Optional(Type.Array(Type.Any())),
          previous_messages: Type.Optional(
            Type.Array(Type.Any(), {
              description:
                "The history to answer from, as chat messages, when the agent's memory is off.\nAn agent with managed memory reads its conversation instead and ignores this.\n",
            }),
          ),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          memory_id: Type.Optional(Type.String()),
          take_over: Type.Optional(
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
    ),
    validator('json', toStandardSchemaV1(FlowPreviewSchema)),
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
          content: {
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.String({ format: 'uuid' }))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(DynamicInputDataSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(QueuedJobSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          order_desc: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          created_by: Type.Optional(Type.String()),
          parent_job: Type.Optional(Type.String({ format: 'uuid' })),
          worker: Type.Optional(Type.String()),
          script_path_exact: Type.Optional(Type.String()),
          script_path_start: Type.Optional(Type.String()),
          schedule_path: Type.Optional(Type.String()),
          trigger_path: Type.Optional(Type.String()),
          trigger_kind: Type.Optional(Type.String()),
          script_hash: Type.Optional(Type.String()),
          started_before: Type.Optional(Type.String({ format: 'date-time' })),
          started_after: Type.Optional(Type.String({ format: 'date-time' })),
          success: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          scheduled_for_before_now: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          job_kinds: Type.Optional(Type.String()),
          suspended: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          running: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          args: Type.Optional(Type.String()),
          result: Type.Optional(Type.String()),
          allow_wildcards: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          tag: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          all_workspaces: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          is_not_schedule: Type.Optional(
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
                toStandardSchemaV1(
                  Type.Object({
                    database_length: Type.Integer(),
                    suspended: Type.Optional(Type.Integer()),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          all_workspaces: Type.Optional(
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
                toStandardSchemaV1(
                  Type.Object({ created_at: Type.Optional(Type.String({ format: 'date-time' })) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          all_workspaces: Type.Optional(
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
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ database_length: Type.Integer() })),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          completed_after_s_ago: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          success: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          tags: Type.Optional(Type.String()),
          all_workspaces: Type.Optional(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          order_desc: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          created_by: Type.Optional(Type.String()),
          label: Type.Optional(Type.String()),
          worker: Type.Optional(Type.String()),
          parent_job: Type.Optional(Type.String({ format: 'uuid' })),
          script_path_exact: Type.Optional(Type.String()),
          script_path_start: Type.Optional(Type.String()),
          schedule_path: Type.Optional(Type.String()),
          script_hash: Type.Optional(Type.String()),
          started_before: Type.Optional(Type.String({ format: 'date-time' })),
          started_after: Type.Optional(Type.String({ format: 'date-time' })),
          created_before: Type.Optional(Type.String({ format: 'date-time' })),
          created_after: Type.Optional(Type.String({ format: 'date-time' })),
          completed_before: Type.Optional(Type.String({ format: 'date-time' })),
          completed_after: Type.Optional(Type.String({ format: 'date-time' })),
          created_before_queue: Type.Optional(Type.String({ format: 'date-time' })),
          created_after_queue: Type.Optional(Type.String({ format: 'date-time' })),
          running: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          scheduled_for_before_now: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          job_kinds: Type.Optional(Type.String()),
          suspended: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          args: Type.Optional(Type.String()),
          tag: Type.Optional(Type.String()),
          result: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          is_skipped: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          resolved: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          is_flow_step: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          has_null_parent: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          success: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          status: Type.Optional(
            Type.Union([
              Type.Literal('success'),
              Type.Literal('failure'),
              Type.Literal('canceled'),
              Type.Literal('skipped'),
            ]),
          ),
          all_workspaces: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          is_not_schedule: Type.Optional(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          order_desc: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          created_by: Type.Optional(Type.String()),
          parent_job: Type.Optional(Type.String({ format: 'uuid' })),
          script_path_exact: Type.Optional(Type.String()),
          script_path_start: Type.Optional(Type.String()),
          schedule_path: Type.Optional(Type.String()),
          script_hash: Type.Optional(Type.String()),
          started_before: Type.Optional(Type.String({ format: 'date-time' })),
          started_after: Type.Optional(Type.String({ format: 'date-time' })),
          success: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          scheduled_for_before_now: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          job_kinds: Type.Optional(Type.String()),
          suspended: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          running: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          args: Type.Optional(Type.String()),
          result: Type.Optional(Type.String()),
          allow_wildcards: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          tag: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          concurrency_key: Type.Optional(Type.String()),
          has_null_parent: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          all_workspaces: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          is_not_schedule: Type.Optional(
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          force_cancel: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          all_workspaces: Type.Optional(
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
    ),
    validator('json', toStandardSchemaV1(Type.Array(Type.String()))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Object({})))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          trigger_kind: JobTriggerKindSchema,
          trigger_path: Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          job_ids: Type.Optional(
            Type.Array(Type.String({ format: 'uuid' }), {
              description:
                'Optional list of specific job UUIDs to reassign. If not provided, all suspended jobs for the trigger will be reassigned.',
            }),
          ),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          trigger_kind: JobTriggerKindSchema,
          trigger_path: Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          job_ids: Type.Optional(
            Type.Array(Type.String({ format: 'uuid' }), {
              description:
                'Optional list of specific job UUIDs to cancel. If not provided, all suspended jobs for the trigger will be canceled.',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CompletedJobSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          order_desc: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          created_by: Type.Optional(Type.String()),
          label: Type.Optional(Type.String()),
          worker: Type.Optional(Type.String()),
          parent_job: Type.Optional(Type.String({ format: 'uuid' })),
          script_path_exact: Type.Optional(Type.String()),
          script_path_start: Type.Optional(Type.String()),
          schedule_path: Type.Optional(Type.String()),
          script_hash: Type.Optional(Type.String()),
          started_before: Type.Optional(Type.String({ format: 'date-time' })),
          started_after: Type.Optional(Type.String({ format: 'date-time' })),
          success: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          status: Type.Optional(
            Type.Union([
              Type.Literal('success'),
              Type.Literal('failure'),
              Type.Literal('canceled'),
              Type.Literal('skipped'),
            ]),
          ),
          job_kinds: Type.Optional(Type.String()),
          args: Type.Optional(Type.String()),
          result: Type.Optional(Type.String()),
          allow_wildcards: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          tag: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          is_skipped: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          resolved: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          is_flow_step: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          has_null_parent: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          is_not_schedule: Type.Optional(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ExportableCompletedJobSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Array(ExportableCompletedJobSchema))),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ExportableQueuedJobSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Array(ExportableQueuedJobSchema))),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.String({ description: 'Summary of deleted jobs and rows' }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Array(Type.String({ format: 'uuid' }), { description: 'Array of job IDs to delete' }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    window_hours: Type.Integer(),
                    capped: Type.Boolean({
                      description:
                        'the window holds more runs than were read, so counts cover the newest ones only',
                    }),
                    total_runs: Type.Integer(),
                    failed_runs: Type.Integer(),
                    failing_items: Type.Integer(),
                    running_items: Type.Integer(),
                    items: Type.Array(
                      Type.Object({
                        path: Type.String(),
                        kind: Type.Union([
                          Type.Literal('script'),
                          Type.Literal('flow'),
                          Type.Literal('agent'),
                        ]),
                        summary: Type.Optional(Type.String()),
                        status: RecentRunStatusSchema,
                        failed_runs: Type.Integer({
                          description:
                            'unresolved failed runs of the item over the whole window, not only those in runs',
                        }),
                        failed_run_ids: Type.Optional(
                          Type.Array(Type.String({ format: 'uuid' }), {
                            description:
                              'the ids of those failed runs, only for the item named by failed_ids_kind and failed_ids_path',
                          }),
                        ),
                        runs: Type.Array(
                          Type.Object({
                            id: Type.String({ format: 'uuid' }),
                            status: RecentRunStatusSchema,
                            ran_at: Type.String({
                              format: 'date-time',
                              description:
                                'when the run started, or was created for one that has not reported a start',
                            }),
                            duration_ms: Type.Optional(Type.Integer()),
                          }),
                        ),
                      }),
                    ),
                    hidden_items: Type.Array(RecentRunHiddenItemSchema, {
                      description:
                        'the items the caller hid, within the folder, whether or not they ran in the window; their runs are left out of items and of every count',
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          folder: Type.Optional(Type.String()),
          failed_ids_kind: Type.Optional(
            Type.Union([Type.Literal('script'), Type.Literal('flow'), Type.Literal('agent')]),
          ),
          failed_ids_path: Type.Optional(Type.String()),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(RecentRunItemRefsSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(RecentRunItemRefsSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(JobSchema))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          created_by: Type.Optional(Type.String()),
          label: Type.Optional(Type.String()),
          worker: Type.Optional(Type.String()),
          parent_job: Type.Optional(Type.String({ format: 'uuid' })),
          script_path_exact: Type.Optional(Type.String()),
          script_path_start: Type.Optional(Type.String()),
          schedule_path: Type.Optional(Type.String()),
          script_hash: Type.Optional(Type.String()),
          started_before: Type.Optional(Type.String({ format: 'date-time' })),
          started_after: Type.Optional(Type.String({ format: 'date-time' })),
          created_before: Type.Optional(Type.String({ format: 'date-time' })),
          created_after: Type.Optional(Type.String({ format: 'date-time' })),
          completed_before: Type.Optional(Type.String({ format: 'date-time' })),
          completed_after: Type.Optional(Type.String({ format: 'date-time' })),
          created_before_queue: Type.Optional(Type.String({ format: 'date-time' })),
          created_after_queue: Type.Optional(Type.String({ format: 'date-time' })),
          running: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          scheduled_for_before_now: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          job_kinds: Type.Optional(Type.String()),
          suspended: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          args: Type.Optional(Type.String()),
          tag: Type.Optional(Type.String()),
          result: Type.Optional(Type.String()),
          allow_wildcards: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          trigger_kind: Type.Optional(Type.String()),
          is_skipped: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          resolved: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          is_flow_step: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          has_null_parent: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          success: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          status: Type.Optional(
            Type.Union([
              Type.Literal('success'),
              Type.Literal('failure'),
              Type.Literal('canceled'),
              Type.Literal('skipped'),
            ]),
          ),
          all_workspaces: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          is_not_schedule: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          excludes_entrypoint_override: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          broad_filter: Type.Optional(Type.String()),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(JobSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          no_logs: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          no_code: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          approval_token: Type.Optional(Type.String()),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          remove_ansi_warnings: Type.Optional(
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      job_id: Type.String(),
                      label: Type.String({
                        description:
                          "human-readable label describing the job's position in the flow tree",
                      }),
                      kind: Type.String({
                        description: 'job kind (script, flow, forloopflow, ...)',
                      }),
                      flow_step_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      step_path: Type.Optional(
                        Type.Union([
                          Type.String({ description: 'materialized step path (e.g. "a/b")' }),
                          Type.Null(),
                        ]),
                      ),
                      depth: Type.Integer({
                        description: 'depth in the flow tree (0 for the root flow job)',
                      }),
                      parent_module_type: Type.Optional(
                        Type.Union([
                          Type.String({
                            description: 'parent module type (forloopflow, branchall, ...)',
                          }),
                          Type.Null(),
                        ]),
                      ),
                      sibling_index: Type.Integer({
                        description:
                          '1-based index of this job among siblings sharing the same step',
                      }),
                      sibling_count: Type.Integer({
                        description: 'total number of siblings sharing the same step',
                      }),
                      logs: Type.String(),
                    }),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    enclosing_job: Type.Optional(
                      Type.String({
                        format: 'uuid',
                        description:
                          'set when the requested job is itself a step of a larger flow run; id of the flow run directly enclosing it',
                      }),
                    ),
                    entries: Type.Array(
                      Type.Object({
                        job_id: Type.String(),
                        label: Type.String({
                          description:
                            "human-readable label describing the job's position in the flow tree",
                        }),
                        kind: Type.String({
                          description: 'job kind (script, flow, forloopflow, ...)',
                        }),
                        flow_step_id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        step_path: Type.Optional(
                          Type.Union([
                            Type.String({ description: 'materialized step path (e.g. "a/b")' }),
                            Type.Null(),
                          ]),
                        ),
                        depth: Type.Integer({
                          description: 'depth in the flow tree (0 for the root flow job)',
                        }),
                        parent_module_type: Type.Optional(
                          Type.Union([
                            Type.String({
                              description: 'parent module type (forloopflow, branchall, ...)',
                            }),
                            Type.Null(),
                          ]),
                        ),
                        sibling_index: Type.Integer({
                          description:
                            '1-based index of this job among siblings sharing the same step',
                        }),
                        sibling_count: Type.Integer({
                          description: 'total number of siblings sharing the same step',
                        }),
                        status: Type.Union([
                          Type.Literal('success'),
                          Type.Literal('failure'),
                          Type.Literal('canceled'),
                          Type.Literal('skipped'),
                          Type.Literal('suspended'),
                          Type.Literal('running'),
                          Type.Literal('queued'),
                        ]),
                        success: Type.Optional(Type.Boolean()),
                        duration_ms: Type.Optional(Type.Integer()),
                        started_at: Type.Optional(Type.String({ format: 'date-time' })),
                        result_prefix: Type.Optional(
                          Type.String({
                            description:
                              'result JSON text truncated to the per-entry budget; absent until the job has completed',
                          }),
                        ),
                        result_length: Type.Optional(
                          Type.Integer({
                            description:
                              'full length in characters of the result JSON text (greater than the prefix length when truncated)',
                          }),
                        ),
                      }),
                    ),
                    truncated: Type.Optional(
                      Type.Boolean({
                        description:
                          'true when the tree has more jobs than the entry cap; entries then hold the depth-first prefix',
                      }),
                    ),
                    scope_filtered: Type.Optional(
                      Type.Boolean({
                        description:
                          "true when the caller's token is tag-scoped; steps running on other tags are omitted",
                      }),
                    ),
                    step_error: Type.Optional(
                      Type.String({
                        description:
                          'set when step was provided but could not be resolved; a diagnostic listing available step ids or iteration statuses',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_result_len: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          step: Type.Optional(Type.String()),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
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
                toStandardSchemaV1(Type.Array(Type.String({ format: 'date-time' }))),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Array(Type.String()))),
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
                toStandardSchemaV1(
                  Type.Object({
                    running: Type.Optional(Type.Boolean()),
                    completed: Type.Optional(Type.Boolean()),
                    new_logs: Type.Optional(Type.String()),
                    log_offset: Type.Optional(Type.Integer()),
                    mem_peak: Type.Optional(Type.Integer()),
                    progress: Type.Optional(Type.Integer()),
                    stream_offset: Type.Optional(Type.Integer()),
                    new_result_stream: Type.Optional(Type.String()),
                    flow_status: Type.Optional(FlowStatusSchema),
                    workflow_as_code_status: Type.Optional(WorkflowStatusSchema),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          running: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          log_offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          stream_offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          get_progress: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          no_logs: Type.Optional(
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
          content: { 'text/event-stream': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          running: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          log_offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          stream_offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          get_progress: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          only_result: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          no_logs: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          fast: Type.Optional(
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CompletedJobSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          suspended_job: Type.Optional(Type.String()),
          resume_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          secret: Type.Optional(Type.String()),
          approver: Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    type: Type.String({
                      description: 'the JSON type of the value (object, array, string, ...)',
                    }),
                    length: Type.Integer({ description: "characters in the value's JSON text" }),
                    keys: Type.Optional(
                      Type.Array(Type.String(), {
                        description: 'up to 20 of the keys, for an object',
                      }),
                    ),
                    item_count: Type.Optional(
                      Type.Integer({ description: 'the number of elements, for a list' }),
                    ),
                    items: Type.Optional(
                      Type.Array(
                        Type.Object({
                          length: Type.Integer(),
                          keys: Type.Optional(Type.Array(Type.String())),
                        }),
                        { description: 'the first 100 elements, for a list' },
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ json_path: Type.Optional(Type.String()) })),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    completed: Type.Boolean(),
                    result: Type.Any(),
                    success: Type.Optional(Type.Boolean()),
                    started: Type.Optional(Type.Boolean()),
                    is_skipped: Type.Optional(
                      Type.Boolean({
                        description:
                          'set when the job is completed; true if it ended as skipped (also counted as success)',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          get_started: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          wait_for_child: Type.Optional(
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
                toStandardSchemaV1(
                  Type.Object({
                    created_at: Type.String({ format: 'date-time' }),
                    started_at: Type.Optional(Type.String({ format: 'date-time' })),
                    duration_ms: Type.Optional(Type.Integer()),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      subscriber_path: Type.String(),
                      asset_kind: Type.Union([
                        Type.Literal('s3object'),
                        Type.Literal('resource'),
                        Type.Literal('variable'),
                        Type.Literal('ducklake'),
                        Type.Literal('datatable'),
                        Type.Literal('volume'),
                        Type.Literal('dbt'),
                      ]),
                      asset_path: Type.String(),
                      outcome: Type.Union([
                        Type.Literal('dispatched'),
                        Type.Literal('join_pending'),
                        Type.Literal('skipped'),
                      ]),
                      child_job_id: Type.Optional(Type.String({ format: 'uuid' })),
                      partition: Type.Optional(Type.String()),
                      received_inputs: Type.Optional(Type.Integer()),
                      required_inputs: Type.Optional(Type.Integer()),
                      debounce_s: Type.Optional(Type.Integer()),
                      reason: Type.Optional(Type.String()),
                      created_at: Type.String({ format: 'date-time' }),
                    }),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      producer_job_id: Type.String({ format: 'uuid' }),
                      child_job_id: Type.Optional(
                        Type.String({
                          format: 'uuid',
                          description: 'Set for `dispatched`; absent for `join_pending` inputs.',
                        }),
                      ),
                      subscriber_path: Type.String(),
                      outcome: Type.Union([
                        Type.Literal('dispatched'),
                        Type.Literal('join_pending'),
                      ]),
                      asset_kind: Type.Union([
                        Type.Literal('s3object'),
                        Type.Literal('resource'),
                        Type.Literal('variable'),
                        Type.Literal('ducklake'),
                        Type.Literal('datatable'),
                        Type.Literal('volume'),
                        Type.Literal('dbt'),
                      ]),
                      asset_path: Type.String(),
                      created_at: Type.String({ format: 'date-time' }),
                    }),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          path_start: Type.String(),
          created_after: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CompletedJobSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(Type.String({ format: 'uuid' })))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          job_ids: Type.Array(Type.String({ format: 'uuid' }), { maxItems: 1000 }),
          note: Type.Optional(
            Type.String({
              maxLength: 2000,
              description:
                "a person's explanation of why the failure is considered handled. Enterprise-only: ignored outside enterprise",
            }),
          ),
          superseded_by: Type.Optional(
            Type.String({
              format: 'uuid',
              description:
                "id of a later successful run of the same runnable that supersedes the failure. Verified server-side, and the resulting note is the server's own wording, so it is recorded regardless of licence. A claim that cannot be verified resolves nothing",
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(Type.String({ format: 'uuid' })))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ job_ids: Type.Array(Type.String({ format: 'uuid' }), { maxItems: 1000 }) }),
      ),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ reason: Type.Optional(Type.String()) }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ reason: Type.Optional(Type.String()) }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ reason: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    position: Type.Optional(
                      Type.Integer({
                        description:
                          'The position in queue (1-based), null if not in queue or already running',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          scheduled_for: Codec(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          id: Type.String({ format: 'uuid' }),
          resume_id: Codec(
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
    validator('query', toStandardSchemaV1(Type.Object({ approver: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    approvalPage: Type.String(),
                    resume: Type.String(),
                    cancel: Type.String(),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          id: Type.String({ format: 'uuid' }),
          resume_id: Codec(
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
      'query',
      toStandardSchemaV1(
        Type.Object({
          approver: Type.Optional(Type.String()),
          flow_level: Type.Optional(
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
                toStandardSchemaV1(
                  Type.Object({
                    approvalPage: Type.String(),
                    resume: Type.String(),
                    cancel: Type.String(),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          id: Type.String({ format: 'uuid' }),
          step_key: Type.String(),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ approver: Type.Optional(Type.String()) }))),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          approver: Type.Optional(Type.String()),
          message: Type.Optional(Type.String()),
          slack_resource_path: Type.String(),
          channel_id: Type.String(),
          flow_step_id: Type.String(),
          default_args_json: Type.Optional(Type.String()),
          dynamic_enums_json: Type.Optional(Type.String()),
          resume_button_text: Type.Optional(Type.String()),
          cancel_button_text: Type.Optional(Type.String()),
        }),
      ),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          approver: Type.Optional(Type.String()),
          message: Type.Optional(Type.String()),
          team_name: Type.String(),
          channel_name: Type.String(),
          flow_step_id: Type.String(),
          default_args_json: Type.Optional(Type.String()),
          dynamic_enums_json: Type.Optional(Type.String()),
          resume_button_text: Type.Optional(Type.String()),
          cancel_button_text: Type.Optional(Type.String()),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), job_id: Type.String({ format: 'uuid' }) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          payload: Type.Optional(
            Type.Any({
              description:
                "payload to send to the resumed job. On a denial, a string `reason` in it is shown in the step's error and the audit log.\n",
            }),
          ),
          approval_token: Type.Optional(
            Type.String({ description: 'approval token for unauthenticated access' }),
          ),
          approved: Type.Optional(
            Type.Boolean({
              description: 'whether to approve (true) or cancel (false) the job',
              default: true,
            }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    flow_id: Type.String({ format: 'uuid' }),
                    form_schema: Type.Optional(
                      Type.Any({ description: 'form schema for the approval step' }),
                    ),
                    description: Type.Optional(
                      Type.Any({ description: 'description of the approval step' }),
                    ),
                    approval_conditions: Type.Optional(
                      Type.Object({
                        user_auth_required: Type.Boolean(),
                        user_groups_required: Type.Array(Type.String()),
                        self_approval_disabled: Type.Boolean(),
                      }),
                    ),
                    can_approve: Type.Boolean({
                      description: 'whether the current user/token holder can approve',
                    }),
                    user_auth_required: Type.Boolean({
                      description: 'whether user authentication is required to approve',
                    }),
                    hide_cancel: Type.Optional(
                      Type.Boolean({ description: 'whether to hide the cancel button in the UI' }),
                    ),
                    skin: Type.Union([Type.Literal('detailed'), Type.Literal('minimal')], {
                      description: 'how the approval page presents the request',
                    }),
                    step_summary: Type.Optional(
                      Type.String({
                        description: 'summary of the approval step, for the page title',
                      }),
                    ),
                    flow_summary: Type.Optional(
                      Type.String({
                        description: 'summary of the flow or workflow the approval belongs to',
                      }),
                    ),
                    required_events: Type.Optional(
                      Type.Integer({
                        description: 'approvals the step requires; absent for a workflow as code',
                      }),
                    ),
                    approvers: Type.Array(
                      Type.Object({
                        resume_id: Type.Integer(),
                        approver: Type.String(),
                        approved_at: Type.Optional(Type.String({ format: 'date-time' })),
                        approved: Type.Optional(Type.Boolean()),
                      }),
                    ),
                    view_token: Type.Optional(
                      Type.String({
                        description:
                          "Share-read-link token for the flow. An authenticated workspace member can append it as a `view_token` query param on the run page to read a flow they don't otherwise have access to.",
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), job_id: Type.String({ format: 'uuid' }) }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          id: Type.String({ format: 'uuid' }),
          resume_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          signature: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          payload: Type.Optional(Type.String()),
          approver: Type.Optional(Type.String()),
        }),
      ),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          id: Type.String({ format: 'uuid' }),
          resume_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          signature: Type.String(),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ approver: Type.Optional(Type.String()) }))),
    validator('json', toStandardSchemaV1(Type.Object({}))),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          id: Type.String({ format: 'uuid' }),
          key: Type.String(),
        }),
      ),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          id: Type.String({ format: 'uuid' }),
          key: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Any())),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({}))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          id: Type.String({ format: 'uuid' }),
          resume_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          signature: Type.String(),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ approver: Type.Optional(Type.String()) }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          id: Type.String({ format: 'uuid' }),
          resume_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          signature: Type.String(),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ approver: Type.Optional(Type.String()) }))),
    validator('json', toStandardSchemaV1(Type.Object({}))),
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
                toStandardSchemaV1(
                  Type.Object({
                    job: JobSchema,
                    approvers: Type.Array(
                      Type.Object({
                        resume_id: Type.Integer(),
                        approver: Type.String(),
                        approved_at: Type.Optional(Type.String({ format: 'date-time' })),
                        approved: Type.Optional(Type.Boolean()),
                      }),
                    ),
                    view_token: Type.Optional(
                      Type.String({
                        description:
                          "Share-read-link token for the parent flow. An authenticated workspace member can append it as a `view_token` query param on the run page to read a flow they don't otherwise have access to.",
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          id: Type.String({ format: 'uuid' }),
          resume_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          signature: Type.String(),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ approver: Type.Optional(Type.String()) }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(NewScheduleSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(EditScheduleSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          enabled: Type.Boolean(),
          force: Type.Optional(
            Type.Boolean({
              description:
                'Bypass the parent-state conflict warning when enabling a schedule in a fork whose parent has the same path enabled.\n',
            }),
          ),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([ScheduleSchema, UserDraftOverlaySchema])),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          get_draft: Type.Optional(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ScheduleSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          args: Type.Optional(Type.String()),
          path: Type.Optional(Type.String()),
          is_flow: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          path_start: Type.Optional(Type.String()),
          schedule_path: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          summary: Type.Optional(Type.String()),
          broad_filter: Type.Optional(Type.String()),
          label: Type.Optional(Type.String()),
          include_draft_only: Type.Optional(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ScheduleWJobsSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          handler_type: Type.Union([
            Type.Literal('error'),
            Type.Literal('recovery'),
            Type.Literal('success'),
          ]),
          override_existing: Type.Boolean(),
          path: Type.Optional(Type.String()),
          extra_args: Type.Optional(Type.Object({})),
          number_of_occurence: Type.Optional(Type.Integer()),
          number_of_occurence_exact: Type.Optional(Type.Boolean()),
          workspace_handler_muted: Type.Optional(Type.Boolean()),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(GenerateOpenapiSpecSchema)),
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
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(GenerateOpenapiSpecSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Array(NewHttpTriggerSchema))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(NewHttpTriggerSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(EditHttpTriggerSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([HttpTriggerSchema, UserDraftOverlaySchema])),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          get_draft: Type.Optional(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(HttpTriggerSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          path: Type.Optional(Type.String()),
          is_flow: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          path_start: Type.Optional(Type.String()),
          label: Type.Optional(Type.String()),
          include_draft_only: Type.Optional(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          route_path: Type.String(),
          http_method: HttpMethodSchema,
          trigger_path: Type.Optional(Type.String()),
          workspaced_route: Type.Optional(Type.Boolean()),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          mode: TriggerModeSchema,
          force: Type.Optional(
            Type.Boolean({
              description:
                'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
            }),
          ),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(NewWebsocketTriggerSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(EditWebsocketTriggerSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([WebsocketTriggerSchema, UserDraftOverlaySchema]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          get_draft: Type.Optional(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(WebsocketTriggerSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          path: Type.Optional(Type.String()),
          is_flow: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          path_start: Type.Optional(Type.String()),
          label: Type.Optional(Type.String()),
          include_draft_only: Type.Optional(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          mode: TriggerModeSchema,
          force: Type.Optional(
            Type.Boolean({
              description:
                'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
            }),
          ),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          url: Type.String(),
          url_runnable_args: Type.Optional(ScriptArgsSchema),
          can_return_message: Type.Boolean(),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(NewKafkaTriggerSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(EditKafkaTriggerSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([KafkaTriggerSchema, UserDraftOverlaySchema])),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          get_draft: Type.Optional(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(KafkaTriggerSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          path: Type.Optional(Type.String()),
          is_flow: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          path_start: Type.Optional(Type.String()),
          label: Type.Optional(Type.String()),
          include_draft_only: Type.Optional(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          mode: TriggerModeSchema,
          force: Type.Optional(
            Type.Boolean({
              description:
                'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
            }),
          ),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({ connection: Type.Object({}) }))),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ topic: Type.String(), partition: Type.Integer(), offset: Type.Integer() }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(NewNatsTriggerSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(EditNatsTriggerSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([NatsTriggerSchema, UserDraftOverlaySchema])),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          get_draft: Type.Optional(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(NatsTriggerSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          path: Type.Optional(Type.String()),
          is_flow: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          path_start: Type.Optional(Type.String()),
          label: Type.Optional(Type.String()),
          include_draft_only: Type.Optional(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          mode: TriggerModeSchema,
          force: Type.Optional(
            Type.Boolean({
              description:
                'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
            }),
          ),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({ connection: Type.Object({}) }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(NewSqsTriggerSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(EditSqsTriggerSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([SqsTriggerSchema, UserDraftOverlaySchema])),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          get_draft: Type.Optional(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SqsTriggerSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          path: Type.Optional(Type.String()),
          is_flow: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          path_start: Type.Optional(Type.String()),
          label: Type.Optional(Type.String()),
          include_draft_only: Type.Optional(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          mode: TriggerModeSchema,
          force: Type.Optional(
            Type.Boolean({
              description:
                'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
            }),
          ),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({ connection: Type.Object({}) }))),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(WorkspaceIntegrationsSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(NativeServiceNameSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), service_name: NativeServiceNameSchema }),
      ),
    ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), service_name: NativeServiceNameSchema }),
      ),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), service_name: NativeServiceNameSchema }),
      ),
    ),
    validator('json', toStandardSchemaV1(WorkspaceOAuthConfigSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), service_name: NativeServiceNameSchema }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ scopes: Type.Optional(Type.Array(Type.String())) })),
    ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), service_name: NativeServiceNameSchema }),
      ),
    ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(NativeTriggerConnectionSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), service_name: NativeServiceNameSchema }),
      ),
    ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), service_name: NativeServiceNameSchema }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ path: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), service_name: NativeServiceNameSchema }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          path: Type.Optional(
            Type.Union([
              Type.String({ description: 'The connection to share, or null to stop sharing' }),
              Type.Null(),
            ]),
          ),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), service_name: NativeServiceNameSchema }),
      ),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TokenResponseSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), service_name: NativeServiceNameSchema }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ code: Type.String(), state: Type.String() })),
    ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateTriggerResponseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), service_name: NativeServiceNameSchema }),
      ),
    ),
    validator('json', toStandardSchemaV1(NativeTriggerDataSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          service_name: NativeServiceNameSchema,
          external_id: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(NativeTriggerDataSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NativeTriggerWithExternalSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          service_name: NativeServiceNameSchema,
          external_id: Type.String(),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          service_name: NativeServiceNameSchema,
          external_id: Type.String(),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          service_name: NativeServiceNameSchema,
          external_id: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ enabled: Type.Boolean() }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(NativeTriggerSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), service_name: NativeServiceNameSchema }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          path: Type.Optional(Type.String()),
          is_flow: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          label: Type.Optional(Type.String()),
          include_draft_only: Type.Optional(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          service_name: NativeServiceNameSchema,
          external_id: Type.String(),
        }),
      ),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), service_name: NativeServiceNameSchema }),
      ),
    ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(NextCloudEventTypeSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ connection_path: Type.Optional(Type.String()) })),
    ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(GoogleCalendarEntrySchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ connection_path: Type.Optional(Type.String()) })),
    ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GoogleDriveFilesResponseSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          connection_path: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          parent_id: Type.Optional(Type.String()),
          page_token: Type.Optional(Type.String()),
          shared_with_me: Type.Optional(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SharedDriveEntrySchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ connection_path: Type.Optional(Type.String()) })),
    ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(GithubRepoEntrySchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ connection_path: Type.Optional(Type.String()) })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(NewMqttTriggerSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(EditMqttTriggerSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([MqttTriggerSchema, UserDraftOverlaySchema])),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          get_draft: Type.Optional(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(MqttTriggerSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          path: Type.Optional(Type.String()),
          is_flow: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          path_start: Type.Optional(Type.String()),
          label: Type.Optional(Type.String()),
          include_draft_only: Type.Optional(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          mode: TriggerModeSchema,
          force: Type.Optional(
            Type.Boolean({
              description:
                'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
            }),
          ),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({ connection: Type.Object({}) }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(NewAmqpTriggerSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(EditAmqpTriggerSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([AmqpTriggerSchema, UserDraftOverlaySchema])),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          get_draft: Type.Optional(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AmqpTriggerSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          path: Type.Optional(Type.String()),
          is_flow: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          path_start: Type.Optional(Type.String()),
          label: Type.Optional(Type.String()),
          include_draft_only: Type.Optional(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          mode: TriggerModeSchema,
          force: Type.Optional(
            Type.Boolean({
              description:
                'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
            }),
          ),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          amqp_resource_path: Type.String({
            description: 'Path to the AMQP resource containing broker connection configuration',
          }),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(GcpTriggerDataSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(GcpTriggerDataSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([GcpTriggerSchema, UserDraftOverlaySchema])),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          get_draft: Type.Optional(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(GcpTriggerSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          path: Type.Optional(Type.String()),
          is_flow: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          path_start: Type.Optional(Type.String()),
          label: Type.Optional(Type.String()),
          include_draft_only: Type.Optional(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          mode: TriggerModeSchema,
          force: Type.Optional(
            Type.Boolean({
              description:
                'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
            }),
          ),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({ connection: Type.Object({}) }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(DeleteGcpSubscriptionSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(DeleteGcpSubscriptionSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ project_id: Type.Optional(Type.String()) })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ project_id: Type.Optional(Type.String()) })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(GetAllTopicSubscriptionSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(GetAllTopicSubscriptionSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(AzureTriggerDataSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(AzureTriggerDataSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([AzureTriggerSchema, UserDraftOverlaySchema])),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          get_draft: Type.Optional(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AzureTriggerSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          path: Type.Optional(Type.String()),
          is_flow: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          path_start: Type.Optional(Type.String()),
          include_draft_only: Type.Optional(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          mode: TriggerModeSchema,
          force: Type.Optional(
            Type.Boolean({
              description:
                'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
            }),
          ),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(TestAzureConnectionSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Object({})))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(AzureListTopicsSchema)),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Object({})))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(AzureListSubscriptionsSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(AzureDeleteSubscriptionSchema)),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AzureArmResourceSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AzureArmResourceSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(TemplateScriptSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), id: Type.String() })),
    ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SlotListSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(SlotSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(SlotSchema)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PublicationDataSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), path: Type.String(), publication: Type.String() }),
      ),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), path: Type.String(), publication: Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(PublicationDataSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), path: Type.String(), publication: Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(PublicationDataSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), path: Type.String(), publication: Type.String() }),
      ),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(NewPostgresTriggerSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(EditPostgresTriggerSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([PostgresTriggerSchema, UserDraftOverlaySchema])),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          get_draft: Type.Optional(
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PostgresTriggerSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          path: Type.Optional(Type.String()),
          is_flow: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          path_start: Type.Optional(Type.String()),
          label: Type.Optional(Type.String()),
          include_draft_only: Type.Optional(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          mode: TriggerModeSchema,
          force: Type.Optional(
            Type.Boolean({
              description:
                'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
            }),
          ),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({ database: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(NewEmailTriggerSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(EditEmailTriggerSchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
              schema: resolver(
                toStandardSchemaV1(Type.Intersect([EmailTriggerSchema, UserDraftOverlaySchema])),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          get_draft: Type.Optional(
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(EmailTriggerSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          path: Type.Optional(Type.String()),
          is_flow: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          path_start: Type.Optional(Type.String()),
          label: Type.Optional(Type.String()),
          include_draft_only: Type.Optional(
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          local_part: Type.String(),
          workspaced_local_part: Type.Optional(Type.Boolean()),
          trigger_path: Type.Optional(Type.String()),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          mode: TriggerModeSchema,
          force: Type.Optional(
            Type.Boolean({
              description:
                'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
            }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(GroupSchema))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          only_member_of: Type.Optional(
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ name: Type.String(), summary: Type.Optional(Type.String()) }),
      ),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), name: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ summary: Type.Optional(Type.String()) }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), name: Type.String() })),
    ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GroupSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), name: Type.String() })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), name: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ username: Type.Optional(Type.String()) }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), name: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ username: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      id: Type.Optional(Type.Integer()),
                      changed_by: Type.Optional(Type.String()),
                      changed_at: Type.Optional(Type.String({ format: 'date-time' })),
                      change_type: Type.Optional(Type.String()),
                      member_affected: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    }),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), name: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TriggerHistoryEntrySchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          trigger_kind: Type.Optional(Type.String()),
          path: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(FolderSchema))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          only_member_of: Type.Optional(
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String(),
          display_name: Type.Optional(Type.String({ description: 'Defaults to the name.' })),
          summary: Type.Optional(Type.String()),
          owners: Type.Optional(Type.Array(Type.String())),
          extra_perms: Type.Optional(Type.Record(Type.String(), Type.Boolean())),
          default_permissioned_as: Type.Optional(FolderDefaultPermissionedAsSchema),
          labels: Type.Optional(Type.Array(Type.String())),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), name: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          summary: Type.Optional(Type.String()),
          display_name: Type.Optional(Type.String()),
          owners: Type.Optional(Type.Array(Type.String())),
          extra_perms: Type.Optional(Type.Record(Type.String(), Type.Boolean())),
          default_permissioned_as: Type.Optional(FolderDefaultPermissionedAsSchema),
          labels: Type.Optional(Type.Array(Type.String())),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), name: Type.String() })),
    ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FolderSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), name: Type.String() })),
    ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Boolean())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), name: Type.String() })),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    scripts: Type.Number(),
                    flows: Type.Number(),
                    apps: Type.Number(),
                    resources: Type.Number({ description: 'resources other than AI agents' }),
                    agents: Type.Number({
                      description: 'saved AI agents (resources of type `ai_agent`)',
                    }),
                    variables: Type.Number(),
                    schedules: Type.Number(),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), name: Type.String() })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), name: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ owner: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), name: Type.String() })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ owner: Type.String(), write: Type.Optional(Type.Boolean()) }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      id: Type.Optional(Type.Integer()),
                      changed_by: Type.Optional(Type.String()),
                      changed_at: Type.Optional(Type.String({ format: 'date-time' })),
                      change_type: Type.Optional(Type.String()),
                      affected: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    }),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), name: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PrincipalAccessSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ principal: Type.String() }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.Boolean()))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          path: Type.String(),
          kind: Type.Union([
            Type.Literal('script'),
            Type.Literal('group_'),
            Type.Literal('resource'),
            Type.Literal('schedule'),
            Type.Literal('variable'),
            Type.Literal('flow'),
            Type.Literal('folder'),
            Type.Literal('app'),
            Type.Literal('raw_app'),
            Type.Literal('http_trigger'),
            Type.Literal('websocket_trigger'),
            Type.Literal('kafka_trigger'),
            Type.Literal('nats_trigger'),
            Type.Literal('postgres_trigger'),
            Type.Literal('mqtt_trigger'),
            Type.Literal('amqp_trigger'),
            Type.Literal('gcp_trigger'),
            Type.Literal('azure_trigger'),
            Type.Literal('sqs_trigger'),
            Type.Literal('email_trigger'),
            Type.Literal('volume'),
          ]),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          path: Type.String(),
          kind: Type.Union([
            Type.Literal('script'),
            Type.Literal('group_'),
            Type.Literal('resource'),
            Type.Literal('schedule'),
            Type.Literal('variable'),
            Type.Literal('flow'),
            Type.Literal('folder'),
            Type.Literal('app'),
            Type.Literal('raw_app'),
            Type.Literal('http_trigger'),
            Type.Literal('websocket_trigger'),
            Type.Literal('kafka_trigger'),
            Type.Literal('nats_trigger'),
            Type.Literal('postgres_trigger'),
            Type.Literal('mqtt_trigger'),
            Type.Literal('amqp_trigger'),
            Type.Literal('gcp_trigger'),
            Type.Literal('azure_trigger'),
            Type.Literal('sqs_trigger'),
            Type.Literal('email_trigger'),
            Type.Literal('volume'),
          ]),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ owner: Type.String(), write: Type.Optional(Type.Boolean()) }),
      ),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          path: Type.String(),
          kind: Type.Union([
            Type.Literal('script'),
            Type.Literal('group_'),
            Type.Literal('resource'),
            Type.Literal('schedule'),
            Type.Literal('variable'),
            Type.Literal('flow'),
            Type.Literal('folder'),
            Type.Literal('app'),
            Type.Literal('raw_app'),
            Type.Literal('http_trigger'),
            Type.Literal('websocket_trigger'),
            Type.Literal('kafka_trigger'),
            Type.Literal('nats_trigger'),
            Type.Literal('postgres_trigger'),
            Type.Literal('mqtt_trigger'),
            Type.Literal('amqp_trigger'),
            Type.Literal('gcp_trigger'),
            Type.Literal('azure_trigger'),
            Type.Literal('sqs_trigger'),
            Type.Literal('email_trigger'),
            Type.Literal('volume'),
          ]),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ owner: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          trigger_kind: CaptureTriggerKindSchema,
          path: Type.String(),
          is_flow: Type.Boolean(),
          trigger_config: Type.Optional(Type.Object({})),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          trigger_kind: CaptureTriggerKindSchema,
          runnable_kind: Type.Union([Type.Literal('script'), Type.Literal('flow')]),
          path: Type.String(),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CaptureConfigSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          runnable_kind: Type.Union([Type.Literal('script'), Type.Literal('flow')]),
          path: Type.String(),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(CaptureSchema))) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          runnable_kind: Type.Union([Type.Literal('script'), Type.Literal('flow')]),
          path: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          trigger_kind: Type.Optional(CaptureTriggerKindSchema),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          runnable_kind: Type.Union([Type.Literal('script'), Type.Literal('flow')]),
          path: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ new_path: Type.Optional(Type.String()) }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CaptureSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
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
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          path: Type.Optional(Type.String()),
          favorite_kind: Type.Optional(
            Type.Union([
              Type.Literal('flow'),
              Type.Literal('app'),
              Type.Literal('script'),
              Type.Literal('raw_app'),
              Type.Literal('asset'),
              Type.Literal('agent'),
            ]),
          ),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          path: Type.Optional(Type.String()),
          favorite_kind: Type.Optional(
            Type.Union([
              Type.Literal('flow'),
              Type.Literal('app'),
              Type.Literal('script'),
              Type.Literal('raw_app'),
              Type.Literal('asset'),
              Type.Literal('agent'),
            ]),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(InputSchema))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          runnable_id: Type.Optional(Type.String()),
          runnable_type: Type.Optional(RunnableTypeSchema),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          args: Type.Optional(Type.String()),
          include_preview: Type.Optional(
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), jobOrInputId: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          input: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          allow_large: Type.Optional(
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(InputSchema))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          runnable_id: Type.Optional(Type.String()),
          runnable_type: Type.Optional(RunnableTypeSchema),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: {
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.String({ format: 'uuid' }))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          runnable_id: Type.Optional(Type.String()),
          runnable_type: Type.Optional(RunnableTypeSchema),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateInputSchema)),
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
          content: {
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.String({ format: 'uuid' }))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(UpdateInputSchema)),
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
          content: {
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.String({ format: 'uuid' }))) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), input: Type.String() })),
    ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ connection_settings_str: Type.Optional(Type.String()) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ s3_resource: Type.Optional(S3ResourceSchema) })),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    connection_settings_str: Type.String(),
                    azure_container_path: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ s3_resource_path: Type.Optional(Type.String()) })),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    endpoint_url: Type.String(),
                    key: Type.Optional(Type.String()),
                    secret: Type.Optional(Type.String()),
                    use_ssl: Type.Boolean(),
                    cache_regions: Type.Boolean(),
                    client_kwargs: PolarsClientKwargsSchema,
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ s3_resource: Type.Optional(S3ResourceSchema) })),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    s3fs_args: Type.Object({
                      endpoint_url: Type.String(),
                      key: Type.Optional(Type.String()),
                      secret: Type.Optional(Type.String()),
                      use_ssl: Type.Boolean(),
                      cache_regions: Type.Boolean(),
                      client_kwargs: PolarsClientKwargsSchema,
                    }),
                    storage_options: Type.Object({
                      aws_endpoint_url: Type.String(),
                      aws_access_key_id: Type.Optional(Type.String()),
                      aws_secret_access_key: Type.Optional(Type.String()),
                      aws_region: Type.String(),
                      aws_allow_http: Type.String(),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ s3_resource_path: Type.Optional(Type.String()) })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(S3ResourceSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ s3_resource_path: Type.Optional(Type.String()) })),
    ),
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
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ bucket: Type.Optional(Type.Union([Type.String(), Type.Null()])) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ storage: Type.Optional(Type.String()) }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          storage: Type.Optional(Type.String()),
          s3_resource_path: Type.Optional(Type.String()),
        }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    total_bytes: Type.Integer(),
                    quota_bytes: Type.Optional(
                      Type.Integer({
                        description:
                          'only present on Community Edition, where workspace storage is capped',
                      }),
                    ),
                    storages: Type.Array(
                      Type.Object({
                        storage: Type.String(),
                        bytes: Type.Integer(),
                        computed_at: Type.String({ format: 'date-time' }),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          refresh: Type.Optional(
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
                toStandardSchemaV1(
                  Type.Object({
                    next_marker: Type.Optional(Type.String()),
                    windmill_large_files: Type.Array(WindmillLargeFileSchema),
                    restricted_access: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_keys: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          marker: Type.Optional(Type.String()),
          prefix: Type.Optional(Type.String()),
          search: Type.Optional(Type.String()),
          storage: Type.Optional(Type.String()),
          s3_resource_path: Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    folders: Type.Array(StorageFolderSchema),
                    files: Type.Array(StorageFileSchema),
                    next_page_token: Type.Optional(
                      Type.String({ description: 'When set, more entries remain at this level' }),
                    ),
                    restricted_access: Type.Boolean(),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          prefix: Type.Optional(Type.String()),
          max_keys: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
          page_token: Type.Optional(Type.String()),
          storage: Type.Optional(Type.String()),
          s3_resource_path: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WindmillFileMetadataSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          file_key: Type.String(),
          storage: Type.Optional(Type.String()),
          s3_resource_path: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WindmillFilePreviewSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          file_key: Type.String(),
          file_size_in_bytes: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          file_mime_type: Type.Optional(Type.String()),
          csv_separator: Type.Optional(Type.String()),
          csv_has_header: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          read_bytes_from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          read_bytes_length: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          storage: Type.Optional(Type.String()),
          s3_resource_path: Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    next_marker: Type.Optional(Type.String()),
                    windmill_large_files: Type.Array(WindmillLargeFileSchema),
                    restricted_access: Type.Optional(Type.Boolean()),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_keys: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          marker: Type.Optional(Type.String()),
          prefix: Type.Optional(
            Type.String({
              description: 'Must follow format gitrepos/{workspace_id}/{resource_path}/...',
            }),
          ),
          storage: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WindmillFilePreviewSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          file_key: Type.String({
            description: 'Must follow format gitrepos/{workspace_id}/{resource_path}/...',
          }),
          file_size_in_bytes: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          file_mime_type: Type.Optional(Type.String()),
          csv_separator: Type.Optional(Type.String()),
          csv_has_header: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          read_bytes_from: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          read_bytes_length: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          storage: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WindmillFileMetadataSchema)),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          file_key: Type.String({
            description: 'Must follow format gitrepos/{workspace_id}/{resource_path}/...',
          }),
          storage: Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    exists: Type.Boolean({ description: 'Whether the path exists' }),
                    is_folder: Type.Boolean({
                      description: 'Whether the path is a folder (true) or file (false)',
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ file_key: Type.String(), marker_file: Type.Optional(Type.String()) }),
      ),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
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
          sort_col: Type.Optional(Type.String()),
          sort_desc: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          search_col: Type.Optional(Type.String()),
          search_term: Type.Optional(Type.String()),
          storage: Type.Optional(Type.String()),
          s3_resource_path: Type.Optional(Type.String()),
          filters: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ count: Type.Optional(Type.Number()) })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          search_col: Type.Optional(Type.String()),
          search_term: Type.Optional(Type.String()),
          storage: Type.Optional(Type.String()),
          s3_resource_path: Type.Optional(Type.String()),
          csv_separator: Type.Optional(Type.String()),
          csv_has_header: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          filters: Type.Optional(Type.String()),
        }),
      ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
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
          sort_col: Type.Optional(Type.String()),
          sort_desc: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          search_col: Type.Optional(Type.String()),
          search_term: Type.Optional(Type.String()),
          storage: Type.Optional(Type.String()),
          s3_resource_path: Type.Optional(Type.String()),
          csv_separator: Type.Optional(Type.String()),
          csv_has_header: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          filters: Type.Optional(Type.String()),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          file_key: Type.String(),
          storage: Type.Optional(Type.String()),
          s3_resource_path: Type.Optional(Type.String()),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          src_file_key: Type.String(),
          dest_file_key: Type.String(),
          storage: Type.Optional(Type.String()),
          s3_resource_path: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ file_key: Type.String() }))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          file_key: Type.Optional(Type.String()),
          file_extension: Type.Optional(Type.String()),
          s3_resource_path: Type.Optional(Type.String()),
          resource_type: Type.Optional(Type.String()),
          storage: Type.Optional(Type.String()),
          content_type: Type.Optional(Type.String()),
          content_disposition: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Object({ file_key: Type.String() }))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          file_key: Type.Optional(Type.String()),
          file_extension: Type.Optional(Type.String()),
          s3_resource_path: Type.Optional(Type.String()),
          resource_type: Type.Optional(Type.String()),
          storage: Type.Optional(Type.String()),
          content_type: Type.Optional(Type.String()),
          content_disposition: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          file_key: Type.String(),
          s3_resource_path: Type.Optional(Type.String()),
          resource_type: Type.Optional(Type.String()),
          storage: Type.Optional(Type.String()),
        }),
      ),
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
          content: { 'text/csv': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          file_key: Type.String(),
          s3_resource_path: Type.Optional(Type.String()),
          resource_type: Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    metrics_metadata: Type.Optional(Type.Array(MetricMetadataSchema)),
                    scalar_metrics: Type.Optional(Type.Array(ScalarMetricSchema)),
                    timeseries_metrics: Type.Optional(Type.Array(TimeseriesMetricSchema)),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          timeseries_max_datapoints: Type.Optional(Type.Integer()),
          from_timestamp: Type.Optional(Type.String({ format: 'date-time' })),
          to_timestamp: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          percent: Type.Optional(Type.Integer()),
          flow_job_id: Type.Optional(Type.String({ format: 'uuid' })),
        }),
      ),
    ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Integer())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExtendedJobsSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          concurrency_key: Type.Optional(Type.String()),
          row_limit: Type.Optional(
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
          created_by: Type.Optional(Type.String()),
          label: Type.Optional(Type.String()),
          parent_job: Type.Optional(Type.String({ format: 'uuid' })),
          script_path_exact: Type.Optional(Type.String()),
          script_path_start: Type.Optional(Type.String()),
          schedule_path: Type.Optional(Type.String()),
          script_hash: Type.Optional(Type.String()),
          started_before: Type.Optional(Type.String({ format: 'date-time' })),
          started_after: Type.Optional(Type.String({ format: 'date-time' })),
          running: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          scheduled_for_before_now: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          completed_before: Type.Optional(Type.String({ format: 'date-time' })),
          completed_after: Type.Optional(Type.String({ format: 'date-time' })),
          created_before_queue: Type.Optional(Type.String({ format: 'date-time' })),
          created_after_queue: Type.Optional(Type.String({ format: 'date-time' })),
          job_kinds: Type.Optional(Type.String()),
          args: Type.Optional(Type.String()),
          tag: Type.Optional(Type.String()),
          result: Type.Optional(Type.String()),
          allow_wildcards: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          trigger_kind: Type.Optional(Type.String()),
          is_skipped: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          resolved: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          is_flow_step: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          has_null_parent: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          success: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          status: Type.Optional(
            Type.Union([
              Type.Literal('success'),
              Type.Literal('failure'),
              Type.Literal('canceled'),
              Type.Literal('skipped'),
            ]),
          ),
          all_workspaces: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          is_not_schedule: Type.Optional(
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
                toStandardSchemaV1(
                  Type.Object({
                    assets: Type.Array(
                      Type.Object({
                        path: Type.String(),
                        kind: AssetKindSchema,
                        usages: Type.Array(
                          Type.Object({
                            path: Type.String(),
                            kind: AssetUsageKindSchema,
                            access_type: Type.Optional(AssetUsageAccessTypeSchema),
                            columns: Type.Optional(
                              Type.Record(Type.String(), AssetUsageAccessTypeSchema, {
                                description: 'The columns used (for tables)',
                              }),
                            ),
                            created_at: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'When the asset was detected',
                              }),
                            ),
                            metadata: Type.Optional(
                              Type.Object({
                                runnable_path: Type.Optional(
                                  Type.String({
                                    description:
                                      "The path of the script/flow that was run (only present when kind is 'job')",
                                  }),
                                ),
                                job_kind: Type.Optional(
                                  Type.String({
                                    description:
                                      "The kind of job (script, flow, preview, etc.) (only present when kind is 'job')",
                                  }),
                                ),
                              }),
                            ),
                          }),
                        ),
                        metadata: Type.Optional(
                          Type.Object({
                            resource_type: Type.Optional(
                              Type.String({
                                description:
                                  "The type of the resource (only present when kind is 'resource')",
                              }),
                            ),
                          }),
                        ),
                      }),
                    ),
                    next_cursor: Type.Optional(
                      Type.Union([
                        Type.Object(
                          {
                            created_at: Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'Timestamp to use for next page',
                              }),
                            ),
                            id: Type.Optional(
                              Type.Integer({ description: 'ID to use for next page' }),
                            ),
                          },
                          { description: 'Cursor for the next page (null if no more pages)' },
                        ),
                        Type.Null(),
                      ]),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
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
          cursor_created_at: Type.Optional(Type.String({ format: 'date-time' })),
          cursor_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          asset_path: Type.Optional(Type.String()),
          usage_path: Type.Optional(Type.String()),
          asset_kinds: Type.Optional(Type.String()),
          path: Type.Optional(Type.String()),
          columns: Type.Optional(Type.String()),
          broad_filter: Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Array(
                      Type.Object({
                        path: Type.String(),
                        kind: AssetKindSchema,
                        access_type: Type.Optional(AssetUsageAccessTypeSchema),
                      }),
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          usages: Type.Array(Type.Object({ path: Type.String(), kind: AssetUsageKindSchema })),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Array(Type.Object({ path: Type.String({ description: 'The asset path' }) })),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AssetGraphSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          asset_kinds: Type.Optional(Type.String()),
          folder: Type.Optional(Type.String()),
          dbt_script_hash: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DbtColumnLineageSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          asset_path: Type.Array(Type.String(), { minItems: 1, maxItems: 1000 }),
          dbt_script_hash: Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      name: Type.String(),
                      params: Type.String({ description: 'verbatim parameter list' }),
                      body: Type.String({ description: 'verbatim body after AS [TABLE]' }),
                      is_table: Type.Boolean(),
                      provider_path: Type.String({
                        description: 'path of the `// macros` library script',
                      }),
                    }),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      folder: Type.String({
                        description: 'The folder name (without the `f/` prefix)',
                      }),
                      script_count: Type.Integer({
                        description: 'Number of pipeline-member scripts in the folder',
                      }),
                    }),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(MaterializedPartitionSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ path: Type.String() }))),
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
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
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
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), path: Type.String() })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AssetGraphSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          asset_kinds: Type.Optional(Type.String()),
          folder: Type.Optional(Type.String()),
          dbt_script_hash: Type.Optional(Type.String()),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DbtColumnLineageSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ asset_path: Type.Array(Type.String(), { minItems: 1, maxItems: 1000 }) }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AssetProgressSchema))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    truncated: Type.Boolean({
                      description: 'whether the run touched more assets than are listed',
                    }),
                    assets: Type.Array(
                      Type.Object({
                        path: Type.String(),
                        kind: AssetKindSchema,
                        access_type: Type.Optional(AssetUsageAccessTypeSchema),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ workspace: Type.String(), id: Type.String({ format: 'uuid' }) }),
      ),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PartitionsInRangeSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          path: Type.String(),
          from: Type.String({ format: 'date' }),
          to: Type.String({ format: 'date' }),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AssetSchemaVersionSchema))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ path: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(VolumeSchema))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Union([Type.String(), Type.Null()]))),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), name: Type.String() })),
    ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ folder: Type.String() }))),
    validator('json', toStandardSchemaV1(PublishDraftBodySchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ folder: Type.String() }))),
    validator('json', toStandardSchemaV1(PublishScriptBodySchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ folder: Type.String() }))),
    validator('json', toStandardSchemaV1(PublishFlowBodySchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ folder: Type.String() }))),
    validator('json', toStandardSchemaV1(PublishAppBodySchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ folder: Type.String() }))),
    validator('json', toStandardSchemaV1(PublishRawAppBodySchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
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
    validator('query', toStandardSchemaV1(Type.Object({ folder: Type.String() }))),
    validator('json', toStandardSchemaV1(RecordingBodySchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          ask_id: Codec(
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
    validator('query', toStandardSchemaV1(Type.Object({ folder: Type.String() }))),
    validator('json', toStandardSchemaV1(RecordingBodySchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          flow_id: Codec(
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
    validator('query', toStandardSchemaV1(Type.Object({ folder: Type.String() }))),
    validator('json', toStandardSchemaV1(RecordingBodySchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), slug: HubProjectSlugSchema })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ folder: Type.String() }))),
    validator('json', toStandardSchemaV1(PipelineRecordingBodySchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ folder: Type.String() }))),
    validator('json', toStandardSchemaV1(PublishResourceTypeBodySchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ folder: Type.String() }))),
    validator('json', toStandardSchemaV1(PublishResourcesBodySchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ folder: Type.String() }))),
    validator('json', toStandardSchemaV1(PublishTriggersBodySchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ folder: Type.String() }))),
    validator('json', toStandardSchemaV1(PublishMigrationsBodySchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          slug: Type.String({
            pattern: '^[a-z0-9][a-z0-9-]*[a-z0-9]$',
            minLength: 3,
            maxLength: 50,
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          folder: Type.Optional(Type.String()),
          version: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ workspace: Type.String(), slug: HubProjectSlugSchema })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ folder: Type.String() }))),
    validator('json', toStandardSchemaV1(ProjectLogoBodySchema)),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          slug: Type.String({
            pattern: '^[a-z0-9][a-z0-9-]*[a-z0-9]$',
            minLength: 3,
            maxLength: 50,
          }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ folder: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          slug: Type.String({
            pattern: '^[a-z0-9][a-z0-9-]*[a-z0-9]$',
            minLength: 3,
            maxLength: 50,
          }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ folder: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          workspace: Type.String(),
          slug: Type.String({
            pattern: '^[a-z0-9][a-z0-9-]*[a-z0-9]$',
            minLength: 3,
            maxLength: 50,
          }),
        }),
      ),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ folder: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '400': { description: 'the Hub is disabled on this instance' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ workspace: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ folder: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
