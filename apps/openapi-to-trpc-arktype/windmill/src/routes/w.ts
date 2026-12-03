import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AIConfigSchema,
  AIProviderConfigSchema,
  AIProviderModelSchema,
  AISessionBackupCursorSchema,
  AISessionBackupListingSchema,
  AISessionBackupPushSchema,
  AISessionBackupSchema,
  AITokenUsageBucketSchema,
  AITokenUsageEventSchema,
  AIWebSearchConfigSchema,
  AclChangeSchema,
  AclPlanSchema,
  AclTargetSchema,
  AmqpExchangeSchema,
  AmqpOptionsSchema,
  AmqpTriggerSchema,
  AppDeployedSchema,
  AppHistorySchema,
  AppWithLastVersionSchema,
  AssetGraphSchema,
  AssetKindSchema,
  AssetProgressSchema,
  AssetSchemaVersionSchema,
  AssetUsageAccessTypeSchema,
  AssetUsageKindSchema,
  AuditLogSchema,
  AuthenticationMethodSchema,
  AutoInviteConfigSchema,
  AwsAuthResourceTypeSchema,
  AzureArmResourceSchema,
  AzureModeSchema,
  AzureTriggerSchema,
  CaptureConfigSchema,
  CaptureSchema,
  CaptureTriggerKindSchema,
  CiTestResultSchema,
  CompletedJobSchema,
  ContextualVariableSchema,
  ContractWarningSchema,
  CreateTriggerResponseSchema,
  CreateVariableSchema,
  CriticalAlertSchema,
  DataMetricSchema,
  DataTableSchemaSchema,
  DataTableSettingsSchema,
  DataTableTableSchemaSchema,
  DataTableTablesSchema,
  DatatableAclInfoSchema,
  DatatableMigrationSchema,
  DatatableMigrationWithStatusSchema,
  DatatablePermissionsSchema,
  DatatableRoleTenantsSchema,
  DbtColumnLineageSchema,
  DbtWarehouseConnectionSchema,
  DbtWarehousesSchema,
  DeliveryTypeSchema,
  DependencyDependentSchema,
  DependencyMapSchema,
  DependentsAmountSchema,
  DeploymentRequestCommentSchema,
  DeploymentRequestEligibleDeployerSchema,
  DeploymentRequestSchema,
  DraftItemRefSchema,
  DucklakeSettingsSchema,
  EditErrorHandlerSchema,
  EditFlowSchema,
  EditSuccessHandlerSchema,
  EmailTriggerSchema,
  EmbedTokenResponseSchema,
  ErrorHandlerConfigSchema,
  EvalCaseSchema,
  EvalDatasetSchema,
  EvalExperimentSchema,
  EvalSubjectSchema,
  ExperimentRowSchema,
  ExportableCompletedJobSchema,
  ExportableQueuedJobSchema,
  ExtendedJobsSchema,
  FlowConversationMessageSchema,
  FlowConversationSchema,
  FlowSchema,
  FlowStatusSchema,
  FlowValueSchema,
  FlowVersionSchema,
  FolderDefaultPermissionedAsSchema,
  FolderSchema,
  ForkRoleMappingSchema,
  FreeTierInfoSchema,
  GcpTriggerSchema,
  GitRepositorySettingsSchema,
  GithubRepoEntrySchema,
  GitlabProjectSchema,
  GoogleCalendarEntrySchema,
  GoogleDriveFilesResponseSchema,
  GroupSchema,
  GuestEntrySchema,
  GuestUsageSchema,
  HttpMethodSchema,
  HttpRequestTypeSchema,
  HttpTriggerSchema,
  HubProjectSlugSchema,
  InputSchema,
  InputTransformSchema,
  InstanceAISummarySchema,
  JobSchema,
  JobTriggerKindSchema,
  KafkaTriggerSchema,
  LanguageSchema,
  LargeFileStorageSchema,
  ListableAppSchema,
  ListableRawAppSchema,
  ListableResourceSchema,
  ListableScriptSchema,
  ListableVariableSchema,
  MaterializedPartitionSchema,
  MetricMetadataSchema,
  ModelPriceOverrideSchema,
  MqttClientVersionSchema,
  MqttSubscribeTopicSchema,
  MqttTriggerSchema,
  MqttV3ConfigSchema,
  MqttV5ConfigSchema,
  NativeServiceNameSchema,
  NativeTriggerConnectionSchema,
  NativeTriggerSchema,
  NativeTriggerWithExternalSchema,
  NatsTriggerSchema,
  NewEvalCaseSchema,
  NewHttpTriggerSchema,
  NextCloudEventTypeSchema,
  OffboardPreviewSchema,
  OffboardResponseSchema,
  OpenFlowWPathSchema,
  OpenapiHttpRouteFiltersSchema,
  OpenapiSpecFormatSchema,
  OpenapiV3InfoSchema,
  OperatorSettingsSchema,
  PartitionsInRangeSchema,
  PolarsClientKwargsSchema,
  PolicySchema,
  PostgresTriggerSchema,
  PrincipalAccessSchema,
  ProtectionRulesSchema,
  ProtectionRulesetSchema,
  PublicationDataSchema,
  PublishFlowInnerSchema,
  PublishMigrationBodySchema,
  PublishResourceBodySchema,
  PublishTriggerBodySchema,
  PushConfigSchema,
  QueuedJobSchema,
  QuotaInfoSchema,
  RawScriptForDependenciesSchema,
  RecentRunHiddenItemSchema,
  RecentRunStatusSchema,
  RelationsSchema,
  RemoteDeployConnectionSchema,
  RemoteDeployStatusSchema,
  RemoteDeployTargetSchema,
  ResourceTypeSchema,
  ResourceVersionSchema,
  RestartedFromSchema,
  RetrySchema,
  RoleOverridesSchema,
  RuleBypasserGroupsSchema,
  RuleBypasserUsersSchema,
  RunnableItemSchema,
  RunnableKindSchema,
  RunnableTypeSchema,
  S3ObjectSchema,
  S3ResourceSchema,
  SaveEvalCaseSchema,
  ScalarMetricSchema,
  ScheduleSchema,
  ScheduleWJobsSchema,
  ScorerMeanSchema,
  ScorerSchema,
  ScriptArgsSchema,
  ScriptHistorySchema,
  ScriptLangSchema,
  ScriptModuleSchema,
  ScriptSchema,
  SharedAiArtifactInfoSchema,
  SharedAiSessionInfoSchema,
  SharedDriveEntrySchema,
  SlackAgentChannelSchema,
  SlotListSchema,
  SqsTriggerSchema,
  StorageFileSchema,
  StorageFolderSchema,
  SubscriptionModeSchema,
  SuccessHandlerConfigSchema,
  TimeseriesMetricSchema,
  TokenResponseSchema,
  TrashItemSchema,
  TrashItemWithDataSchema,
  TriggerFilterSchema,
  TriggerHistoryEntrySchema,
  TriggerModeSchema,
  TriggersCountSchema,
  TruncatedTokenSchema,
  UserDraftItemKindSchema,
  UserDraftOverlaySchema,
  UserSchema,
  UserUsageSchema,
  VariableExpirationHandlerConfigSchema,
  VolumeSchema,
  WebhookFiltersSchema,
  WebsocketHeartbeatSchema,
  WebsocketTriggerInitialMessageSchema,
  WebsocketTriggerSchema,
  WindmillFileMetadataSchema,
  WindmillFilePreviewSchema,
  WindmillLargeFileSchema,
  WorkflowStatusSchema,
  WorkspaceComparisonSchema,
  WorkspaceDefaultScriptsSchema,
  WorkspaceDependenciesSchema,
  WorkspaceDeployUISettingsSchema,
  WorkspaceGitSyncSettingsSchema,
  WorkspaceIntegrationsSchema,
  WorkspaceInviteSchema,
  WorkspaceRolesSchema,
  WorkspaceSchema,
  WorkspaceWebhookEventTypeSchema,
} from '../components'

const t = initTRPC.create()

export const wRouter = t.router({
  getWWorkspaceAuditGetId: t.procedure
    .input(type({ workspace: 'string', id: 'number.integer' }))
    .output(AuditLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAuditList: t.procedure
    .input(
      type({
        workspace: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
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
        'before_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'before_id_timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'all_workspaces?': 'boolean',
        'job_id?': 'string.uuid',
      }),
    )
    .output(type(AuditLogSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceTrashList: t.procedure
    .input(
      type({
        workspace: 'string',
        'item_kind?': 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
      }),
    )
    .output(type(TrashItemSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceTrashGetId: t.procedure
    .input(type({ workspace: 'string', id: 'number.integer' }))
    .output(TrashItemWithDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceTrashRestoreId: t.procedure
    .input(type({ workspace: 'string', id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceTrashDeleteId: t.procedure
    .input(type({ workspace: 'string', id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceTrashEmpty: t.procedure.input(type({ workspace: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWWorkspaceUsersGetUsername: t.procedure
    .input(type({ workspace: 'string', username: 'string' }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceUsersUpdateUsername: t.procedure
    .input(
      type({
        workspace: 'string',
        username: 'string',
        'is_admin?': 'boolean',
        'operator?': type('boolean').describe(
          'Legacy role selector, true for the `operator` role and false for `developer`.',
        ),
        'role?': type('string').describe(
          "The member's workspace role, one of the workspace's roles. Wins over `operator`.",
        ),
        'disabled?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceUsersIsOwnerPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceUsersDeleteUsername: t.procedure
    .input(type({ workspace: 'string', username: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceUsersOffboardPreviewUsername: t.procedure
    .input(type({ workspace: 'string', username: 'string' }))
    .output(OffboardPreviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceUsersOffboardUsername: t.procedure
    .input(
      type({
        workspace: 'string',
        username: 'string',
        reassign_to: type('string').describe(
          "Target for reassignment: 'u/{username}' or 'f/{folder}'",
        ),
        'new_on_behalf_of_user?': type('string').describe(
          'Required when reassign_to is a folder. The username whose identity will be used as permissioned_as for schedules and triggers.',
        ),
        'delete_user?': type('boolean').describe(
          'Whether to also remove the user from the workspace',
        ),
      }),
    )
    .output(OffboardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceUsersConvertToGroupUsername: t.procedure
    .input(type({ workspace: 'string', username: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetAsSuperadmin: t.procedure
    .input(type({ workspace: 'string' }))
    .output(WorkspaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesCreateWorkspaceForkBranch: t.procedure
    .input(
      type({
        workspace: 'string',
        id: 'string',
        name: 'string',
        'color?': 'string',
        'forked_datatables?': type(
          type({
            name: type('string').describe('Datatable name'),
            new_dbname: type('string').describe('New database name for the fork'),
            'fork_behavior?': type("'schema_only' | 'schema_and_data'").describe(
              'What the fork request copies into `new_dbname`, which it creates — with the owners and grants of a data table under roles. This server refuses an entry without it; servers predating it expect `new_dbname` created and filled beforehand.',
            ),
          }),
        ).array(),
        'shared_ducklakes?': type('string[]').describe(
          "Lake names the fork SHARES with the parent (reads and writes the parent's lake directly). Every lake not listed gets the default isolated fork namespace with read-defer to the parent.",
        ),
        'shared_storages?': type('string[]').describe(
          "Workspace storages the fork SHARES with the parent (`_default_` for the primary one): it reads and writes the parent's objects directly. Every storage not listed is isolated: the fork writes under its own prefix and reads through to the parent's objects.",
        ),
        'is_dev_workspace?': type('boolean').describe(
          'Create the fork as a persistent dev workspace (id not required to carry the wm-fork- prefix; at most one per parent)',
        ),
        'lock_prod_deploy?': type('boolean').describe(
          'When creating a dev workspace, lock the parent (prod) against direct deployment',
        ),
        'lock_prod_forking?': type('boolean').describe(
          'When creating a dev workspace, prevent forking the parent (prod)',
        ),
        'copy_members?': type('boolean').describe(
          "Copy the parent's members (users + group memberships) into the fork so the team can work in it",
        ),
        'dev_workspace_label?': type(
          "'dev' | 'qa' | 'test' | 'uat' | 'staging' | 'demo' | 'sandbox' | 'preprod'",
        ).describe(
          "Environment label for the dev workspace: its badge text and the branch it deploys to. Ignored for non-dev forks. Omitted defaults to 'dev'",
        ),
        parent_workspace_id: 'unknown',
      }),
    )
    .output(type('string.uuid[]'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesCreateFork: t.procedure
    .input(
      type({
        workspace: 'string',
        'background?': 'boolean',
        id: 'string',
        name: 'string',
        'color?': 'string',
        'forked_datatables?': type(
          type({
            name: type('string').describe('Datatable name'),
            new_dbname: type('string').describe('New database name for the fork'),
            'fork_behavior?': type("'schema_only' | 'schema_and_data'").describe(
              'What the fork request copies into `new_dbname`, which it creates — with the owners and grants of a data table under roles. This server refuses an entry without it; servers predating it expect `new_dbname` created and filled beforehand.',
            ),
          }),
        ).array(),
        'shared_ducklakes?': type('string[]').describe(
          "Lake names the fork SHARES with the parent (reads and writes the parent's lake directly). Every lake not listed gets the default isolated fork namespace with read-defer to the parent.",
        ),
        'shared_storages?': type('string[]').describe(
          "Workspace storages the fork SHARES with the parent (`_default_` for the primary one): it reads and writes the parent's objects directly. Every storage not listed is isolated: the fork writes under its own prefix and reads through to the parent's objects.",
        ),
        'is_dev_workspace?': type('boolean').describe(
          'Create the fork as a persistent dev workspace (id not required to carry the wm-fork- prefix; at most one per parent)',
        ),
        'lock_prod_deploy?': type('boolean').describe(
          'When creating a dev workspace, lock the parent (prod) against direct deployment',
        ),
        'lock_prod_forking?': type('boolean').describe(
          'When creating a dev workspace, prevent forking the parent (prod)',
        ),
        'copy_members?': type('boolean').describe(
          "Copy the parent's members (users + group memberships) into the fork so the team can work in it",
        ),
        'dev_workspace_label?': type(
          "'dev' | 'qa' | 'test' | 'uat' | 'staging' | 'demo' | 'sandbox' | 'preprod'",
        ).describe(
          "Environment label for the dev workspace: its badge text and the branch it deploys to. Ignored for non-dev forks. Omitted defaults to 'dev'",
        ),
        parent_workspace_id: 'unknown',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesForkCreationStatusCreationId: t.procedure
    .input(type({ workspace: 'string', creation_id: 'string.uuid' }))
    .output(
      type({
        status: "'running' | 'completed' | 'failed'",
        'step?': type('string').describe('the part of the copy a running fork is in'),
        'error?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesAttachDevWorkspace: t.procedure
    .input(
      type({
        workspace: 'string',
        dev_workspace_id: 'string',
        'lock_prod_deploy?': 'boolean',
        'lock_prod_forking?': 'boolean',
        'dev_workspace_label?': type(
          "'dev' | 'qa' | 'test' | 'uat' | 'staging' | 'demo' | 'sandbox' | 'preprod'",
        ).describe(
          "Environment label; also names the branch the dev workspace deploys to. Omitted defaults to 'dev'",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesDetachDevWorkspace: t.procedure
    .input(type({ workspace: 'string', dev_workspace_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetDevWorkspace: t.procedure
    .input(type({ workspace: 'string' }))
    .output(
      type(
        type({
          id: 'string',
          name: 'string',
          'dev_workspace_label?': type('string | null').describe(
            "Environment label, e.g. 'dev' or 'staging'; null defaults to 'dev'",
          ),
        }),
      ).or('null'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceUsersWhoami: t.procedure
    .input(type({ workspace: 'string' }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGithubAppToken: t.procedure
    .input(type({ workspace: 'string', job_token: 'string' }))
    .output(type({ token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGithubAppRepoArchivePath: t.procedure
    .input(type({ workspace: 'string', path: 'string', 'ref?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGithubAppInstallFromWorkspace: t.procedure
    .input(
      type({
        workspace: 'string',
        source_workspace_id: type('string').describe(
          'The ID of the workspace containing the installation to copy',
        ),
        installation_id: type('number').describe('The ID of the GitHub installation to copy'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceGithubAppInstallationInstallationId: t.procedure
    .input(
      type({
        workspace: 'string',
        installation_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGithubAppExportInstallationId: t.procedure
    .input(type({ workspace: 'string', installationId: 'number.integer' }))
    .output(type({ 'jwt_token?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGithubAppImport: t.procedure
    .input(type({ workspace: 'string', jwt_token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGitSyncGitlabProjects: t.procedure
    .input(
      type({
        workspace: 'string',
        base_url: type('string').describe('The GitLab instance, e.g. https://gitlab.com'),
        token: type('string').describe(
          'A project access token with the api scope, or a group token that reaches the project',
        ),
        'search?': type('string').describe('Narrow the list to projects matching this text'),
      }),
    )
    .output(type(GitlabProjectSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGitSyncCredentialOrigin: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(type({ 'origin?': "'held' | 'borrowed'", 'provider?': "'gitlab'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGitSyncCredential: t.procedure
    .input(
      type({
        workspace: 'string',
        repo_url: type('string').describe(
          'The repository the credential is for, and the key it is stored under. It is served for this repository and no other, so repointing a resource elsewhere cannot carry the token along.',
        ),
        token: type('string').describe('The access token, as pasted'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGithubAppGhesInstallationCallback: t.procedure
    .input(
      type({
        workspace: 'string',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesInviteUser: t.procedure
    .input(
      type({
        workspace: 'string',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesAddUser: t.procedure
    .input(
      type({
        workspace: 'string',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesCreateServiceAccount: t.procedure
    .input(
      type({
        workspace: 'string',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceUsersImpersonateServiceAccount: t.procedure
    .input(type({ workspace: 'string', username: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceUsersExitImpersonation: t.procedure
    .input(type({ workspace: 'string', token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesDeleteInvite: t.procedure
    .input(type({ workspace: 'string', email: 'string', is_admin: 'boolean', operator: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesArchive: t.procedure.input(type({ workspace: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWWorkspaceWorkspacesLeave: t.procedure.input(type({ workspace: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWWorkspaceWorkspacesGetWorkspaceName: t.procedure
    .input(type({ workspace: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesChangeWorkspaceName: t.procedure
    .input(type({ workspace: 'string', 'new_name?': 'string', username: 'unknown' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesChangeWorkspaceId: t.procedure
    .input(
      type({
        workspace: 'string',
        'new_id?': 'string',
        'new_name?': 'string',
        username: 'unknown',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesChangeWorkspaceColor: t.procedure
    .input(type({ workspace: 'string', 'color?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceUsersWhoisUsername: t.procedure
    .input(type({ workspace: 'string', username: 'string' }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesOperatorSettings: t.procedure
    .input(
      type({
        workspace: 'string',
        runs: type('boolean').describe('Whether operators can view runs'),
        schedules: type('boolean').describe('Whether operators can view schedules'),
        resources: type('boolean').describe('Whether operators can view resources'),
        variables: type('boolean').describe('Whether operators can view variables'),
        assets: type('boolean').describe('Whether operators can view assets'),
        audit_logs: type('boolean').describe('Whether operators can view audit logs'),
        triggers: type('boolean').describe('Whether operators can view triggers'),
        groups: type('boolean').describe('Whether operators can view groups page'),
        folders: type('boolean').describe('Whether operators can view folders page'),
        workers: type('boolean').describe('Whether operators can view workers page'),
        'builder_flows?': type('boolean').describe(
          'Whether operators can compose flows out of existing runnables (consumes a full seat). Omitting the field leaves the stored value unchanged.',
        ),
        'builder_apps?': type('boolean').describe(
          'Whether operators can compose full-code apps out of existing runnables (consumes a full seat). Omitting the field leaves the stored value unchanged.',
        ),
        'manage_schedules?': type('boolean').describe(
          'Whether operators can create, edit and delete schedules. Granted unless withdrawn; omitting the field leaves the stored value unchanged.',
        ),
        'manage_triggers?': type('boolean').describe(
          'Whether operators can create, edit and delete triggers. Granted unless withdrawn; omitting the field leaves the stored value unchanged.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesRoles: t.procedure
    .input(type({ workspace: 'string' }))
    .output(WorkspaceRolesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesRoleOverrides: t.procedure
    .input(type({ workspace: 'string', body: RoleOverridesSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesCompareTargetWorkspaceId: t.procedure
    .input(type({ workspace: 'string', target_workspace_id: 'string' }))
    .output(WorkspaceComparisonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesSeedFullDiffTargetWorkspaceId: t.procedure
    .input(type({ workspace: 'string', target_workspace_id: 'string' }))
    .output(
      type({
        candidates: type('number.integer').describe(
          'Number of candidate items the comparison will evaluate',
        ),
        scanned_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesResetDiffTallyForkWorkspaceId: t.procedure
    .input(type({ workspace: 'string', fork_workspace_id: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesListPendingInvites: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type(WorkspaceInviteSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetPublicSettings: t.procedure
    .input(type({ workspace: 'string' }))
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetSettings: t.procedure
    .input(type({ workspace: 'string' }))
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetDeployTo: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type({ 'deploy_to?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceRemoteDeployTarget: t.procedure
    .input(type({ workspace: 'string' }))
    .output(RemoteDeployStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceRemoteDeployTarget: t.procedure
    .input(type({ workspace: 'string', 'target?': RemoteDeployTargetSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceRemoteDeployConnect: t.procedure
    .input(type({ workspace: 'string', token: 'string', target: RemoteDeployTargetSchema }))
    .output(RemoteDeployConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceRemoteDeployDisconnect: t.procedure
    .input(type({ workspace: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesIsPremium: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesBillableSeats: t.procedure
    .input(type({ workspace: 'string' }))
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesPremiumInfo: t.procedure
    .input(type({ workspace: 'string', 'skip_subscription_fetch?': 'boolean' }))
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesThresholdAlert: t.procedure
    .input(type({ workspace: 'string' }))
    .output(
      type({
        'threshold_alert_amount?': 'number',
        'last_alert_sent?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesThresholdAlert: t.procedure
    .input(type({ workspace: 'string', 'threshold_alert_amount?': 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesRebuildDependencyMap: t.procedure
    .input(type({ workspace: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetDependentsImportedPath: t.procedure
    .input(type({ workspace: 'string', imported_path: 'string' }))
    .output(type(DependencyDependentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetImportsImporterPath: t.procedure
    .input(type({ workspace: 'string', importer_path: 'string' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesGetDependentsAmounts: t.procedure
    .input(type({ workspace: 'string', body: 'string[]' }))
    .output(type(DependentsAmountSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetDependencyMap: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type(DependencyMapSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditSlackCommand: t.procedure
    .input(type({ workspace: 'string', 'slack_command_script?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesSlackOauthConfig: t.procedure
    .input(type({ workspace: 'string' }))
    .output(
      type({
        'slack_oauth_client_id?': 'string | null',
        'slack_oauth_client_secret?': type('string | null').describe('Masked with *** if set'),
        'slack_signing_secret?': type('string | null').describe('Masked with *** if set'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesSlackOauthConfig: t.procedure
    .input(
      type({
        workspace: 'string',
        slack_oauth_client_id: 'string',
        slack_oauth_client_secret: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceWorkspacesSlackOauthConfig: t.procedure
    .input(type({ workspace: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesSlackSigningSecret: t.procedure
    .input(type({ workspace: 'string', 'slack_signing_secret?': 'string | null' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditTeamsCommand: t.procedure
    .input(type({ workspace: 'string', 'slack_command_script?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesAvailableTeamsIds: t.procedure
    .input(type({ workspace: 'string', 'search?': 'string', 'next_link?': 'string' }))
    .output(
      type({
        'teams?': type(type({ 'team_name?': 'string', 'team_id?': 'string' })).array(),
        'total_count?': type('number.integer').describe('Total number of teams across all pages'),
        'per_page?': type('number.integer').describe(
          'Number of teams per page (configurable via TEAMS_PER_PAGE env var)',
        ),
        'next_link?': type('string | null').describe(
          'URL to fetch next page of results. Null if no more pages.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesAvailableTeamsChannels: t.procedure
    .input(type({ workspace: 'string', team_id: 'string' }))
    .output(
      type({
        'channels?': type(type({ 'channel_name?': 'string', 'channel_id?': 'string' })).array(),
        'total_count?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesConnectTeams: t.procedure
    .input(type({ workspace: 'string', 'team_id?': 'string', 'team_name?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesConnectSlack: t.procedure
    .input(
      type({
        workspace: 'string',
        bot_token: type('string').describe('xoxb-... bot token obtained at api.slack.com/apps'),
        team_id: 'string',
        team_name: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesRunSlackMessageTestJob: t.procedure
    .input(
      type({
        workspace: 'string',
        'hub_script_path?': 'string',
        'channel?': 'string',
        'test_msg?': 'string',
      }),
    )
    .output(type({ 'job_uuid?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesRunTeamsMessageTestJob: t.procedure
    .input(
      type({
        workspace: 'string',
        'hub_script_path?': 'string',
        'channel?': 'string',
        'test_msg?': 'string',
      }),
    )
    .output(type({ 'job_uuid?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditAutoInvite: t.procedure
    .input(
      type({
        workspace: 'string',
        'operator?': 'boolean',
        'role?': type('string').describe(
          "The workspace role to give, one of the workspace's roles. Wins over `operator`.",
        ),
        'invite_all?': 'boolean',
        'auto_add?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditInstanceGroups: t.procedure
    .input(
      type({
        workspace: 'string',
        'groups?': 'string[]',
        'roles?': type({ '[string]': 'string' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditWebhook: t.procedure
    .input(
      type({
        workspace: 'string',
        'webhook?': type('string').describe(
          'the URL to POST events to. Omitted or empty removes the webhook.',
        ),
        'events?': type(type(WorkspaceWebhookEventTypeSchema).array())
          .or('null')
          .describe(
            'event types to send, at least one. Omitted keeps the stored filter, null sends every event.\n',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditCopilotConfig: t.procedure
    .input(
      type({
        workspace: 'string',
        'providers?': type({ '[string]': AIProviderConfigSchema }),
        'default_model?': AIProviderModelSchema,
        'metadata_model?': AIProviderModelSchema,
        'code_completion_model?': AIProviderModelSchema,
        'custom_prompts?': type({ '[string]': 'string' }),
        'max_tokens_per_model?': type({
          '[string]': 'number.integer >= 1 & number.integer <= 2000000',
        }),
        'free_tier?': FreeTierInfoSchema,
        'model_pricing?': type({ '[string]': ModelPriceOverrideSchema }),
        'context_window_per_model?': type({
          '[string]': 'number.integer >= 1024 & number.integer <= 10000000',
        }).describe(
          'Context window in tokens per `provider:model`, overriding the built-in table the AI chat uses to decide when to compact its history.',
        ),
        'copilot_disabled?': type('boolean').describe(
          "Hides the Windmill AI assistant (chat, sessions, code generation, completion, fixes) from the workspace UI. Read from the workspace's own settings even when the providers served fall back to the instance config. AI agent steps and the AI sandbox in flows are unaffected.",
        ),
        'sessions_storage_disabled?': type('boolean').describe(
          "Stops browsers from backing their AI sessions up to the workspace's object storage. Read from the workspace's own settings like `copilot_disabled`.",
        ),
        'sessions_retention_days?': type('number.integer >= 1 & number.integer <= 3650').describe(
          "The server deletes the backup of a session no push has reached for this many days. Unset keeps backups until the user deletes the session. Read from the workspace's own settings like `copilot_disabled`.",
        ),
        'web_search?': AIWebSearchConfigSchema,
      }),
    )
    .output(
      type({
        effective_ai_config: AIConfigSchema,
        has_instance_ai_config: 'boolean',
        uses_instance_ai_config: 'boolean',
        'instance_ai_summary?': InstanceAISummarySchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesSettingsDocument: t.procedure
    .input(type({ workspace: 'string', 'secrets?': "'redacted' | 'encrypted'" }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesSettingsDocument: t.procedure
    .input(
      type({
        workspace: 'string',
        document: type('unknown').describe(
          'The settings to apply, in the layout of the document. A secret given as `__SENSITIVE_AND_UNCHANGED__` keeps its stored value; one prefixed with `$encrypted:` is decrypted with the workspace key.',
        ),
        'replace?': type('boolean').describe(
          'Clear the settings `wmill sync push` clears when settings.yaml omits them. Otherwise a setting the document omits is left as it is.',
        ),
        'dry_run?': type('boolean').describe('Only compute the changes, without applying them.'),
      }),
    )
    .output(
      type({
        changes: type(type({ key: 'string', before: 'unknown', after: 'unknown' })).array(),
        applied: 'boolean',
        'warnings?': 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetCopilotSettingsState: t.procedure
    .input(type({ workspace: 'string' }))
    .output(
      type({
        has_instance_ai_config: 'boolean',
        uses_instance_ai_config: 'boolean',
        'instance_ai_summary?': InstanceAISummarySchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetCopilotInfo: t.procedure
    .input(type({ workspace: 'string' }))
    .output(AIConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditErrorHandler: t.procedure
    .input(type({ workspace: 'string', body: EditErrorHandlerSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditVariableExpirationHandler: t.procedure
    .input(
      type({
        workspace: 'string',
        'path?': type('string | null').describe(
          'Path to the variable expiration handler script or flow',
        ),
        'extra_args?': ScriptArgsSchema,
        'muted_on_user_path?': type('boolean').describe(
          'Do not run the handler for variables on a personal (u/) path',
        ),
        'notify_before_secs?': type('number.integer >= 0').describe(
          "How long before a variable's value expires the handler runs. 1 day when omitted.",
        ),
        'remind_every_secs?': type('number.integer >= 0').describe(
          'Run the handler again at this interval until the value expires. No reminders when omitted or 0.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditSuccessHandler: t.procedure
    .input(type({ workspace: 'string', body: EditSuccessHandlerSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditLargeFileStorageConfig: t.procedure
    .input(type({ workspace: 'string', 'large_file_storage?': LargeFileStorageSchema }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditDbtWarehouses: t.procedure
    .input(type({ workspace: 'string', 'dbt_warehouses?': DbtWarehousesSchema }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDbtRunProgress: t.procedure
    .input(
      type({
        workspace: 'string',
        body: type(
          type({
            asset_path: 'string',
            status: 'string',
            'row_count?': 'number.integer',
            'error?': 'string',
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceDbtWarehouseName: t.procedure
    .input(type({ workspace: 'string', name: 'string' }))
    .output(DbtWarehouseConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceDbtWarehouseExistsName: t.procedure
    .input(type({ workspace: 'string', name: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesListDucklakes: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceDataMetricsList: t.procedure
    .input(
      type({
        workspace: 'string',
        'table?': 'string',
        'path_prefix?': 'string',
        'per_page?': 'number.integer',
        'cursor_table?': 'string',
        'cursor_kind?': 'string',
        'cursor_name?': 'string',
        'cursor_script?': 'string',
      }),
    )
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesListDatatables: t.procedure
    .input(type({ workspace: 'string' }))
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesDatatablePermissionsDatatableName: t.procedure
    .input(type({ workspace: 'string', datatable_name: 'string' }))
    .output(DatatablePermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesDatatablePermissionsDatatableName: t.procedure
    .input(
      type({
        workspace: 'string',
        datatable_name: 'string',
        permissioned: 'boolean',
        'default_role?': type('string').describe(
          "The id of one of `roles`, `admin` (the default), or `$none` for no default role: a connection that names no role then holds its viewer's roles only.",
        ),
        'roles?': type(DatatableRoleTenantsSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesDatatableAclDatatableName: t.procedure
    .input(
      type({
        workspace: 'string',
        datatable_name: 'string',
        kind: "'database' | 'schema' | 'table'",
        'schema?': 'string',
        'table?': 'string',
      }),
    )
    .output(DatatableAclInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesDatatableAclDatatableNamePlan: t.procedure
    .input(
      type({
        workspace: 'string',
        datatable_name: 'string',
        target: AclTargetSchema,
        change: AclChangeSchema,
        'statements?': type('string[]').describe(
          'The statements the plan showed. Required to apply, which plans again and refuses if the result differs.',
        ),
      }),
    )
    .output(AclPlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesDatatableAclDatatableNameApply: t.procedure
    .input(
      type({
        workspace: 'string',
        datatable_name: 'string',
        target: AclTargetSchema,
        change: AclChangeSchema,
        'statements?': type('string[]').describe(
          'The statements the plan showed. Required to apply, which plans again and refuses if the result differs.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesDatatableUsableRolesDatatableName: t.procedure
    .input(type({ workspace: 'string', datatable_name: 'string' }))
    .output(type({ permissioned: 'boolean', roles: 'string[]', default_role: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesListDatatableSchemas: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type(DataTableSchemaSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesTestDatatableConnectionDatatableName: t.procedure
    .input(type({ workspace: 'string', datatable_name: 'string' }))
    .output(
      type({
        user: 'string',
        schema: 'string | null',
        can_create_table: 'boolean',
        can_create_schema: 'boolean',
        migrations_table_exists: 'boolean',
        suggested_grants: 'string[]',
        'suggested_search_path?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesListDatatableTables: t.procedure
    .input(
      type({
        workspace: 'string',
        'datatable_name?': 'string',
        'role_for?': 'string',
        'role?': 'string',
      }),
    )
    .output(type(DataTableTablesSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetDatatableTableSchema: t.procedure
    .input(
      type({
        workspace: 'string',
        datatable_name: 'string',
        schema_name: 'string',
        table_name: 'string',
        'role?': 'string',
      }),
    )
    .output(DataTableTableSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditDucklakeConfig: t.procedure
    .input(type({ workspace: 'string', settings: DucklakeSettingsSchema }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditDatatableConfig: t.procedure
    .input(
      type({
        workspace: 'string',
        settings: DataTableSettingsSchema,
        'renames?': type(type({ from: 'string', to: 'string' }))
          .array()
          .describe('data tables renamed in this save, so their migrations cascade'),
        'deleted_datatables?': type('string[]').describe(
          'data tables removed in this save, so their migrations are deleted',
        ),
      }),
    )
    .output(
      type({
        'stranded_references?': type(type({ workspace_id: 'string', datatable: 'string' }))
          .array()
          .describe(
            'Data tables in other workspaces that were governed by one this save deleted and no longer resolve.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesRunDatatableMigrationsDatatableName: t.procedure
    .input(
      type({
        workspace: 'string',
        datatable_name: 'string',
        'up_to?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'only?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'schema?': 'string',
      }),
    )
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesRollbackDatatableMigrationsDatatableName: t.procedure
    .input(
      type({
        workspace: 'string',
        datatable_name: 'string',
        'only?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesListDatatableMigrations: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type(DatatableMigrationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesDatatableMigrationsStatusDatatableName: t.procedure
    .input(type({ workspace: 'string', datatable_name: 'string' }))
    .output(
      type({
        enabled: 'boolean',
        migrations: type(DatatableMigrationWithStatusSchema).array(),
        'error?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEnableDatatableMigrationsDatatableName: t.procedure
    .input(type({ workspace: 'string', datatable_name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesDisableDatatableMigrationsDatatableName: t.procedure
    .input(type({ workspace: 'string', datatable_name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesCreateDatatableMigrationDatatableName: t.procedure
    .input(
      type({
        workspace: 'string',
        datatable_name: 'string',
        name: 'string',
        code_up: 'string',
        'code_down?': 'string',
      }),
    )
    .output(DatatableMigrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceWorkspacesDeleteDatatableMigrationDatatableNameTimestamp: t.procedure
    .input(
      type({
        workspace: 'string',
        datatable_name: 'string',
        timestamp: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesUpsertDatatableMigrationDatatableName: t.procedure
    .input(
      type({
        workspace: 'string',
        datatable_name: 'string',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesGenerateInitialDatatableMigrationDatatableName: t.procedure
    .input(type({ workspace: 'string', datatable_name: 'string' }))
    .output(DatatableMigrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesCreatePgDatabase: t.procedure
    .input(
      type({
        workspace: 'string',
        source: type('string').describe(
          "Datatable source to determine connection info: 'datatable://name' or '$res:path'",
        ),
        target_dbname: type('string').describe('Name for the new database'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesDropForkedDatatableDatabases: t.procedure
    .input(type({ workspace: 'string', datatable_names: 'string[]' }))
    .output(type('string[]'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesDropForkedDucklakeNamespaces: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type('string[]'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesImportPgDatabase: t.procedure
    .input(
      type({
        workspace: 'string',
        source: type('string').describe("Source database: 'datatable://name' or '$res:path'"),
        target: type('string').describe("Target database: 'datatable://name' or '$res:path'"),
        'target_dbname_override?': type('string').describe('Override the target database name'),
        fork_behavior: "'schema_only' | 'schema_and_data' | 'keep_original'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesExportPgSchema: t.procedure
    .input(
      type({
        workspace: 'string',
        source: type('string').describe("Source database: 'datatable://name' or '$res:path'"),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesGetDatatableFullSchema: t.procedure
    .input(
      type({
        workspace: 'string',
        source: type('string').describe("Source datatable, e.g. 'datatable://main'"),
      }),
    )
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGitSyncEnabled: t.procedure
    .input(type({ workspace: 'string' }))
    .output(
      type({
        'enabled?': 'boolean',
        'reason?': 'string | null',
        'max_repos?': 'number.integer | null',
        'user_count?': 'number.integer | null',
        'max_users?': 'number.integer | null',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGitSyncDeployMode: t.procedure
    .input(type({ workspace: 'string', 'branch?': 'string' }))
    .output(
      type({
        configured: type('boolean').describe('At least one git-sync repository is configured.'),
        deploy_on_push: type('boolean').describe(
          'True means a `git push` is confirmed to deploy via auto-pull: exactly one licensed, deliverable repository tracks the branch. False is *not confirmed* rather than a definite no — it also covers unlicensed, ambiguous (several repos track it), and conservative false-negatives; determine the deploy path another way (CI `git push`, or `wmill sync push`).',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditGitSyncConfig: t.procedure
    .input(type({ workspace: 'string', 'git_sync_settings?': WorkspaceGitSyncSettingsSchema }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditGitSyncRepository: t.procedure
    .input(
      type({
        workspace: 'string',
        git_repo_resource_path: type('string').describe(
          'The resource path of the git repository to update',
        ),
        repository: GitRepositorySettingsSchema,
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceWorkspacesDeleteGitSyncRepository: t.procedure
    .input(
      type({
        workspace: 'string',
        git_repo_resource_path: type('string').describe(
          'The resource path of the git repository to delete',
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditDeployUiConfig: t.procedure
    .input(type({ workspace: 'string', 'deploy_ui_settings?': WorkspaceDeployUISettingsSchema }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditDefaultApp: t.procedure
    .input(type({ workspace: 'string', 'default_app_path?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditAddAdminsAndDevelopersToForks: t.procedure
    .input(type({ workspace: 'string', add_admins_and_developers_to_forks: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditGuestJwtKey: t.procedure
    .input(
      type({
        workspace: 'string',
        'public_key?': type('string').describe('A PEM public key (RS or ES family).'),
        'jwks_url?': type('string').describe('A JWKS URL whose keys are fetched and refreshed.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGuestUsage: t.procedure
    .input(type({ workspace: 'string' }))
    .output(GuestUsageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesDefaultScripts: t.procedure
    .input(type({ workspace: 'string' }))
    .output(WorkspaceDefaultScriptsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesDefaultScripts: t.procedure
    .input(
      type({
        workspace: 'string',
        'order?': 'string[]',
        'hidden?': 'string[]',
        'default_script_content?': type({ '[string]': 'string' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesSetEnvironmentVariable: t.procedure
    .input(
      type({
        workspace: 'string',
        name: type('string').describe(
          'Environment variable name. New names must be a plain JS identifier (matching ^[A-Za-z_$][A-Za-z0-9_$]*$) since the name is spliced into the NativeTS/Bun worker prologue; otherwise the request is rejected with 400. Existing names can still be updated regardless of shape.',
        ),
        'value?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesEncryptionKey: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type({ key: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEncryptionKey: t.procedure
    .input(type({ workspace: 'string', new_key: 'string', 'skip_reencrypt?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesDefaultApp: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type({ 'default_app_path?': 'string', 'default_app_raw?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesUsage: t.procedure.input(type({ workspace: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWWorkspaceWorkspacesUsedTriggers: t.procedure
    .input(type({ workspace: 'string' }))
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceUsersList: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceUsersListAddable: t.procedure
    .input(type({ workspace: 'string', 'search?': 'string', 'per_page?': 'number.integer' }))
    .output(type(type({ email: 'string', 'username?': 'string' })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceUsersListUsage: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type(UserUsageSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceUsersListUsernames: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceUsersUsernameToEmailUsername: t.procedure
    .input(type({ workspace: 'string', username: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOidcTokenAudience: t.procedure
    .input(type({ workspace: 'string', audience: 'string', 'expires_in?': 'number' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceVariablesCreate: t.procedure
    .input(
      type({
        workspace: 'string',
        'already_encrypted?': 'boolean',
        path: type('string').describe('The path to the variable'),
        value: type('string').describe(
          "The value of the variable. For a secret, `$external:vault://<path>#<key>` stores a reference to an existing secret in the instance's external HashiCorp Vault (path as `vault kv get` takes it) instead of a value; without `#<key>` it reads the whole secret as a JSON object of its fields. It is resolved on each read, only under the path prefixes a superadmin allowed for the workspace, and is returned as-is when the secret is not decrypted.\n",
        ),
        is_secret: type('boolean').describe('Whether the variable is a secret'),
        description: type('string').describe('The description of the variable'),
        'account?': type('number.integer').describe(
          'Ignored. A variable is linked to an OAuth account only when `createAccount` creates both.',
        ),
        'is_oauth?': type('boolean').describe('Whether the variable is an OAuth variable'),
        'expires_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          "When to garbage-collect the variable. Used for ephemeral secrets; the variable is deleted once this is reached. Not the value's expiry — see value_valid_until.\n",
        ),
        'value_valid_until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          "When the value stored in this variable stops working. Triggers the workspace's variable expiration handler ahead of it, by the handler's `notify_before_secs` (1 day by default); never causes the variable to be deleted.\n",
        ),
        'labels?': 'string[]',
        'ws_specific?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceVariablesEncrypt: t.procedure
    .input(type({ workspace: 'string', body: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceVariablesExternalSecretPrefixes: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceVariablesDeletePath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceVariablesDeleteBulk: t.procedure
    .input(type({ workspace: 'string', paths: 'string[]' }))
    .output(type('string[]'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceVariablesUpdatePath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        'already_encrypted?': 'boolean',
        'value?': type('string').describe(
          'The new value of the variable. Accepts an `$external:vault://<path>[#<key>]` reference for a secret, as in CreateVariable.',
        ),
        'is_secret?': type('boolean').describe('Whether the variable is a secret'),
        'description?': type('string').describe('The new description of the variable'),
        'value_valid_until?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            "When the value stored in this variable stops working. Omit to leave it unchanged; send null to clear it. Changing it re-arms the workspace's variable expiration handler.\n",
          ),
        'unlink_account?': type('boolean').describe(
          'Detach the OAuth account the variable refreshes through, deleting it when no other variable uses it.',
        ),
        'labels?': 'string[]',
        'ws_specific?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceVariablesGetPath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        'decrypt_secret?': 'boolean',
        'include_encrypted?': 'boolean',
        'get_draft?': 'boolean',
      }),
    )
    .output(type(ListableVariableSchema).and(UserDraftOverlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceVariablesGetValuePath: t.procedure
    .input(type({ workspace: 'string', path: 'string', 'allow_cache?': 'boolean' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceVariablesExistsPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceVariablesList: t.procedure
    .input(
      type({
        workspace: 'string',
        'path_start?': 'string',
        'path?': 'string',
        'description?': 'string',
        'value?': 'string',
        'broad_filter?': 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'label?': 'string',
        'include_draft_only?': 'boolean',
      }),
    )
    .output(type(ListableVariableSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceVariablesListContextual: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type(ContextualVariableSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetSecondaryStorageNames: t.procedure
    .input(type({ workspace: 'string', 'include_default?': 'boolean' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesCriticalAlerts: t.procedure
    .input(
      type({
        workspace: 'string',
        'page?': type('number.integer').describe(
          'The page number to retrieve (minimum value is 1)',
        ),
        'page_size?': type('number.integer <= 100').describe(
          'Number of alerts per page (maximum is 100)',
        ),
        'acknowledged?': type('boolean | null').describe(
          'Filter by acknowledgment status; true for acknowledged, false for unacknowledged, and omit for all alerts',
        ),
      }),
    )
    .output(
      type({
        'alerts?': type(CriticalAlertSchema).array(),
        'total_rows?': type('number.integer').describe('Total number of rows matching the query.'),
        'total_pages?': type('number.integer').describe(
          'Total number of pages based on the page size.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesCriticalAlertsIdAcknowledge: t.procedure
    .input(type({ workspace: 'string', id: 'number.integer' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesCriticalAlertsAcknowledgeAll: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesCriticalAlertsMute: t.procedure
    .input(
      type({
        workspace: 'string',
        'mute_critical_alerts?': type('boolean').describe(
          'Whether critical alerts should be muted.',
        ),
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesProtectionRules: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type(ProtectionRulesetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesProtectionRules: t.procedure
    .input(
      type({
        workspace: 'string',
        name: type('string').describe('Unique name for the protection rule'),
        rules: ProtectionRulesSchema,
        bypass_groups: RuleBypasserGroupsSchema,
        bypass_users: RuleBypasserUsersSchema,
        'fork_role_mapping?': ForkRoleMappingSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesPasswordLoginMembers: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type(type({ username: 'string', email: 'string', groups: 'string[]' })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesProtectionRulesRuleName: t.procedure
    .input(
      type({
        workspace: 'string',
        rule_name: 'string',
        'name?': type('string').describe(
          'New name for the rule. Omit, or pass the current name, to leave it unchanged. The reserved `dev_workspace_lock` rule cannot be renamed, nor can another rule be renamed onto it.',
        ),
        rules: ProtectionRulesSchema,
        bypass_groups: RuleBypasserGroupsSchema,
        bypass_users: RuleBypasserUsersSchema,
        'fork_role_mapping?': ForkRoleMappingSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceWorkspacesProtectionRulesRuleName: t.procedure
    .input(type({ workspace: 'string', rule_name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceDeploymentRequestEligibleDeployers: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type(DeploymentRequestEligibleDeployerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceDeploymentRequestOpen: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type(DeploymentRequestSchema).or('null'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDeploymentRequest: t.procedure
    .input(
      type({
        workspace: 'string',
        assignees: type('string[]').describe(
          'Usernames in the parent workspace. Must be admin or wm_deployers.',
        ),
      }),
    )
    .output(DeploymentRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDeploymentRequestIdCancel: t.procedure
    .input(
      type({
        workspace: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDeploymentRequestIdCloseMerged: t.procedure
    .input(
      type({
        workspace: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDeploymentRequestIdComment: t.procedure
    .input(
      type({
        workspace: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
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
    )
    .output(DeploymentRequestCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesLogFeatureUsage: t.procedure
    .input(
      type({
        workspace: 'string',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesCloudQuotas: t.procedure
    .input(type({ workspace: 'string' }))
    .output(
      type({
        scripts: QuotaInfoSchema,
        flows: QuotaInfoSchema,
        apps: QuotaInfoSchema,
        variables: QuotaInfoSchema,
        resources: QuotaInfoSchema,
        forks: QuotaInfoSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesPruneVersions: t.procedure
    .input(
      type({ workspace: 'string', resource_type: "'scripts' | 'flows' | 'apps' | 'resources'" }),
    )
    .output(type({ pruned: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesListWsSpecific: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type(type({ item_kind: 'string', path: 'string' })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesListWsSpecificVersions: t.procedure
    .input(type({ workspace: 'string', kind: "'resource' | 'variable'", path: 'string' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesSetWsSpecific: t.procedure
    .input(
      type({
        workspace: 'string',
        item_kind: "'resource' | 'variable'",
        path: 'string',
        value: 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesPublicAppRateLimit: t.procedure
    .input(
      type({
        workspace: 'string',
        'public_app_execution_limit_per_minute?': type('number.integer').describe(
          'Rate limit for public app executions per minute per server. NULL or 0 to disable.',
        ),
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOauthConnectSlackCallback: t.procedure
    .input(type({ workspace: 'string', code: 'string', state: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOauthCreateAccount: t.procedure
    .input(
      type({
        workspace: 'string',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOauthConnectClientCredentialsClient: t.procedure
    .input(
      type({
        workspace: 'string',
        client: 'string',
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
    )
    .output(TokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOauthRefreshTokenId: t.procedure
    .input(type({ workspace: 'string', id: 'number.integer', path: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOauthDisconnectId: t.procedure
    .input(type({ workspace: 'string', id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOauthDisconnectSlack: t.procedure
    .input(type({ workspace: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOauthDisconnectTeams: t.procedure
    .input(type({ workspace: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceResourcesCreate: t.procedure
    .input(
      type({
        workspace: 'string',
        'update_if_exists?': 'boolean',
        'skip_ci_tests?': 'boolean',
        path: type('string').describe('The path to the resource'),
        value: 'unknown',
        'description?': type('string').describe('The description of the resource'),
        resource_type: type('string').describe('The resource_type associated with the resource'),
        'labels?': 'string[]',
        'ws_specific?': 'boolean',
        'preserve_on_behalf_of?': type('boolean').describe(
          "ai_agent only. Keep the identity `value.on_behalf_of` names (`u/<username>`, `g/<group>`) rather than the caller's own. Honoured for admins and members of wm_deployers; otherwise every write of an agent sets it to the caller.",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceResourcesDeletePath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceResourcesDeleteBulk: t.procedure
    .input(type({ workspace: 'string', paths: 'string[]' }))
    .output(type('string[]'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceResourcesUpdatePath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        'skip_ci_tests?': 'boolean',
        'description?': type('string').describe('The new description of the resource'),
        'value?': 'unknown',
        'resource_type?': type('string').describe(
          'The new resource_type to be associated with the resource',
        ),
        'labels?': 'string[]',
        'ws_specific?': 'boolean',
        'preserve_on_behalf_of?': type('boolean').describe(
          "ai_agent only. Keep the identity `value.on_behalf_of` names (`u/<username>`, `g/<group>`) rather than the caller's own. Honoured for admins and members of wm_deployers; otherwise every write of an agent sets it to the caller.",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceResourcesUpdateValuePath: t.procedure
    .input(type({ workspace: 'string', path: 'string', 'value?': 'unknown' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesHistoryPPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(type({ versions: type(ResourceVersionSchema).array(), versioned: 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceResourcesHistoryPPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesHistoryVId: t.procedure
    .input(
      type({
        workspace: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type(ResourceVersionSchema).and(
        type({ 'value?': 'unknown', missing_references: 'string[]' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceResourcesHistoryRestoreVId: t.procedure
    .input(
      type({
        workspace: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesGetPath: t.procedure
    .input(type({ workspace: 'string', path: 'string', 'get_draft?': 'boolean' }))
    .output(type(ListableResourceSchema).and(UserDraftOverlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesGetValueInterpolatedPath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        'job_id?': 'string.uuid',
        'allow_cache?': 'boolean',
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesGetValuePath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesGitCommitHashPath: t.procedure
    .input(type({ workspace: 'string', path: 'string', 'git_ssh_identity?': 'string' }))
    .output(type({ commit_hash: type('string').describe('Latest commit hash from git ls-remote') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesExistsPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesList: t.procedure
    .input(
      type({
        workspace: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'resource_type?': 'string',
        'resource_type_exclude?': 'string',
        'path_start?': 'string',
        'path?': 'string',
        'description?': 'string',
        'value?': 'string',
        'broad_filter?': 'string',
        'label?': 'string',
        'include_draft_only?': 'boolean',
        'starred_only?': 'boolean',
      }),
    )
    .output(type(ListableResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesListSearch: t.procedure
    .input(type({ workspace: 'string' }))
    .output(
      type(
        type({
          path: 'string',
          value: type('string').describe(
            'pretty-printed JSON rendering of the resource value, capped at 4000 characters — a search preview, not the value itself (use get_value for that)',
          ),
          truncated: type('boolean').describe('whether value was cut short by that cap'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceResourcesMcpToolsPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceResourcesMcpCallToolPath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        tool: 'string',
        'arguments?': type({}),
        'read_only?': type('boolean').describe(
          "set when the caller ran the tool without asking the user to\nconfirm it; the call is refused unless the server's live\nlisting marks the tool read-only\n",
        ),
      }),
    )
    .output(
      type({
        'content?': type(type({})).array(),
        'structuredContent?': type({}),
        'isError?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesListNamesName: t.procedure
    .input(type({ workspace: 'string', name: 'string' }))
    .output(type(type({ name: 'string', path: 'string' })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceResourcesTypeCreate: t.procedure
    .input(
      type({
        workspace: 'string',
        'workspace_id?': 'string',
        name: 'string',
        'schema?': 'unknown',
        'description?': 'string',
        'created_by?': 'string',
        'edited_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'format_extension?': 'string',
        'is_fileset?': 'boolean',
        'display_name?': type('string').describe(
          'The name the product goes by, e.g. "Google Sheets" for gsheets. Absent where nobody named the type.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesFileResourceTypeToFileExtMap: t.procedure
    .input(type({ workspace: 'string' }))
    .output(
      type({
        '[string]': type({ 'format_extension?': 'string | null', 'is_fileset?': 'boolean' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceResourcesTypeDeletePath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceResourcesTypeUpdatePath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        'schema?': 'unknown',
        'description?': 'string',
        'is_fileset?': 'boolean',
        'format_extension?': type('string | null').describe(
          'File extension for a type whose value is one file rather than a set of fields. Omit to leave it unchanged; send null to clear it.',
        ),
        'display_name?': type('string | null').describe(
          'The name the product goes by. Omit to leave it unchanged; send null to clear it.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesTypeGetPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(ResourceTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesTypeExistsPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesTypeList: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type(ResourceTypeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesTypeListnames: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesTypeResourceCounts: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type(type({ resource_type: 'string', count: 'number.integer' })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesTypeHubInfo: t.procedure
    .input(type({ workspace: 'string' }))
    .output(
      type(
        type({
          name: 'string',
          app: type('string').describe(
            'the integration the resource type belongs to, which is not always its own name',
          ),
          picks: 'number.integer',
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceResourcesTypeHubPickName: t.procedure
    .input(type({ workspace: 'string', name: 'string' }))
    .output(type({ success: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNpmProxyConfig: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type({ registry_configured: 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNpmProxyMetadataPackage: t.procedure
    .input(type({ workspace: 'string', package: 'string' }))
    .output(type({ 'tags?': type({ '[string]': 'string' }), 'versions?': 'string[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNpmProxyResolvePackage: t.procedure
    .input(type({ workspace: 'string', package: 'string', 'tag?': 'string' }))
    .output(type({ 'version?': 'string | null' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNpmProxyFiletreePackageVersion: t.procedure
    .input(type({ workspace: 'string', package: 'string', version: 'string' }))
    .output(type({ 'default?': 'string', 'files?': type(type({ 'name?': 'string' })).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNpmProxyFilePackageVersionFilepath: t.procedure
    .input(type({ workspace: 'string', package: 'string', version: 'string', filepath: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNpmProxyTarballPackageVersion: t.procedure
    .input(type({ workspace: 'string', package: 'string', version: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceEmbeddingsQueryResourceTypes: t.procedure
    .input(type({ workspace: 'string', text: 'string', 'limit?': 'number' }))
    .output(type(type({ name: 'string', score: 'number', 'schema?': 'unknown' })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsListSearch: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type(type({ path: 'string', content: 'string' })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsList: t.procedure
    .input(
      type({
        workspace: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'order_desc?': 'boolean',
        'created_by?': 'string',
        'path_start?': 'string',
        'path_exact?': 'string',
        'first_parent_hash?': 'string',
        'last_parent_hash?': 'string',
        'parent_hash?': 'string',
        'show_archived?': 'boolean',
        'include_without_main?': 'boolean',
        'include_draft_only?': 'boolean',
        'is_template?': 'boolean',
        'kinds?': 'string',
        'starred_only?': 'boolean',
        'with_deployment_msg?': 'boolean',
        'languages?': 'string',
        'without_description?': 'boolean',
        'dedicated_worker?': 'boolean',
        'label?': 'string',
      }),
    )
    .output(type(ListableScriptSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsListPaths: t.procedure.input(type({ workspace: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWWorkspaceDraftsList: t.procedure
    .input(
      type({ workspace: 'string', 'all_users?': 'boolean', 'compare_to_workspace?': 'string' }),
    )
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceDraftsGetKindPath: t.procedure
    .input(
      type({
        workspace: 'string',
        kind: UserDraftItemKindSchema,
        path: 'string',
        'username?': 'string',
      }),
    )
    .output(
      type({
        value: 'unknown',
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceDraftsGetOwnKindPath: t.procedure
    .input(type({ workspace: 'string', kind: UserDraftItemKindSchema, path: 'string' }))
    .output(
      type(
        type({
          value: 'unknown',
          created_at: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
      ).or('null'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDraftsUpdateKindPath: t.procedure
    .input(
      type({
        workspace: 'string',
        kind: UserDraftItemKindSchema,
        path: 'string',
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
    )
    .output(
      type({
        status: "'saved' | 'conflict'",
        current_timestamp: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'path?': type('string').describe(
          '`saved` only, upsert or delete: where the write landed. Differs from the URL path when the item had moved away from it; the editor follows it there. Absent when a delete found nothing to remove and the caller cannot read the path it moved to.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDraftsDeleteForUserKindPath: t.procedure
    .input(
      type({
        workspace: 'string',
        kind: UserDraftItemKindSchema,
        path: 'string',
        'username?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDraftsMoveKindPath: t.procedure
    .input(
      type({
        workspace: 'string',
        kind: "'script' | 'flow' | 'app' | 'raw_app'",
        path: 'string',
        new_path: 'string',
        'summary?': type('string').describe("Also restate the draft's summary."),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDraftsTransfer: t.procedure
    .input(
      type({
        workspace: 'string',
        'target_workspace?': 'string',
        items: type(DraftItemRefSchema).array(),
        'remove_from_source?': 'boolean',
        'replace_existing?': type('boolean').describe(
          "Overwrite the user's own drafts of `items` already in the target instead of returning them as conflicts.",
        ),
      }),
    )
    .output(
      type({
        copied: type(DraftItemRefSchema).array(),
        removed: type(DraftItemRefSchema).array(),
        conflicts: type(DraftItemRefSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDraftsMigrateLegacyKindPath: t.procedure
    .input(
      type({
        workspace: 'string',
        kind: UserDraftItemKindSchema,
        path: 'string',
        action: type("'delete' | 'assign_to_self'").describe(
          'delete the legacy draft, or take ownership of it.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsCreate: t.procedure
    .input(
      type({
        workspace: 'string',
        'skip_ci_tests?': 'boolean',
        path: 'string',
        'parent_hash?': type('string').describe(
          "The hash of the version this one supersedes: deploying with it archives that version and chains the new one onto its history, and a `path` differing from the superseded version's moves the script there.",
        ),
        'auto_parent?': type('boolean').describe(
          'When true, the backend resolves the parent to the current deployed head for this path within the transaction (ignoring parent_hash), instead of failing with a "lineage must be linear" error when the supplied parent_hash is stale.',
        ),
        summary: 'string',
        'description?': 'string',
        content: 'string',
        'schema?': type({}).describe(
          "JSON Schema of the arguments of `main`, which is what a run form and an MCP tool offer. Omitted (or `{}`), it is inferred from `content` for TypeScript, Python, Go, Bash, PowerShell, SQL, GraphQL and Ansible scripts. For other languages, or code that does not parse, a new script gets none. A new version of an existing script also keeps what the previous version's schema says about each argument, or that whole schema when nothing can be inferred. A dbt script always takes its schema from its descriptor, whatever is sent.",
        ),
        'is_template?': 'boolean',
        'lock?': 'string',
        language: ScriptLangSchema,
        'kind?': "'script' | 'failure' | 'trigger' | 'command' | 'approval' | 'preprocessor'",
        'tag?': 'string',
        'envs?': 'string[]',
        'concurrent_limit?': 'number.integer',
        'concurrency_time_window_s?': 'number.integer',
        'on_concurrency_limit?': type("'queue' | 'fail'").describe(
          'What a run does when its concurrency limit is reached when a worker picks it up. `queue` (default) re-queues it to a later slot, `fail` ends it immediately as failed.',
        ),
        'cache_ttl?': 'number',
        'cache_ignore_s3_path?': 'boolean',
        'dedicated_worker?': 'boolean',
        'ws_error_handler_muted?': 'boolean',
        'priority?': 'number.integer',
        'restart_unless_cancelled?': 'boolean',
        'timeout?': 'number.integer',
        'delete_after_secs?': type('number.integer').describe(
          "If set, delete the job's args, result and logs after this many seconds following job completion",
        ),
        'deployment_message?': 'string',
        'concurrency_key?': 'string',
        'debounce_key?': 'string',
        'debounce_delay_s?': 'number.integer',
        'debounce_args_to_accumulate?': 'string[]',
        'max_total_debouncing_time?': 'number.integer',
        'max_total_debounces_amount?': 'number.integer',
        'visible_to_runner_only?': 'boolean',
        'auto_kind?': 'string',
        'codebase?': 'string',
        'has_preprocessor?': 'boolean',
        'on_behalf_of_email?': 'string',
        'on_behalf_of?': type('string').describe(
          'Authorization identity to run as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. Supply this or on_behalf_of_email; when only the address is given it is resolved to the account it names, and an address naming nobody is rejected. A pair that disagrees is rejected.',
        ),
        'preserve_on_behalf_of?': type('boolean').describe(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of_email / on_behalf_of pair instead of overwriting it with the caller's own identity.",
        ),
        'assets?': type(
          type({
            path: 'string',
            kind: AssetKindSchema,
            'access_type?': "'r' | 'w' | 'rw'",
            'alt_access_type?': "'r' | 'w' | 'rw'",
          }),
        ).array(),
        'modules?': type(type({ '[string]': ScriptModuleSchema }))
          .or('null')
          .describe('Additional script modules keyed by relative file path'),
        'labels?': 'string[]',
        'job_token_scopes?': type('string[] | null').describe(
          'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job. Omitting the field keeps the deployed value; null clears it.',
        ),
        'skip_draft_deletion?': type('boolean').describe(
          'When true (set by the CLI / git sync), deploying this script does not delete an existing user draft at the same path.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsUpdatePath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        'skip_ci_tests?': 'boolean',
        'parent_hash?': type('string').describe(
          "The hash of the version this one supersedes: deploying with it archives that version and chains the new one onto its history, and a `path` differing from the superseded version's moves the script there.",
        ),
        'auto_parent?': type('boolean').describe(
          'When true, the backend resolves the parent to the current deployed head for this path within the transaction (ignoring parent_hash), instead of failing with a "lineage must be linear" error when the supplied parent_hash is stale.',
        ),
        summary: 'string',
        'description?': 'string',
        content: 'string',
        'schema?': type({}).describe(
          "JSON Schema of the arguments of `main`, which is what a run form and an MCP tool offer. Omitted (or `{}`), it is inferred from `content` for TypeScript, Python, Go, Bash, PowerShell, SQL, GraphQL and Ansible scripts. For other languages, or code that does not parse, a new script gets none. A new version of an existing script also keeps what the previous version's schema says about each argument, or that whole schema when nothing can be inferred. A dbt script always takes its schema from its descriptor, whatever is sent.",
        ),
        'is_template?': 'boolean',
        'lock?': 'string',
        language: ScriptLangSchema,
        'kind?': "'script' | 'failure' | 'trigger' | 'command' | 'approval' | 'preprocessor'",
        'tag?': 'string',
        'envs?': 'string[]',
        'concurrent_limit?': 'number.integer',
        'concurrency_time_window_s?': 'number.integer',
        'on_concurrency_limit?': type("'queue' | 'fail'").describe(
          'What a run does when its concurrency limit is reached when a worker picks it up. `queue` (default) re-queues it to a later slot, `fail` ends it immediately as failed.',
        ),
        'cache_ttl?': 'number',
        'cache_ignore_s3_path?': 'boolean',
        'dedicated_worker?': 'boolean',
        'ws_error_handler_muted?': 'boolean',
        'priority?': 'number.integer',
        'restart_unless_cancelled?': 'boolean',
        'timeout?': 'number.integer',
        'delete_after_secs?': type('number.integer').describe(
          "If set, delete the job's args, result and logs after this many seconds following job completion",
        ),
        'deployment_message?': 'string',
        'concurrency_key?': 'string',
        'debounce_key?': 'string',
        'debounce_delay_s?': 'number.integer',
        'debounce_args_to_accumulate?': 'string[]',
        'max_total_debouncing_time?': 'number.integer',
        'max_total_debounces_amount?': 'number.integer',
        'visible_to_runner_only?': 'boolean',
        'auto_kind?': 'string',
        'codebase?': 'string',
        'has_preprocessor?': 'boolean',
        'on_behalf_of_email?': 'string',
        'on_behalf_of?': type('string').describe(
          'Authorization identity to run as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. Supply this or on_behalf_of_email; when only the address is given it is resolved to the account it names, and an address naming nobody is rejected. A pair that disagrees is rejected.',
        ),
        'preserve_on_behalf_of?': type('boolean').describe(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of_email / on_behalf_of pair instead of overwriting it with the caller's own identity.",
        ),
        'assets?': type(
          type({
            path: 'string',
            kind: AssetKindSchema,
            'access_type?': "'r' | 'w' | 'rw'",
            'alt_access_type?': "'r' | 'w' | 'rw'",
          }),
        ).array(),
        'modules?': type(type({ '[string]': ScriptModuleSchema }))
          .or('null')
          .describe('Additional script modules keyed by relative file path'),
        'labels?': 'string[]',
        'job_token_scopes?': type('string[] | null').describe(
          'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job. Omitting the field keeps the deployed value; null clears it.',
        ),
        'skip_draft_deletion?': type('boolean').describe(
          'When true (set by the CLI / git sync), deploying this script does not delete an existing user draft at the same path.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsToggleWorkspaceErrorHandlerPPath: t.procedure
    .input(type({ workspace: 'string', path: 'string', 'muted?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkersCustomTags: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspaceDependenciesCreate: t.procedure
    .input(
      type({
        workspace: 'string',
        workspace_id: type('string').describe('must equal the workspace in the request path'),
        language: ScriptLangSchema,
        'name?': 'string',
        'description?': 'string',
        content: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspaceDependenciesArchiveLanguage: t.procedure
    .input(type({ workspace: 'string', language: ScriptLangSchema, 'name?': 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspaceDependenciesDeleteLanguage: t.procedure
    .input(type({ workspace: 'string', language: ScriptLangSchema, 'name?': 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspaceDependenciesList: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type(WorkspaceDependenciesSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspaceDependenciesGetLatestLanguage: t.procedure
    .input(type({ workspace: 'string', language: ScriptLangSchema, 'name?': 'string' }))
    .output(WorkspaceDependenciesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsArchivePPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsArchiveHHash: t.procedure
    .input(type({ workspace: 'string', hash: 'string' }))
    .output(ScriptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsDeleteHHash: t.procedure
    .input(type({ workspace: 'string', hash: 'string' }))
    .output(ScriptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsDeletePPath: t.procedure
    .input(type({ workspace: 'string', path: 'string', 'keep_captures?': 'boolean' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceScriptsDeleteBulk: t.procedure
    .input(type({ workspace: 'string', paths: 'string[]' }))
    .output(type('string[]'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsGetPPath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        'with_starred_info?': 'boolean',
        'get_draft?': 'boolean',
      }),
    )
    .output(type(ScriptSchema).and(UserDraftOverlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsGetTriggersCountPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(TriggersCountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsListTokensPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(type(TruncatedTokenSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsHistoryPPath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
      }),
    )
    .output(type(ScriptHistorySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsListPathsFromWorkspaceRunnablePath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsGetLatestVersionPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(ScriptHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsHistoryUpdateHHashPPath: t.procedure
    .input(
      type({ workspace: 'string', hash: 'string', path: 'string', 'deployment_msg?': 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsListDedicatedWithDeps: t.procedure
    .input(type({ workspace: 'string' }))
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsRawPPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsExistsPPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsGetHHash: t.procedure
    .input(
      type({
        workspace: 'string',
        hash: 'string',
        'with_starred_info?': 'boolean',
        'authed?': 'boolean',
      }),
    )
    .output(ScriptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsRawHPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsDeploymentStatusHHash: t.procedure
    .input(type({ workspace: 'string', hash: 'string' }))
    .output(type({ 'lock?': 'string', 'lock_error_logs?': 'string', 'job_id?': 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsCiTestResultsKindPath: t.procedure
    .input(type({ workspace: 'string', kind: "'script' | 'flow' | 'resource'", path: 'string' }))
    .output(type(CiTestResultSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsCiTestResultsBatch: t.procedure
    .input(
      type({
        workspace: 'string',
        items: type(type({ path: 'string', kind: "'script' | 'flow' | 'resource'" })).array(),
      }),
    )
    .output(type({ '[string]': type(CiTestResultSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsTriggerCiTestsBatch: t.procedure
    .input(
      type({
        workspace: 'string',
        items: type(type({ path: 'string', kind: "'script' | 'flow' | 'resource'" })).array(),
        'ignore_pending?': 'boolean',
      }),
    )
    .output(type({ pending: 'string[]', job_ids: 'string.uuid[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsCheckSchemaContracts: t.procedure
    .input(
      type({
        workspace: 'string',
        language: ScriptLangSchema,
        content: 'string',
        'path?': type('string').describe(
          "The script's path. A `// materialize` that names no table writes the\ntable named after the script, so without it such a target is not checked.\n",
        ),
      }),
    )
    .output(type({ warnings: type(ContractWarningSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsRawTempStore: t.procedure
    .input(type({ workspace: 'string', body: 'string' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsRawTempDiff: t.procedure
    .input(
      type({
        workspace: 'string',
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
    )
    .output(type('string[]'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsListSelectedJobGroups: t.procedure
    .input(type({ workspace: 'string', body: 'string.uuid[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunPPath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        'scheduled_for?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'scheduled_in_secs?': 'number.integer',
        'skip_preprocessor?': 'boolean',
        'parent_job?': 'string.uuid',
        'tag?': 'string',
        'cache_ttl?': 'string',
        'job_id?': 'string.uuid',
        'retry?': 'string',
        'invisible_to_owner?': 'boolean',
        body: ScriptArgsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsRunWaitResultPPath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        'parent_job?': 'string.uuid',
        'tag?': 'string',
        'cache_ttl?': 'string',
        'job_id?': 'string.uuid',
        'include_header?': 'string',
        'queue_limit?': 'string',
        'payload?': 'string',
        'skip_preprocessor?': 'boolean',
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunWaitResultPPath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        'parent_job?': 'string.uuid',
        'tag?': 'string',
        'cache_ttl?': 'string',
        'job_id?': 'string.uuid',
        'include_header?': 'string',
        'queue_limit?': 'string',
        'skip_preprocessor?': 'boolean',
        body: ScriptArgsSchema,
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunWaitResultFPath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        'include_header?': 'string',
        'queue_limit?': 'string',
        'job_id?': 'string.uuid',
        'skip_preprocessor?': 'boolean',
        'memory_id?': 'string',
        'take_over?': 'boolean',
        body: ScriptArgsSchema,
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsRunWaitResultFvVersion: t.procedure
    .input(
      type({
        workspace: 'string',
        version: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_header?': 'string',
        'queue_limit?': 'string',
        'payload?': 'string',
        'job_id?': 'string.uuid',
        'skip_preprocessor?': 'boolean',
        'memory_id?': 'string',
        'take_over?': 'boolean',
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunWaitResultFvVersion: t.procedure
    .input(
      type({
        workspace: 'string',
        version: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_header?': 'string',
        'queue_limit?': 'string',
        'job_id?': 'string.uuid',
        'skip_preprocessor?': 'boolean',
        'memory_id?': 'string',
        'take_over?': 'boolean',
        body: ScriptArgsSchema,
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsRunAndStreamFPath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        'include_header?': 'string',
        'queue_limit?': 'string',
        'payload?': 'string',
        'job_id?': 'string.uuid',
        'skip_preprocessor?': 'boolean',
        'memory_id?': 'string',
        'take_over?': 'boolean',
        'poll_delay_ms?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunAndStreamFPath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        'include_header?': 'string',
        'queue_limit?': 'string',
        'job_id?': 'string.uuid',
        'skip_preprocessor?': 'boolean',
        'memory_id?': 'string',
        'take_over?': 'boolean',
        'poll_delay_ms?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        body: ScriptArgsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsRunAndStreamFvVersion: t.procedure
    .input(
      type({
        workspace: 'string',
        version: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_header?': 'string',
        'queue_limit?': 'string',
        'payload?': 'string',
        'job_id?': 'string.uuid',
        'skip_preprocessor?': 'boolean',
        'memory_id?': 'string',
        'take_over?': 'boolean',
        'poll_delay_ms?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunAndStreamFvVersion: t.procedure
    .input(
      type({
        workspace: 'string',
        version: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'include_header?': 'string',
        'queue_limit?': 'string',
        'job_id?': 'string.uuid',
        'skip_preprocessor?': 'boolean',
        'memory_id?': 'string',
        'take_over?': 'boolean',
        'poll_delay_ms?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        body: ScriptArgsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsRunAndStreamPPath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        'parent_job?': 'string.uuid',
        'tag?': 'string',
        'cache_ttl?': 'string',
        'job_id?': 'string.uuid',
        'include_header?': 'string',
        'queue_limit?': 'string',
        'payload?': 'string',
        'skip_preprocessor?': 'boolean',
        'poll_delay_ms?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunAndStreamPPath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        'parent_job?': 'string.uuid',
        'tag?': 'string',
        'cache_ttl?': 'string',
        'job_id?': 'string.uuid',
        'include_header?': 'string',
        'queue_limit?': 'string',
        'skip_preprocessor?': 'boolean',
        'poll_delay_ms?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        body: ScriptArgsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsRunAndStreamHHash: t.procedure
    .input(
      type({
        workspace: 'string',
        hash: 'string',
        'parent_job?': 'string.uuid',
        'tag?': 'string',
        'cache_ttl?': 'string',
        'job_id?': 'string.uuid',
        'include_header?': 'string',
        'queue_limit?': 'string',
        'payload?': 'string',
        'skip_preprocessor?': 'boolean',
        'poll_delay_ms?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunAndStreamHHash: t.procedure
    .input(
      type({
        workspace: 'string',
        hash: 'string',
        'parent_job?': 'string.uuid',
        'tag?': 'string',
        'cache_ttl?': 'string',
        'job_id?': 'string.uuid',
        'include_header?': 'string',
        'queue_limit?': 'string',
        'skip_preprocessor?': 'boolean',
        'poll_delay_ms?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        body: ScriptArgsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsResultByIdFlowJobIdNodeId: t.procedure
    .input(type({ workspace: 'string', flow_job_id: 'string', node_id: 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsFlowNestedApprovalsJobId: t.procedure
    .input(type({ workspace: 'string', job_id: 'string.uuid' }))
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsFlowApprovalStepDetailJobIdStepId: t.procedure
    .input(type({ workspace: 'string', job_id: 'string.uuid', step_id: 'string' }))
    .output(
      type({
        flow_id: 'string.uuid',
        step_id: 'string',
        status: type(
          "'not_reached' | 'skipped' | 'failed' | 'waiting' | 'resumed' | 'not_resumed'",
        ).describe(
          "not_reached: the step's own script has not finished yet. failed: the step failed before asking for approval. waiting: the run is suspended on this step. resumed: the run moved past this step. not_resumed: the run ended while waiting (denied, timed out or cancelled).\n",
        ),
        'step_job?': type('string.uuid').describe('the job of the approval step, once it ran'),
        'step_summary?': 'string',
        required_events: type('number.integer').describe('number of approvals required to resume'),
        'timeout?': type('number.integer').describe('seconds the run waits for approvals'),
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
        'enums?': type('unknown').describe("form enums returned by the approval step's script"),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsApprovalsWaiting: t.procedure
    .input(type({ workspace: 'string' }))
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsJobViewTokenId: t.procedure
    .input(type({ workspace: 'string', id: 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsJobPublicViewTokenId: t.procedure
    .input(type({ workspace: 'string', id: 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsListPaths: t.procedure.input(type({ workspace: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWWorkspaceFlowsListSearch: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type(type({ path: 'string', value: 'unknown' })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceRunnablesList: t.procedure
    .input(
      type({
        workspace: 'string',
        'order_by?': "'updated' | 'name'",
        'order_desc?': 'boolean',
        'kinds?': 'string',
        'show_archived?': 'boolean',
        'include_without_main?': 'boolean',
        'path_start?': 'string',
        'paths?': 'string',
        'label?': 'string',
        'search?': 'string',
        'search_any_order?': 'boolean',
        'per_page?': 'number.integer',
        'cursor?': 'string',
        'include_draft_only?': 'boolean',
      }),
    )
    .output(type({ items: type(RunnableItemSchema).array(), 'next_cursor?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceRunnablesCounts: t.procedure
    .input(
      type({
        workspace: 'string',
        'kinds?': 'string',
        'include_without_main?': 'boolean',
        'include_draft_only?': 'boolean',
      }),
    )
    .output(
      type({
        counts: type({ '[string]': 'number.integer' }).describe(
          'owner prefix (f/<folder> or u/<user>) to count',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsList: t.procedure
    .input(
      type({
        workspace: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'order_desc?': 'boolean',
        'created_by?': 'string',
        'path_start?': 'string',
        'path_exact?': 'string',
        'show_archived?': 'boolean',
        'starred_only?': 'boolean',
        'include_draft_only?': 'boolean',
        'with_deployment_msg?': 'boolean',
        'without_description?': 'boolean',
        'dedicated_worker?': 'boolean',
        'label?': 'string',
      }),
    )
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsHistoryPPath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
      }),
    )
    .output(type(FlowVersionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsGetLatestVersionPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(FlowVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsListPathsFromWorkspaceRunnableRunnableKindPath: t.procedure
    .input(
      type({
        workspace: 'string',
        runnable_kind: "'script' | 'flow'",
        path: 'string',
        'match_path_start?': 'boolean',
      }),
    )
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsListPathsLinkingAgentPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsGetVVersion: t.procedure
    .input(type({ workspace: 'string', version: 'number' }))
    .output(FlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFlowsHistoryUpdateVVersion: t.procedure
    .input(type({ workspace: 'string', version: 'number', deployment_msg: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsGetPath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        'with_starred_info?': 'boolean',
        'get_draft?': 'boolean',
      }),
    )
    .output(type(FlowSchema).and(UserDraftOverlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsDeploymentStatusPPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(type({ 'lock_error_logs?': 'string', 'job_id?': 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsGetTriggersCountPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(TriggersCountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsListTokensPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(type(TruncatedTokenSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFlowsToggleWorkspaceErrorHandlerPath: t.procedure
    .input(type({ workspace: 'string', path: 'string', 'muted?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsExistsPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFlowsCreate: t.procedure
    .input(
      type({
        workspace: 'string',
        'skip_ci_tests?': 'boolean',
        body: type(OpenFlowWPathSchema).and(
          type({
            'deployment_message?': 'string',
            'skip_draft_deletion?': type('boolean').describe(
              'When true (set by the CLI / git sync), deploying this flow does not delete an existing user draft at the same path.',
            ),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFlowsUpdatePath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        'skip_ci_tests?': 'boolean',
        body: type(EditFlowSchema).and(
          type({
            'deployment_message?': 'string',
            'skip_draft_deletion?': type('boolean').describe(
              'When true (set by the CLI / git sync), deploying this flow does not delete an existing user draft at the same path.',
            ),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFlowsArchivePath: t.procedure
    .input(type({ workspace: 'string', path: 'string', 'archived?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceFlowsDeletePath: t.procedure
    .input(type({ workspace: 'string', path: 'string', 'keep_captures?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowConversationsList: t.procedure
    .input(
      type({
        workspace: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'flow_path?': 'string',
        'kind?': "'test' | 'deployed' | 'all'",
        'mine?': 'boolean',
      }),
    )
    .output(type(FlowConversationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSlackAgentsChannels: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type(SlackAgentChannelSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSlackAgentsAvailableChannels: t.procedure
    .input(type({ workspace: 'string', 'cursor?': 'string' }))
    .output(
      type({
        channels: type(type({ id: 'string', name: 'string' })).array(),
        'next_cursor?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSlackAgentsStatus: t.procedure
    .input(type({ workspace: 'string' }))
    .output(
      type({
        signing_secret_set: type('boolean').describe(
          "agents answer in Slack only when the server has the Slack app's signing secret (SLACK_SIGNING_SECRET)",
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSlackAgentsAgentChannelsPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceSlackAgentsAgentChannelsPath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        channel_id: 'string',
        channel_name: 'string',
        'is_default?': type('boolean').describe(
          'whether the agent answers bot mentions in the channel that name no agent',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceSlackAgentsAgentChannelsPath: t.procedure
    .input(type({ workspace: 'string', path: 'string', channel_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFlowConversationsUpdateConversationId: t.procedure
    .input(
      type({
        workspace: 'string',
        conversation_id: 'string.uuid',
        title: type('string').describe("the chat's name"),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceFlowConversationsDeleteConversationId: t.procedure
    .input(type({ workspace: 'string', conversation_id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowConversationsConversationIdMessages: t.procedure
    .input(
      type({
        workspace: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        conversation_id: 'string.uuid',
        'after_seq?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type(FlowConversationMessageSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiComplete: t.procedure
    .input(
      type({
        workspace: 'string',
        system: 'string',
        user: 'string',
        'model?': AIProviderModelSchema.describe(
          "defaults to the AI config's default model. Must be enabled in the AI settings, or be the default, metadata or code-completion model.\n",
        ),
        'max_tokens?': 'number.integer',
      }),
    )
    .output(type({ text: 'string', model: AIProviderModelSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiWebSearch: t.procedure
    .input(
      type({
        workspace: 'string',
        query: 'string',
        'max_results?': 'number.integer >= 1 & number.integer <= 10',
      }),
    )
    .output(
      type({
        results: type(
          type({ title: 'string', url: 'string', 'published_date?': 'string', content: 'string' }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiWebFetch: t.procedure
    .input(type({ workspace: 'string', url: 'string' }))
    .output(type({ url: 'string', 'title?': 'string', content: 'string', truncated: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiEvalsDatasetsList: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type(EvalDatasetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiEvalsDatasetsCreate: t.procedure
    .input(
      type({
        workspace: 'string',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiEvalsDatasetsGetPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(EvalDatasetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiEvalsDatasetsUpdatePath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiEvalsDatasetsDeletePath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiEvalsCasesListPath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
      }),
    )
    .output(type({ cases: type(EvalCaseSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiEvalsSubjectState: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiEvalsRunPayload: t.procedure
    .input(type({ workspace: 'string', job_id: 'string.uuid' }))
    .output(
      type({
        run: type({}).describe('The case, the answer, and every tool call the agent made.'),
        rendered: type('string').describe('The same run as a judge agent is shown it.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiEvalsScorerDefaults: t.procedure
    .input(type({ workspace: 'string' }))
    .output(
      type({
        judge_prompt: type('string').describe('The system prompt a judge agent is created with.'),
        script_template: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiEvalsScorersRecent: t.procedure
    .input(type({ workspace: 'string', 'kind?': "'script' | 'agent'" }))
    .output(
      type(
        type(ScorerSchema).and(
          type({ dataset: type('string').describe('The dataset it is a column of.') }),
        ),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiEvalsExperimentsRun: t.procedure
    .input(type({ workspace: 'string', dataset: 'string', subject: EvalSubjectSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiEvalsExperimentsCollect: t.procedure
    .input(type({ workspace: 'string', id: 'string.uuid' }))
    .output(type('number.integer'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiEvalsExperimentsListAll: t.procedure
    .input(type({ workspace: 'string', 'subject_path?': 'string' }))
    .output(type(EvalExperimentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiEvalsExperimentsResultsPath: t.procedure
    .input(
      type({ workspace: 'string', path: 'string', id: 'string.uuid', 'baseline?': 'string.uuid' }),
    )
    .output(
      type({
        experiment: EvalExperimentSchema,
        'baseline?': EvalExperimentSchema,
        scorers: type(ScorerSchema)
          .array()
          .describe('The columns, which belong to the dataset rather than the experiment.'),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePathAutocompleteListPaths: t.procedure
    .input(type({ workspace: 'string', 'force?': 'boolean' }))
    .output(type({ paths: 'string[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceRawAppsList: t.procedure
    .input(
      type({
        workspace: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'order_desc?': 'boolean',
        'created_by?': 'string',
        'path_start?': 'string',
        'path_exact?': 'string',
        'starred_only?': 'boolean',
        'label?': 'string',
        'include_draft_only?': 'boolean',
      }),
    )
    .output(type(ListableRawAppSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSharedUiGet: t.procedure
    .input(type({ workspace: 'string' }))
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSharedUiList: t.procedure
    .input(type({ workspace: 'string' }))
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSharedUiVersion: t.procedure
    .input(type({ workspace: 'string' }))
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWWorkspaceSharedUi: t.procedure
    .input(type({ workspace: 'string', files: type({ '[string]': 'string' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiUsage: t.procedure
    .input(
      type({
        workspace: 'string',
        'days?': 'number.integer >= 1 & number.integer <= 365',
        'group_by?': "'day' | 'user' | 'model'",
        'scope?': "'workspace' | 'self'",
      }),
    )
    .output(
      type({
        buckets: type(AITokenUsageBucketSchema).array(),
        truncated: type('boolean').describe(
          'more buckets matched than were returned, so summing them under-reports',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiUsage: t.procedure
    .input(type({ workspace: 'string', events: type(AITokenUsageEventSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiSessionToolsName: t.procedure
    .input(
      type({
        workspace: 'string',
        name: 'string',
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
    )
    .output(type({ text: 'string', is_error: 'boolean', effects: 'unknown[]' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiSessionToolsSecretRequestOpen: t.procedure
    .input(type({ workspace: 'string', token: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiSessionsList: t.procedure
    .input(type({ workspace: 'string' }))
    .output(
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
        sessions: type(AISessionBackupListingSchema).array().describe('the newest 500 at most'),
        'truncated?': type('boolean').describe('the user has more sessions than the answer names'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiSessionsPull: t.procedure
    .input(
      type({
        workspace: 'string',
        ids: type('string[]').and(type('unknown[] <= 20')),
        'resume?': AISessionBackupCursorSchema,
      }),
    )
    .output(
      type({
        enabled: 'boolean',
        'storage_id?': 'string',
        'backup_generation?': 'number.integer',
        'fallback?': 'boolean',
        sessions: type(AISessionBackupSchema).array(),
        deferred: 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiSessionsPush: t.procedure
    .input(
      type({
        workspace: 'string',
        owner: type('string').describe(
          "the email the push was prepared for; refused with a 409 when it is not the caller's",
        ),
        'sessions?': type(AISessionBackupPushSchema).array(),
        'removed?': 'string[]',
      }),
    )
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiSharedArtifactsShare: t.procedure
    .input(
      type({
        workspace: 'string',
        artifact_id: type('string').describe("the artifact's id in the author's session"),
        name: 'string',
        kind: "'md' | 'html'",
        version: 'number.integer >= 1',
        content: 'string',
      }),
    )
    .output(SharedAiArtifactInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiSharedArtifactsStatus: t.procedure
    .input(type({ workspace: 'string', artifact_id: 'string' }))
    .output(type({ retention_secs: 'number.integer', 'share?': SharedAiArtifactInfoSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiSharedArtifactsList: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type(SharedAiArtifactInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiSharedArtifactsGetId: t.procedure
    .input(type({ workspace: 'string', id: 'string.uuid' }))
    .output(
      type(SharedAiArtifactInfoSchema).and(
        type({
          content: 'string',
          can_unshare: type('boolean').describe(
            'whether the caller authored the share or is a workspace admin',
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceAiSharedArtifactsDeleteId: t.procedure
    .input(type({ workspace: 'string', id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiSharedSessionsShare: t.procedure
    .input(
      type({
        workspace: 'string',
        session_id: type('string').describe("the session's id in the author's browser"),
        name: 'string',
        'is_public?': type('boolean').describe(
          'left as it is on an existing share when absent; a new share starts private',
        ),
        message_count: 'number.integer >= 0',
        snapshot: 'unknown',
      }),
    )
    .output(SharedAiSessionInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiSharedSessionsStatus: t.procedure
    .input(type({ workspace: 'string', session_id: 'string' }))
    .output(type({ 'share?': SharedAiSessionInfoSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiSharedSessionsList: t.procedure
    .input(type({ workspace: 'string' }))
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiSharedSessionsSetPublicId: t.procedure
    .input(type({ workspace: 'string', id: 'string.uuid', is_public: 'boolean' }))
    .output(SharedAiSessionInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiUSharedSessionsGetId: t.procedure
    .input(type({ workspace: 'string', id: 'string.uuid' }))
    .output(
      type(SharedAiSessionInfoSchema).and(
        type({
          snapshot: 'unknown',
          can_unshare: type('boolean').describe(
            'whether the caller authored the share or is a workspace admin',
          ),
          mine: type('boolean').describe('whether the caller authored the share'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceAiSharedSessionsOpenedId: t.procedure
    .input(type({ workspace: 'string', id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceAiSharedSessionsDeleteId: t.procedure
    .input(type({ workspace: 'string', id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsGetDataVSecretWithExtension: t.procedure
    .input(type({ workspace: 'string', secretWithExtension: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsListSearch: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type(type({ path: 'string', value: 'unknown' })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsList: t.procedure
    .input(
      type({
        workspace: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'order_desc?': 'boolean',
        'created_by?': 'string',
        'path_start?': 'string',
        'path_exact?': 'string',
        'starred_only?': 'boolean',
        'include_draft_only?': 'boolean',
        'with_deployment_msg?': 'boolean',
        'label?': 'string',
      }),
    )
    .output(type(ListableAppSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsCreate: t.procedure
    .input(
      type({
        workspace: 'string',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsCreateRaw: t.procedure.input(type({ workspace: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWWorkspaceAppsExistsPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsGetPPath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        'with_starred_info?': 'boolean',
        'get_draft?': 'boolean',
        'raw_app?': 'boolean',
      }),
    )
    .output(type(AppWithLastVersionSchema).and(UserDraftOverlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsPreviewSdkToken: t.procedure
    .input(
      type({
        workspace: 'string',
        path: type('string').describe('App being edited; may not be deployed yet.'),
        scopes: type('string[]').describe(
          "Scopes from the policy being edited. Capped by the curated allowlist and by the caller's own scopes, and minted as the caller, so it grants nothing they could not mint themselves.\n",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsEmbedTokenPPath: t.procedure
    .input(type({ workspace: 'string', path: 'string', 'sdk_consent?': 'boolean' }))
    .output(EmbedTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsGetLitePath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(AppWithLastVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsHistoryPPath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
      }),
    )
    .output(type(AppHistorySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsGetLatestVersionPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(AppHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsListPathsFromWorkspaceRunnableRunnableKindPath: t.procedure
    .input(type({ workspace: 'string', runnable_kind: "'script' | 'flow'", path: 'string' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsHistoryUpdateAIdVVersion: t.procedure
    .input(
      type({
        workspace: 'string',
        id: 'number.integer',
        version: 'number.integer',
        'deployment_msg?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsUGuestEntryPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(GuestEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsUPublicAppPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(AppWithLastVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsUEmbedTokenSecret: t.procedure
    .input(type({ workspace: 'string', secret: 'string', 'sdk_consent?': 'boolean' }))
    .output(EmbedTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsUPublicResourcePath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsSecretOfPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsSecretOfLatestVersionPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsGetVId: t.procedure
    .input(type({ workspace: 'string', id: 'number.integer' }))
    .output(AppWithLastVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceAppsDeletePath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsUpdatePath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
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
    )
    .output(AppDeployedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsCreateRawSource: t.procedure
    .input(
      type({
        workspace: 'string',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsUpdateRawSourcePath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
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
    )
    .output(AppDeployedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsUpdateRawPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(AppDeployedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsCustomPathExistsCustomPath: t.procedure
    .input(type({ workspace: 'string', custom_path: 'string' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsSignS3Objects: t.procedure
    .input(
      type({
        workspace: 'string',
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
    )
    .output(type(S3ObjectSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsUExecuteComponentPath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        component: 'string',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsUUploadS3FilePath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        'file_key?': 'string',
        'file_extension?': 'string',
        's3_resource_path?': 'string',
        'resource_type?': 'string',
        'storage?': 'string',
        'content_type?': 'string',
        'content_disposition?': 'string',
      }),
    )
    .output(type({ file_key: 'string', delete_token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceAppsUDeleteS3File: t.procedure
    .input(type({ workspace: 'string', delete_token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsULoadFileMetadataPath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        file_key: 'string',
        'storage?': 'string',
        'sig?': 'string',
        'exp?': 'string',
      }),
    )
    .output(WindmillFileMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsULoadFilePreviewPath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        file_key: 'string',
        'file_size_in_bytes?': 'number.integer',
        'file_mime_type?': 'string',
        'csv_separator?': 'string',
        'csv_has_header?': 'boolean',
        read_bytes_from: 'number.integer',
        read_bytes_length: 'number.integer',
        'storage?': 'string',
        'sig?': 'string',
        'exp?': 'string',
      }),
    )
    .output(WindmillFilePreviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsULoadParquetPreviewPath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        file_key: 'string',
        'offset?': 'number',
        'limit?': 'number',
        'sort_col?': 'string',
        'sort_desc?': 'boolean',
        'search_col?': 'string',
        'search_term?': 'string',
        'storage?': 'string',
        'filters?': 'string',
        'sig?': 'string',
        'exp?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsULoadCsvPreviewPath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        file_key: 'string',
        'offset?': 'number',
        'limit?': 'number',
        'sort_col?': 'string',
        'sort_desc?': 'boolean',
        'search_col?': 'string',
        'search_term?': 'string',
        'storage?': 'string',
        'csv_separator?': 'string',
        'csv_has_header?': 'boolean',
        'filters?': 'string',
        'sig?': 'string',
        'exp?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsULoadTableCountPath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        file_key: 'string',
        'search_col?': 'string',
        'search_term?': 'string',
        'storage?': 'string',
        'csv_separator?': 'string',
        'csv_has_header?': 'boolean',
        'filters?': 'string',
        'sig?': 'string',
        'exp?': 'string',
      }),
    )
    .output(type({ 'count?': 'number' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsUDownloadS3ParquetFileAsCsvPath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        file_key: 'string',
        'storage?': 'string',
        'sig?': 'string',
        'exp?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunFPath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        'scheduled_for?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'scheduled_in_secs?': 'number.integer',
        'skip_preprocessor?': 'boolean',
        'parent_job?': 'string.uuid',
        'tag?': 'string',
        'job_id?': 'string.uuid',
        'include_header?': 'string',
        'invisible_to_owner?': 'boolean',
        'memory_id?': 'string',
        'take_over?': 'boolean',
        body: ScriptArgsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunFvVersion: t.procedure
    .input(
      type({
        workspace: 'string',
        version: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'scheduled_for?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'scheduled_in_secs?': 'number.integer',
        'skip_preprocessor?': 'boolean',
        'parent_job?': 'string.uuid',
        'tag?': 'string',
        'job_id?': 'string.uuid',
        'include_header?': 'string',
        'invisible_to_owner?': 'boolean',
        'memory_id?': 'string',
        'take_over?': 'boolean',
        body: ScriptArgsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunBatchRerunJobs: t.procedure
    .input(
      type({
        workspace: 'string',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRestartFId: t.procedure
    .input(
      type({
        workspace: 'string',
        id: 'string.uuid',
        'scheduled_for?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'scheduled_in_secs?': 'number.integer',
        'parent_job?': 'string.uuid',
        'tag?': 'string',
        'job_id?': 'string.uuid',
        'include_header?': 'string',
        'invisible_to_owner?': 'boolean',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunHHash: t.procedure
    .input(
      type({
        workspace: 'string',
        hash: 'string',
        'scheduled_for?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'scheduled_in_secs?': 'number.integer',
        'skip_preprocessor?': 'boolean',
        'parent_job?': 'string.uuid',
        'tag?': 'string',
        'cache_ttl?': 'string',
        'job_id?': 'string.uuid',
        'retry?': 'string',
        'include_header?': 'string',
        'invisible_to_owner?': 'boolean',
        body: type({}),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunPreview: t.procedure
    .input(
      type({
        workspace: 'string',
        'include_header?': 'string',
        'invisible_to_owner?': 'boolean',
        'timeout?': 'number.integer',
        'job_id?': 'string.uuid',
        'content?': type('string').describe('The code to run'),
        'path?': type('string').describe('The path to the script'),
        'script_hash?': type('string').describe('The hash of the script'),
        args: ScriptArgsSchema,
        'language?': ScriptLangSchema,
        'tag?': 'string',
        'kind?': "'code' | 'identity' | 'http'",
        'dedicated_worker?': 'boolean',
        'lock?': 'string',
        'flow_path?': 'string',
        'modules?': type(type({ '[string]': ScriptModuleSchema }))
          .or('null')
          .describe('Additional script modules keyed by relative file path'),
        'temp_script_refs?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe(
            'Map of relative-import script path -> temp storage hash so the preview job resolves those imports from not-yet-deployed local content instead of the deployed script',
          ),
        'on_behalf_of?': type('string | null').describe(
          'Run the preview as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
        ),
        'viewer_data_access?': type('boolean | null').describe(
          "Data table and object storage access as the caller rather than as the job's identity, as a full-code app's inline runnable flagged viewer_data_access does for its viewer.",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunInlinePreview: t.procedure
    .input(
      type({
        workspace: 'string',
        content: type('string').describe('The code to run'),
        args: ScriptArgsSchema,
        language: ScriptLangSchema,
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunInlinePPath: t.procedure
    .input(type({ workspace: 'string', path: 'string', 'args?': ScriptArgsSchema }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunInlineHHash: t.procedure
    .input(type({ workspace: 'string', hash: 'string', 'args?': ScriptArgsSchema }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunWaitResultPreview: t.procedure
    .input(
      type({
        workspace: 'string',
        'content?': type('string').describe('The code to run'),
        'path?': type('string').describe('The path to the script'),
        'script_hash?': type('string').describe('The hash of the script'),
        args: ScriptArgsSchema,
        'language?': ScriptLangSchema,
        'tag?': 'string',
        'kind?': "'code' | 'identity' | 'http'",
        'dedicated_worker?': 'boolean',
        'lock?': 'string',
        'flow_path?': 'string',
        'modules?': type(type({ '[string]': ScriptModuleSchema }))
          .or('null')
          .describe('Additional script modules keyed by relative file path'),
        'temp_script_refs?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe(
            'Map of relative-import script path -> temp storage hash so the preview job resolves those imports from not-yet-deployed local content instead of the deployed script',
          ),
        'on_behalf_of?': type('string | null').describe(
          'Run the preview as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
        ),
        'viewer_data_access?': type('boolean | null').describe(
          "Data table and object storage access as the caller rather than as the job's identity, as a full-code app's inline runnable flagged viewer_data_access does for its viewer.",
        ),
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsWorkflowAsCodeJobIdEntrypoint: t.procedure
    .input(
      type({ workspace: 'string', job_id: 'string', entrypoint: 'string', args: ScriptArgsSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunDependencies: t.procedure
    .input(
      type({
        workspace: 'string',
        raw_scripts: type(RawScriptForDependenciesSchema).array(),
        entrypoint: 'string',
      }),
    )
    .output(type({ lock: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunDependenciesAsync: t.procedure
    .input(
      type({
        workspace: 'string',
        raw_scripts: type(RawScriptForDependenciesSchema).array(),
        entrypoint: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunFlowDependenciesAsync: t.procedure
    .input(type({ workspace: 'string', path: 'string', flow_value: FlowValueSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunFlowTestPath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        'job_id?': 'string.uuid',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunPreviewFlow: t.procedure
    .input(
      type({
        workspace: 'string',
        'include_header?': 'string',
        'invisible_to_owner?': 'boolean',
        'job_id?': 'string.uuid',
        'memory_id?': 'string',
        'take_over?': 'boolean',
        value: FlowValueSchema,
        'path?': 'string',
        args: ScriptArgsSchema,
        'tag?': 'string',
        'restarted_from?': RestartedFromSchema,
        'temp_script_refs?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe(
            'Map of relative-import script path -> temp storage hash, propagated to each flow step so inline-script relative imports resolve from not-yet-deployed local content instead of the deployed script',
          ),
        'on_behalf_of?': type('string | null').describe(
          'Run the preview as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
        ),
        content: 'unknown',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunAgentPath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        'memory_id?': 'string',
        'take_over?': 'boolean',
        'user_message?': 'string',
        'user_attachments?': 'unknown[]',
        'previous_messages?': type('unknown[]').describe(
          "The history to answer from, as chat messages, when the agent's memory is off.\nAn agent with managed memory reads its conversation instead and ignores this.\n",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunWaitResultPreviewFlow: t.procedure
    .input(
      type({
        workspace: 'string',
        'memory_id?': 'string',
        'take_over?': 'boolean',
        value: FlowValueSchema,
        'path?': 'string',
        args: ScriptArgsSchema,
        'tag?': 'string',
        'restarted_from?': RestartedFromSchema,
        'temp_script_refs?': type(type({ '[string]': 'string' }))
          .or('null')
          .describe(
            'Map of relative-import script path -> temp storage hash, propagated to each flow step so inline-script relative imports resolve from not-yet-deployed local content instead of the deployed script',
          ),
        'on_behalf_of?': type('string | null').describe(
          'Run the preview as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
        ),
        content: 'unknown',
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunDynamicSelect: t.procedure
    .input(
      type({
        workspace: 'string',
        entrypoint_function: type('string').describe(
          'Name of the function to execute for dynamic select',
        ),
        'args?': type({}).describe('Arguments to pass to the function'),
        runnable_ref: type(
          type({
            source: "'deployed'",
            path: type('string').describe('Path to the deployed script or flow'),
            runnable_kind: RunnableKindSchema,
          }),
        ).or(
          type({
            source: "'inline'",
            code: type('string').describe('Code content for inline execution'),
            'language?': ScriptLangSchema,
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsQueueList: t.procedure
    .input(
      type({
        workspace: 'string',
        'order_desc?': 'boolean',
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
        'success?': 'boolean',
        'scheduled_for_before_now?': 'boolean',
        'job_kinds?': 'string',
        'suspended?': 'boolean',
        'running?': 'boolean',
        'args?': 'string',
        'result?': 'string',
        'allow_wildcards?': 'boolean',
        'tag?': 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'all_workspaces?': 'boolean',
        'is_not_schedule?': 'boolean',
      }),
    )
    .output(type(QueuedJobSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsQueueCount: t.procedure
    .input(type({ workspace: 'string', 'all_workspaces?': 'boolean' }))
    .output(type({ database_length: 'number.integer', 'suspended?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsOldest: t.procedure
    .input(type({ workspace: 'string', 'all_workspaces?': 'boolean' }))
    .output(
      type({
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsCompletedCount: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type({ database_length: 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsCompletedCountJobs: t.procedure
    .input(
      type({
        workspace: 'string',
        'completed_after_s_ago?': 'number.integer',
        'success?': 'boolean',
        'tags?': 'string',
        'all_workspaces?': 'boolean',
      }),
    )
    .output(type('number.integer'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsListFilteredUuids: t.procedure
    .input(
      type({
        workspace: 'string',
        'order_desc?': 'boolean',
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
        'running?': 'boolean',
        'scheduled_for_before_now?': 'boolean',
        'job_kinds?': 'string',
        'suspended?': 'boolean',
        'args?': 'string',
        'tag?': 'string',
        'result?': 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'is_skipped?': 'boolean',
        'resolved?': 'boolean',
        'is_flow_step?': 'boolean',
        'has_null_parent?': 'boolean',
        'success?': 'boolean',
        'status?': "'success' | 'failure' | 'canceled' | 'skipped'",
        'all_workspaces?': 'boolean',
        'is_not_schedule?': 'boolean',
      }),
    )
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsQueueListFilteredUuids: t.procedure
    .input(
      type({
        workspace: 'string',
        'order_desc?': 'boolean',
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
        'success?': 'boolean',
        'scheduled_for_before_now?': 'boolean',
        'job_kinds?': 'string',
        'suspended?': 'boolean',
        'running?': 'boolean',
        'args?': 'string',
        'result?': 'string',
        'allow_wildcards?': 'boolean',
        'tag?': 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'concurrency_key?': 'string',
        'has_null_parent?': 'boolean',
        'all_workspaces?': 'boolean',
        'is_not_schedule?': 'boolean',
      }),
    )
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsQueueRunNowId: t.procedure
    .input(type({ workspace: 'string', id: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsQueueCancelSelection: t.procedure
    .input(
      type({
        workspace: 'string',
        'force_cancel?': 'boolean',
        'all_workspaces?': 'boolean',
        body: 'string[]',
      }),
    )
    .output(type('string[]'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsGetOtelTracesId: t.procedure
    .input(type({ workspace: 'string', id: 'string.uuid' }))
    .output(type(type({})).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceTriggerTriggerKindResumeSuspendedTriggerJobsTriggerPath: t.procedure
    .input(
      type({
        workspace: 'string',
        trigger_kind: JobTriggerKindSchema,
        trigger_path: 'string',
        'job_ids?': type('string.uuid[]').describe(
          'Optional list of specific job UUIDs to reassign. If not provided, all suspended jobs for the trigger will be reassigned.',
        ),
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceTriggerTriggerKindCancelSuspendedTriggerJobsTriggerPath: t.procedure
    .input(
      type({
        workspace: 'string',
        trigger_kind: JobTriggerKindSchema,
        trigger_path: 'string',
        'job_ids?': type('string.uuid[]').describe(
          'Optional list of specific job UUIDs to cancel. If not provided, all suspended jobs for the trigger will be canceled.',
        ),
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsCompletedList: t.procedure
    .input(
      type({
        workspace: 'string',
        'order_desc?': 'boolean',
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
        'success?': 'boolean',
        'status?': "'success' | 'failure' | 'canceled' | 'skipped'",
        'job_kinds?': 'string',
        'args?': 'string',
        'result?': 'string',
        'allow_wildcards?': 'boolean',
        'tag?': 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'is_skipped?': 'boolean',
        'resolved?': 'boolean',
        'is_flow_step?': 'boolean',
        'has_null_parent?': 'boolean',
        'is_not_schedule?': 'boolean',
      }),
    )
    .output(type(CompletedJobSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsCompletedExport: t.procedure
    .input(type({ workspace: 'string', 'page?': 'number.integer', 'per_page?': 'number.integer' }))
    .output(type(ExportableCompletedJobSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsCompletedImport: t.procedure
    .input(type({ workspace: 'string', body: type(ExportableCompletedJobSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsQueueExport: t.procedure
    .input(type({ workspace: 'string', 'page?': 'number.integer', 'per_page?': 'number.integer' }))
    .output(type(ExportableQueuedJobSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsQueueImport: t.procedure
    .input(type({ workspace: 'string', body: type(ExportableQueuedJobSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsDelete: t.procedure
    .input(
      type({
        workspace: 'string',
        body: type('string.uuid[]').describe('Array of job IDs to delete'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsRecentRuns: t.procedure
    .input(
      type({
        workspace: 'string',
        'folder?': 'string',
        'failed_ids_kind?': "'script' | 'flow' | 'agent'",
        'failed_ids_path?': 'string',
      }),
    )
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRecentRunsHide: t.procedure
    .input(
      type({
        workspace: 'string',
        items: type(type({ kind: "'script' | 'flow' | 'agent'", path: 'string' })).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRecentRunsUnhide: t.procedure
    .input(
      type({
        workspace: 'string',
        items: type(type({ kind: "'script' | 'flow' | 'agent'", path: 'string' })).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsList: t.procedure
    .input(
      type({
        workspace: 'string',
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
        'running?': 'boolean',
        'scheduled_for_before_now?': 'boolean',
        'job_kinds?': 'string',
        'suspended?': 'boolean',
        'args?': 'string',
        'tag?': 'string',
        'result?': 'string',
        'allow_wildcards?': 'boolean',
        'per_page?': 'number.integer',
        'trigger_kind?': 'string',
        'is_skipped?': 'boolean',
        'resolved?': 'boolean',
        'is_flow_step?': 'boolean',
        'has_null_parent?': 'boolean',
        'success?': 'boolean',
        'status?': "'success' | 'failure' | 'canceled' | 'skipped'",
        'all_workspaces?': 'boolean',
        'is_not_schedule?': 'boolean',
        'excludes_entrypoint_override?': 'boolean',
        'broad_filter?': 'string',
      }),
    )
    .output(type(JobSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetId: t.procedure
    .input(
      type({
        workspace: 'string',
        id: 'string.uuid',
        'no_logs?': 'boolean',
        'no_code?': 'boolean',
        'approval_token?': 'string',
      }),
    )
    .output(JobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetRootJobIdId: t.procedure
    .input(type({ workspace: 'string', id: 'string.uuid' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsWorkerIsDrainingId: t.procedure
    .input(type({ workspace: 'string', id: 'string.uuid' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetLogsId: t.procedure
    .input(type({ workspace: 'string', id: 'string.uuid', 'remove_ansi_warnings?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetFlowAllLogsId: t.procedure
    .input(type({ workspace: 'string', id: 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetFlowAllLogsStructuredId: t.procedure
    .input(type({ workspace: 'string', id: 'string.uuid' }))
    .output(
      type(
        type({
          job_id: 'string',
          label: type('string').describe(
            "human-readable label describing the job's position in the flow tree",
          ),
          kind: type('string').describe('job kind (script, flow, forloopflow, ...)'),
          'flow_step_id?': 'string | null',
          'step_path?': type('string | null').describe('materialized step path (e.g. "a/b")'),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetFlowAllResultsId: t.procedure
    .input(
      type({
        workspace: 'string',
        id: 'string.uuid',
        'max_result_len?': 'number.integer',
        'step?': 'string',
      }),
    )
    .output(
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
            'step_path?': type('string | null').describe('materialized step path (e.g. "a/b")'),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetCompletedLogsTailId: t.procedure
    .input(type({ workspace: 'string', id: 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetArgsId: t.procedure
    .input(type({ workspace: 'string', id: 'string.uuid' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsUQueueGetStartedAtByIds: t.procedure
    .input(type({ workspace: 'string', body: 'string[]' }))
    .output(
      type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).array(),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetupdateId: t.procedure
    .input(
      type({
        workspace: 'string',
        id: 'string.uuid',
        'running?': 'boolean',
        'log_offset?': 'number.integer',
        'stream_offset?': 'number.integer',
        'get_progress?': 'boolean',
        'no_logs?': 'boolean',
      }),
    )
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetupdateSseId: t.procedure
    .input(
      type({
        workspace: 'string',
        id: 'string.uuid',
        'running?': 'boolean',
        'log_offset?': 'number.integer',
        'stream_offset?': 'number.integer',
        'get_progress?': 'boolean',
        'only_result?': 'boolean',
        'no_logs?': 'boolean',
        'fast?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetLogFilePath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetFlowDebugInfoId: t.procedure
    .input(type({ workspace: 'string', id: 'string.uuid' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUCompletedGetId: t.procedure
    .input(type({ workspace: 'string', id: 'string.uuid' }))
    .output(CompletedJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUCompletedGetResultId: t.procedure
    .input(
      type({
        workspace: 'string',
        id: 'string.uuid',
        'suspended_job?': 'string',
        'resume_id?': 'number.integer',
        'secret?': 'string',
        'approver?': 'string',
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUCompletedGetResultShapeId: t.procedure
    .input(type({ workspace: 'string', id: 'string.uuid', 'json_path?': 'string' }))
    .output(
      type({
        type: type('string').describe('the JSON type of the value (object, array, string, ...)'),
        length: type('number.integer').describe("characters in the value's JSON text"),
        'keys?': type('string[]').describe('up to 20 of the keys, for an object'),
        'item_count?': type('number.integer').describe('the number of elements, for a list'),
        'items?': type(type({ length: 'number.integer', 'keys?': 'string[]' }))
          .array()
          .describe('the first 100 elements, for a list'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUCompletedGetResultMaybeId: t.procedure
    .input(
      type({
        workspace: 'string',
        id: 'string.uuid',
        'get_started?': 'boolean',
        'wait_for_child?': 'boolean',
      }),
    )
    .output(
      type({
        completed: 'boolean',
        result: 'unknown',
        'success?': 'boolean',
        'started?': 'boolean',
        'is_skipped?': type('boolean').describe(
          'set when the job is completed; true if it ended as skipped (also counted as success)',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUCompletedGetTimingId: t.procedure
    .input(type({ workspace: 'string', id: 'string.uuid' }))
    .output(
      type({
        created_at: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'started_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'duration_ms?': 'number.integer',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUDispatchEventsId: t.procedure
    .input(type({ workspace: 'string', id: 'string.uuid' }))
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsAssetDispatchEdges: t.procedure
    .input(
      type({
        workspace: 'string',
        path_start: 'string',
        'created_after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsCompletedDeleteId: t.procedure
    .input(type({ workspace: 'string', id: 'string.uuid' }))
    .output(CompletedJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsCompletedResolve: t.procedure
    .input(
      type({
        workspace: 'string',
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
    )
    .output(type('string.uuid[]'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsCompletedUnresolve: t.procedure
    .input(
      type({ workspace: 'string', job_ids: type('string.uuid[]').and(type('unknown[] <= 1000')) }),
    )
    .output(type('string.uuid[]'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsUQueueCancelId: t.procedure
    .input(type({ workspace: 'string', id: 'string.uuid', 'reason?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsUQueueCancelPersistentPath: t.procedure
    .input(type({ workspace: 'string', path: 'string', 'reason?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsUQueueForceCancelId: t.procedure
    .input(type({ workspace: 'string', id: 'string.uuid', 'reason?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsQueuePositionScheduledFor: t.procedure
    .input(
      type({
        workspace: 'string',
        scheduled_for: type('number.integer').describe(
          'The scheduled for timestamp in milliseconds',
        ),
      }),
    )
    .output(
      type({
        'position?': type('number.integer').describe(
          'The position in queue (1-based), null if not in queue or already running',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsQueueScheduledForId: t.procedure
    .input(type({ workspace: 'string', id: 'string.uuid' }))
    .output(type('number.integer'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsJobSignatureIdResumeId: t.procedure
    .input(
      type({
        workspace: 'string',
        id: 'string.uuid',
        resume_id: 'number.integer',
        'approver?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsResumeUrlsIdResumeId: t.procedure
    .input(
      type({
        workspace: 'string',
        id: 'string.uuid',
        resume_id: 'number.integer',
        'approver?': 'string',
        'flow_level?': 'boolean',
      }),
    )
    .output(type({ approvalPage: 'string', resume: 'string', cancel: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsWacApprovalUrlsIdStepKey: t.procedure
    .input(
      type({ workspace: 'string', id: 'string.uuid', step_key: 'string', 'approver?': 'string' }),
    )
    .output(type({ approvalPage: 'string', resume: 'string', cancel: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsSlackApprovalId: t.procedure
    .input(
      type({
        workspace: 'string',
        id: 'string.uuid',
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsTeamsApprovalId: t.procedure
    .input(
      type({
        workspace: 'string',
        id: 'string.uuid',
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsUFlowResumeSuspendedJobId: t.procedure
    .input(
      type({
        workspace: 'string',
        job_id: 'string.uuid',
        'payload?': type('unknown').describe(
          "payload to send to the resumed job. On a denial, a string `reason` in it is shown in the step's error and the audit log.\n",
        ),
        'approval_token?': type('string').describe('approval token for unauthenticated access'),
        'approved?': type('boolean').describe(
          'whether to approve (true) or cancel (false) the job',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUFlowApprovalInfoJobId: t.procedure
    .input(type({ workspace: 'string', job_id: 'string.uuid', 'token?': 'string' }))
    .output(
      type({
        flow_id: 'string.uuid',
        'form_schema?': type('unknown').describe('form schema for the approval step'),
        'description?': type('unknown').describe('description of the approval step'),
        'approval_conditions?': type({
          user_auth_required: 'boolean',
          user_groups_required: 'string[]',
          self_approval_disabled: 'boolean',
        }),
        can_approve: type('boolean').describe('whether the current user/token holder can approve'),
        user_auth_required: type('boolean').describe(
          'whether user authentication is required to approve',
        ),
        'hide_cancel?': type('boolean').describe('whether to hide the cancel button in the UI'),
        skin: type("'detailed' | 'minimal'").describe('how the approval page presents the request'),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUResumeIdResumeIdSignature: t.procedure
    .input(
      type({
        workspace: 'string',
        id: 'string.uuid',
        'payload?': 'string',
        resume_id: 'number.integer',
        signature: 'string',
        'approver?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsUResumeIdResumeIdSignature: t.procedure
    .input(
      type({
        workspace: 'string',
        id: 'string.uuid',
        resume_id: 'number.integer',
        signature: 'string',
        'approver?': 'string',
        body: type({}),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsFlowUserStatesIdKey: t.procedure
    .input(type({ workspace: 'string', id: 'string.uuid', key: 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsFlowUserStatesIdKey: t.procedure
    .input(type({ workspace: 'string', id: 'string.uuid', key: 'string', body: 'unknown' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsFlowResumeId: t.procedure
    .input(type({ workspace: 'string', id: 'string.uuid', body: type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUCancelIdResumeIdSignature: t.procedure
    .input(
      type({
        workspace: 'string',
        id: 'string.uuid',
        resume_id: 'number.integer',
        signature: 'string',
        'approver?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsUCancelIdResumeIdSignature: t.procedure
    .input(
      type({
        workspace: 'string',
        id: 'string.uuid',
        resume_id: 'number.integer',
        signature: 'string',
        'approver?': 'string',
        body: type({}),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetFlowIdResumeIdSignature: t.procedure
    .input(
      type({
        workspace: 'string',
        id: 'string.uuid',
        resume_id: 'number.integer',
        signature: 'string',
        'approver?': 'string',
      }),
    )
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceSchedulesCreate: t.procedure
    .input(
      type({
        workspace: 'string',
        path: type('string').describe(
          'The unique Windmill path for this schedule. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`.',
        ),
        schedule: type('string').describe(
          "Cron expression with 6 fields (seconds, minutes, hours, day of month, month, day of week). Example '0 0 12 * * *' for daily at noon",
        ),
        timezone: type('string').describe(
          "IANA timezone for the schedule (e.g., 'UTC', 'Europe/Paris', 'America/New_York')",
        ),
        script_path: type('string').describe(
          'Path to the script or flow to execute when triggered',
        ),
        is_flow: type('boolean').describe(
          'True if script_path points to a flow, false if it points to a script',
        ),
        args: type(ScriptArgsSchema).or('null'),
        'enabled?': type('boolean').describe(
          'Whether the schedule is currently active and will trigger jobs',
        ),
        'on_failure?': type('string | null').describe(
          'Path to a script or flow to run when the scheduled job fails',
        ),
        'on_failure_times?': type('number | null').describe(
          'Number of consecutive failures before the on_failure handler is triggered (default 1)',
        ),
        'on_failure_exact?': type('boolean | null').describe(
          'If true, trigger on_failure handler only on exactly N failures, not on every failure after N',
        ),
        'on_failure_extra_args?': type(ScriptArgsSchema).or('null'),
        'on_recovery?': type('string | null').describe(
          'Path to a script or flow to run when the schedule recovers after failures',
        ),
        'on_recovery_times?': type('number | null').describe(
          'Number of consecutive successes before the on_recovery handler is triggered (default 1)',
        ),
        'on_recovery_extra_args?': type(ScriptArgsSchema).or('null'),
        'on_success?': type('string | null').describe(
          'Path to a script or flow to run after each successful execution',
        ),
        'on_success_extra_args?': type(ScriptArgsSchema).or('null'),
        'ws_error_handler_muted?': type('boolean').describe(
          "If true, the workspace-level error handler will not be triggered for this schedule's failures",
        ),
        'retry?': type(RetrySchema).or('null'),
        'no_flow_overlap?': type('boolean').describe(
          "If true, skip this schedule's execution if the previous run is still in progress (prevents concurrent runs)",
        ),
        'summary?': type('string | null').describe(
          'Short summary describing the purpose of this schedule',
        ),
        'description?': type('string | null').describe(
          'Detailed description of what this schedule does',
        ),
        'tag?': type('string | null').describe(
          'Worker tag to route jobs to specific worker groups',
        ),
        'paused_until?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'ISO 8601 datetime until which the schedule is paused. Schedule resumes automatically after this time',
          ),
        'cron_version?': type('string | null').describe(
          "Cron parser version. Use 'v2' for extended syntax with additional features",
        ),
        'dynamic_skip?': type('string | null').describe(
          'Path to a script that validates scheduled datetimes. Receives scheduled_for datetime and returns boolean to skip (true) or run (false)',
        ),
        'permissioned_as?': type('string').describe(
          'The user or group this schedule runs as. Used during deployment to preserve the original schedule owner.',
        ),
        'preserve_permissioned_as?': type('boolean').describe(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
        ),
        'labels?': 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceSchedulesUpdatePath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        schedule: type('string').describe(
          "Cron expression with 6 fields (seconds, minutes, hours, day of month, month, day of week). Example '0 0 12 * * *' for daily at noon",
        ),
        timezone: type('string').describe(
          "IANA timezone for the schedule (e.g., 'UTC', 'Europe/Paris', 'America/New_York')",
        ),
        args: type(ScriptArgsSchema).or('null'),
        'on_failure?': type('string | null').describe(
          'Path to a script or flow to run when the scheduled job fails',
        ),
        'on_failure_times?': type('number | null').describe(
          'Number of consecutive failures before the on_failure handler is triggered (default 1)',
        ),
        'on_failure_exact?': type('boolean | null').describe(
          'If true, trigger on_failure handler only on exactly N failures, not on every failure after N',
        ),
        'on_failure_extra_args?': type(ScriptArgsSchema).or('null'),
        'on_recovery?': type('string | null').describe(
          'Path to a script or flow to run when the schedule recovers after failures',
        ),
        'on_recovery_times?': type('number | null').describe(
          'Number of consecutive successes before the on_recovery handler is triggered (default 1)',
        ),
        'on_recovery_extra_args?': type(ScriptArgsSchema).or('null'),
        'on_success?': type('string | null').describe(
          'Path to a script or flow to run after each successful execution',
        ),
        'on_success_extra_args?': type(ScriptArgsSchema).or('null'),
        'ws_error_handler_muted?': type('boolean').describe(
          "If true, the workspace-level error handler will not be triggered for this schedule's failures",
        ),
        'retry?': type(RetrySchema).or('null'),
        'no_flow_overlap?': type('boolean').describe(
          "If true, skip this schedule's execution if the previous run is still in progress (prevents concurrent runs)",
        ),
        'summary?': type('string | null').describe(
          'Short summary describing the purpose of this schedule',
        ),
        'description?': type('string | null').describe(
          'Detailed description of what this schedule does',
        ),
        'tag?': type('string | null').describe(
          'Worker tag to route jobs to specific worker groups',
        ),
        'paused_until?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'ISO 8601 datetime until which the schedule is paused. Schedule resumes automatically after this time',
          ),
        'cron_version?': type('string | null').describe(
          "Cron parser version. Use 'v2' for extended syntax with additional features",
        ),
        'dynamic_skip?': type('string | null').describe(
          'Path to a script that validates scheduled datetimes. Receives scheduled_for datetime and returns boolean to skip (true) or run (false)',
        ),
        'permissioned_as?': type('string | null').describe(
          "The user or group this schedule runs as (e.g., 'u/admin' or 'g/mygroup'). Only admins and wm_deployers can set this via preserve_permissioned_as.",
        ),
        'preserve_permissioned_as?': type('boolean | null').describe(
          "If true and user is admin/wm_deployers, preserve the provided permissioned_as instead of using the deploying user's identity",
        ),
        'labels?': 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceSchedulesSetenabledPath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        enabled: 'boolean',
        'force?': type('boolean').describe(
          'Bypass the parent-state conflict warning when enabling a schedule in a fork whose parent has the same path enabled.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceSchedulesDeletePath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSchedulesGetPath: t.procedure
    .input(type({ workspace: 'string', path: 'string', 'get_draft?': 'boolean' }))
    .output(type(ScheduleSchema).and(UserDraftOverlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSchedulesExistsPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSchedulesList: t.procedure
    .input(
      type({
        workspace: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'args?': 'string',
        'path?': 'string',
        'is_flow?': 'boolean',
        'path_start?': 'string',
        'schedule_path?': 'string',
        'description?': 'string',
        'summary?': 'string',
        'broad_filter?': 'string',
        'label?': 'string',
        'include_draft_only?': 'boolean',
      }),
    )
    .output(type(ScheduleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSchedulesListWithJobs: t.procedure
    .input(type({ workspace: 'string', 'page?': 'number.integer', 'per_page?': 'number.integer' }))
    .output(type(ScheduleWJobsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceSchedulesSetdefaulthandler: t.procedure
    .input(
      type({
        workspace: 'string',
        handler_type: "'error' | 'recovery' | 'success'",
        override_existing: 'boolean',
        'path?': 'string',
        'extra_args?': type({}),
        'number_of_occurence?': 'number.integer',
        'number_of_occurence_exact?': 'boolean',
        'workspace_handler_muted?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOpenapiGenerate: t.procedure
    .input(
      type({
        workspace: 'string',
        'info?': OpenapiV3InfoSchema,
        'url?': 'string',
        'openapi_spec_format?': OpenapiSpecFormatSchema,
        'http_route_filters?': type(OpenapiHttpRouteFiltersSchema).array(),
        'webhook_filters?': type(WebhookFiltersSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOpenapiDownload: t.procedure
    .input(
      type({
        workspace: 'string',
        'info?': OpenapiV3InfoSchema,
        'url?': 'string',
        'openapi_spec_format?': OpenapiSpecFormatSchema,
        'http_route_filters?': type(OpenapiHttpRouteFiltersSchema).array(),
        'webhook_filters?': type(WebhookFiltersSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHttpTriggersCreateMany: t.procedure
    .input(type({ workspace: 'string', body: type(NewHttpTriggerSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHttpTriggersCreate: t.procedure
    .input(
      type({
        workspace: 'string',
        path: type('string').describe(
          'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
        ),
        script_path: type('string').describe(
          'Path to the script or flow to execute when triggered',
        ),
        route_path: type('string').describe(
          "The URL route path that will trigger this endpoint (e.g., 'api/myendpoint'). Must NOT start with a /.",
        ),
        'workspaced_route?': type('boolean').describe(
          'If true, the route includes the workspace ID in the path',
        ),
        'summary?': type('string | null').describe(
          'Short summary describing the purpose of this trigger',
        ),
        'description?': type('string | null').describe(
          'Detailed description of what this trigger does',
        ),
        'static_asset_config?': type(
          type({
            s3: type('string').describe('S3 bucket path for static assets'),
            'storage?': type('string').describe('Storage path for static assets'),
            'filename?': type('string').describe('Filename for the static asset'),
          }),
        )
          .or('null')
          .describe('Configuration for serving static assets (s3 bucket, storage path, filename)'),
        is_flow: type('boolean').describe(
          'True if script_path points to a flow, false if it points to a script',
        ),
        http_method: HttpMethodSchema.describe(
          'HTTP method (get, post, put, delete, patch) that triggers this endpoint',
        ),
        'authentication_resource_path?': type('string | null').describe(
          'Path to the resource containing authentication configuration (for api_key, basic_http, custom_script, signature methods)',
        ),
        'is_async?': type('boolean').describe('Deprecated, use request_type instead'),
        'request_type?': HttpRequestTypeSchema.describe(
          "How the request is handled - 'sync' waits for result, 'async' returns job ID immediately, 'sync_sse' streams results via Server-Sent Events",
        ),
        authentication_method: AuthenticationMethodSchema.describe(
          "How requests are authenticated - 'none' (public), 'windmill' (Windmill token), 'api_key', 'basic_http', 'custom_script', 'signature'",
        ),
        is_static_website: type('boolean').describe(
          'If true, serves static files from S3/storage instead of running a script',
        ),
        'wrap_body?': type('boolean').describe(
          "If true, wraps the request body in a 'body' parameter",
        ),
        'mode?': TriggerModeSchema,
        'raw_string?': type('boolean').describe(
          'If true, passes the request body as a raw string instead of parsing as JSON',
        ),
        'allowed_origins?': type(
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              ),
            ).array(),
          ).and(type('unknown[] <= 100')),
        )
          .or('null')
          .describe(
            "Origins allowed to call this route cross-origin, matched against the request's Origin header (ignoring case) and echoed back on a match. When set, the list governs both the preflight and the response, overriding any Access-Control-Allow-Origin the runnable returns via wm_headers. Use ['*'] to opt out of any restriction, including the http_route_default_allowed_origins instance setting. An empty list is not a configuration and resolves exactly as null does. When null, the instance setting applies, or Access-Control-Allow-Origin: * if it is unset. Ignored on a static website, which has no authentication of its own and so hands out public files: restricting which browsers may read them protects nothing while breaking cross-origin webfonts and fetches. A single-file static asset is not exempt, since it can carry an authentication_method.",
          ),
        'error_handler_path?': type('string').describe(
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
        ),
        'error_handler_args?': ScriptArgsSchema.describe('Arguments to pass to the error handler'),
        'retry?': RetrySchema.describe('Retry configuration for failed executions'),
        'permissioned_as?': type('string').describe(
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
        ),
        'preserve_permissioned_as?': type('boolean').describe(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
        ),
        'labels?': 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHttpTriggersUpdatePath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        script_path: type('string').describe(
          'Path to the script or flow to execute when triggered',
        ),
        'route_path?': type('string').describe(
          "The URL route path that will trigger this endpoint (e.g., 'api/myendpoint'). Must NOT start with a /.",
        ),
        'summary?': type('string | null').describe(
          'Short summary describing the purpose of this trigger',
        ),
        'description?': type('string | null').describe(
          'Detailed description of what this trigger does',
        ),
        'workspaced_route?': type('boolean').describe(
          'If true, the route includes the workspace ID in the path',
        ),
        'static_asset_config?': type(
          type({
            s3: type('string').describe('S3 bucket path for static assets'),
            'storage?': type('string').describe('Storage path for static assets'),
            'filename?': type('string').describe('Filename for the static asset'),
          }),
        )
          .or('null')
          .describe('Configuration for serving static assets (s3 bucket, storage path, filename)'),
        'authentication_resource_path?': type('string | null').describe(
          'Path to the resource containing authentication configuration (for api_key, basic_http, custom_script, signature methods)',
        ),
        is_flow: type('boolean').describe(
          'True if script_path points to a flow, false if it points to a script',
        ),
        http_method: HttpMethodSchema.describe(
          'HTTP method (get, post, put, delete, patch) that triggers this endpoint',
        ),
        'is_async?': type('boolean').describe('Deprecated, use request_type instead'),
        'request_type?': HttpRequestTypeSchema.describe(
          "How the request is handled - 'sync' waits for result, 'async' returns job ID immediately, 'sync_sse' streams results via Server-Sent Events",
        ),
        authentication_method: AuthenticationMethodSchema.describe(
          "How requests are authenticated - 'none' (public), 'windmill' (Windmill token), 'api_key', 'basic_http', 'custom_script', 'signature'",
        ),
        is_static_website: type('boolean').describe(
          'If true, serves static files from S3/storage instead of running a script',
        ),
        'wrap_body?': type('boolean').describe(
          "If true, wraps the request body in a 'body' parameter",
        ),
        'raw_string?': type('boolean').describe(
          'If true, passes the request body as a raw string instead of parsing as JSON',
        ),
        'allowed_origins?': type(
          type(
            type(
              type('string').narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              ),
            ).array(),
          ).and(type('unknown[] <= 100')),
        )
          .or('null')
          .describe(
            "Origins allowed to call this route cross-origin, matched against the request's Origin header (ignoring case) and echoed back on a match. When set, the list governs both the preflight and the response, overriding any Access-Control-Allow-Origin the runnable returns via wm_headers. Use ['*'] to opt out of any restriction, including the http_route_default_allowed_origins instance setting. An empty list is not a configuration and resolves exactly as null does. When null, the instance setting applies, or Access-Control-Allow-Origin: * if it is unset. Ignored on a static website, which has no authentication of its own and so hands out public files: restricting which browsers may read them protects nothing while breaking cross-origin webfonts and fetches. A single-file static asset is not exempt, since it can carry an authentication_method.",
          ),
        'error_handler_path?': type('string').describe(
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
        ),
        'error_handler_args?': ScriptArgsSchema.describe('Arguments to pass to the error handler'),
        'retry?': RetrySchema.describe('Retry configuration for failed executions'),
        'permissioned_as?': type('string').describe(
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
        ),
        'preserve_permissioned_as?': type('boolean').describe(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
        ),
        'labels?': 'string[]',
        kind: 'unknown',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceHttpTriggersDeletePath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceHttpTriggersGetPath: t.procedure
    .input(type({ workspace: 'string', path: 'string', 'get_draft?': 'boolean' }))
    .output(type(HttpTriggerSchema).and(UserDraftOverlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceHttpTriggersList: t.procedure
    .input(
      type({
        workspace: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'path?': 'string',
        'is_flow?': 'boolean',
        'path_start?': 'string',
        'label?': 'string',
        'include_draft_only?': 'boolean',
      }),
    )
    .output(type(HttpTriggerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceHttpTriggersExistsPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHttpTriggersRouteExists: t.procedure
    .input(
      type({
        workspace: 'string',
        route_path: 'string',
        http_method: HttpMethodSchema,
        'trigger_path?': 'string',
        'workspaced_route?': 'boolean',
      }),
    )
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHttpTriggersSetmodePath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        mode: TriggerModeSchema,
        'force?': type('boolean').describe(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWebsocketTriggersCreate: t.procedure
    .input(
      type({
        workspace: 'string',
        path: type('string').describe(
          'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
        ),
        script_path: type('string').describe(
          'Path to the script or flow to execute when a message is received',
        ),
        is_flow: type('boolean').describe(
          'True if script_path points to a flow, false if it points to a script',
        ),
        url: type('string').describe(
          'The WebSocket URL to connect to (can be a static URL or computed by a runnable)',
        ),
        'mode?': TriggerModeSchema,
        filters: type(TriggerFilterSchema)
          .array()
          .describe(
            'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
          ),
        'filter_logic?': type("'and' | 'or'").describe(
          "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
        ),
        'run_on_filter_error?': type('boolean').describe(
          'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
        ),
        'initial_messages?': type(type(WebsocketTriggerInitialMessageSchema).array())
          .or('null')
          .describe(
            'Messages to send immediately after connecting (can be raw strings or computed by runnables)',
          ),
        'url_runnable_args?': type(ScriptArgsSchema)
          .or('null')
          .describe('Arguments to pass to the script/flow that computes the WebSocket URL'),
        can_return_message: type('boolean').describe(
          'If true, the script can return a message to send back through the WebSocket',
        ),
        can_return_error_result: type('boolean').describe(
          'If true, error results are sent back through the WebSocket',
        ),
        'heartbeat?': type(WebsocketHeartbeatSchema)
          .or('null')
          .describe('Optional periodic heartbeat message configuration'),
        'error_handler_path?': type('string').describe(
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
        ),
        'error_handler_args?': ScriptArgsSchema.describe('Arguments to pass to the error handler'),
        'retry?': RetrySchema.describe('Retry configuration for failed executions'),
        'permissioned_as?': type('string').describe(
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
        ),
        'preserve_permissioned_as?': type('boolean').describe(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
        ),
        'labels?': 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWebsocketTriggersUpdatePath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        url: type('string').describe(
          'The WebSocket URL to connect to (can be a static URL or computed by a runnable)',
        ),
        script_path: type('string').describe(
          'Path to the script or flow to execute when a message is received',
        ),
        is_flow: type('boolean').describe(
          'True if script_path points to a flow, false if it points to a script',
        ),
        filters: type(TriggerFilterSchema)
          .array()
          .describe(
            'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
          ),
        'filter_logic?': type("'and' | 'or'").describe(
          "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
        ),
        'run_on_filter_error?': type('boolean').describe(
          'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
        ),
        'initial_messages?': type(type(WebsocketTriggerInitialMessageSchema).array())
          .or('null')
          .describe(
            'Messages to send immediately after connecting (can be raw strings or computed by runnables)',
          ),
        'url_runnable_args?': type(ScriptArgsSchema)
          .or('null')
          .describe('Arguments to pass to the script/flow that computes the WebSocket URL'),
        can_return_message: type('boolean').describe(
          'If true, the script can return a message to send back through the WebSocket',
        ),
        can_return_error_result: type('boolean').describe(
          'If true, error results are sent back through the WebSocket',
        ),
        'heartbeat?': type(WebsocketHeartbeatSchema)
          .or('null')
          .describe('Optional periodic heartbeat message configuration'),
        'error_handler_path?': type('string').describe(
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
        ),
        'error_handler_args?': ScriptArgsSchema.describe('Arguments to pass to the error handler'),
        'retry?': RetrySchema.describe('Retry configuration for failed executions'),
        'permissioned_as?': type('string').describe(
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
        ),
        'preserve_permissioned_as?': type('boolean').describe(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
        ),
        'labels?': 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceWebsocketTriggersDeletePath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWebsocketTriggersGetPath: t.procedure
    .input(type({ workspace: 'string', path: 'string', 'get_draft?': 'boolean' }))
    .output(type(WebsocketTriggerSchema).and(UserDraftOverlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWebsocketTriggersList: t.procedure
    .input(
      type({
        workspace: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'path?': 'string',
        'is_flow?': 'boolean',
        'path_start?': 'string',
        'label?': 'string',
        'include_draft_only?': 'boolean',
      }),
    )
    .output(type(WebsocketTriggerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWebsocketTriggersExistsPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWebsocketTriggersSetmodePath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        mode: TriggerModeSchema,
        'force?': type('boolean').describe(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWebsocketTriggersTest: t.procedure
    .input(
      type({
        workspace: 'string',
        url: 'string',
        'url_runnable_args?': ScriptArgsSchema,
        can_return_message: 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceKafkaTriggersCreate: t.procedure
    .input(
      type({
        workspace: 'string',
        path: type('string').describe(
          'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
        ),
        script_path: type('string').describe(
          'Path to the script or flow to execute when a message is received',
        ),
        is_flow: type('boolean').describe(
          'True if script_path points to a flow, false if it points to a script',
        ),
        kafka_resource_path: type('string').describe(
          'Path to the Kafka resource containing connection configuration',
        ),
        group_id: type('string').describe('Kafka consumer group ID for this trigger'),
        topics: type('string[]').describe('Array of Kafka topic names to subscribe to'),
        filters: type(TriggerFilterSchema)
          .array()
          .describe(
            'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
          ),
        'filter_logic?': type("'and' | 'or'").describe(
          "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
        ),
        'run_on_filter_error?': type('boolean').describe(
          'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
        ),
        'auto_offset_reset?': type("'latest' | 'earliest'").describe(
          'Initial offset behavior when consumer group has no committed offset.',
        ),
        'auto_commit?': type('boolean').describe(
          'When true (default), offsets are committed automatically after receiving each message. When false, you must manually commit offsets using the commit_offsets endpoint.',
        ),
        'mode?': TriggerModeSchema,
        'error_handler_path?': type('string').describe(
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
        ),
        'error_handler_args?': ScriptArgsSchema.describe('Arguments to pass to the error handler'),
        'retry?': RetrySchema.describe('Retry configuration for failed executions'),
        'permissioned_as?': type('string').describe(
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
        ),
        'preserve_permissioned_as?': type('boolean').describe(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
        ),
        'labels?': 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceKafkaTriggersUpdatePath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        kafka_resource_path: type('string').describe(
          'Path to the Kafka resource containing connection configuration',
        ),
        group_id: type('string').describe('Kafka consumer group ID for this trigger'),
        topics: type('string[]').describe('Array of Kafka topic names to subscribe to'),
        filters: type(TriggerFilterSchema)
          .array()
          .describe(
            'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
          ),
        'filter_logic?': type("'and' | 'or'").describe(
          "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
        ),
        'run_on_filter_error?': type('boolean').describe(
          'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
        ),
        'auto_offset_reset?': type("'latest' | 'earliest'").describe(
          'Initial offset behavior when consumer group has no committed offset.',
        ),
        'auto_commit?': type('boolean').describe(
          'When true (default), offsets are committed automatically after receiving each message. When false, you must manually commit offsets using the commit_offsets endpoint.',
        ),
        script_path: type('string').describe(
          'Path to the script or flow to execute when a message is received',
        ),
        is_flow: type('boolean').describe(
          'True if script_path points to a flow, false if it points to a script',
        ),
        'error_handler_path?': type('string').describe(
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
        ),
        'error_handler_args?': ScriptArgsSchema.describe('Arguments to pass to the error handler'),
        'retry?': RetrySchema.describe('Retry configuration for failed executions'),
        'permissioned_as?': type('string').describe(
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
        ),
        'preserve_permissioned_as?': type('boolean').describe(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
        ),
        'labels?': 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceKafkaTriggersDeletePath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceKafkaTriggersGetPath: t.procedure
    .input(type({ workspace: 'string', path: 'string', 'get_draft?': 'boolean' }))
    .output(type(KafkaTriggerSchema).and(UserDraftOverlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceKafkaTriggersList: t.procedure
    .input(
      type({
        workspace: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'path?': 'string',
        'is_flow?': 'boolean',
        'path_start?': 'string',
        'label?': 'string',
        'include_draft_only?': 'boolean',
      }),
    )
    .output(type(KafkaTriggerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceKafkaTriggersExistsPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceKafkaTriggersSetmodePath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        mode: TriggerModeSchema,
        'force?': type('boolean').describe(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceKafkaTriggersTest: t.procedure
    .input(type({ workspace: 'string', connection: type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceKafkaTriggersResetOffsetsPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceKafkaTriggersCommitOffsetsPath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNatsTriggersCreate: t.procedure
    .input(
      type({
        workspace: 'string',
        path: type('string').describe(
          'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
        ),
        script_path: type('string').describe(
          'Path to the script or flow to execute when a message is received',
        ),
        is_flow: type('boolean').describe(
          'True if script_path points to a flow, false if it points to a script',
        ),
        nats_resource_path: type('string').describe(
          'Path to the NATS resource containing connection configuration',
        ),
        use_jetstream: type('boolean').describe(
          'If true, uses NATS JetStream for durable message delivery',
        ),
        'stream_name?': type('string | null').describe(
          'JetStream stream name (required when use_jetstream is true)',
        ),
        'consumer_name?': type('string | null').describe(
          'JetStream consumer name (required when use_jetstream is true)',
        ),
        subjects: type('string[]').describe('Array of NATS subjects to subscribe to'),
        'mode?': TriggerModeSchema,
        'error_handler_path?': type('string').describe(
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
        ),
        'error_handler_args?': ScriptArgsSchema.describe('Arguments to pass to the error handler'),
        'retry?': RetrySchema.describe('Retry configuration for failed executions'),
        'permissioned_as?': type('string').describe(
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
        ),
        'preserve_permissioned_as?': type('boolean').describe(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
        ),
        'labels?': 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNatsTriggersUpdatePath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        nats_resource_path: type('string').describe(
          'Path to the NATS resource containing connection configuration',
        ),
        use_jetstream: type('boolean').describe(
          'If true, uses NATS JetStream for durable message delivery',
        ),
        'stream_name?': type('string | null').describe(
          'JetStream stream name (required when use_jetstream is true)',
        ),
        'consumer_name?': type('string | null').describe(
          'JetStream consumer name (required when use_jetstream is true)',
        ),
        subjects: type('string[]').describe('Array of NATS subjects to subscribe to'),
        script_path: type('string').describe(
          'Path to the script or flow to execute when a message is received',
        ),
        is_flow: type('boolean').describe(
          'True if script_path points to a flow, false if it points to a script',
        ),
        'error_handler_path?': type('string').describe(
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
        ),
        'error_handler_args?': ScriptArgsSchema.describe('Arguments to pass to the error handler'),
        'retry?': RetrySchema.describe('Retry configuration for failed executions'),
        'permissioned_as?': type('string').describe(
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
        ),
        'preserve_permissioned_as?': type('boolean').describe(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
        ),
        'labels?': 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceNatsTriggersDeletePath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNatsTriggersGetPath: t.procedure
    .input(type({ workspace: 'string', path: 'string', 'get_draft?': 'boolean' }))
    .output(type(NatsTriggerSchema).and(UserDraftOverlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNatsTriggersList: t.procedure
    .input(
      type({
        workspace: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'path?': 'string',
        'is_flow?': 'boolean',
        'path_start?': 'string',
        'label?': 'string',
        'include_draft_only?': 'boolean',
      }),
    )
    .output(type(NatsTriggerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNatsTriggersExistsPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNatsTriggersSetmodePath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        mode: TriggerModeSchema,
        'force?': type('boolean').describe(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNatsTriggersTest: t.procedure
    .input(type({ workspace: 'string', connection: type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceSqsTriggersCreate: t.procedure
    .input(
      type({
        workspace: 'string',
        queue_url: type('string').describe(
          'The full URL of the AWS SQS queue to poll for messages',
        ),
        aws_auth_resource_type: AwsAuthResourceTypeSchema.describe(
          "Authentication type - 'credentials' for access key/secret, 'oidc' for OpenID Connect",
        ),
        aws_resource_path: type('string').describe(
          'Path to the AWS resource containing credentials or OIDC configuration',
        ),
        'message_attributes?': type('string[] | null').describe(
          'Array of SQS message attribute names to include with each message',
        ),
        path: type('string').describe(
          'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
        ),
        script_path: type('string').describe(
          'Path to the script or flow to execute when a message is received',
        ),
        is_flow: type('boolean').describe(
          'True if script_path points to a flow, false if it points to a script',
        ),
        'mode?': TriggerModeSchema,
        'error_handler_path?': type('string').describe(
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
        ),
        'error_handler_args?': ScriptArgsSchema.describe('Arguments to pass to the error handler'),
        'retry?': RetrySchema.describe('Retry configuration for failed executions'),
        'permissioned_as?': type('string').describe(
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
        ),
        'preserve_permissioned_as?': type('boolean').describe(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
        ),
        'labels?': 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceSqsTriggersUpdatePath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        queue_url: type('string').describe(
          'The full URL of the AWS SQS queue to poll for messages',
        ),
        aws_auth_resource_type: AwsAuthResourceTypeSchema.describe(
          "Authentication type - 'credentials' for access key/secret, 'oidc' for OpenID Connect",
        ),
        aws_resource_path: type('string').describe(
          'Path to the AWS resource containing credentials or OIDC configuration',
        ),
        'message_attributes?': type('string[] | null').describe(
          'Array of SQS message attribute names to include with each message',
        ),
        script_path: type('string').describe(
          'Path to the script or flow to execute when a message is received',
        ),
        is_flow: type('boolean').describe(
          'True if script_path points to a flow, false if it points to a script',
        ),
        'mode?': TriggerModeSchema,
        'error_handler_path?': type('string').describe(
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
        ),
        'error_handler_args?': ScriptArgsSchema.describe('Arguments to pass to the error handler'),
        'retry?': RetrySchema.describe('Retry configuration for failed executions'),
        'permissioned_as?': type('string').describe(
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
        ),
        'preserve_permissioned_as?': type('boolean').describe(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
        ),
        'labels?': 'string[]',
        enabled: 'unknown',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceSqsTriggersDeletePath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSqsTriggersGetPath: t.procedure
    .input(type({ workspace: 'string', path: 'string', 'get_draft?': 'boolean' }))
    .output(type(SqsTriggerSchema).and(UserDraftOverlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSqsTriggersList: t.procedure
    .input(
      type({
        workspace: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'path?': 'string',
        'is_flow?': 'boolean',
        'path_start?': 'string',
        'label?': 'string',
        'include_draft_only?': 'boolean',
      }),
    )
    .output(type(SqsTriggerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSqsTriggersExistsPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceSqsTriggersSetmodePath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        mode: TriggerModeSchema,
        'force?': type('boolean').describe(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceSqsTriggersTest: t.procedure
    .input(type({ workspace: 'string', connection: type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersIntegrationsList: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type(WorkspaceIntegrationsSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersIntegrationsWorkspaceApps: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type(NativeServiceNameSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersIntegrationsServiceNameRequiredScopes: t.procedure
    .input(type({ workspace: 'string', service_name: NativeServiceNameSchema }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersIntegrationsServiceNameExists: t.procedure
    .input(type({ workspace: 'string', service_name: NativeServiceNameSchema }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNativeTriggersIntegrationsServiceNameCreate: t.procedure
    .input(
      type({
        workspace: 'string',
        service_name: NativeServiceNameSchema,
        client_id: type('string').describe('The OAuth client ID for the workspace'),
        client_secret: type('string').describe('The OAuth client secret for the workspace'),
        base_url: type('string.url').describe('The base URL of the workspace'),
        'redirect_uri?': type('string.url').describe(
          'The redirect URI registered on the OAuth app. Absent for an app saved before it was stored, which uses the workspace settings page.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNativeTriggersIntegrationsServiceNameGenerateConnectUrl: t.procedure
    .input(
      type({ workspace: 'string', service_name: NativeServiceNameSchema, 'scopes?': 'string[]' }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersIntegrationsServiceNameInstanceSharingAvailable: t.procedure
    .input(type({ workspace: 'string', service_name: NativeServiceNameSchema }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersIntegrationsServiceNameConnections: t.procedure
    .input(type({ workspace: 'string', service_name: NativeServiceNameSchema }))
    .output(type(NativeTriggerConnectionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceNativeTriggersIntegrationsServiceNameConnectionsDelete: t.procedure
    .input(type({ workspace: 'string', service_name: NativeServiceNameSchema, path: 'string' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNativeTriggersIntegrationsServiceNameWorkspaceConnection: t.procedure
    .input(
      type({
        workspace: 'string',
        service_name: NativeServiceNameSchema,
        'path?': type('string | null').describe('The connection to share, or null to stop sharing'),
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceNativeTriggersIntegrationsServiceNameDelete: t.procedure
    .input(type({ workspace: 'string', service_name: NativeServiceNameSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNativeTriggersIntegrationsServiceNameCallback: t.procedure
    .input(
      type({
        workspace: 'string',
        service_name: NativeServiceNameSchema,
        code: 'string',
        state: 'string',
      }),
    )
    .output(TokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNativeTriggersServiceNameCreate: t.procedure
    .input(
      type({
        workspace: 'string',
        service_name: NativeServiceNameSchema,
        script_path: type('string').describe(
          'The path to the script or flow that will be triggered',
        ),
        is_flow: type('boolean').describe(
          'Whether the trigger targets a flow (true) or a script (false)',
        ),
        service_config: type('unknown').describe(
          'Service-specific configuration (e.g., event types, filters)',
        ),
        'summary?': type('string | null').describe('Short summary to be displayed when listed'),
        'enabled?': type('boolean').describe(
          "Whether the trigger starts a job when it fires. Honoured on create only, so a trigger can be registered already paused; an update ignores it and setenabled is the only way to change an existing trigger's state. Defaults to true.",
        ),
        'connection_path?': type('string | null').describe(
          "Path of the connection the trigger acts through. Honoured on create only; an update keeps the trigger's connection. When omitted on create, the caller's only usable connection for the service is used.",
        ),
      }),
    )
    .output(CreateTriggerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNativeTriggersServiceNameUpdateExternalId: t.procedure
    .input(
      type({
        workspace: 'string',
        service_name: NativeServiceNameSchema,
        external_id: 'string',
        script_path: type('string').describe(
          'The path to the script or flow that will be triggered',
        ),
        is_flow: type('boolean').describe(
          'Whether the trigger targets a flow (true) or a script (false)',
        ),
        service_config: type('unknown').describe(
          'Service-specific configuration (e.g., event types, filters)',
        ),
        'summary?': type('string | null').describe('Short summary to be displayed when listed'),
        'enabled?': type('boolean').describe(
          "Whether the trigger starts a job when it fires. Honoured on create only, so a trigger can be registered already paused; an update ignores it and setenabled is the only way to change an existing trigger's state. Defaults to true.",
        ),
        'connection_path?': type('string | null').describe(
          "Path of the connection the trigger acts through. Honoured on create only; an update keeps the trigger's connection. When omitted on create, the caller's only usable connection for the service is used.",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersServiceNameGetExternalId: t.procedure
    .input(
      type({ workspace: 'string', service_name: NativeServiceNameSchema, external_id: 'string' }),
    )
    .output(NativeTriggerWithExternalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceNativeTriggersServiceNameDeleteExternalId: t.procedure
    .input(
      type({ workspace: 'string', service_name: NativeServiceNameSchema, external_id: 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNativeTriggersServiceNameSetenabledExternalId: t.procedure
    .input(
      type({
        workspace: 'string',
        service_name: NativeServiceNameSchema,
        external_id: 'string',
        enabled: 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersServiceNameList: t.procedure
    .input(
      type({
        workspace: 'string',
        service_name: NativeServiceNameSchema,
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'path?': 'string',
        'is_flow?': 'boolean',
        'label?': 'string',
        'include_draft_only?': 'boolean',
      }),
    )
    .output(type(NativeTriggerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersServiceNameExistsExternalId: t.procedure
    .input(
      type({ workspace: 'string', service_name: NativeServiceNameSchema, external_id: 'string' }),
    )
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNativeTriggersServiceNameSync: t.procedure
    .input(type({ workspace: 'string', service_name: NativeServiceNameSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersNextcloudEvents: t.procedure
    .input(type({ workspace: 'string', 'connection_path?': 'string' }))
    .output(type(NextCloudEventTypeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersGoogleCalendars: t.procedure
    .input(type({ workspace: 'string', 'connection_path?': 'string' }))
    .output(type(GoogleCalendarEntrySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersGoogleDriveFiles: t.procedure
    .input(
      type({
        workspace: 'string',
        'connection_path?': 'string',
        'q?': 'string',
        'parent_id?': 'string',
        'page_token?': 'string',
        'shared_with_me?': 'boolean',
      }),
    )
    .output(GoogleDriveFilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersGoogleDriveSharedDrives: t.procedure
    .input(type({ workspace: 'string', 'connection_path?': 'string' }))
    .output(type(SharedDriveEntrySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersGithubRepos: t.procedure
    .input(type({ workspace: 'string', 'connection_path?': 'string' }))
    .output(type(GithubRepoEntrySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceMqttTriggersCreate: t.procedure
    .input(
      type({
        workspace: 'string',
        mqtt_resource_path: type('string').describe(
          'Path to the MQTT resource containing broker connection configuration',
        ),
        subscribe_topics: type(MqttSubscribeTopicSchema)
          .array()
          .describe('Array of MQTT topics to subscribe to, each with topic name and QoS level'),
        'client_id?': type('string | null').describe('MQTT client ID for this connection'),
        'v3_config?': type(MqttV3ConfigSchema)
          .or('null')
          .describe('MQTT v3 specific configuration (clean_session)'),
        'v5_config?': type(MqttV5ConfigSchema)
          .or('null')
          .describe(
            'MQTT v5 specific configuration (clean_start, topic_alias_maximum, session_expiry_interval)',
          ),
        'client_version?': type(MqttClientVersionSchema)
          .or('null')
          .describe("MQTT protocol version ('v3' or 'v5')"),
        path: type('string').describe(
          'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
        ),
        script_path: type('string').describe(
          'Path to the script or flow to execute when a message is received',
        ),
        is_flow: type('boolean').describe(
          'True if script_path points to a flow, false if it points to a script',
        ),
        'mode?': TriggerModeSchema,
        'error_handler_path?': type('string').describe(
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
        ),
        'error_handler_args?': ScriptArgsSchema.describe('Arguments to pass to the error handler'),
        'retry?': RetrySchema.describe('Retry configuration for failed executions'),
        'permissioned_as?': type('string').describe(
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
        ),
        'preserve_permissioned_as?': type('boolean').describe(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
        ),
        'labels?': 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceMqttTriggersUpdatePath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        mqtt_resource_path: type('string').describe(
          'Path to the MQTT resource containing broker connection configuration',
        ),
        subscribe_topics: type(MqttSubscribeTopicSchema)
          .array()
          .describe('Array of MQTT topics to subscribe to, each with topic name and QoS level'),
        'client_id?': type('string | null').describe('MQTT client ID for this connection'),
        'v3_config?': type(MqttV3ConfigSchema)
          .or('null')
          .describe('MQTT v3 specific configuration (clean_session)'),
        'v5_config?': type(MqttV5ConfigSchema)
          .or('null')
          .describe(
            'MQTT v5 specific configuration (clean_start, topic_alias_maximum, session_expiry_interval)',
          ),
        'client_version?': type(MqttClientVersionSchema)
          .or('null')
          .describe("MQTT protocol version ('v3' or 'v5')"),
        script_path: type('string').describe(
          'Path to the script or flow to execute when a message is received',
        ),
        is_flow: type('boolean').describe(
          'True if script_path points to a flow, false if it points to a script',
        ),
        'mode?': TriggerModeSchema,
        'error_handler_path?': type('string').describe(
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
        ),
        'error_handler_args?': ScriptArgsSchema.describe('Arguments to pass to the error handler'),
        'retry?': RetrySchema.describe('Retry configuration for failed executions'),
        'permissioned_as?': type('string').describe(
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
        ),
        'preserve_permissioned_as?': type('boolean').describe(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
        ),
        'labels?': 'string[]',
        enabled: 'unknown',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceMqttTriggersDeletePath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceMqttTriggersGetPath: t.procedure
    .input(type({ workspace: 'string', path: 'string', 'get_draft?': 'boolean' }))
    .output(type(MqttTriggerSchema).and(UserDraftOverlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceMqttTriggersList: t.procedure
    .input(
      type({
        workspace: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'path?': 'string',
        'is_flow?': 'boolean',
        'path_start?': 'string',
        'label?': 'string',
        'include_draft_only?': 'boolean',
      }),
    )
    .output(type(MqttTriggerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceMqttTriggersExistsPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceMqttTriggersSetmodePath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        mode: TriggerModeSchema,
        'force?': type('boolean').describe(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceMqttTriggersTest: t.procedure
    .input(type({ workspace: 'string', connection: type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAmqpTriggersCreate: t.procedure
    .input(
      type({
        workspace: 'string',
        amqp_resource_path: type('string').describe(
          'Path to the AMQP resource containing broker connection configuration',
        ),
        queue_name: type('string').describe('Name of the queue to consume messages from'),
        'exchange?': type(AmqpExchangeSchema)
          .or('null')
          .describe('Optional exchange binding for the consumed queue'),
        'options?': type(AmqpOptionsSchema)
          .or('null')
          .describe('Optional consumer options (queue declaration, prefetch)'),
        path: type('string').describe(
          'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`.',
        ),
        script_path: type('string').describe(
          'Path to the script or flow to execute when a message is received',
        ),
        is_flow: type('boolean').describe(
          'True if script_path points to a flow, false if it points to a script',
        ),
        'mode?': TriggerModeSchema,
        'error_handler_path?': type('string').describe(
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
        ),
        'error_handler_args?': ScriptArgsSchema.describe('Arguments to pass to the error handler'),
        'retry?': RetrySchema.describe('Retry configuration for failed executions'),
        'permissioned_as?': type('string').describe(
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
        ),
        'preserve_permissioned_as?': type('boolean').describe(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
        ),
        'labels?': 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAmqpTriggersUpdatePath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        amqp_resource_path: type('string').describe(
          'Path to the AMQP resource containing broker connection configuration',
        ),
        queue_name: type('string').describe('Name of the queue to consume messages from'),
        'exchange?': type(AmqpExchangeSchema)
          .or('null')
          .describe('Optional exchange binding for the consumed queue'),
        'options?': type(AmqpOptionsSchema)
          .or('null')
          .describe('Optional consumer options (queue declaration, prefetch)'),
        script_path: type('string').describe(
          'Path to the script or flow to execute when a message is received',
        ),
        is_flow: type('boolean').describe(
          'True if script_path points to a flow, false if it points to a script',
        ),
        'mode?': TriggerModeSchema,
        'error_handler_path?': type('string').describe(
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
        ),
        'error_handler_args?': ScriptArgsSchema.describe('Arguments to pass to the error handler'),
        'retry?': RetrySchema.describe('Retry configuration for failed executions'),
        'permissioned_as?': type('string').describe(
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
        ),
        'preserve_permissioned_as?': type('boolean').describe(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
        ),
        'labels?': 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceAmqpTriggersDeletePath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAmqpTriggersGetPath: t.procedure
    .input(type({ workspace: 'string', path: 'string', 'get_draft?': 'boolean' }))
    .output(type(AmqpTriggerSchema).and(UserDraftOverlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAmqpTriggersList: t.procedure
    .input(
      type({
        workspace: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'path?': 'string',
        'is_flow?': 'boolean',
        'path_start?': 'string',
        'label?': 'string',
        'include_draft_only?': 'boolean',
      }),
    )
    .output(type(AmqpTriggerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAmqpTriggersExistsPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAmqpTriggersSetmodePath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        mode: TriggerModeSchema,
        'force?': type('boolean').describe(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAmqpTriggersTest: t.procedure
    .input(
      type({
        workspace: 'string',
        amqp_resource_path: type('string').describe(
          'Path to the AMQP resource containing broker connection configuration',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGcpTriggersCreate: t.procedure
    .input(
      type({
        workspace: 'string',
        'gcp_resource_path?': type('string').describe(
          "Path to the GCP resource containing service account credentials for authentication. Omit to authenticate with the instance's application default credentials, which only workspace admins may select.",
        ),
        'project_id?': type('string').describe(
          'GCP project the client operates in. Defaults to the project of the credentials. Topics and subscriptions given as fully qualified names are reached whatever it is.',
        ),
        subscription_mode: SubscriptionModeSchema,
        topic_id: type('string').describe(
          'Google Cloud Pub/Sub topic ID to subscribe to. Accepts a bare ID or a fully qualified name (projects/<project>/topics/<id>).',
        ),
        'subscription_id?': type('string').describe(
          'Google Cloud Pub/Sub subscription ID. Accepts a bare ID or a fully qualified name (projects/<project>/subscriptions/<id>).',
        ),
        'base_endpoint?': type('string').describe('Base URL for push delivery endpoint.'),
        'delivery_type?': DeliveryTypeSchema,
        'delivery_config?': type(PushConfigSchema).or('null'),
        path: type('string').describe(
          'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
        ),
        script_path: type('string').describe(
          'Path to the script or flow to execute when a message is received.',
        ),
        is_flow: type('boolean').describe(
          'True if script_path points to a flow, false if it points to a script.',
        ),
        'mode?': TriggerModeSchema,
        'auto_acknowledge_msg?': type('boolean').describe(
          'If true, automatically acknowledge messages after processing.',
        ),
        'ack_deadline?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 10 & number.integer <= 600',
        ).describe(
          "Time in seconds within which the message must be acknowledged. If not provided, defaults to the subscription's acknowledgment deadline (600 seconds).",
        ),
        'error_handler_path?': type('string').describe(
          'Path to a script or flow to run when the triggered job fails.',
        ),
        'error_handler_args?': ScriptArgsSchema.describe('Arguments to pass to the error handler.'),
        'retry?': RetrySchema.describe('Retry configuration for failed executions.'),
        'permissioned_as?': type('string').describe(
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
        ),
        'preserve_permissioned_as?': type('boolean').describe(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
        ),
        'labels?': 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGcpTriggersUpdatePath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        'gcp_resource_path?': type('string').describe(
          "Path to the GCP resource containing service account credentials for authentication. Omit to authenticate with the instance's application default credentials, which only workspace admins may select.",
        ),
        'project_id?': type('string').describe(
          'GCP project the client operates in. Defaults to the project of the credentials. Topics and subscriptions given as fully qualified names are reached whatever it is.',
        ),
        subscription_mode: SubscriptionModeSchema,
        topic_id: type('string').describe(
          'Google Cloud Pub/Sub topic ID to subscribe to. Accepts a bare ID or a fully qualified name (projects/<project>/topics/<id>).',
        ),
        'subscription_id?': type('string').describe(
          'Google Cloud Pub/Sub subscription ID. Accepts a bare ID or a fully qualified name (projects/<project>/subscriptions/<id>).',
        ),
        'base_endpoint?': type('string').describe('Base URL for push delivery endpoint.'),
        'delivery_type?': DeliveryTypeSchema,
        'delivery_config?': type(PushConfigSchema).or('null'),
        script_path: type('string').describe(
          'Path to the script or flow to execute when a message is received.',
        ),
        is_flow: type('boolean').describe(
          'True if script_path points to a flow, false if it points to a script.',
        ),
        'mode?': TriggerModeSchema,
        'auto_acknowledge_msg?': type('boolean').describe(
          'If true, automatically acknowledge messages after processing.',
        ),
        'ack_deadline?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 10 & number.integer <= 600',
        ).describe(
          "Time in seconds within which the message must be acknowledged. If not provided, defaults to the subscription's acknowledgment deadline (600 seconds).",
        ),
        'error_handler_path?': type('string').describe(
          'Path to a script or flow to run when the triggered job fails.',
        ),
        'error_handler_args?': ScriptArgsSchema.describe('Arguments to pass to the error handler.'),
        'retry?': RetrySchema.describe('Retry configuration for failed executions.'),
        'permissioned_as?': type('string').describe(
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
        ),
        'preserve_permissioned_as?': type('boolean').describe(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
        ),
        'labels?': 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceGcpTriggersDeletePath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGcpTriggersGetPath: t.procedure
    .input(type({ workspace: 'string', path: 'string', 'get_draft?': 'boolean' }))
    .output(type(GcpTriggerSchema).and(UserDraftOverlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGcpTriggersList: t.procedure
    .input(
      type({
        workspace: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'path?': 'string',
        'is_flow?': 'boolean',
        'path_start?': 'string',
        'label?': 'string',
        'include_draft_only?': 'boolean',
      }),
    )
    .output(type(GcpTriggerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGcpTriggersExistsPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGcpTriggersSetmodePath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        mode: TriggerModeSchema,
        'force?': type('boolean').describe(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGcpTriggersTest: t.procedure
    .input(type({ workspace: 'string', connection: type({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceGcpTriggersSubscriptionsDeletePath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        subscription_id: 'string',
        'project_id?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceGcpTriggersSubscriptionsDelete: t.procedure
    .input(type({ workspace: 'string', subscription_id: 'string', 'project_id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGcpTriggersTopicsListPath: t.procedure
    .input(type({ workspace: 'string', path: 'string', 'project_id?': 'string' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGcpTriggersTopicsList: t.procedure
    .input(type({ workspace: 'string', 'project_id?': 'string' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGcpTriggersSubscriptionsListPath: t.procedure
    .input(
      type({ workspace: 'string', path: 'string', topic_id: 'string', 'project_id?': 'string' }),
    )
    .output(type('string[]'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGcpTriggersSubscriptionsList: t.procedure
    .input(type({ workspace: 'string', topic_id: 'string', 'project_id?': 'string' }))
    .output(type('string[]'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAzureTriggersCreate: t.procedure
    .input(
      type({
        workspace: 'string',
        azure_resource_path: 'string',
        azure_mode: AzureModeSchema,
        scope_resource_id: 'string',
        'topic_name?': 'string | null',
        subscription_name: 'string',
        'base_endpoint?': type('string').describe(
          'Base URL for push delivery endpoints (push modes only).',
        ),
        'event_type_filters?': 'string[]',
        path: type('string').describe(
          'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
        ),
        script_path: 'string',
        is_flow: 'boolean',
        'mode?': TriggerModeSchema,
        'error_handler_path?': 'string',
        'error_handler_args?': ScriptArgsSchema,
        'retry?': RetrySchema,
        'permissioned_as?': 'string',
        'preserve_permissioned_as?': 'boolean',
        'labels?': 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAzureTriggersUpdatePath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        azure_resource_path: 'string',
        azure_mode: AzureModeSchema,
        scope_resource_id: 'string',
        'topic_name?': 'string | null',
        subscription_name: 'string',
        'base_endpoint?': type('string').describe(
          'Base URL for push delivery endpoints (push modes only).',
        ),
        'event_type_filters?': 'string[]',
        script_path: 'string',
        is_flow: 'boolean',
        'mode?': TriggerModeSchema,
        'error_handler_path?': 'string',
        'error_handler_args?': ScriptArgsSchema,
        'retry?': RetrySchema,
        'permissioned_as?': 'string',
        'preserve_permissioned_as?': 'boolean',
        'labels?': 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceAzureTriggersDeletePath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAzureTriggersGetPath: t.procedure
    .input(type({ workspace: 'string', path: 'string', 'get_draft?': 'boolean' }))
    .output(type(AzureTriggerSchema).and(UserDraftOverlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAzureTriggersList: t.procedure
    .input(
      type({
        workspace: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'path?': 'string',
        'is_flow?': 'boolean',
        'path_start?': 'string',
        'include_draft_only?': 'boolean',
      }),
    )
    .output(type(AzureTriggerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAzureTriggersExistsPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAzureTriggersSetmodePath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        mode: TriggerModeSchema,
        'force?': type('boolean').describe(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAzureTriggersTest: t.procedure
    .input(type({ workspace: 'string', azure_resource_path: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAzureTriggersNamespacesTopicsListPath: t.procedure
    .input(type({ workspace: 'string', path: 'string', scope_resource_id: 'string' }))
    .output(type(type({})).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAzureTriggersNamespacesSubscriptionsListPath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        scope_resource_id: 'string',
        topic_name: 'string',
      }),
    )
    .output(type(type({})).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceAzureTriggersSubscriptionsDeletePath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        azure_mode: AzureModeSchema,
        scope_resource_id: 'string',
        'topic_name?': 'string | null',
        subscription_name: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAzureTriggersNamespacesListPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(type(AzureArmResourceSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAzureTriggersBasicTopicsListPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(type(AzureArmResourceSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePostgresTriggersPostgresVersionPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePostgresTriggersIsValidPostgresConfigurationPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspacePostgresTriggersCreateTemplateScript: t.procedure
    .input(
      type({
        workspace: 'string',
        postgres_resource_path: 'string',
        relations: type(RelationsSchema).array(),
        language: LanguageSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePostgresTriggersGetTemplateScriptId: t.procedure
    .input(type({ workspace: 'string', id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePostgresTriggersSlotListPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(type(SlotListSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspacePostgresTriggersSlotCreatePath: t.procedure
    .input(type({ workspace: 'string', path: 'string', 'name?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspacePostgresTriggersSlotDeletePath: t.procedure
    .input(type({ workspace: 'string', path: 'string', 'name?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePostgresTriggersPublicationListPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePostgresTriggersPublicationGetPublicationPath: t.procedure
    .input(type({ workspace: 'string', path: 'string', publication: 'string' }))
    .output(PublicationDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspacePostgresTriggersPublicationCreatePublicationPath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        publication: 'string',
        'table_to_track?': type(RelationsSchema).array(),
        transaction_to_track: 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspacePostgresTriggersPublicationUpdatePublicationPath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        publication: 'string',
        'table_to_track?': type(RelationsSchema).array(),
        transaction_to_track: 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspacePostgresTriggersPublicationDeletePublicationPath: t.procedure
    .input(type({ workspace: 'string', path: 'string', publication: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspacePostgresTriggersCreate: t.procedure
    .input(
      type({
        workspace: 'string',
        'replication_slot_name?': type('string').describe(
          'Name of the PostgreSQL logical replication slot to use',
        ),
        'publication_name?': type('string').describe(
          'Name of the PostgreSQL publication to subscribe to for change data capture',
        ),
        path: type('string').describe(
          'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
        ),
        script_path: type('string').describe(
          'Path to the script or flow to execute when database changes are detected',
        ),
        is_flow: type('boolean').describe(
          'True if script_path points to a flow, false if it points to a script',
        ),
        'mode?': TriggerModeSchema,
        postgres_resource_path: type('string').describe(
          'Path to the PostgreSQL resource containing connection configuration',
        ),
        'publication?': PublicationDataSchema.describe(
          'Configuration for creating/managing the publication (tables, operations)',
        ),
        'error_handler_path?': type('string').describe(
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
        ),
        'error_handler_args?': ScriptArgsSchema.describe('Arguments to pass to the error handler'),
        'retry?': RetrySchema.describe('Retry configuration for failed executions'),
        'permissioned_as?': type('string').describe(
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
        ),
        'preserve_permissioned_as?': type('boolean').describe(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
        ),
        'labels?': 'string[]',
        enabled: 'unknown',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspacePostgresTriggersUpdatePath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        replication_slot_name: type('string').describe(
          'Name of the PostgreSQL logical replication slot to use',
        ),
        publication_name: type('string').describe(
          'Name of the PostgreSQL publication to subscribe to for change data capture',
        ),
        script_path: type('string').describe(
          'Path to the script or flow to execute when database changes are detected',
        ),
        is_flow: type('boolean').describe(
          'True if script_path points to a flow, false if it points to a script',
        ),
        'mode?': TriggerModeSchema,
        postgres_resource_path: type('string').describe(
          'Path to the PostgreSQL resource containing connection configuration',
        ),
        'publication?': PublicationDataSchema.describe(
          'Configuration for creating/managing the publication (tables, operations)',
        ),
        'error_handler_path?': type('string').describe(
          'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
        ),
        'error_handler_args?': ScriptArgsSchema.describe('Arguments to pass to the error handler'),
        'retry?': RetrySchema.describe('Retry configuration for failed executions'),
        'permissioned_as?': type('string').describe(
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
        ),
        'preserve_permissioned_as?': type('boolean').describe(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
        ),
        'labels?': 'string[]',
        enabled: 'unknown',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspacePostgresTriggersDeletePath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePostgresTriggersGetPath: t.procedure
    .input(type({ workspace: 'string', path: 'string', 'get_draft?': 'boolean' }))
    .output(type(PostgresTriggerSchema).and(UserDraftOverlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePostgresTriggersList: t.procedure
    .input(
      type({
        workspace: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'path?': 'string',
        'is_flow?': 'boolean',
        'path_start?': 'string',
        'label?': 'string',
        'include_draft_only?': 'boolean',
      }),
    )
    .output(type(PostgresTriggerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePostgresTriggersExistsPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspacePostgresTriggersSetmodePath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        mode: TriggerModeSchema,
        'force?': type('boolean').describe(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspacePostgresTriggersTest: t.procedure
    .input(type({ workspace: 'string', database: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceEmailTriggersCreate: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        script_path: 'string',
        local_part: 'string',
        'workspaced_local_part?': 'boolean',
        is_flow: 'boolean',
        'error_handler_path?': 'string',
        'error_handler_args?': ScriptArgsSchema,
        'retry?': RetrySchema,
        'mode?': TriggerModeSchema,
        'permissioned_as?': type('string').describe(
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
        ),
        'preserve_permissioned_as?': type('boolean').describe(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
        ),
        'labels?': 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceEmailTriggersUpdatePath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        script_path: 'string',
        'local_part?': 'string',
        'workspaced_local_part?': 'boolean',
        is_flow: 'boolean',
        'error_handler_path?': 'string',
        'error_handler_args?': ScriptArgsSchema,
        'retry?': RetrySchema,
        'permissioned_as?': type('string').describe(
          'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
        ),
        'preserve_permissioned_as?': type('boolean').describe(
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
        ),
        'labels?': 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceEmailTriggersDeletePath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceEmailTriggersGetPath: t.procedure
    .input(type({ workspace: 'string', path: 'string', 'get_draft?': 'boolean' }))
    .output(type(EmailTriggerSchema).and(UserDraftOverlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceEmailTriggersList: t.procedure
    .input(
      type({
        workspace: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'path?': 'string',
        'is_flow?': 'boolean',
        'path_start?': 'string',
        'label?': 'string',
        'include_draft_only?': 'boolean',
      }),
    )
    .output(type(EmailTriggerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceEmailTriggersExistsPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceEmailTriggersLocalPartExists: t.procedure
    .input(
      type({
        workspace: 'string',
        local_part: 'string',
        'workspaced_local_part?': 'boolean',
        'trigger_path?': 'string',
      }),
    )
    .output(type('boolean'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceEmailTriggersSetmodePath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        mode: TriggerModeSchema,
        'force?': type('boolean').describe(
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGroupsList: t.procedure
    .input(type({ workspace: 'string', 'page?': 'number.integer', 'per_page?': 'number.integer' }))
    .output(type(GroupSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGroupsListnames: t.procedure
    .input(type({ workspace: 'string', 'only_member_of?': 'boolean' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGroupsCreate: t.procedure
    .input(type({ workspace: 'string', name: 'string', 'summary?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGroupsUpdateName: t.procedure
    .input(type({ workspace: 'string', name: 'string', 'summary?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceGroupsDeleteName: t.procedure
    .input(type({ workspace: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGroupsGetName: t.procedure
    .input(type({ workspace: 'string', name: 'string' }))
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGroupsAdduserName: t.procedure
    .input(type({ workspace: 'string', name: 'string', 'username?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGroupsRemoveuserName: t.procedure
    .input(type({ workspace: 'string', name: 'string', 'username?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGroupsHistoryGetName: t.procedure
    .input(
      type({
        workspace: 'string',
        name: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
      }),
    )
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceTriggersHistoryList: t.procedure
    .input(
      type({
        workspace: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'trigger_kind?': 'string',
        'path?': 'string',
      }),
    )
    .output(type(TriggerHistoryEntrySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFoldersList: t.procedure
    .input(type({ workspace: 'string', 'page?': 'number.integer', 'per_page?': 'number.integer' }))
    .output(type(FolderSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFoldersListnames: t.procedure
    .input(
      type({
        workspace: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'only_member_of?': 'boolean',
      }),
    )
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFoldersCreate: t.procedure
    .input(
      type({
        workspace: 'string',
        name: 'string',
        'display_name?': type('string').describe('Defaults to the name.'),
        'summary?': 'string',
        'owners?': 'string[]',
        'extra_perms?': type({ '[string]': 'boolean' }),
        'default_permissioned_as?': FolderDefaultPermissionedAsSchema,
        'labels?': 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFoldersUpdateName: t.procedure
    .input(
      type({
        workspace: 'string',
        name: 'string',
        'summary?': 'string',
        'display_name?': 'string',
        'owners?': 'string[]',
        'extra_perms?': type({ '[string]': 'boolean' }),
        'default_permissioned_as?': FolderDefaultPermissionedAsSchema,
        'labels?': 'string[]',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceFoldersDeleteName: t.procedure
    .input(type({ workspace: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFoldersGetName: t.procedure
    .input(type({ workspace: 'string', name: 'string' }))
    .output(FolderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFoldersExistsName: t.procedure
    .input(type({ workspace: 'string', name: 'string' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFoldersGetusageName: t.procedure
    .input(type({ workspace: 'string', name: 'string' }))
    .output(
      type({
        scripts: 'number',
        flows: 'number',
        apps: 'number',
        resources: type('number').describe('resources other than AI agents'),
        agents: type('number').describe('saved AI agents (resources of type `ai_agent`)'),
        variables: 'number',
        schedules: 'number',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFoldersAddownerName: t.procedure
    .input(type({ workspace: 'string', name: 'string', owner: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFoldersRemoveownerName: t.procedure
    .input(type({ workspace: 'string', name: 'string', owner: 'string', 'write?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFoldersHistoryGetName: t.procedure
    .input(
      type({
        workspace: 'string',
        name: 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
      }),
    )
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAccessGet: t.procedure
    .input(type({ workspace: 'string', principal: 'string' }))
    .output(PrincipalAccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAclsGetKindPath: t.procedure
    .input(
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
    )
    .output(type({ '[string]': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAclsAddKindPath: t.procedure
    .input(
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
        owner: 'string',
        'write?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAclsRemoveKindPath: t.procedure
    .input(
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
        owner: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceCaptureSetConfig: t.procedure
    .input(
      type({
        workspace: 'string',
        trigger_kind: CaptureTriggerKindSchema,
        path: 'string',
        is_flow: 'boolean',
        'trigger_config?': type({}),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceCapturePingConfigTriggerKindRunnableKindPath: t.procedure
    .input(
      type({
        workspace: 'string',
        trigger_kind: CaptureTriggerKindSchema,
        runnable_kind: "'script' | 'flow'",
        path: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceCaptureGetConfigsRunnableKindPath: t.procedure
    .input(type({ workspace: 'string', runnable_kind: "'script' | 'flow'", path: 'string' }))
    .output(type(CaptureConfigSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceCaptureListRunnableKindPath: t.procedure
    .input(
      type({
        workspace: 'string',
        runnable_kind: "'script' | 'flow'",
        path: 'string',
        'trigger_kind?': CaptureTriggerKindSchema,
        'page?': 'number.integer',
        'per_page?': 'number.integer',
      }),
    )
    .output(type(CaptureSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceCaptureMoveRunnableKindPath: t.procedure
    .input(
      type({
        workspace: 'string',
        runnable_kind: "'script' | 'flow'",
        path: 'string',
        'new_path?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceCaptureId: t.procedure
    .input(type({ workspace: 'string', id: 'number.integer' }))
    .output(CaptureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceCaptureId: t.procedure
    .input(type({ workspace: 'string', id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFavoritesStar: t.procedure
    .input(
      type({
        workspace: 'string',
        'path?': 'string',
        'favorite_kind?': "'flow' | 'app' | 'script' | 'raw_app' | 'asset' | 'agent'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFavoritesUnstar: t.procedure
    .input(
      type({
        workspace: 'string',
        'path?': 'string',
        'favorite_kind?': "'flow' | 'app' | 'script' | 'raw_app' | 'asset' | 'agent'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceInputsHistory: t.procedure
    .input(
      type({
        workspace: 'string',
        'runnable_id?': 'string',
        'runnable_type?': RunnableTypeSchema,
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'args?': 'string',
        'include_preview?': 'boolean',
      }),
    )
    .output(type(InputSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceInputsJobOrInputIdArgs: t.procedure
    .input(
      type({
        workspace: 'string',
        jobOrInputId: 'string',
        'input?': 'boolean',
        'allow_large?': 'boolean',
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceInputsList: t.procedure
    .input(
      type({
        workspace: 'string',
        'runnable_id?': 'string',
        'runnable_type?': RunnableTypeSchema,
        'page?': 'number.integer',
        'per_page?': 'number.integer',
      }),
    )
    .output(type(InputSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceInputsCreate: t.procedure
    .input(
      type({
        workspace: 'string',
        'runnable_id?': 'string',
        'runnable_type?': RunnableTypeSchema,
        name: 'string',
        args: type({}),
        created_by: 'unknown',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceInputsUpdate: t.procedure
    .input(type({ workspace: 'string', id: 'string', name: 'string', is_public: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceInputsDeleteInput: t.procedure
    .input(type({ workspace: 'string', input: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobHelpersDuckdbConnectionSettings: t.procedure
    .input(type({ workspace: 'string', 's3_resource?': S3ResourceSchema }))
    .output(type({ 'connection_settings_str?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobHelpersV2DuckdbConnectionSettings: t.procedure
    .input(type({ workspace: 'string', 's3_resource_path?': 'string' }))
    .output(type({ connection_settings_str: 'string', 'azure_container_path?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobHelpersPolarsConnectionSettings: t.procedure
    .input(type({ workspace: 'string', 's3_resource?': S3ResourceSchema }))
    .output(
      type({
        endpoint_url: 'string',
        'key?': 'string',
        'secret?': 'string',
        use_ssl: 'boolean',
        cache_regions: 'boolean',
        client_kwargs: PolarsClientKwargsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobHelpersV2PolarsConnectionSettings: t.procedure
    .input(type({ workspace: 'string', 's3_resource_path?': 'string' }))
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobHelpersV2S3ResourceInfo: t.procedure
    .input(type({ workspace: 'string', 's3_resource_path?': 'string' }))
    .output(S3ResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersV2S3ProxyBucket: t.procedure
    .input(type({ workspace: 'string', 'storage?': 'string' }))
    .output(type({ 'bucket?': 'string | null' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersTestConnection: t.procedure
    .input(type({ workspace: 'string', 'storage?': 'string', 's3_resource_path?': 'string' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersStorageUsage: t.procedure
    .input(type({ workspace: 'string', 'refresh?': 'boolean' }))
    .output(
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
          .describe('only present on Community Edition, where workspace storage is capped'),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersListStoredFiles: t.procedure
    .input(
      type({
        workspace: 'string',
        max_keys: 'number.integer',
        'marker?': 'string',
        'prefix?': 'string',
        'search?': 'string',
        'storage?': 'string',
        's3_resource_path?': 'string',
      }),
    )
    .output(
      type({
        'next_marker?': 'string',
        windmill_large_files: type(WindmillLargeFileSchema).array(),
        'restricted_access?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersListStoredFilesPaged: t.procedure
    .input(
      type({
        workspace: 'string',
        'prefix?': 'string',
        'max_keys?': 'number.integer >= 1 & number.integer <= 1000',
        'page_token?': 'string',
        'storage?': 'string',
        's3_resource_path?': 'string',
      }),
    )
    .output(
      type({
        folders: type(StorageFolderSchema).array(),
        files: type(StorageFileSchema).array(),
        'next_page_token?': type('string').describe('When set, more entries remain at this level'),
        restricted_access: 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersLoadFileMetadata: t.procedure
    .input(
      type({
        workspace: 'string',
        file_key: 'string',
        'storage?': 'string',
        's3_resource_path?': 'string',
      }),
    )
    .output(WindmillFileMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersLoadFilePreview: t.procedure
    .input(
      type({
        workspace: 'string',
        file_key: 'string',
        'file_size_in_bytes?': 'number.integer',
        'file_mime_type?': 'string',
        'csv_separator?': 'string',
        'csv_has_header?': 'boolean',
        'read_bytes_from?': 'number.integer',
        'read_bytes_length?': 'number.integer',
        'storage?': 'string',
        's3_resource_path?': 'string',
      }),
    )
    .output(WindmillFilePreviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersListGitRepoFiles: t.procedure
    .input(
      type({
        workspace: 'string',
        max_keys: 'number.integer',
        'marker?': 'string',
        'prefix?': type('string').describe(
          'Must follow format gitrepos/{workspace_id}/{resource_path}/...',
        ),
        'storage?': 'string',
      }),
    )
    .output(
      type({
        'next_marker?': 'string',
        windmill_large_files: type(WindmillLargeFileSchema).array(),
        'restricted_access?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersLoadGitRepoFilePreview: t.procedure
    .input(
      type({
        workspace: 'string',
        file_key: type('string').describe(
          'Must follow format gitrepos/{workspace_id}/{resource_path}/...',
        ),
        'file_size_in_bytes?': 'number.integer',
        'file_mime_type?': 'string',
        'csv_separator?': 'string',
        'csv_has_header?': 'boolean',
        'read_bytes_from?': 'number.integer',
        'read_bytes_length?': 'number.integer',
        'storage?': 'string',
      }),
    )
    .output(WindmillFilePreviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersLoadGitRepoFileMetadata: t.procedure
    .input(
      type({
        workspace: 'string',
        file_key: type('string').describe(
          'Must follow format gitrepos/{workspace_id}/{resource_path}/...',
        ),
        'storage?': 'string',
      }),
    )
    .output(WindmillFileMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersCheckS3FolderExists: t.procedure
    .input(type({ workspace: 'string', file_key: 'string', 'marker_file?': 'string' }))
    .output(
      type({
        exists: type('boolean').describe('Whether the path exists'),
        is_folder: type('boolean').describe('Whether the path is a folder (true) or file (false)'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersLoadParquetPreviewPath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        'offset?': 'number',
        'limit?': 'number',
        'sort_col?': 'string',
        'sort_desc?': 'boolean',
        'search_col?': 'string',
        'search_term?': 'string',
        'storage?': 'string',
        's3_resource_path?': 'string',
        'filters?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersLoadTableCountPath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        'search_col?': 'string',
        'search_term?': 'string',
        'storage?': 'string',
        's3_resource_path?': 'string',
        'csv_separator?': 'string',
        'csv_has_header?': 'boolean',
        'filters?': 'string',
      }),
    )
    .output(type({ 'count?': 'number' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersLoadCsvPreviewPath: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        'offset?': 'number',
        'limit?': 'number',
        'sort_col?': 'string',
        'sort_desc?': 'boolean',
        'search_col?': 'string',
        'search_term?': 'string',
        'storage?': 'string',
        's3_resource_path?': 'string',
        'csv_separator?': 'string',
        'csv_has_header?': 'boolean',
        'filters?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceJobHelpersDeleteS3File: t.procedure
    .input(
      type({
        workspace: 'string',
        file_key: 'string',
        'storage?': 'string',
        's3_resource_path?': 'string',
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersMoveS3File: t.procedure
    .input(
      type({
        workspace: 'string',
        src_file_key: 'string',
        dest_file_key: 'string',
        'storage?': 'string',
        's3_resource_path?': 'string',
      }),
    )
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobHelpersUploadS3File: t.procedure
    .input(
      type({
        workspace: 'string',
        'file_key?': 'string',
        'file_extension?': 'string',
        's3_resource_path?': 'string',
        'resource_type?': 'string',
        'storage?': 'string',
        'content_type?': 'string',
        'content_disposition?': 'string',
      }),
    )
    .output(type({ file_key: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobHelpersUploadGitRepoFileToInstanceStorage: t.procedure
    .input(
      type({
        workspace: 'string',
        'file_key?': 'string',
        'file_extension?': 'string',
        's3_resource_path?': 'string',
        'resource_type?': 'string',
        'storage?': 'string',
        'content_type?': 'string',
        'content_disposition?': 'string',
      }),
    )
    .output(type({ file_key: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersDownloadS3File: t.procedure
    .input(
      type({
        workspace: 'string',
        file_key: 'string',
        's3_resource_path?': 'string',
        'resource_type?': 'string',
        'storage?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersDownloadS3ParquetFileAsCsv: t.procedure
    .input(
      type({
        workspace: 'string',
        file_key: 'string',
        's3_resource_path?': 'string',
        'resource_type?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobMetricsGetId: t.procedure
    .input(
      type({
        workspace: 'string',
        id: 'string.uuid',
        'timeseries_max_datapoints?': 'number.integer',
        'from_timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to_timestamp?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(
      type({
        'metrics_metadata?': type(MetricMetadataSchema).array(),
        'scalar_metrics?': type(ScalarMetricSchema).array(),
        'timeseries_metrics?': type(TimeseriesMetricSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobMetricsSetProgressId: t.procedure
    .input(
      type({
        workspace: 'string',
        id: 'string.uuid',
        'percent?': 'number.integer',
        'flow_job_id?': 'string.uuid',
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobMetricsGetProgressId: t.procedure
    .input(type({ workspace: 'string', id: 'string.uuid' }))
    .output(type('number.integer'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceConcurrencyGroupsListJobs: t.procedure
    .input(
      type({
        'concurrency_key?': 'string',
        'row_limit?': 'number',
        workspace: 'string',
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
        'running?': 'boolean',
        'scheduled_for_before_now?': 'boolean',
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
        'allow_wildcards?': 'boolean',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'trigger_kind?': 'string',
        'is_skipped?': 'boolean',
        'resolved?': 'boolean',
        'is_flow_step?': 'boolean',
        'has_null_parent?': 'boolean',
        'success?': 'boolean',
        'status?': "'success' | 'failure' | 'canceled' | 'skipped'",
        'all_workspaces?': 'boolean',
        'is_not_schedule?': 'boolean',
      }),
    )
    .output(ExtendedJobsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAssetsList: t.procedure
    .input(
      type({
        workspace: 'string',
        'per_page?': 'number.integer >= 1 & number.integer <= 1000',
        'cursor_created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'cursor_id?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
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
    )
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAssetsListByUsages: t.procedure
    .input(
      type({
        workspace: 'string',
        usages: type(type({ path: 'string', kind: AssetUsageKindSchema })).array(),
      }),
    )
    .output(
      type(
        type(
          type({
            path: 'string',
            kind: AssetKindSchema,
            'access_type?': AssetUsageAccessTypeSchema,
          }),
        ).array(),
      ).array(),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAssetsListFavorites: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type(type({ path: type('string').describe('The asset path') })).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAssetsGraph: t.procedure
    .input(
      type({
        workspace: 'string',
        'asset_kinds?': 'string',
        'folder?': 'string',
        'dbt_script_hash?': 'string',
      }),
    )
    .output(AssetGraphSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAssetsColumnLineage: t.procedure
    .input(
      type({
        workspace: 'string',
        asset_path: type('string[]').and(type('1 <= unknown[] <= 1000')),
        'dbt_script_hash?': 'string',
      }),
    )
    .output(DbtColumnLineageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAssetsMacros: t.procedure
    .input(type({ workspace: 'string' }))
    .output(
      type(
        type({
          name: 'string',
          params: type('string').describe('verbatim parameter list'),
          body: type('string').describe('verbatim body after AS [TABLE]'),
          is_table: 'boolean',
          provider_path: type('string').describe('path of the `// macros` library script'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAssetsPipelines: t.procedure
    .input(type({ workspace: 'string' }))
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAssetsPartitions: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(type(MaterializedPartitionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsDbtResumableId: t.procedure
    .input(type({ workspace: 'string', id: 'string.uuid' }))
    .output(type('string.uuid | null'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsDbtResumableScriptPPath: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(type('string.uuid | null'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsDbtGraphId: t.procedure
    .input(
      type({
        workspace: 'string',
        id: 'string.uuid',
        'asset_kinds?': 'string',
        'folder?': 'string',
        'dbt_script_hash?': 'string',
      }),
    )
    .output(AssetGraphSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsDbtColumnLineageId: t.procedure
    .input(
      type({
        workspace: 'string',
        id: 'string.uuid',
        asset_path: type('string[]').and(type('1 <= unknown[] <= 1000')),
      }),
    )
    .output(DbtColumnLineageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsRunProgressId: t.procedure
    .input(type({ workspace: 'string', id: 'string.uuid' }))
    .output(type(AssetProgressSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsRunAssetsId: t.procedure
    .input(type({ workspace: 'string', id: 'string.uuid' }))
    .output(
      type({
        truncated: type('boolean').describe('whether the run touched more assets than are listed'),
        assets: type(
          type({
            path: 'string',
            kind: AssetKindSchema,
            'access_type?': AssetUsageAccessTypeSchema,
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAssetsPartitionsInRange: t.procedure
    .input(
      type({
        workspace: 'string',
        path: 'string',
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(PartitionsInRangeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAssetsAssetSchemas: t.procedure
    .input(type({ workspace: 'string', path: 'string' }))
    .output(type(AssetSchemaVersionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceVolumesList: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type(VolumeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceVolumesStorage: t.procedure
    .input(type({ workspace: 'string' }))
    .output(type('string | null'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceVolumesCreate: t.procedure
    .input(type({ workspace: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceVolumesDeleteName: t.procedure
    .input(type({ workspace: 'string', name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubPublishDraft: t.procedure
    .input(
      type({
        workspace: 'string',
        folder: 'string',
        slug: HubProjectSlugSchema,
        name: 'string',
        summary: 'string',
        'readme?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubScripts: t.procedure
    .input(
      type({
        workspace: 'string',
        folder: 'string',
        summary: 'string',
        app: 'string',
        'description?': 'string',
        'kind?': 'string',
        content: 'string',
        language: 'string',
        'schema?': type({}),
        'lockfile?': 'string',
        'path?': 'string',
        'source_path?': 'string',
        project_slug: HubProjectSlugSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubFlows: t.procedure
    .input(
      type({
        workspace: 'string',
        folder: 'string',
        flow: PublishFlowInnerSchema,
        apps: 'string[]',
        'path?': 'string',
        'source_path?': 'string',
        project_slug: HubProjectSlugSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubApps: t.procedure
    .input(
      type({
        workspace: 'string',
        folder: 'string',
        app: type({}),
        apps: 'string[]',
        'description?': 'string',
        summary: 'string',
        'path?': 'string',
        'source_path?': 'string',
        project_slug: HubProjectSlugSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubRawApps: t.procedure
    .input(
      type({
        workspace: 'string',
        folder: 'string',
        raw: 'string',
        apps: 'string[]',
        'description?': 'string',
        summary: 'string',
        'path?': 'string',
        'source_path?': 'string',
        project_slug: HubProjectSlugSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubRawAppsIdRecording: t.procedure
    .input(
      type({
        workspace: 'string',
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        folder: 'string',
        'recording?': type({}),
        project_slug: HubProjectSlugSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubScriptsAskIdRecording: t.procedure
    .input(
      type({
        workspace: 'string',
        ask_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        folder: 'string',
        'recording?': type({}),
        project_slug: HubProjectSlugSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubFlowsFlowIdRecording: t.procedure
    .input(
      type({
        workspace: 'string',
        flow_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        folder: 'string',
        'recording?': type({}),
        project_slug: HubProjectSlugSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubProjectsSlugPipelineRecording: t.procedure
    .input(
      type({
        workspace: 'string',
        slug: HubProjectSlugSchema,
        folder: 'string',
        'recording?': type({}),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubResourceTypes: t.procedure
    .input(
      type({
        workspace: 'string',
        folder: 'string',
        name: 'string',
        'schema?': type({}),
        'description?': 'string',
        project_slug: HubProjectSlugSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubResources: t.procedure
    .input(
      type({
        workspace: 'string',
        folder: 'string',
        resources: type(PublishResourceBodySchema).array(),
        project_slug: HubProjectSlugSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubTriggers: t.procedure
    .input(
      type({
        workspace: 'string',
        folder: 'string',
        triggers: type(PublishTriggerBodySchema).array(),
        project_slug: HubProjectSlugSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubMigrations: t.procedure
    .input(
      type({
        workspace: 'string',
        folder: 'string',
        migrations: type(PublishMigrationBodySchema).array(),
        project_slug: HubProjectSlugSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceHubProjectsSlugExport: t.procedure
    .input(
      type({
        workspace: 'string',
        slug: type('string')
          .and(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'folder?': 'string',
        'version?': 'number.integer >= 1',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubProjectsSlugLogo: t.procedure
    .input(
      type({
        workspace: 'string',
        slug: HubProjectSlugSchema,
        folder: 'string',
        logo: type(
          type({
            b64: type('string').describe('base64-encoded image bytes (decoded size max 512KB)'),
            mime: "'image/png' | 'image/svg+xml'",
          }),
        )
          .or('null')
          .describe("the logo to set, or null to clear the project's current logo"),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubProjectsSlugSubmit: t.procedure
    .input(
      type({
        workspace: 'string',
        slug: type('string')
          .and(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        folder: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubProjectsSlugWithdraw: t.procedure
    .input(
      type({
        workspace: 'string',
        slug: type('string')
          .and(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        folder: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubProjectsSlugDiscardUpdate: t.procedure
    .input(
      type({
        workspace: 'string',
        slug: type('string')
          .and(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        folder: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceHubProjects: t.procedure.input(type({ workspace: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWWorkspaceHubProject: t.procedure
    .input(type({ workspace: 'string', folder: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
