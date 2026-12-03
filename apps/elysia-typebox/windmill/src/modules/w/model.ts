import { t, type UnwrapSchema } from 'elysia'
import {
  AIConfigSchema,
  AIProviderModelSchema,
  AISessionBackupSchema,
  AISessionBackupCursorSchema,
  AISessionBackupListingSchema,
  AISessionBackupPushSchema,
  AITokenUsageBucketSchema,
  AITokenUsageEventSchema,
  AmqpTriggerSchema,
  AppHistorySchema,
  AppWithLastVersionSchema,
  AssetKindSchema,
  AssetProgressSchema,
  AssetSchemaVersionSchema,
  AssetUsageAccessTypeSchema,
  AssetUsageKindSchema,
  AuditLogSchema,
  AutoInviteConfigSchema,
  AzureArmResourceSchema,
  AzureTriggerSchema,
  CaptureSchema,
  CaptureConfigSchema,
  CaptureTriggerKindSchema,
  CiTestResultSchema,
  CompletedJobSchema,
  ContextualVariableSchema,
  ContractWarningSchema,
  CreateVariableSchema,
  CriticalAlertSchema,
  DataMetricSchema,
  DataTableSchemaSchema,
  DataTableSettingsSchema,
  DataTableTablesSchema,
  DatatableMigrationSchema,
  DatatableMigrationWithStatusSchema,
  DatatableRoleTenantsSchema,
  DbtWarehousesSchema,
  DependencyDependentSchema,
  DependencyMapSchema,
  DependentsAmountSchema,
  DeploymentRequestSchema,
  DeploymentRequestEligibleDeployerSchema,
  DraftItemRefSchema,
  DucklakeSettingsSchema,
  EditFlowSchema,
  EmailTriggerSchema,
  ErrorHandlerConfigSchema,
  EvalCaseSchema,
  EvalDatasetSchema,
  EvalExperimentSchema,
  EvalSubjectSchema,
  ExperimentRowSchema,
  ExportableCompletedJobSchema,
  ExportableQueuedJobSchema,
  FlowSchema,
  FlowConversationSchema,
  FlowConversationMessageSchema,
  FlowStatusSchema,
  FlowValueSchema,
  FlowVersionSchema,
  FolderSchema,
  FolderDefaultPermissionedAsSchema,
  ForkRoleMappingSchema,
  GcpTriggerSchema,
  GitRepositorySettingsSchema,
  GithubRepoEntrySchema,
  GitlabProjectSchema,
  GoogleCalendarEntrySchema,
  GroupSchema,
  HttpMethodSchema,
  HttpTriggerSchema,
  InputSchema,
  InputTransformSchema,
  InstanceAISummarySchema,
  JobSchema,
  KafkaTriggerSchema,
  LargeFileStorageSchema,
  ListableAppSchema,
  ListableRawAppSchema,
  ListableResourceSchema,
  ListableScriptSchema,
  ListableVariableSchema,
  MaterializedPartitionSchema,
  MetricMetadataSchema,
  MqttTriggerSchema,
  NativeServiceNameSchema,
  NativeTriggerSchema,
  NativeTriggerConnectionSchema,
  NatsTriggerSchema,
  NewEvalCaseSchema,
  NewHttpTriggerSchema,
  NextCloudEventTypeSchema,
  OpenFlowWPathSchema,
  OperatorSettingsSchema,
  PolarsClientKwargsSchema,
  PolicySchema,
  PostgresTriggerSchema,
  ProtectionRulesSchema,
  ProtectionRulesetSchema,
  QueuedJobSchema,
  QuotaInfoSchema,
  RawScriptForDependenciesSchema,
  RecentRunHiddenItemSchema,
  RecentRunStatusSchema,
  RemoteDeployTargetSchema,
  ResourceTypeSchema,
  ResourceVersionSchema,
  RuleBypasserGroupsSchema,
  RuleBypasserUsersSchema,
  RunnableItemSchema,
  S3ObjectSchema,
  S3ResourceSchema,
  SaveEvalCaseSchema,
  ScalarMetricSchema,
  ScheduleSchema,
  ScheduleWJobsSchema,
  ScorerSchema,
  ScorerMeanSchema,
  ScriptSchema,
  ScriptArgsSchema,
  ScriptHistorySchema,
  ScriptLangSchema,
  ScriptModuleSchema,
  SharedAiArtifactInfoSchema,
  SharedAiSessionInfoSchema,
  SharedDriveEntrySchema,
  SlackAgentChannelSchema,
  SlotListSchema,
  SqsTriggerSchema,
  StorageFileSchema,
  StorageFolderSchema,
  SuccessHandlerConfigSchema,
  TimeseriesMetricSchema,
  TrashItemSchema,
  TriggerHistoryEntrySchema,
  TriggerModeSchema,
  TruncatedTokenSchema,
  UserSchema,
  UserDraftItemKindSchema,
  UserDraftOverlaySchema,
  UserUsageSchema,
  VariableExpirationHandlerConfigSchema,
  VolumeSchema,
  WebsocketTriggerSchema,
  WindmillLargeFileSchema,
  WorkflowStatusSchema,
  WorkspaceDefaultScriptsSchema,
  WorkspaceDependenciesSchema,
  WorkspaceDeployUISettingsSchema,
  WorkspaceGitSyncSettingsSchema,
  WorkspaceIntegrationsSchema,
  WorkspaceInviteSchema,
  WorkspaceWebhookEventTypeSchema,
} from '../../components/schemas'

export const WModel = {
  getAuditLogParams: t.Object({
    workspace: t.String(),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  listAuditLogsParams: t.Object({ workspace: t.String() }),
  listAuditLogsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    before: t.Optional(t.Date()),
    after: t.Optional(t.Date()),
    username: t.Optional(t.String()),
    operation: t.Optional(t.String()),
    operations: t.Optional(t.String()),
    exclude_operations: t.Optional(t.String()),
    resource: t.Optional(t.String()),
    action_kind: t.Optional(
      t.UnionEnum(['Create', 'Update', 'Delete', 'Execute'], { default: undefined }),
    ),
    before_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    before_id_timestamp: t.Optional(t.Date()),
    all_workspaces: t.Optional(t.Boolean()),
    job_id: t.Optional(t.String({ format: 'uuid' })),
  }),
  listAuditLogsResponse200: t.Array(AuditLogSchema),
  listTrashParams: t.Object({ workspace: t.String() }),
  listTrashQuery: t.Object({
    item_kind: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listTrashResponse200: t.Array(TrashItemSchema),
  getTrashItemParams: t.Object({
    workspace: t.String(),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  restoreTrashItemParams: t.Object({
    workspace: t.String(),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  permanentlyDeleteTrashItemParams: t.Object({
    workspace: t.String(),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  emptyTrashParams: t.Object({ workspace: t.String() }),
  getUserParams: t.Object({ workspace: t.String(), username: t.String() }),
  updateUserParams: t.Object({ workspace: t.String(), username: t.String() }),
  isOwnerOfPathParams: t.Object({ workspace: t.String(), path: t.String() }),
  isOwnerOfPathResponse200: t.Boolean(),
  deleteUserParams: t.Object({ workspace: t.String(), username: t.String() }),
  offboardPreviewParams: t.Object({ workspace: t.String(), username: t.String() }),
  offboardWorkspaceUserParams: t.Object({ workspace: t.String(), username: t.String() }),
  convertUserToGroupParams: t.Object({ workspace: t.String(), username: t.String() }),
  getWorkspaceAsSuperAdminParams: t.Object({ workspace: t.String() }),
  createWorkspaceForkGitBranchParams: t.Object({ workspace: t.String() }),
  createWorkspaceForkGitBranchResponse201: t.Array(t.String({ format: 'uuid' })),
  createWorkspaceForkParams: t.Object({ workspace: t.String() }),
  createWorkspaceForkQuery: t.Object({ background: t.Optional(t.Boolean()) }),
  getForkCreationStatusParams: t.Object({
    workspace: t.String(),
    creation_id: t.String({ format: 'uuid' }),
  }),
  getForkCreationStatusResponse200: t.Object({
    status: t.UnionEnum(['running', 'completed', 'failed'], { default: undefined }),
    step: t.Optional(t.String({ description: 'the part of the copy a running fork is in' })),
    error: t.Optional(t.String()),
  }),
  attachDevWorkspaceParams: t.Object({ workspace: t.String() }),
  attachDevWorkspaceBody: t.Object({
    dev_workspace_id: t.String(),
    lock_prod_deploy: t.Optional(t.Boolean()),
    lock_prod_forking: t.Optional(t.Boolean()),
    dev_workspace_label: t.Optional(
      t.UnionEnum(['dev', 'qa', 'test', 'uat', 'staging', 'demo', 'sandbox', 'preprod'], {
        description:
          "Environment label; also names the branch the dev workspace deploys to. Omitted defaults to 'dev'",
        default: undefined,
      }),
    ),
  }),
  detachDevWorkspaceParams: t.Object({ workspace: t.String() }),
  detachDevWorkspaceBody: t.Object({ dev_workspace_id: t.String() }),
  getDevWorkspaceParams: t.Object({ workspace: t.String() }),
  getDevWorkspaceResponse200: t.Union([
    t.Object({
      id: t.String(),
      name: t.String(),
      dev_workspace_label: t.Optional(
        t.Union([
          t.String({
            description: "Environment label, e.g. 'dev' or 'staging'; null defaults to 'dev'",
          }),
          t.Null(),
        ]),
      ),
    }),
    t.Null(),
  ]),
  whoamiParams: t.Object({ workspace: t.String() }),
  getGithubAppTokenParams: t.Object({ workspace: t.String() }),
  getGithubAppTokenBody: t.Object({ job_token: t.String() }),
  getGithubAppTokenResponse200: t.Object({ token: t.String() }),
  getGithubAppRepoArchiveParams: t.Object({ workspace: t.String(), path: t.String() }),
  getGithubAppRepoArchiveQuery: t.Object({ ref: t.Optional(t.String()) }),
  installFromWorkspaceParams: t.Object({ workspace: t.String() }),
  installFromWorkspaceBody: t.Object({
    source_workspace_id: t.String({
      description: 'The ID of the workspace containing the installation to copy',
    }),
    installation_id: t.Number({ description: 'The ID of the GitHub installation to copy' }),
  }),
  deleteFromWorkspaceParams: t.Object({
    workspace: t.String(),
    installation_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  exportInstallationParams: t.Object({
    workspace: t.String(),
    installationId: t.Integer({ maximum: 9007199254740991 }),
  }),
  exportInstallationResponse200: t.Object({ jwt_token: t.Optional(t.String()) }),
  importInstallationParams: t.Object({ workspace: t.String() }),
  importInstallationBody: t.Object({ jwt_token: t.String() }),
  listGitlabProjectsParams: t.Object({ workspace: t.String() }),
  listGitlabProjectsBody: t.Object({
    base_url: t.String({ description: 'The GitLab instance, e.g. https://gitlab.com' }),
    token: t.String({
      description:
        'A project access token with the api scope, or a group token that reaches the project',
    }),
    search: t.Optional(t.String({ description: 'Narrow the list to projects matching this text' })),
  }),
  listGitlabProjectsResponse200: t.Array(GitlabProjectSchema),
  getCredentialOriginParams: t.Object({ workspace: t.String() }),
  getCredentialOriginQuery: t.Object({ path: t.String() }),
  getCredentialOriginResponse200: t.Object({
    origin: t.Optional(t.UnionEnum(['held', 'borrowed'], { default: undefined })),
    provider: t.Optional(t.Literal('gitlab')),
  }),
  setGitCredentialParams: t.Object({ workspace: t.String() }),
  setGitCredentialBody: t.Object({
    repo_url: t.String({
      description:
        'The repository the credential is for, and the key it is stored under. It is served for this repository and no other, so repointing a resource elsewhere cannot carry the token along.',
    }),
    token: t.String({ description: 'The access token, as pasted' }),
  }),
  ghesInstallationCallbackParams: t.Object({ workspace: t.String() }),
  ghesInstallationCallbackBody: t.Object({
    installation_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The GitHub App installation ID from GHES',
    }),
  }),
  inviteUserParams: t.Object({ workspace: t.String() }),
  inviteUserBody: t.Object({
    email: t.String(),
    is_admin: t.Boolean(),
    operator: t.Optional(
      t.Boolean({ description: 'Legacy role selector, true for the `operator` role.' }),
    ),
    role: t.Optional(
      t.String({
        description:
          "The workspace role to give, one of the workspace's roles. Wins over `operator`.",
      }),
    ),
    parent_workspace_id: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  addUserParams: t.Object({ workspace: t.String() }),
  addUserBody: t.Object({
    email: t.String(),
    is_admin: t.Boolean(),
    username: t.Optional(t.String()),
    operator: t.Optional(
      t.Boolean({ description: 'Legacy role selector, true for the `operator` role.' }),
    ),
    role: t.Optional(
      t.String({
        description:
          "The workspace role to give, one of the workspace's roles. Wins over `operator`.",
      }),
    ),
  }),
  createServiceAccountParams: t.Object({ workspace: t.String() }),
  createServiceAccountBody: t.Object({
    username: t.String(),
    is_admin: t.Optional(
      t.Boolean({
        description:
          'Grant the service account workspace admin. Defaults to false. Cannot be combined with operator=true.',
      }),
    ),
    operator: t.Optional(
      t.Boolean({
        description:
          'Make the service account an operator. Defaults to true for backward compatibility. Set to false to count as a developer (1 seat) instead of 0.5 seat.',
      }),
    ),
    add_to_deployers: t.Optional(
      t.Boolean({
        description:
          'Add the service account to the workspace `wm_deployers` group on creation. Recommended when the account will be used as a CLI sync / CI deploy identity so it can deploy on behalf of other users.',
      }),
    ),
  }),
  impersonateServiceAccountParams: t.Object({ workspace: t.String() }),
  impersonateServiceAccountBody: t.Object({ username: t.String() }),
  exitImpersonationParams: t.Object({ workspace: t.String() }),
  exitImpersonationBody: t.Object({ token: t.String() }),
  deleteInviteParams: t.Object({ workspace: t.String() }),
  deleteInviteBody: t.Object({ email: t.String(), is_admin: t.Boolean(), operator: t.Boolean() }),
  archiveWorkspaceParams: t.Object({ workspace: t.String() }),
  leaveWorkspaceParams: t.Object({ workspace: t.String() }),
  getWorkspaceNameParams: t.Object({ workspace: t.String() }),
  changeWorkspaceNameParams: t.Object({ workspace: t.String() }),
  changeWorkspaceNameBody: t.Object({ new_name: t.Optional(t.String()) }),
  changeWorkspaceIdParams: t.Object({ workspace: t.String() }),
  changeWorkspaceIdBody: t.Object({
    new_id: t.Optional(t.String()),
    new_name: t.Optional(t.String()),
  }),
  changeWorkspaceColorParams: t.Object({ workspace: t.String() }),
  changeWorkspaceColorBody: t.Object({ color: t.Optional(t.String()) }),
  whoisParams: t.Object({ workspace: t.String(), username: t.String() }),
  updateOperatorSettingsParams: t.Object({ workspace: t.String() }),
  listWorkspaceRolesParams: t.Object({ workspace: t.String() }),
  updateWorkspaceRoleOverridesParams: t.Object({ workspace: t.String() }),
  compareWorkspacesParams: t.Object({ workspace: t.String(), target_workspace_id: t.String() }),
  seedFullDiffScanParams: t.Object({ workspace: t.String(), target_workspace_id: t.String() }),
  seedFullDiffScanResponse200: t.Object({
    candidates: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of candidate items the comparison will evaluate',
    }),
    scanned_at: t.Date(),
  }),
  resetDiffTallyParams: t.Object({ workspace: t.String(), fork_workspace_id: t.String() }),
  resetDiffTallyResponse200: t.Unknown(),
  listPendingInvitesParams: t.Object({ workspace: t.String() }),
  listPendingInvitesResponse200: t.Array(WorkspaceInviteSchema),
  getPublicSettingsParams: t.Object({ workspace: t.String() }),
  getPublicSettingsResponse200: t.Object({
    workspace_id: t.String(),
    slack_name: t.Optional(t.String()),
    slack_team_id: t.Optional(t.String()),
    teams_team_id: t.Optional(t.String()),
    teams_team_name: t.Optional(t.String()),
    teams_team_guid: t.Optional(t.String()),
    large_file_storage: t.Optional(LargeFileStorageSchema),
    datatable: t.Optional(DataTableSettingsSchema),
    deploy_ui: t.Optional(WorkspaceDeployUISettingsSchema),
    mute_critical_alerts: t.Optional(t.Boolean()),
    add_admins_and_developers_to_forks: t.Boolean({
      description:
        'Whether every new fork of this workspace starts with its admins and developers as members, keeping their role.',
    }),
  }),
  getSettingsParams: t.Object({ workspace: t.String() }),
  getSettingsResponse200: t.Object({
    workspace_id: t.Optional(t.String()),
    slack_name: t.Optional(t.String()),
    slack_team_id: t.Optional(t.String()),
    slack_command_script: t.Optional(t.String()),
    slack_oauth_client_id: t.Optional(t.String()),
    slack_oauth_client_secret: t.Optional(t.String()),
    teams_team_id: t.Optional(t.String()),
    teams_command_script: t.Optional(t.String()),
    teams_team_name: t.Optional(t.String()),
    teams_team_guid: t.Optional(t.String()),
    auto_invite: t.Optional(AutoInviteConfigSchema),
    plan: t.Optional(t.String()),
    customer_id: t.Optional(t.String()),
    webhook: t.Optional(t.String()),
    webhook_events: t.Optional(
      t.Array(WorkspaceWebhookEventTypeSchema, {
        description: 'event types the webhook is sent; absent sends every event',
      }),
    ),
    ai_config: t.Optional(AIConfigSchema),
    error_handler: t.Optional(ErrorHandlerConfigSchema),
    success_handler: t.Optional(SuccessHandlerConfigSchema),
    variable_expiration_handler: t.Optional(VariableExpirationHandlerConfigSchema),
    large_file_storage: t.Optional(LargeFileStorageSchema),
    ducklake: t.Optional(DucklakeSettingsSchema),
    dbt_warehouses: t.Optional(DbtWarehousesSchema),
    datatable: t.Optional(DataTableSettingsSchema),
    git_sync: t.Optional(WorkspaceGitSyncSettingsSchema),
    deploy_ui: t.Optional(WorkspaceDeployUISettingsSchema),
    default_app: t.Optional(t.String()),
    default_scripts: t.Optional(WorkspaceDefaultScriptsSchema),
    mute_critical_alerts: t.Optional(t.Boolean()),
    color: t.Optional(t.String()),
    operator_settings: t.Optional(OperatorSettingsSchema),
    public_app_execution_limit_per_minute: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Rate limit for public app executions per minute per server. NULL or 0 means disabled.',
      }),
    ),
    error_handler_fallback_to_instance_alerts: t.Optional(
      t.Boolean({
        description:
          'Report failed jobs to the instance critical alert channels when no workspace error handler is set.',
      }),
    ),
    guest_jwt_public_key: t.Optional(
      t.String({
        description:
          'PEM public key a guest JWT (`jwt_guest_`) is verified against for this workspace. Mutually exclusive with `guest_jwt_jwks_url`.',
      }),
    ),
    guest_jwt_jwks_url: t.Optional(
      t.String({
        description:
          'JWKS URL a guest JWT (`jwt_guest_`) is verified against for this workspace. Mutually exclusive with `guest_jwt_public_key`.',
      }),
    ),
    add_admins_and_developers_to_forks: t.Optional(
      t.Boolean({
        description:
          'Whether every new fork of this workspace starts with its admins and developers as members, keeping their role.',
      }),
    ),
  }),
  getDeployToParams: t.Object({ workspace: t.String() }),
  getDeployToResponse200: t.Object({ deploy_to: t.Optional(t.String()) }),
  getRemoteDeployTargetParams: t.Object({ workspace: t.String() }),
  setRemoteDeployTargetParams: t.Object({ workspace: t.String() }),
  setRemoteDeployTargetBody: t.Object({ target: t.Optional(RemoteDeployTargetSchema) }),
  connectRemoteDeployParams: t.Object({ workspace: t.String() }),
  connectRemoteDeployBody: t.Object({ token: t.String(), target: RemoteDeployTargetSchema }),
  disconnectRemoteDeployParams: t.Object({ workspace: t.String() }),
  getIsPremiumParams: t.Object({ workspace: t.String() }),
  getIsPremiumResponse200: t.Boolean(),
  getBillableSeatsParams: t.Object({ workspace: t.String() }),
  getBillableSeatsResponse200: t.Object({
    developers: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Omitted when the seats counted are another workspace's, as they are for a fork resolving to its billing root.",
      }),
    ),
    operators: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Omitted when the seats counted are another workspace's, as they are for a fork resolving to its billing root.",
      }),
    ),
    service_accounts: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Enabled service accounts, half a seat each like operators. Omitted when the seats counted are another workspace's, as they are for a fork resolving to its billing root.",
      }),
    ),
    seats: t.Integer({ maximum: 9007199254740991 }),
  }),
  getPremiumInfoParams: t.Object({ workspace: t.String() }),
  getPremiumInfoQuery: t.Object({ skip_subscription_fetch: t.Optional(t.Boolean()) }),
  getPremiumInfoResponse200: t.Object({
    premium: t.Boolean(),
    usage: t.Optional(t.Number()),
    owner: t.String(),
    status: t.Optional(t.String()),
    is_past_due: t.Boolean(),
    is_canceled: t.Optional(
      t.Boolean({
        description:
          'the team plan was canceled this month; it stays premium until the month ends, capped at max_tolerated_executions',
      }),
    ),
    max_tolerated_executions: t.Optional(t.Number()),
  }),
  getThresholdAlertParams: t.Object({ workspace: t.String() }),
  getThresholdAlertResponse200: t.Object({
    threshold_alert_amount: t.Optional(t.Number()),
    last_alert_sent: t.Optional(t.Date()),
  }),
  setThresholdAlertParams: t.Object({ workspace: t.String() }),
  setThresholdAlertBody: t.Object({ threshold_alert_amount: t.Optional(t.Number()) }),
  rebuildDependencyMapParams: t.Object({ workspace: t.String() }),
  getDependentsParams: t.Object({ workspace: t.String(), imported_path: t.String() }),
  getDependentsResponse200: t.Array(DependencyDependentSchema),
  getImportsParams: t.Object({ workspace: t.String(), importer_path: t.String() }),
  getImportsResponse200: t.Array(t.String()),
  getDependentsAmountsParams: t.Object({ workspace: t.String() }),
  getDependentsAmountsBody: t.Array(t.String()),
  getDependentsAmountsResponse200: t.Array(DependentsAmountSchema),
  getDependencyMapParams: t.Object({ workspace: t.String() }),
  getDependencyMapResponse200: t.Array(DependencyMapSchema),
  editSlackCommandParams: t.Object({ workspace: t.String() }),
  editSlackCommandBody: t.Object({ slack_command_script: t.Optional(t.String()) }),
  getWorkspaceSlackOauthConfigParams: t.Object({ workspace: t.String() }),
  getWorkspaceSlackOauthConfigResponse200: t.Object({
    slack_oauth_client_id: t.Optional(t.Union([t.String(), t.Null()])),
    slack_oauth_client_secret: t.Optional(
      t.Union([t.String({ description: 'Masked with *** if set' }), t.Null()]),
    ),
    slack_signing_secret: t.Optional(
      t.Union([t.String({ description: 'Masked with *** if set' }), t.Null()]),
    ),
  }),
  setWorkspaceSlackOauthConfigParams: t.Object({ workspace: t.String() }),
  setWorkspaceSlackOauthConfigBody: t.Object({
    slack_oauth_client_id: t.String(),
    slack_oauth_client_secret: t.String(),
  }),
  deleteWorkspaceSlackOauthConfigParams: t.Object({ workspace: t.String() }),
  setWorkspaceSlackSigningSecretParams: t.Object({ workspace: t.String() }),
  setWorkspaceSlackSigningSecretBody: t.Object({
    slack_signing_secret: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  editTeamsCommandParams: t.Object({ workspace: t.String() }),
  editTeamsCommandBody: t.Object({ slack_command_script: t.Optional(t.String()) }),
  listAvailableTeamsIdsParams: t.Object({ workspace: t.String() }),
  listAvailableTeamsIdsQuery: t.Object({
    search: t.Optional(t.String()),
    next_link: t.Optional(t.String()),
  }),
  listAvailableTeamsIdsResponse200: t.Object({
    teams: t.Optional(
      t.Array(t.Object({ team_name: t.Optional(t.String()), team_id: t.Optional(t.String()) })),
    ),
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total number of teams across all pages',
      }),
    ),
    per_page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of teams per page (configurable via TEAMS_PER_PAGE env var)',
      }),
    ),
    next_link: t.Optional(
      t.Union([
        t.String({ description: 'URL to fetch next page of results. Null if no more pages.' }),
        t.Null(),
      ]),
    ),
  }),
  listAvailableTeamsChannelsParams: t.Object({ workspace: t.String() }),
  listAvailableTeamsChannelsQuery: t.Object({ team_id: t.String() }),
  listAvailableTeamsChannelsResponse200: t.Object({
    channels: t.Optional(
      t.Array(
        t.Object({ channel_name: t.Optional(t.String()), channel_id: t.Optional(t.String()) }),
      ),
    ),
    total_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  connectTeamsParams: t.Object({ workspace: t.String() }),
  connectTeamsBody: t.Object({
    team_id: t.Optional(t.String()),
    team_name: t.Optional(t.String()),
  }),
  connectSlackParams: t.Object({ workspace: t.String() }),
  connectSlackBody: t.Object({
    bot_token: t.String({ description: 'xoxb-... bot token obtained at api.slack.com/apps' }),
    team_id: t.String(),
    team_name: t.String(),
  }),
  runSlackMessageTestJobParams: t.Object({ workspace: t.String() }),
  runSlackMessageTestJobBody: t.Object({
    hub_script_path: t.Optional(t.String()),
    channel: t.Optional(t.String()),
    test_msg: t.Optional(t.String()),
  }),
  runTeamsMessageTestJobParams: t.Object({ workspace: t.String() }),
  runTeamsMessageTestJobBody: t.Object({
    hub_script_path: t.Optional(t.String()),
    channel: t.Optional(t.String()),
    test_msg: t.Optional(t.String()),
  }),
  editAutoInviteParams: t.Object({ workspace: t.String() }),
  editAutoInviteBody: t.Object({
    operator: t.Optional(t.Boolean()),
    role: t.Optional(
      t.String({
        description:
          "The workspace role to give, one of the workspace's roles. Wins over `operator`.",
      }),
    ),
    invite_all: t.Optional(t.Boolean()),
    auto_add: t.Optional(t.Boolean()),
  }),
  editInstanceGroupsParams: t.Object({ workspace: t.String() }),
  editInstanceGroupsBody: t.Object({
    groups: t.Optional(t.Array(t.String())),
    roles: t.Optional(t.Record(t.String(), t.String())),
  }),
  editWebhookParams: t.Object({ workspace: t.String() }),
  editWebhookBody: t.Object({
    webhook: t.Optional(
      t.String({ description: 'the URL to POST events to. Omitted or empty removes the webhook.' }),
    ),
    events: t.Optional(
      t.Union([
        t.Array(WorkspaceWebhookEventTypeSchema, {
          description:
            'event types to send, at least one. Omitted keeps the stored filter, null sends every event.\n',
        }),
        t.Null(),
      ]),
    ),
  }),
  editCopilotConfigParams: t.Object({ workspace: t.String() }),
  editCopilotConfigResponse200: t.Object({
    effective_ai_config: AIConfigSchema,
    has_instance_ai_config: t.Boolean(),
    uses_instance_ai_config: t.Boolean(),
    instance_ai_summary: t.Optional(InstanceAISummarySchema),
  }),
  getWorkspaceSettingsDocumentParams: t.Object({ workspace: t.String() }),
  getWorkspaceSettingsDocumentQuery: t.Object({
    secrets: t.Optional(t.UnionEnum(['redacted', 'encrypted'], { default: undefined })),
  }),
  getWorkspaceSettingsDocumentResponse200: t.Object({}),
  applyWorkspaceSettingsDocumentParams: t.Object({ workspace: t.String() }),
  applyWorkspaceSettingsDocumentBody: t.Object({
    document: t.Object(
      {},
      {
        description:
          'The settings to apply, in the layout of the document. A secret given as `__SENSITIVE_AND_UNCHANGED__` keeps its stored value; one prefixed with `$encrypted:` is decrypted with the workspace key.',
      },
    ),
    replace: t.Optional(
      t.Boolean({
        description:
          'Clear the settings `wmill sync push` clears when settings.yaml omits them. Otherwise a setting the document omits is left as it is.',
      }),
    ),
    dry_run: t.Optional(
      t.Boolean({ description: 'Only compute the changes, without applying them.' }),
    ),
  }),
  applyWorkspaceSettingsDocumentResponse200: t.Object({
    changes: t.Array(t.Object({ key: t.String(), before: t.Unknown(), after: t.Unknown() })),
    applied: t.Boolean(),
    warnings: t.Optional(t.Array(t.String())),
  }),
  getCopilotSettingsStateParams: t.Object({ workspace: t.String() }),
  getCopilotSettingsStateResponse200: t.Object({
    has_instance_ai_config: t.Boolean(),
    uses_instance_ai_config: t.Boolean(),
    instance_ai_summary: t.Optional(InstanceAISummarySchema),
  }),
  getCopilotInfoParams: t.Object({ workspace: t.String() }),
  editErrorHandlerParams: t.Object({ workspace: t.String() }),
  editVariableExpirationHandlerParams: t.Object({ workspace: t.String() }),
  editSuccessHandlerParams: t.Object({ workspace: t.String() }),
  editLargeFileStorageConfigParams: t.Object({ workspace: t.String() }),
  editLargeFileStorageConfigBody: t.Object({
    large_file_storage: t.Optional(LargeFileStorageSchema),
  }),
  editLargeFileStorageConfigResponse200: t.Unknown(),
  editDbtWarehousesParams: t.Object({ workspace: t.String() }),
  editDbtWarehousesBody: t.Object({ dbt_warehouses: t.Optional(DbtWarehousesSchema) }),
  editDbtWarehousesResponse200: t.Unknown(),
  recordDbtRunProgressParams: t.Object({ workspace: t.String() }),
  recordDbtRunProgressBody: t.Array(
    t.Object({
      asset_path: t.String(),
      status: t.String(),
      row_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      error: t.Optional(t.String()),
    }),
  ),
  getDbtWarehouseParams: t.Object({ workspace: t.String(), name: t.String() }),
  dbtWarehouseExistsParams: t.Object({ workspace: t.String(), name: t.String() }),
  listDucklakesParams: t.Object({ workspace: t.String() }),
  listDucklakesResponse200: t.Array(t.String()),
  listDataMetricsParams: t.Object({ workspace: t.String() }),
  listDataMetricsQuery: t.Object({
    table: t.Optional(t.String()),
    path_prefix: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cursor_table: t.Optional(t.String()),
    cursor_kind: t.Optional(t.String()),
    cursor_name: t.Optional(t.String()),
    cursor_script: t.Optional(t.String()),
  }),
  listDataMetricsResponse200: t.Object({
    metrics: t.Array(DataMetricSchema),
    next_cursor: t.Optional(
      t.Object(
        { table_path: t.String(), kind: t.String(), name: t.String(), script_path: t.String() },
        {
          description:
            'Present when more rows may follow: pass its fields back as the `cursor_*` params. Absent means the catalog is exhausted.\n',
        },
      ),
    ),
  }),
  listDataTablesParams: t.Object({ workspace: t.String() }),
  listDataTablesResponse200: t.Array(
    t.Object({
      name: t.String(),
      resource_type: t.UnionEnum(['postgres', 'instance', 'external_instance'], {
        default: undefined,
      }),
      resource_path: t.String(),
      governing_workspace_id: t.Optional(t.String()),
      database_workspace_id: t.Optional(
        t.String({
          description:
            'The workspace owning the database this entry points at, when it is not this workspace.',
        }),
      ),
      permissioned: t.Boolean(),
    }),
  ),
  getDatatablePermissionsParams: t.Object({ workspace: t.String(), datatable_name: t.String() }),
  setDatatablePermissionsParams: t.Object({ workspace: t.String(), datatable_name: t.String() }),
  setDatatablePermissionsBody: t.Object({
    permissioned: t.Boolean(),
    default_role: t.Optional(
      t.String({
        description:
          "The id of one of `roles`, `admin` (the default), or `$none` for no default role: a connection that names no role then holds its viewer's roles only.",
      }),
    ),
    roles: t.Optional(t.Array(DatatableRoleTenantsSchema)),
  }),
  getDatatableAclParams: t.Object({ workspace: t.String(), datatable_name: t.String() }),
  getDatatableAclQuery: t.Object({
    kind: t.UnionEnum(['database', 'schema', 'table'], { default: undefined }),
    schema: t.Optional(t.String()),
    table: t.Optional(t.String()),
  }),
  planDatatableAclParams: t.Object({ workspace: t.String(), datatable_name: t.String() }),
  applyDatatableAclParams: t.Object({ workspace: t.String(), datatable_name: t.String() }),
  listUsableDatatableRolesParams: t.Object({ workspace: t.String(), datatable_name: t.String() }),
  listUsableDatatableRolesResponse200: t.Object({
    permissioned: t.Boolean(),
    roles: t.Array(t.String()),
    default_role: t.String(),
  }),
  listDataTableSchemasParams: t.Object({ workspace: t.String() }),
  listDataTableSchemasResponse200: t.Array(DataTableSchemaSchema),
  testDataTableConnectionParams: t.Object({ workspace: t.String(), datatable_name: t.String() }),
  testDataTableConnectionResponse200: t.Object({
    user: t.String(),
    schema: t.Union([t.String(), t.Null()]),
    can_create_table: t.Boolean(),
    can_create_schema: t.Boolean(),
    migrations_table_exists: t.Boolean(),
    suggested_grants: t.Array(t.String()),
    suggested_search_path: t.Optional(t.String()),
  }),
  listDataTableTablesParams: t.Object({ workspace: t.String() }),
  listDataTableTablesQuery: t.Object({
    datatable_name: t.Optional(t.String()),
    role_for: t.Optional(t.String()),
    role: t.Optional(t.String()),
  }),
  listDataTableTablesResponse200: t.Array(DataTableTablesSchema),
  getDataTableTableSchemaParams: t.Object({ workspace: t.String() }),
  getDataTableTableSchemaQuery: t.Object({
    datatable_name: t.String(),
    schema_name: t.String(),
    table_name: t.String(),
    role: t.Optional(t.String()),
  }),
  editDucklakeConfigParams: t.Object({ workspace: t.String() }),
  editDucklakeConfigBody: t.Object({ settings: DucklakeSettingsSchema }),
  editDucklakeConfigResponse200: t.Unknown(),
  editDataTableConfigParams: t.Object({ workspace: t.String() }),
  editDataTableConfigBody: t.Object({
    settings: DataTableSettingsSchema,
    renames: t.Optional(
      t.Array(t.Object({ from: t.String(), to: t.String() }), {
        description: 'data tables renamed in this save, so their migrations cascade',
      }),
    ),
    deleted_datatables: t.Optional(
      t.Array(t.String(), {
        description: 'data tables removed in this save, so their migrations are deleted',
      }),
    ),
  }),
  editDataTableConfigResponse200: t.Object({
    stranded_references: t.Optional(
      t.Array(t.Object({ workspace_id: t.String(), datatable: t.String() }), {
        description:
          'Data tables in other workspaces that were governed by one this save deleted and no longer resolve.',
      }),
    ),
  }),
  runDatatableMigrationsParams: t.Object({ workspace: t.String(), datatable_name: t.String() }),
  runDatatableMigrationsQuery: t.Object({
    up_to: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    only: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    schema: t.Optional(t.String()),
  }),
  runDatatableMigrationsResponse200: t.Object({
    applied: t.Array(
      t.Object({
        version: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
        name: t.String(),
      }),
    ),
  }),
  rollbackDatatableMigrationsParams: t.Object({
    workspace: t.String(),
    datatable_name: t.String(),
  }),
  rollbackDatatableMigrationsQuery: t.Object({
    only: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  rollbackDatatableMigrationsResponse200: t.Object({
    rolled_back: t.Array(
      t.Object({
        version: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
        name: t.String(),
      }),
    ),
  }),
  listDatatableMigrationsParams: t.Object({ workspace: t.String() }),
  listDatatableMigrationsResponse200: t.Array(DatatableMigrationSchema),
  getDatatableMigrationsStatusParams: t.Object({
    workspace: t.String(),
    datatable_name: t.String(),
  }),
  getDatatableMigrationsStatusResponse200: t.Object({
    enabled: t.Boolean(),
    migrations: t.Array(DatatableMigrationWithStatusSchema),
    error: t.Optional(t.String()),
  }),
  enableDatatableMigrationsParams: t.Object({ workspace: t.String(), datatable_name: t.String() }),
  disableDatatableMigrationsParams: t.Object({ workspace: t.String(), datatable_name: t.String() }),
  createDatatableMigrationParams: t.Object({ workspace: t.String(), datatable_name: t.String() }),
  createDatatableMigrationBody: t.Object({
    name: t.String(),
    code_up: t.String(),
    code_down: t.Optional(t.String()),
  }),
  deleteDatatableMigrationParams: t.Object({
    workspace: t.String(),
    datatable_name: t.String(),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  upsertDatatableMigrationParams: t.Object({ workspace: t.String(), datatable_name: t.String() }),
  upsertDatatableMigrationBody: t.Object({
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    name: t.String(),
    code_up: t.String(),
    code_down: t.Optional(t.String()),
  }),
  generateInitialDatatableMigrationParams: t.Object({
    workspace: t.String(),
    datatable_name: t.String(),
  }),
  createPgDatabaseParams: t.Object({ workspace: t.String() }),
  createPgDatabaseBody: t.Object({
    source: t.String({
      description:
        "Datatable source to determine connection info: 'datatable://name' or '$res:path'",
    }),
    target_dbname: t.String({ description: 'Name for the new database' }),
  }),
  dropForkedDatatableDatabasesParams: t.Object({ workspace: t.String() }),
  dropForkedDatatableDatabasesBody: t.Object({ datatable_names: t.Array(t.String()) }),
  dropForkedDatatableDatabasesResponse200: t.Array(t.String()),
  dropForkedDucklakeNamespacesParams: t.Object({ workspace: t.String() }),
  dropForkedDucklakeNamespacesResponse200: t.Array(t.String()),
  importPgDatabaseParams: t.Object({ workspace: t.String() }),
  importPgDatabaseBody: t.Object({
    source: t.String({ description: "Source database: 'datatable://name' or '$res:path'" }),
    target: t.String({ description: "Target database: 'datatable://name' or '$res:path'" }),
    target_dbname_override: t.Optional(
      t.String({ description: 'Override the target database name' }),
    ),
    fork_behavior: t.UnionEnum(['schema_only', 'schema_and_data', 'keep_original'], {
      default: undefined,
    }),
  }),
  exportPgSchemaParams: t.Object({ workspace: t.String() }),
  exportPgSchemaBody: t.Object({
    source: t.String({ description: "Source database: 'datatable://name' or '$res:path'" }),
  }),
  getDatatableFullSchemaParams: t.Object({ workspace: t.String() }),
  getDatatableFullSchemaBody: t.Object({
    source: t.String({ description: "Source datatable, e.g. 'datatable://main'" }),
  }),
  getDatatableFullSchemaResponse200: t.Record(
    t.String(),
    t.Record(
      t.String(),
      t.Object({
        name: t.String(),
        columns: t.Array(
          t.Object({
            name: t.String(),
            datatype: t.String(),
            primary_key: t.Optional(t.Boolean()),
            default_value: t.Optional(t.String()),
            nullable: t.Optional(t.Boolean()),
          }),
        ),
        foreign_keys: t.Array(
          t.Object({
            target_table: t.Optional(t.String()),
            columns: t.Array(
              t.Object({
                source_column: t.Optional(t.String()),
                target_column: t.Optional(t.String()),
              }),
            ),
            on_delete: t.String(),
            on_update: t.String(),
            fk_constraint_name: t.Optional(t.String()),
          }),
        ),
        pk_constraint_name: t.Optional(t.String()),
      }),
    ),
  ),
  getGitSyncEnabledParams: t.Object({ workspace: t.String() }),
  getGitSyncEnabledResponse200: t.Object({
    enabled: t.Optional(t.Boolean()),
    reason: t.Optional(t.Union([t.String(), t.Null()])),
    max_repos: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    user_count: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    max_users: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  }),
  getGitSyncDeployModeParams: t.Object({ workspace: t.String() }),
  getGitSyncDeployModeQuery: t.Object({ branch: t.Optional(t.String()) }),
  getGitSyncDeployModeResponse200: t.Object({
    configured: t.Boolean({ description: 'At least one git-sync repository is configured.' }),
    deploy_on_push: t.Boolean({
      description:
        'True means a `git push` is confirmed to deploy via auto-pull: exactly one licensed, deliverable repository tracks the branch. False is *not confirmed* rather than a definite no — it also covers unlicensed, ambiguous (several repos track it), and conservative false-negatives; determine the deploy path another way (CI `git push`, or `wmill sync push`).',
    }),
  }),
  editWorkspaceGitSyncConfigParams: t.Object({ workspace: t.String() }),
  editWorkspaceGitSyncConfigBody: t.Object({
    git_sync_settings: t.Optional(WorkspaceGitSyncSettingsSchema),
  }),
  editWorkspaceGitSyncConfigResponse200: t.Unknown(),
  editGitSyncRepositoryParams: t.Object({ workspace: t.String() }),
  editGitSyncRepositoryBody: t.Object({
    git_repo_resource_path: t.String({
      description: 'The resource path of the git repository to update',
    }),
    repository: GitRepositorySettingsSchema,
  }),
  editGitSyncRepositoryResponse200: t.Unknown(),
  deleteGitSyncRepositoryParams: t.Object({ workspace: t.String() }),
  deleteGitSyncRepositoryBody: t.Object({
    git_repo_resource_path: t.String({
      description: 'The resource path of the git repository to delete',
    }),
  }),
  deleteGitSyncRepositoryResponse200: t.Unknown(),
  editWorkspaceDeployUISettingsParams: t.Object({ workspace: t.String() }),
  editWorkspaceDeployUISettingsBody: t.Object({
    deploy_ui_settings: t.Optional(WorkspaceDeployUISettingsSchema),
  }),
  editWorkspaceDeployUISettingsResponse200: t.Unknown(),
  editWorkspaceDefaultAppParams: t.Object({ workspace: t.String() }),
  editWorkspaceDefaultAppBody: t.Object({ default_app_path: t.Optional(t.String()) }),
  editAddAdminsAndDevelopersToForksParams: t.Object({ workspace: t.String() }),
  editAddAdminsAndDevelopersToForksBody: t.Object({
    add_admins_and_developers_to_forks: t.Boolean(),
  }),
  editGuestJwtKeyParams: t.Object({ workspace: t.String() }),
  editGuestJwtKeyBody: t.Object({
    public_key: t.Optional(t.String({ description: 'A PEM public key (RS or ES family).' })),
    jwks_url: t.Optional(
      t.String({ description: 'A JWKS URL whose keys are fetched and refreshed.' }),
    ),
  }),
  getGuestUsageParams: t.Object({ workspace: t.String() }),
  getDefaultScriptsParams: t.Object({ workspace: t.String() }),
  editDefaultScriptsParams: t.Object({ workspace: t.String() }),
  setEnvironmentVariableParams: t.Object({ workspace: t.String() }),
  setEnvironmentVariableBody: t.Object({
    name: t.String({
      description:
        'Environment variable name. New names must be a plain JS identifier (matching ^[A-Za-z_$][A-Za-z0-9_$]*$) since the name is spliced into the NativeTS/Bun worker prologue; otherwise the request is rejected with 400. Existing names can still be updated regardless of shape.',
    }),
    value: t.Optional(t.String()),
  }),
  getWorkspaceEncryptionKeyParams: t.Object({ workspace: t.String() }),
  getWorkspaceEncryptionKeyResponse200: t.Object({ key: t.String() }),
  setWorkspaceEncryptionKeyParams: t.Object({ workspace: t.String() }),
  setWorkspaceEncryptionKeyBody: t.Object({
    new_key: t.String(),
    skip_reencrypt: t.Optional(t.Boolean()),
  }),
  getWorkspaceDefaultAppParams: t.Object({ workspace: t.String() }),
  getWorkspaceDefaultAppResponse200: t.Object({
    default_app_path: t.Optional(t.String()),
    default_app_raw: t.Optional(t.Boolean()),
  }),
  getWorkspaceUsageParams: t.Object({ workspace: t.String() }),
  getUsedTriggersParams: t.Object({ workspace: t.String() }),
  getUsedTriggersResponse200: t.Object({
    http_routes_used: t.Boolean(),
    websocket_used: t.Boolean(),
    kafka_used: t.Boolean(),
    nats_used: t.Boolean(),
    postgres_used: t.Boolean(),
    mqtt_used: t.Boolean(),
    amqp_used: t.Boolean(),
    gcp_used: t.Boolean(),
    azure_used: t.Boolean(),
    sqs_used: t.Boolean(),
    email_used: t.Boolean(),
    nextcloud_used: t.Boolean(),
    google_used: t.Boolean(),
    github_used: t.Boolean(),
  }),
  listUsersParams: t.Object({ workspace: t.String() }),
  listUsersResponse200: t.Array(UserSchema),
  listAddableInstanceUsersParams: t.Object({ workspace: t.String() }),
  listAddableInstanceUsersQuery: t.Object({
    search: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listAddableInstanceUsersResponse200: t.Array(
    t.Object({ email: t.String(), username: t.Optional(t.String()) }),
  ),
  listUsersUsageParams: t.Object({ workspace: t.String() }),
  listUsersUsageResponse200: t.Array(UserUsageSchema),
  listUsernamesParams: t.Object({ workspace: t.String() }),
  listUsernamesResponse200: t.Array(t.String()),
  usernameToEmailParams: t.Object({ workspace: t.String(), username: t.String() }),
  getOidcTokenParams: t.Object({ workspace: t.String(), audience: t.String() }),
  getOidcTokenQuery: t.Object({ expires_in: t.Optional(t.Number()) }),
  createVariableParams: t.Object({ workspace: t.String() }),
  createVariableQuery: t.Object({ already_encrypted: t.Optional(t.Boolean()) }),
  encryptValueParams: t.Object({ workspace: t.String() }),
  encryptValueBody: t.String(),
  listExternalSecretPrefixesParams: t.Object({ workspace: t.String() }),
  listExternalSecretPrefixesResponse200: t.Array(t.String()),
  deleteVariableParams: t.Object({ workspace: t.String(), path: t.String() }),
  deleteVariablesBulkParams: t.Object({ workspace: t.String() }),
  deleteVariablesBulkBody: t.Object({ paths: t.Array(t.String()) }),
  deleteVariablesBulkResponse200: t.Array(t.String()),
  updateVariableParams: t.Object({ workspace: t.String(), path: t.String() }),
  updateVariableQuery: t.Object({ already_encrypted: t.Optional(t.Boolean()) }),
  getVariableParams: t.Object({ workspace: t.String(), path: t.String() }),
  getVariableQuery: t.Object({
    decrypt_secret: t.Optional(t.Boolean()),
    include_encrypted: t.Optional(t.Boolean()),
    get_draft: t.Optional(t.Boolean()),
  }),
  getVariableResponse200: t.Intersect([ListableVariableSchema, UserDraftOverlaySchema]),
  getVariableValueParams: t.Object({ workspace: t.String(), path: t.String() }),
  getVariableValueQuery: t.Object({ allow_cache: t.Optional(t.Boolean()) }),
  getVariableValueResponse200: t.String(),
  existsVariableParams: t.Object({ workspace: t.String(), path: t.String() }),
  existsVariableResponse200: t.Boolean(),
  listVariableParams: t.Object({ workspace: t.String() }),
  listVariableQuery: t.Object({
    path_start: t.Optional(t.String()),
    path: t.Optional(t.String()),
    description: t.Optional(t.String()),
    value: t.Optional(t.String()),
    broad_filter: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    label: t.Optional(t.String()),
    include_draft_only: t.Optional(t.Boolean()),
  }),
  listVariableResponse200: t.Array(ListableVariableSchema),
  listContextualVariablesParams: t.Object({ workspace: t.String() }),
  listContextualVariablesResponse200: t.Array(ContextualVariableSchema),
  getSecondaryStorageNamesParams: t.Object({ workspace: t.String() }),
  getSecondaryStorageNamesQuery: t.Object({
    include_default: t.Optional(t.Boolean({ default: false })),
  }),
  getSecondaryStorageNamesResponse200: t.Array(t.String()),
  workspaceGetCriticalAlertsParams: t.Object({ workspace: t.String() }),
  workspaceGetCriticalAlertsQuery: t.Object({
    page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The page number to retrieve (minimum value is 1)',
        default: 1,
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        maximum: 100,
        description: 'Number of alerts per page (maximum is 100)',
        default: 10,
      }),
    ),
    acknowledged: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({
                description:
                  'Filter by acknowledgment status; true for acknowledged, false for unacknowledged, and omit for all alerts',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  workspaceGetCriticalAlertsResponse200: t.Object({
    alerts: t.Optional(t.Array(CriticalAlertSchema)),
    total_rows: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'Total number of rows matching the query.',
      }),
    ),
    total_pages: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 10,
        description: 'Total number of pages based on the page size.',
      }),
    ),
  }),
  workspaceAcknowledgeCriticalAlertParams: t.Object({
    workspace: t.String(),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  workspaceAcknowledgeCriticalAlertResponse200: t.String({
    example: 'Critical alert acknowledged',
  }),
  workspaceAcknowledgeAllCriticalAlertsParams: t.Object({ workspace: t.String() }),
  workspaceAcknowledgeAllCriticalAlertsResponse200: t.String({
    example: 'All unacknowledged critical alerts acknowledged',
  }),
  workspaceMuteCriticalAlertsUIParams: t.Object({ workspace: t.String() }),
  workspaceMuteCriticalAlertsUIBody: t.Object({
    mute_critical_alerts: t.Optional(
      t.Boolean({ example: true, description: 'Whether critical alerts should be muted.' }),
    ),
  }),
  workspaceMuteCriticalAlertsUIResponse200: t.String({
    example: 'Updated mute critical alert UI settings for workspace: workspace_id',
  }),
  listProtectionRulesParams: t.Object({ workspace: t.String() }),
  listProtectionRulesResponse200: t.Array(ProtectionRulesetSchema),
  createProtectionRuleParams: t.Object({ workspace: t.String() }),
  createProtectionRuleBody: t.Object({
    name: t.String({
      example: 'Production Protection',
      description: 'Unique name for the protection rule',
    }),
    rules: ProtectionRulesSchema,
    bypass_groups: RuleBypasserGroupsSchema,
    bypass_users: RuleBypasserUsersSchema,
    fork_role_mapping: t.Optional(ForkRoleMappingSchema),
  }),
  listPasswordLoginMembersParams: t.Object({ workspace: t.String() }),
  listPasswordLoginMembersResponse200: t.Array(
    t.Object({ username: t.String(), email: t.String(), groups: t.Array(t.String()) }),
  ),
  updateProtectionRuleParams: t.Object({ workspace: t.String(), rule_name: t.String() }),
  updateProtectionRuleBody: t.Object({
    name: t.Optional(
      t.String({
        description:
          'New name for the rule. Omit, or pass the current name, to leave it unchanged. The reserved `dev_workspace_lock` rule cannot be renamed, nor can another rule be renamed onto it.',
      }),
    ),
    rules: ProtectionRulesSchema,
    bypass_groups: RuleBypasserGroupsSchema,
    bypass_users: RuleBypasserUsersSchema,
    fork_role_mapping: t.Optional(ForkRoleMappingSchema),
  }),
  deleteProtectionRuleParams: t.Object({ workspace: t.String(), rule_name: t.String() }),
  listDeploymentRequestEligibleDeployersParams: t.Object({ workspace: t.String() }),
  listDeploymentRequestEligibleDeployersResponse200: t.Array(
    DeploymentRequestEligibleDeployerSchema,
  ),
  getOpenDeploymentRequestParams: t.Object({ workspace: t.String() }),
  getOpenDeploymentRequestResponse200: t.Union([DeploymentRequestSchema, t.Null()]),
  createDeploymentRequestParams: t.Object({ workspace: t.String() }),
  createDeploymentRequestBody: t.Object({
    assignees: t.Array(t.String(), {
      description: 'Usernames in the parent workspace. Must be admin or wm_deployers.',
    }),
  }),
  cancelDeploymentRequestParams: t.Object({
    workspace: t.String(),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  closeDeploymentRequestMergedParams: t.Object({
    workspace: t.String(),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  createDeploymentRequestCommentParams: t.Object({
    workspace: t.String(),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  createDeploymentRequestCommentBody: t.Object({
    body: t.String(),
    parent_id: t.Optional(
      t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
    ),
    anchor_kind: t.Optional(t.Union([t.String(), t.Null()])),
    anchor_path: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  logFeatureUsageParams: t.Object({ workspace: t.String() }),
  logFeatureUsageBody: t.Object({
    events: t.Array(
      t.Object({
        feature: t.String(),
        kind: t.String(),
        key: t.Optional(t.String()),
        entity_id: t.Optional(t.String()),
        value: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
    ),
  }),
  getCloudQuotasParams: t.Object({ workspace: t.String() }),
  getCloudQuotasResponse200: t.Object({
    scripts: QuotaInfoSchema,
    flows: QuotaInfoSchema,
    apps: QuotaInfoSchema,
    variables: QuotaInfoSchema,
    resources: QuotaInfoSchema,
    forks: QuotaInfoSchema,
  }),
  pruneVersionsParams: t.Object({ workspace: t.String() }),
  pruneVersionsBody: t.Object({
    resource_type: t.UnionEnum(['scripts', 'flows', 'apps', 'resources'], { default: undefined }),
  }),
  pruneVersionsResponse200: t.Object({ pruned: t.Integer({ maximum: 9007199254740991 }) }),
  listWsSpecificParams: t.Object({ workspace: t.String() }),
  listWsSpecificResponse200: t.Array(t.Object({ item_kind: t.String(), path: t.String() })),
  listWsSpecificVersionsParams: t.Object({ workspace: t.String() }),
  listWsSpecificVersionsQuery: t.Object({
    kind: t.UnionEnum(['resource', 'variable'], { default: undefined }),
    path: t.String(),
  }),
  listWsSpecificVersionsResponse200: t.Array(t.String()),
  setWsSpecificParams: t.Object({ workspace: t.String() }),
  setWsSpecificBody: t.Object({
    item_kind: t.UnionEnum(['resource', 'variable'], { default: undefined }),
    path: t.String(),
    value: t.Boolean(),
  }),
  setPublicAppRateLimitParams: t.Object({ workspace: t.String() }),
  setPublicAppRateLimitBody: t.Object({
    public_app_execution_limit_per_minute: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description:
          'Rate limit for public app executions per minute per server. NULL or 0 to disable.',
      }),
    ),
  }),
  setPublicAppRateLimitResponse200: t.String({
    example: 'Updated public app rate limit for workspace: workspace_id',
  }),
  connectSlackCallbackParams: t.Object({ workspace: t.String() }),
  connectSlackCallbackBody: t.Object({ code: t.String(), state: t.String() }),
  createAccountParams: t.Object({ workspace: t.String() }),
  createAccountBody: t.Object({
    refresh_token: t.String({
      description:
        'OAuth refresh token. For authorization_code flow, this contains the actual refresh token. For client_credentials flow, this must be set to an empty string.',
    }),
    expires_in: t.Integer({ maximum: 9007199254740991 }),
    client: t.String(),
    grant_type: t.Optional(t.String({ default: 'authorization_code' })),
    cc_client_id: t.Optional(
      t.String({
        description:
          'OAuth client ID for resource-level credentials (client_credentials flow only)',
      }),
    ),
    cc_client_secret: t.Optional(
      t.String({
        description:
          'OAuth client secret for resource-level credentials (client_credentials flow only)',
      }),
    ),
    cc_instance: t.Optional(
      t.String({
        description:
          'Instance name for built-in providers whose client-credentials token URL is instance-templated; substituted into the fixed-host registry template server-side (client_credentials flow only). The token URL is never caller-supplied.',
      }),
    ),
    cc_token_url: t.Optional(
      t.String({
        description:
          'Bring-your-own token endpoint override (client_credentials flow only). Only honored together with cc_client_id/cc_client_secret and mutually exclusive with cc_instance; ignored/rejected on the shared-instance path.',
      }),
    ),
    mcp_server_url: t.Optional(
      t.String({ description: 'MCP server URL for MCP OAuth token refresh' }),
    ),
    scopes: t.Optional(
      t.Array(t.String(), {
        description: 'OAuth scopes to use for token refresh. Overrides instance-level scopes.',
      }),
    ),
    variable: t.Optional(CreateVariableSchema),
    is_workspace_integration: t.Optional(
      t.Boolean({
        description:
          "Issued by the workspace's own OAuth app, with `client` naming its service (google, github, nextcloud).",
      }),
    ),
    replace: t.Optional(
      t.Boolean({
        description:
          'Reconnect: swap the token and account of the existing variable at variable.path in place, keeping its sharing and description.',
      }),
    ),
  }),
  connectClientCredentialsParams: t.Object({ workspace: t.String(), client: t.String() }),
  connectClientCredentialsBody: t.Object({
    scopes: t.Optional(t.Array(t.String())),
    cc_client_id: t.Optional(
      t.String({
        description:
          "OAuth client ID. Omit to use the credentials configured on the provider's instance OAuth entry.",
      }),
    ),
    cc_client_secret: t.Optional(
      t.String({
        description:
          "OAuth client secret. Omit to use the credentials configured on the provider's instance OAuth entry.",
      }),
    ),
    cc_instance: t.Optional(
      t.String({
        description:
          'Instance name for built-in providers whose client-credentials token URL is instance-templated; substituted into the fixed-host registry template server-side. The token URL is never caller-supplied.',
      }),
    ),
    cc_token_url: t.Optional(
      t.String({
        description:
          'Bring-your-own token endpoint override. Only honored together with cc_client_id/cc_client_secret and mutually exclusive with cc_instance; rejected on the shared-instance path.',
      }),
    ),
  }),
  refreshTokenParams: t.Object({
    workspace: t.String(),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  refreshTokenBody: t.Object({ path: t.String() }),
  disconnectAccountParams: t.Object({
    workspace: t.String(),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  disconnectSlackParams: t.Object({ workspace: t.String() }),
  disconnectTeamsParams: t.Object({ workspace: t.String() }),
  createResourceParams: t.Object({ workspace: t.String() }),
  createResourceQuery: t.Object({
    update_if_exists: t.Optional(t.Boolean()),
    skip_ci_tests: t.Optional(t.Boolean()),
  }),
  deleteResourceParams: t.Object({ workspace: t.String(), path: t.String() }),
  deleteResourcesBulkParams: t.Object({ workspace: t.String() }),
  deleteResourcesBulkBody: t.Object({ paths: t.Array(t.String()) }),
  deleteResourcesBulkResponse200: t.Array(t.String()),
  updateResourceParams: t.Object({ workspace: t.String(), path: t.String() }),
  updateResourceQuery: t.Object({ skip_ci_tests: t.Optional(t.Boolean()) }),
  updateResourceValueParams: t.Object({ workspace: t.String(), path: t.String() }),
  updateResourceValueBody: t.Object({ value: t.Optional(t.Unknown()) }),
  getResourceHistoryParams: t.Object({ workspace: t.String(), path: t.String() }),
  getResourceHistoryResponse200: t.Object({
    versions: t.Array(ResourceVersionSchema),
    versioned: t.Boolean(),
  }),
  clearResourceHistoryParams: t.Object({ workspace: t.String(), path: t.String() }),
  getResourceVersionParams: t.Object({
    workspace: t.String(),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getResourceVersionResponse200: t.Intersect([
    ResourceVersionSchema,
    t.Object({ value: t.Optional(t.Unknown()), missing_references: t.Array(t.String()) }),
  ]),
  restoreResourceVersionParams: t.Object({
    workspace: t.String(),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getResourceParams: t.Object({ workspace: t.String(), path: t.String() }),
  getResourceQuery: t.Object({ get_draft: t.Optional(t.Boolean()) }),
  getResourceResponse200: t.Intersect([ListableResourceSchema, UserDraftOverlaySchema]),
  getResourceValueInterpolatedParams: t.Object({ workspace: t.String(), path: t.String() }),
  getResourceValueInterpolatedQuery: t.Object({
    job_id: t.Optional(t.String({ format: 'uuid' })),
    allow_cache: t.Optional(t.Boolean()),
  }),
  getResourceValueInterpolatedResponse200: t.Unknown(),
  getResourceValueParams: t.Object({ workspace: t.String(), path: t.String() }),
  getResourceValueResponse200: t.Unknown(),
  getGitCommitHashParams: t.Object({ workspace: t.String(), path: t.String() }),
  getGitCommitHashQuery: t.Object({ git_ssh_identity: t.Optional(t.String()) }),
  getGitCommitHashResponse200: t.Object({
    commit_hash: t.String({ description: 'Latest commit hash from git ls-remote' }),
  }),
  existsResourceParams: t.Object({ workspace: t.String(), path: t.String() }),
  existsResourceResponse200: t.Boolean(),
  listResourceParams: t.Object({ workspace: t.String() }),
  listResourceQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    resource_type: t.Optional(t.String()),
    resource_type_exclude: t.Optional(t.String()),
    path_start: t.Optional(t.String()),
    path: t.Optional(t.String()),
    description: t.Optional(t.String()),
    value: t.Optional(t.String()),
    broad_filter: t.Optional(t.String()),
    label: t.Optional(t.String()),
    include_draft_only: t.Optional(t.Boolean()),
    starred_only: t.Optional(t.Boolean()),
  }),
  listResourceResponse200: t.Array(ListableResourceSchema),
  listSearchResourceParams: t.Object({ workspace: t.String() }),
  listSearchResourceResponse200: t.Array(
    t.Object({
      path: t.String(),
      value: t.String({
        description:
          'pretty-printed JSON rendering of the resource value, capped at 4000 characters — a search preview, not the value itself (use get_value for that)',
      }),
      truncated: t.Boolean({ description: 'whether value was cut short by that cap' }),
    }),
  ),
  getMcpToolsParams: t.Object({ workspace: t.String(), path: t.String() }),
  getMcpToolsResponse200: t.Array(
    t.Object({
      name: t.String(),
      description: t.Optional(t.String()),
      inputSchema: t.Object({}),
      annotations: t.Optional(
        t.Object({
          title: t.Optional(t.String()),
          readOnlyHint: t.Optional(t.Boolean()),
          destructiveHint: t.Optional(t.Boolean()),
          idempotentHint: t.Optional(t.Boolean()),
          openWorldHint: t.Optional(t.Boolean()),
        }),
      ),
    }),
  ),
  callMcpToolParams: t.Object({ workspace: t.String(), path: t.String() }),
  callMcpToolBody: t.Object({
    tool: t.String(),
    arguments: t.Optional(t.Object({})),
    read_only: t.Optional(
      t.Boolean({
        description:
          "set when the caller ran the tool without asking the user to\nconfirm it; the call is refused unless the server's live\nlisting marks the tool read-only\n",
      }),
    ),
  }),
  callMcpToolResponse200: t.Object({
    content: t.Optional(t.Array(t.Object({}))),
    structuredContent: t.Optional(t.Object({})),
    isError: t.Optional(t.Boolean()),
  }),
  listResourceNamesParams: t.Object({ workspace: t.String(), name: t.String() }),
  listResourceNamesResponse200: t.Array(t.Object({ name: t.String(), path: t.String() })),
  createResourceTypeParams: t.Object({ workspace: t.String() }),
  fileResourceTypeToFileExtMapParams: t.Object({ workspace: t.String() }),
  fileResourceTypeToFileExtMapResponse200: t.Record(
    t.String(),
    t.Object({
      format_extension: t.Optional(t.Union([t.String(), t.Null()])),
      is_fileset: t.Optional(t.Boolean()),
    }),
  ),
  deleteResourceTypeParams: t.Object({ workspace: t.String(), path: t.String() }),
  updateResourceTypeParams: t.Object({ workspace: t.String(), path: t.String() }),
  getResourceTypeParams: t.Object({ workspace: t.String(), path: t.String() }),
  existsResourceTypeParams: t.Object({ workspace: t.String(), path: t.String() }),
  existsResourceTypeResponse200: t.Boolean(),
  listResourceTypeParams: t.Object({ workspace: t.String() }),
  listResourceTypeResponse200: t.Array(ResourceTypeSchema),
  listResourceTypeNamesParams: t.Object({ workspace: t.String() }),
  listResourceTypeNamesResponse200: t.Array(t.String()),
  listResourceCountsByTypeParams: t.Object({ workspace: t.String() }),
  listResourceCountsByTypeResponse200: t.Array(
    t.Object({ resource_type: t.String(), count: t.Integer({ maximum: 9007199254740991 }) }),
  ),
  listHubResourceTypeInfoParams: t.Object({ workspace: t.String() }),
  listHubResourceTypeInfoResponse200: t.Array(
    t.Object({
      name: t.String(),
      app: t.String({
        description:
          'the integration the resource type belongs to, which is not always its own name',
      }),
      picks: t.Integer({ maximum: 9007199254740991 }),
    }),
  ),
  pickHubResourceTypeParams: t.Object({ workspace: t.String(), name: t.String() }),
  pickHubResourceTypeResponse200: t.Object({ success: t.Boolean() }),
  getNpmProxyConfigParams: t.Object({ workspace: t.String() }),
  getNpmProxyConfigResponse200: t.Object({ registry_configured: t.Boolean() }),
  getNpmPackageMetadataParams: t.Object({ workspace: t.String(), package: t.String() }),
  getNpmPackageMetadataResponse200: t.Object({
    tags: t.Optional(t.Record(t.String(), t.String())),
    versions: t.Optional(t.Array(t.String())),
  }),
  resolveNpmPackageVersionParams: t.Object({ workspace: t.String(), package: t.String() }),
  resolveNpmPackageVersionQuery: t.Object({ tag: t.Optional(t.String()) }),
  resolveNpmPackageVersionResponse200: t.Object({
    version: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  getNpmPackageFiletreeParams: t.Object({
    workspace: t.String(),
    package: t.String(),
    version: t.String(),
  }),
  getNpmPackageFiletreeResponse200: t.Object({
    default: t.Optional(t.String()),
    files: t.Optional(t.Array(t.Object({ name: t.Optional(t.String()) }))),
  }),
  getNpmPackageFileParams: t.Object({
    workspace: t.String(),
    package: t.String(),
    version: t.String(),
    filepath: t.String(),
  }),
  getNpmPackageTarballParams: t.Object({
    workspace: t.String(),
    package: t.String(),
    version: t.String(),
  }),
  queryResourceTypesParams: t.Object({ workspace: t.String() }),
  queryResourceTypesQuery: t.Object({ text: t.String(), limit: t.Optional(t.Number()) }),
  queryResourceTypesResponse200: t.Array(
    t.Object({ name: t.String(), score: t.Number(), schema: t.Optional(t.Unknown()) }),
  ),
  listSearchScriptParams: t.Object({ workspace: t.String() }),
  listSearchScriptResponse200: t.Array(t.Object({ path: t.String(), content: t.String() })),
  listScriptsParams: t.Object({ workspace: t.String() }),
  listScriptsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    order_desc: t.Optional(t.Boolean()),
    created_by: t.Optional(t.String()),
    path_start: t.Optional(t.String()),
    path_exact: t.Optional(t.String()),
    first_parent_hash: t.Optional(t.String()),
    last_parent_hash: t.Optional(t.String()),
    parent_hash: t.Optional(t.String()),
    show_archived: t.Optional(t.Boolean()),
    include_without_main: t.Optional(t.Boolean()),
    include_draft_only: t.Optional(t.Boolean()),
    is_template: t.Optional(t.Boolean()),
    kinds: t.Optional(t.String()),
    starred_only: t.Optional(t.Boolean()),
    with_deployment_msg: t.Optional(t.Boolean()),
    languages: t.Optional(t.String()),
    without_description: t.Optional(t.Boolean()),
    dedicated_worker: t.Optional(t.Boolean()),
    label: t.Optional(t.String()),
  }),
  listScriptsResponse200: t.Array(ListableScriptSchema),
  listScriptPathsParams: t.Object({ workspace: t.String() }),
  listDraftsParams: t.Object({ workspace: t.String() }),
  listDraftsQuery: t.Object({
    all_users: t.Optional(t.Boolean()),
    compare_to_workspace: t.Optional(t.String()),
  }),
  listDraftsResponse200: t.Array(
    t.Object({
      kind: UserDraftItemKindSchema,
      path: t.String(),
      summary: t.Optional(
        t.String({
          description:
            "Best-effort, read from the draft JSON's `summary` field when the editor shape carries one, or its `description` for an agent's draft.",
        }),
      ),
      draft_path: t.Optional(
        t.String({
          description:
            "User-typed friendly path from the draft JSON's `draft_path`, when set and different from the storage path (e.g. a never-deployed item parked at `u/{user}/draft_{uuid}`).",
        }),
      ),
      resource_type: t.Optional(
        t.String({
          description:
            "A `resource` draft's type, the deployed row's when there is one, else the one the draft names. `ai_agent` marks an agent's draft.",
        }),
      ),
      draft_only: t.Boolean({
        description: 'No deployed counterpart exists at this path — the draft is the whole item.',
      }),
      legacy_draft: t.Boolean({
        description:
          'The listed draft is a legacy workspace-level row (email NULL) predating the per-user drafts migration. Only true when no per-user draft exists at this path.',
      }),
      created_at: t.Date(),
      can_write: t.Boolean({
        description:
          'Whether the current user may deploy/discard this draft (same check the deploy/discard endpoints enforce).',
      }),
      mine: t.Boolean({
        description:
          "The row belongs to the current user (own draft or the legacy no-owner row) and is therefore actionable. Always true in the default listing; with `all_users=true`, other users' rows are false (view-only).",
      }),
      unchanged_from_parent: t.Optional(
        t.Boolean({
          description:
            "Only present when `compare_to_workspace` was passed. True when this draft is identical to the parent's draft at the same path/kind/owner (cloned in on fork and never edited here).",
        }),
      ),
      draft_users: t.Optional(
        t.Array(t.Object({ username: t.Optional(t.Union([t.String(), t.Null()])) }), {
          description:
            "Draft authors at this (path, kind) — the legacy NULL-email row surfaced as a null username.\nPopulated only for the shared full-page-editor kinds (script/flow/app/raw_app); omitted for\ndrawer kinds, which keep their drafts private. Feeds the Draft badge's owner-avatar circles.\n",
        }),
      ),
    }),
  ),
  getDraftForUserParams: t.Object({
    workspace: t.String(),
    kind: t.UnionEnum(
      [
        'script',
        'flow',
        'app',
        'raw_app',
        'resource',
        'variable',
        'trigger_schedule',
        'trigger_webhook',
        'trigger_default_email',
        'trigger_email',
        'trigger_http',
        'trigger_websocket',
        'trigger_postgres',
        'trigger_kafka',
        'trigger_nats',
        'trigger_mqtt',
        'trigger_amqp',
        'trigger_sqs',
        'trigger_gcp',
        'trigger_azure',
        'trigger_poll',
        'trigger_cli',
        'trigger_nextcloud',
        'trigger_google',
        'trigger_github',
        'data_pipeline',
      ],
      {
        description:
          'Closed set of item kinds a user can autosave as a draft. Mirrors the\nPostgres `DRAFT_KIND` enum and the backend `UserDraftItemKind`.\n',
        default: undefined,
      },
    ),
    path: t.String(),
  }),
  getDraftForUserQuery: t.Object({ username: t.Optional(t.String()) }),
  getDraftForUserResponse200: t.Object({ value: t.Unknown(), created_at: t.Date() }),
  getOwnDraftParams: t.Object({
    workspace: t.String(),
    kind: t.UnionEnum(
      [
        'script',
        'flow',
        'app',
        'raw_app',
        'resource',
        'variable',
        'trigger_schedule',
        'trigger_webhook',
        'trigger_default_email',
        'trigger_email',
        'trigger_http',
        'trigger_websocket',
        'trigger_postgres',
        'trigger_kafka',
        'trigger_nats',
        'trigger_mqtt',
        'trigger_amqp',
        'trigger_sqs',
        'trigger_gcp',
        'trigger_azure',
        'trigger_poll',
        'trigger_cli',
        'trigger_nextcloud',
        'trigger_google',
        'trigger_github',
        'data_pipeline',
      ],
      {
        description:
          'Closed set of item kinds a user can autosave as a draft. Mirrors the\nPostgres `DRAFT_KIND` enum and the backend `UserDraftItemKind`.\n',
        default: undefined,
      },
    ),
    path: t.String(),
  }),
  getOwnDraftResponse200: t.Union([
    t.Object({ value: t.Unknown(), created_at: t.Date() }),
    t.Null(),
  ]),
  updateDraftParams: t.Object({
    workspace: t.String(),
    kind: t.UnionEnum(
      [
        'script',
        'flow',
        'app',
        'raw_app',
        'resource',
        'variable',
        'trigger_schedule',
        'trigger_webhook',
        'trigger_default_email',
        'trigger_email',
        'trigger_http',
        'trigger_websocket',
        'trigger_postgres',
        'trigger_kafka',
        'trigger_nats',
        'trigger_mqtt',
        'trigger_amqp',
        'trigger_sqs',
        'trigger_gcp',
        'trigger_azure',
        'trigger_poll',
        'trigger_cli',
        'trigger_nextcloud',
        'trigger_google',
        'trigger_github',
        'data_pipeline',
      ],
      {
        description:
          'Closed set of item kinds a user can autosave as a draft. Mirrors the\nPostgres `DRAFT_KIND` enum and the backend `UserDraftItemKind`.\n',
        default: undefined,
      },
    ),
    path: t.String(),
  }),
  updateDraftBody: t.Object({
    value: t.Optional(t.Unknown()),
    last_sync: t.Optional(
      t.Date({
        description:
          "Server timestamp of the client's last known sync for this draft. Omit on first save.",
      }),
    ),
    force: t.Optional(
      t.Boolean({ description: 'Skip the conflict check and overwrite the server copy.' }),
    ),
    legacy: t.Optional(
      t.Boolean({
        description:
          "Delete-only. Target the legacy workspace-level row (email NULL) instead of the current user's row. Used to discard a legacy draft from the review page.",
      }),
    ),
    created_at: t.Optional(
      t.Date({
        description:
          "Upsert-only override for the stored creation timestamp. Normal saves omit it (stamped server-side); the localStorage→DB migration passes the draft's original write time so migrated drafts keep their age.",
      }),
    ),
  }),
  updateDraftResponse200: t.Object({
    status: t.UnionEnum(['saved', 'conflict'], { default: undefined }),
    current_timestamp: t.Date(),
    path: t.Optional(
      t.String({
        description:
          '`saved` only, upsert or delete: where the write landed. Differs from the URL path when the item had moved away from it; the editor follows it there. Absent when a delete found nothing to remove and the caller cannot read the path it moved to.',
      }),
    ),
  }),
  deleteDraftForUserParams: t.Object({
    workspace: t.String(),
    kind: t.UnionEnum(
      [
        'script',
        'flow',
        'app',
        'raw_app',
        'resource',
        'variable',
        'trigger_schedule',
        'trigger_webhook',
        'trigger_default_email',
        'trigger_email',
        'trigger_http',
        'trigger_websocket',
        'trigger_postgres',
        'trigger_kafka',
        'trigger_nats',
        'trigger_mqtt',
        'trigger_amqp',
        'trigger_sqs',
        'trigger_gcp',
        'trigger_azure',
        'trigger_poll',
        'trigger_cli',
        'trigger_nextcloud',
        'trigger_google',
        'trigger_github',
        'data_pipeline',
      ],
      {
        description:
          'Closed set of item kinds a user can autosave as a draft. Mirrors the\nPostgres `DRAFT_KIND` enum and the backend `UserDraftItemKind`.\n',
        default: undefined,
      },
    ),
    path: t.String(),
  }),
  deleteDraftForUserQuery: t.Object({ username: t.Optional(t.String()) }),
  moveDraftParams: t.Object({
    workspace: t.String(),
    kind: t.UnionEnum(['script', 'flow', 'app', 'raw_app'], { default: undefined }),
    path: t.String(),
  }),
  moveDraftBody: t.Object({
    new_path: t.String(),
    summary: t.Optional(t.String({ description: "Also restate the draft's summary." })),
  }),
  transferDraftsParams: t.Object({ workspace: t.String() }),
  transferDraftsBody: t.Object({
    target_workspace: t.Optional(t.String()),
    items: t.Array(DraftItemRefSchema),
    remove_from_source: t.Optional(t.Boolean()),
    replace_existing: t.Optional(
      t.Boolean({
        description:
          "Overwrite the user's own drafts of `items` already in the target instead of returning them as conflicts.",
      }),
    ),
  }),
  transferDraftsResponse200: t.Object({
    copied: t.Array(DraftItemRefSchema),
    removed: t.Array(DraftItemRefSchema),
    conflicts: t.Array(DraftItemRefSchema),
  }),
  migrateLegacyDraftParams: t.Object({
    workspace: t.String(),
    kind: t.UnionEnum(
      [
        'script',
        'flow',
        'app',
        'raw_app',
        'resource',
        'variable',
        'trigger_schedule',
        'trigger_webhook',
        'trigger_default_email',
        'trigger_email',
        'trigger_http',
        'trigger_websocket',
        'trigger_postgres',
        'trigger_kafka',
        'trigger_nats',
        'trigger_mqtt',
        'trigger_amqp',
        'trigger_sqs',
        'trigger_gcp',
        'trigger_azure',
        'trigger_poll',
        'trigger_cli',
        'trigger_nextcloud',
        'trigger_google',
        'trigger_github',
        'data_pipeline',
      ],
      {
        description:
          'Closed set of item kinds a user can autosave as a draft. Mirrors the\nPostgres `DRAFT_KIND` enum and the backend `UserDraftItemKind`.\n',
        default: undefined,
      },
    ),
    path: t.String(),
  }),
  migrateLegacyDraftBody: t.Object({
    action: t.UnionEnum(['delete', 'assign_to_self'], {
      description: 'delete the legacy draft, or take ownership of it.',
      default: undefined,
    }),
  }),
  createScriptParams: t.Object({ workspace: t.String() }),
  createScriptQuery: t.Object({ skip_ci_tests: t.Optional(t.Boolean()) }),
  updateScriptParams: t.Object({ workspace: t.String(), path: t.String() }),
  updateScriptQuery: t.Object({ skip_ci_tests: t.Optional(t.Boolean()) }),
  toggleWorkspaceErrorHandlerForScriptParams: t.Object({ workspace: t.String(), path: t.String() }),
  toggleWorkspaceErrorHandlerForScriptBody: t.Object({ muted: t.Optional(t.Boolean()) }),
  getCustomTagsForWorkspaceParams: t.Object({ workspace: t.String() }),
  getCustomTagsForWorkspaceResponse200: t.Array(t.String()),
  createWorkspaceDependenciesParams: t.Object({ workspace: t.String() }),
  archiveWorkspaceDependenciesParams: t.Object({
    workspace: t.String(),
    language: t.UnionEnum(
      [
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
        'oracledb',
        'graphql',
        'nativets',
        'bun',
        'php',
        'rust',
        'ansible',
        'csharp',
        'nu',
        'java',
        'ruby',
        'rlang',
        'duckdb',
        'bunnative',
        'dbt',
      ],
      { default: undefined },
    ),
  }),
  archiveWorkspaceDependenciesQuery: t.Object({ name: t.Optional(t.String()) }),
  archiveWorkspaceDependenciesResponse200: t.Unknown(),
  deleteWorkspaceDependenciesParams: t.Object({
    workspace: t.String(),
    language: t.UnionEnum(
      [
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
        'oracledb',
        'graphql',
        'nativets',
        'bun',
        'php',
        'rust',
        'ansible',
        'csharp',
        'nu',
        'java',
        'ruby',
        'rlang',
        'duckdb',
        'bunnative',
        'dbt',
      ],
      { default: undefined },
    ),
  }),
  deleteWorkspaceDependenciesQuery: t.Object({ name: t.Optional(t.String()) }),
  deleteWorkspaceDependenciesResponse200: t.Unknown(),
  listWorkspaceDependenciesParams: t.Object({ workspace: t.String() }),
  listWorkspaceDependenciesResponse200: t.Array(WorkspaceDependenciesSchema),
  getLatestWorkspaceDependenciesParams: t.Object({
    workspace: t.String(),
    language: t.UnionEnum(
      [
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
        'oracledb',
        'graphql',
        'nativets',
        'bun',
        'php',
        'rust',
        'ansible',
        'csharp',
        'nu',
        'java',
        'ruby',
        'rlang',
        'duckdb',
        'bunnative',
        'dbt',
      ],
      { default: undefined },
    ),
  }),
  getLatestWorkspaceDependenciesQuery: t.Object({ name: t.Optional(t.String()) }),
  archiveScriptByPathParams: t.Object({ workspace: t.String(), path: t.String() }),
  archiveScriptByHashParams: t.Object({ workspace: t.String(), hash: t.String() }),
  deleteScriptByHashParams: t.Object({ workspace: t.String(), hash: t.String() }),
  deleteScriptByPathParams: t.Object({ workspace: t.String(), path: t.String() }),
  deleteScriptByPathQuery: t.Object({ keep_captures: t.Optional(t.Boolean()) }),
  deleteScriptByPathResponse200: t.String(),
  deleteScriptsBulkParams: t.Object({ workspace: t.String() }),
  deleteScriptsBulkBody: t.Object({ paths: t.Array(t.String()) }),
  deleteScriptsBulkResponse200: t.Array(t.String()),
  getScriptByPathParams: t.Object({ workspace: t.String(), path: t.String() }),
  getScriptByPathQuery: t.Object({
    with_starred_info: t.Optional(t.Boolean()),
    get_draft: t.Optional(t.Boolean()),
  }),
  getScriptByPathResponse200: t.Intersect([ScriptSchema, UserDraftOverlaySchema]),
  getTriggersCountOfScriptParams: t.Object({ workspace: t.String(), path: t.String() }),
  listTokensOfScriptParams: t.Object({ workspace: t.String(), path: t.String() }),
  listTokensOfScriptResponse200: t.Array(TruncatedTokenSchema),
  getScriptHistoryByPathParams: t.Object({ workspace: t.String(), path: t.String() }),
  getScriptHistoryByPathQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getScriptHistoryByPathResponse200: t.Array(ScriptHistorySchema),
  listScriptPathsFromWorkspaceRunnableParams: t.Object({ workspace: t.String(), path: t.String() }),
  listScriptPathsFromWorkspaceRunnableResponse200: t.Array(t.String()),
  getScriptLatestVersionParams: t.Object({ workspace: t.String(), path: t.String() }),
  updateScriptHistoryParams: t.Object({
    workspace: t.String(),
    hash: t.String(),
    path: t.String(),
  }),
  updateScriptHistoryBody: t.Object({ deployment_msg: t.Optional(t.String()) }),
  listDedicatedWithDepsParams: t.Object({ workspace: t.String() }),
  listDedicatedWithDepsResponse200: t.Array(
    t.Object({
      path: t.String(),
      language: t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      workspace_dep_names: t.Array(t.String()),
    }),
  ),
  rawScriptByPathParams: t.Object({ workspace: t.String(), path: t.String() }),
  existsScriptByPathParams: t.Object({ workspace: t.String(), path: t.String() }),
  existsScriptByPathResponse200: t.Boolean(),
  getScriptByHashParams: t.Object({ workspace: t.String(), hash: t.String() }),
  getScriptByHashQuery: t.Object({
    with_starred_info: t.Optional(t.Boolean()),
    authed: t.Optional(t.Boolean()),
  }),
  rawScriptByHashParams: t.Object({ workspace: t.String(), path: t.String() }),
  getScriptDeploymentStatusParams: t.Object({ workspace: t.String(), hash: t.String() }),
  getScriptDeploymentStatusResponse200: t.Object({
    lock: t.Optional(t.String()),
    lock_error_logs: t.Optional(t.String()),
    job_id: t.Optional(t.String({ format: 'uuid' })),
  }),
  getCiTestResultsParams: t.Object({
    workspace: t.String(),
    kind: t.UnionEnum(['script', 'flow', 'resource'], { default: undefined }),
    path: t.String(),
  }),
  getCiTestResultsResponse200: t.Array(CiTestResultSchema),
  getCiTestResultsBatchParams: t.Object({ workspace: t.String() }),
  getCiTestResultsBatchBody: t.Object({
    items: t.Array(
      t.Object({
        path: t.String(),
        kind: t.UnionEnum(['script', 'flow', 'resource'], { default: undefined }),
      }),
    ),
  }),
  getCiTestResultsBatchResponse200: t.Record(t.String(), t.Array(CiTestResultSchema)),
  triggerCiTestsBatchParams: t.Object({ workspace: t.String() }),
  triggerCiTestsBatchBody: t.Object({
    items: t.Array(
      t.Object({
        path: t.String(),
        kind: t.UnionEnum(['script', 'flow', 'resource'], { default: undefined }),
      }),
    ),
    ignore_pending: t.Optional(t.Boolean()),
  }),
  triggerCiTestsBatchResponse200: t.Object({
    pending: t.Array(t.String()),
    job_ids: t.Array(t.String({ format: 'uuid' })),
  }),
  checkSchemaContractsParams: t.Object({ workspace: t.String() }),
  checkSchemaContractsBody: t.Object({
    language: ScriptLangSchema,
    content: t.String(),
    path: t.Optional(
      t.String({
        description:
          "The script's path. A `// materialize` that names no table writes the\ntable named after the script, so without it such a target is not checked.\n",
      }),
    ),
  }),
  checkSchemaContractsResponse200: t.Object({ warnings: t.Array(ContractWarningSchema) }),
  storeRawScriptTempParams: t.Object({ workspace: t.String() }),
  storeRawScriptTempBody: t.String(),
  storeRawScriptTempResponse200: t.String(),
  diffRawScriptsWithDeployedParams: t.Object({ workspace: t.String() }),
  diffRawScriptsWithDeployedBody: t.Object({
    scripts: t.Record(t.String(), t.String(), {
      description: 'map of script path to SHA256 content hash',
    }),
    workspace_deps: t.Optional(
      t.Array(
        t.Object({
          path: t.String({ description: 'CLI path (e.g. dependencies/package.json)' }),
          language: ScriptLangSchema,
          name: t.Optional(
            t.String({ description: 'named workspace dependency (null for default)' }),
          ),
          hash: t.String({ description: 'SHA256 content hash' }),
        }),
        { description: 'workspace dependencies to diff' },
      ),
    ),
  }),
  diffRawScriptsWithDeployedResponse200: t.Array(t.String()),
  listSelectedJobGroupsParams: t.Object({ workspace: t.String() }),
  listSelectedJobGroupsBody: t.Array(t.String({ format: 'uuid' })),
  runScriptByPathParams: t.Object({ workspace: t.String(), path: t.String() }),
  runScriptByPathQuery: t.Object({
    scheduled_for: t.Optional(t.Date()),
    scheduled_in_secs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    skip_preprocessor: t.Optional(t.Boolean()),
    parent_job: t.Optional(t.String({ format: 'uuid' })),
    tag: t.Optional(t.String()),
    cache_ttl: t.Optional(t.String()),
    job_id: t.Optional(t.String({ format: 'uuid' })),
    retry: t.Optional(t.String()),
    invisible_to_owner: t.Optional(t.Boolean()),
  }),
  runWaitResultScriptByPathGetParams: t.Object({ workspace: t.String(), path: t.String() }),
  runWaitResultScriptByPathGetQuery: t.Object({
    parent_job: t.Optional(t.String({ format: 'uuid' })),
    tag: t.Optional(t.String()),
    cache_ttl: t.Optional(t.String()),
    job_id: t.Optional(t.String({ format: 'uuid' })),
    include_header: t.Optional(t.String()),
    queue_limit: t.Optional(t.String()),
    payload: t.Optional(t.String()),
    skip_preprocessor: t.Optional(t.Boolean()),
  }),
  runWaitResultScriptByPathGetResponse200: t.Unknown(),
  runWaitResultScriptByPathParams: t.Object({ workspace: t.String(), path: t.String() }),
  runWaitResultScriptByPathQuery: t.Object({
    parent_job: t.Optional(t.String({ format: 'uuid' })),
    tag: t.Optional(t.String()),
    cache_ttl: t.Optional(t.String()),
    job_id: t.Optional(t.String({ format: 'uuid' })),
    include_header: t.Optional(t.String()),
    queue_limit: t.Optional(t.String()),
    skip_preprocessor: t.Optional(t.Boolean()),
  }),
  runWaitResultScriptByPathResponse200: t.Unknown(),
  runWaitResultFlowByPathParams: t.Object({ workspace: t.String(), path: t.String() }),
  runWaitResultFlowByPathQuery: t.Object({
    include_header: t.Optional(t.String()),
    queue_limit: t.Optional(t.String()),
    job_id: t.Optional(t.String({ format: 'uuid' })),
    skip_preprocessor: t.Optional(t.Boolean()),
    memory_id: t.Optional(t.String()),
    take_over: t.Optional(t.Boolean()),
  }),
  runWaitResultFlowByPathResponse200: t.Unknown(),
  runWaitResultFlowByVersionGetParams: t.Object({
    workspace: t.String(),
    version: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  runWaitResultFlowByVersionGetQuery: t.Object({
    include_header: t.Optional(t.String()),
    queue_limit: t.Optional(t.String()),
    payload: t.Optional(t.String()),
    job_id: t.Optional(t.String({ format: 'uuid' })),
    skip_preprocessor: t.Optional(t.Boolean()),
    memory_id: t.Optional(t.String()),
    take_over: t.Optional(t.Boolean()),
  }),
  runWaitResultFlowByVersionGetResponse200: t.Unknown(),
  runWaitResultFlowByVersionParams: t.Object({
    workspace: t.String(),
    version: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  runWaitResultFlowByVersionQuery: t.Object({
    include_header: t.Optional(t.String()),
    queue_limit: t.Optional(t.String()),
    job_id: t.Optional(t.String({ format: 'uuid' })),
    skip_preprocessor: t.Optional(t.Boolean()),
    memory_id: t.Optional(t.String()),
    take_over: t.Optional(t.Boolean()),
  }),
  runWaitResultFlowByVersionResponse200: t.Unknown(),
  runAndStreamFlowByPathGetParams: t.Object({ workspace: t.String(), path: t.String() }),
  runAndStreamFlowByPathGetQuery: t.Object({
    include_header: t.Optional(t.String()),
    queue_limit: t.Optional(t.String()),
    payload: t.Optional(t.String()),
    job_id: t.Optional(t.String({ format: 'uuid' })),
    skip_preprocessor: t.Optional(t.Boolean()),
    memory_id: t.Optional(t.String()),
    take_over: t.Optional(t.Boolean()),
    poll_delay_ms: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  runAndStreamFlowByPathParams: t.Object({ workspace: t.String(), path: t.String() }),
  runAndStreamFlowByPathQuery: t.Object({
    include_header: t.Optional(t.String()),
    queue_limit: t.Optional(t.String()),
    job_id: t.Optional(t.String({ format: 'uuid' })),
    skip_preprocessor: t.Optional(t.Boolean()),
    memory_id: t.Optional(t.String()),
    take_over: t.Optional(t.Boolean()),
    poll_delay_ms: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  runAndStreamFlowByVersionGetParams: t.Object({
    workspace: t.String(),
    version: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  runAndStreamFlowByVersionGetQuery: t.Object({
    include_header: t.Optional(t.String()),
    queue_limit: t.Optional(t.String()),
    payload: t.Optional(t.String()),
    job_id: t.Optional(t.String({ format: 'uuid' })),
    skip_preprocessor: t.Optional(t.Boolean()),
    memory_id: t.Optional(t.String()),
    take_over: t.Optional(t.Boolean()),
    poll_delay_ms: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  runAndStreamFlowByVersionParams: t.Object({
    workspace: t.String(),
    version: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  runAndStreamFlowByVersionQuery: t.Object({
    include_header: t.Optional(t.String()),
    queue_limit: t.Optional(t.String()),
    job_id: t.Optional(t.String({ format: 'uuid' })),
    skip_preprocessor: t.Optional(t.Boolean()),
    memory_id: t.Optional(t.String()),
    take_over: t.Optional(t.Boolean()),
    poll_delay_ms: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  runAndStreamScriptByPathGetParams: t.Object({ workspace: t.String(), path: t.String() }),
  runAndStreamScriptByPathGetQuery: t.Object({
    parent_job: t.Optional(t.String({ format: 'uuid' })),
    tag: t.Optional(t.String()),
    cache_ttl: t.Optional(t.String()),
    job_id: t.Optional(t.String({ format: 'uuid' })),
    include_header: t.Optional(t.String()),
    queue_limit: t.Optional(t.String()),
    payload: t.Optional(t.String()),
    skip_preprocessor: t.Optional(t.Boolean()),
    poll_delay_ms: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  runAndStreamScriptByPathParams: t.Object({ workspace: t.String(), path: t.String() }),
  runAndStreamScriptByPathQuery: t.Object({
    parent_job: t.Optional(t.String({ format: 'uuid' })),
    tag: t.Optional(t.String()),
    cache_ttl: t.Optional(t.String()),
    job_id: t.Optional(t.String({ format: 'uuid' })),
    include_header: t.Optional(t.String()),
    queue_limit: t.Optional(t.String()),
    skip_preprocessor: t.Optional(t.Boolean()),
    poll_delay_ms: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  runAndStreamScriptByHashGetParams: t.Object({ workspace: t.String(), hash: t.String() }),
  runAndStreamScriptByHashGetQuery: t.Object({
    parent_job: t.Optional(t.String({ format: 'uuid' })),
    tag: t.Optional(t.String()),
    cache_ttl: t.Optional(t.String()),
    job_id: t.Optional(t.String({ format: 'uuid' })),
    include_header: t.Optional(t.String()),
    queue_limit: t.Optional(t.String()),
    payload: t.Optional(t.String()),
    skip_preprocessor: t.Optional(t.Boolean()),
    poll_delay_ms: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  runAndStreamScriptByHashParams: t.Object({ workspace: t.String(), hash: t.String() }),
  runAndStreamScriptByHashQuery: t.Object({
    parent_job: t.Optional(t.String({ format: 'uuid' })),
    tag: t.Optional(t.String()),
    cache_ttl: t.Optional(t.String()),
    job_id: t.Optional(t.String({ format: 'uuid' })),
    include_header: t.Optional(t.String()),
    queue_limit: t.Optional(t.String()),
    skip_preprocessor: t.Optional(t.Boolean()),
    poll_delay_ms: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  resultByIdParams: t.Object({
    workspace: t.String(),
    flow_job_id: t.String(),
    node_id: t.String(),
  }),
  resultByIdResponse200: t.Unknown(),
  listNestedApprovalsParams: t.Object({
    workspace: t.String(),
    job_id: t.String({ format: 'uuid' }),
  }),
  listNestedApprovalsResponse200: t.Object({
    approvals: t.Array(
      t.Object({
        job_id: t.String({ format: 'uuid', description: 'the nested run the step belongs to' }),
        subflows: t.Array(t.String(), {
          description:
            "ids of the subflow steps leading to the nested run, outermost first. Step ids are unique across a flow, loop and branch steps included, so the first one (or the step itself) is a step of the flow run's own graph\n",
        }),
        step_id: t.String(),
        step_summary: t.Optional(t.String()),
        required_events: t.Integer({
          maximum: 9007199254740991,
          description:
            'approvals the step required; fewer approvers means it timed out and the flow continued\n',
        }),
        approvers: t.Array(
          t.Object({
            resume_id: t.Integer({ maximum: 9007199254740991 }),
            approver: t.String(),
            approved_at: t.Optional(t.Date()),
            approved: t.Optional(t.Boolean()),
          }),
        ),
      }),
    ),
    more: t.Boolean({
      description:
        "more nested runs than are read, typically a loop with an approval in every iteration: their approvals are on those runs' own pages\n",
    }),
  }),
  getApprovalStepDetailParams: t.Object({
    workspace: t.String(),
    job_id: t.String({ format: 'uuid' }),
    step_id: t.String(),
  }),
  getApprovalStepDetailResponse200: t.Object({
    flow_id: t.String({ format: 'uuid' }),
    step_id: t.String(),
    status: t.UnionEnum(['not_reached', 'skipped', 'failed', 'waiting', 'resumed', 'not_resumed'], {
      description:
        "not_reached: the step's own script has not finished yet. failed: the step failed before asking for approval. waiting: the run is suspended on this step. resumed: the run moved past this step. not_resumed: the run ended while waiting (denied, timed out or cancelled).\n",
      default: undefined,
    }),
    step_job: t.Optional(
      t.String({ format: 'uuid', description: 'the job of the approval step, once it ran' }),
    ),
    step_summary: t.Optional(t.String()),
    required_events: t.Integer({
      maximum: 9007199254740991,
      description: 'number of approvals required to resume',
    }),
    timeout: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'seconds the run waits for approvals' }),
    ),
    suspended_until: t.Optional(t.Date({ description: 'when the wait times out, while waiting' })),
    form_schema: t.Optional(t.Unknown()),
    hide_cancel: t.Boolean(),
    continue_on_disapprove_timeout: t.Boolean(),
    skin: t.UnionEnum(['detailed', 'minimal'], { default: undefined }),
    approval_conditions: t.Optional(
      t.Object({
        user_auth_required: t.Boolean(),
        user_groups_required: t.Array(t.String()),
        self_approval_disabled: t.Boolean(),
      }),
    ),
    can_approve: t.Optional(
      t.Boolean({ description: 'whether the caller can approve, set only while waiting' }),
    ),
    description: t.Optional(t.Unknown()),
    default_args: t.Optional(t.Unknown()),
    enums: t.Optional(t.Unknown()),
    approvals: t.Array(
      t.Object({
        resume_id: t.Integer({ maximum: 9007199254740991 }),
        approver: t.String(),
        approved: t.Optional(t.Boolean()),
        value: t.Optional(t.Unknown()),
        created_at: t.Optional(t.Date()),
      }),
      {
        description:
          'approvals received. approved and value are known only while the run is live; a finished run keeps approver names and, for approvals recorded since it was kept, created_at.\n',
      },
    ),
    error: t.Optional(t.Unknown()),
  }),
  listWaitingApprovalsParams: t.Object({ workspace: t.String() }),
  listWaitingApprovalsResponse200: t.Object({
    approvals: t.Array(
      t.Object({
        job_id: t.String({
          format: 'uuid',
          description:
            'the suspended flow run, the one its approval page takes: the root run, or the branch, loop or subflow run holding the approval step\n',
        }),
        flow_path: t.Optional(t.String()),
        flow_summary: t.Optional(t.String()),
        step_summary: t.Optional(t.String()),
        started_by: t.String(),
        created_at: t.Date(),
        approvals: t.Integer({
          maximum: 9007199254740991,
          description: 'approvals received so far',
        }),
        required_approvals: t.Integer({ maximum: 9007199254740991 }),
      }),
      { description: 'the most recent of the listed runs, at most 100' },
    ),
    total: t.Integer({ maximum: 9007199254740991, description: 'how many runs are listed in all' }),
  }),
  getJobViewTokenParams: t.Object({ workspace: t.String(), id: t.String({ format: 'uuid' }) }),
  getJobPublicViewTokenParams: t.Object({
    workspace: t.String(),
    id: t.String({ format: 'uuid' }),
  }),
  listFlowPathsParams: t.Object({ workspace: t.String() }),
  listSearchFlowParams: t.Object({ workspace: t.String() }),
  listSearchFlowResponse200: t.Array(t.Object({ path: t.String(), value: t.Unknown() })),
  listRunnablesParams: t.Object({ workspace: t.String() }),
  listRunnablesQuery: t.Object({
    order_by: t.Optional(t.UnionEnum(['updated', 'name'], { default: undefined })),
    order_desc: t.Optional(t.Boolean()),
    kinds: t.Optional(t.String()),
    show_archived: t.Optional(t.Boolean()),
    include_without_main: t.Optional(t.Boolean()),
    path_start: t.Optional(t.String()),
    paths: t.Optional(t.String()),
    label: t.Optional(t.String()),
    search: t.Optional(t.String()),
    search_any_order: t.Optional(t.Boolean()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cursor: t.Optional(t.String()),
    include_draft_only: t.Optional(t.Boolean()),
  }),
  listRunnablesResponse200: t.Object({
    items: t.Array(RunnableItemSchema),
    next_cursor: t.Optional(t.String()),
  }),
  countRunnablesByOwnerParams: t.Object({ workspace: t.String() }),
  countRunnablesByOwnerQuery: t.Object({
    kinds: t.Optional(t.String()),
    include_without_main: t.Optional(t.Boolean()),
    include_draft_only: t.Optional(t.Boolean()),
  }),
  countRunnablesByOwnerResponse200: t.Object({
    counts: t.Record(t.String(), t.Integer({ maximum: 9007199254740991 }), {
      description: 'owner prefix (f/<folder> or u/<user>) to count',
    }),
  }),
  listFlowsParams: t.Object({ workspace: t.String() }),
  listFlowsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    order_desc: t.Optional(t.Boolean()),
    created_by: t.Optional(t.String()),
    path_start: t.Optional(t.String()),
    path_exact: t.Optional(t.String()),
    show_archived: t.Optional(t.Boolean()),
    starred_only: t.Optional(t.Boolean()),
    include_draft_only: t.Optional(t.Boolean()),
    with_deployment_msg: t.Optional(t.Boolean()),
    without_description: t.Optional(t.Boolean()),
    dedicated_worker: t.Optional(t.Boolean()),
    label: t.Optional(t.String()),
  }),
  listFlowsResponse200: t.Array(
    t.Intersect([
      FlowSchema,
      t.Object({
        draft_only: t.Optional(t.Boolean()),
        chat_input_enabled: t.Optional(
          t.Boolean({
            description:
              "`chat_input_enabled` of the flow's value,\nprojected so the list can mark flows that open\nas a chat. Omitted when the value has no such\nfield.\n",
          }),
        ),
        is_draft: t.Optional(
          t.Boolean({
            description:
              'True when the authed user has a draft for this\nflow — either no deployed row exists at this\npath (draft-only) or the user saved a per-user\ndraft on top of the deployed row.\n',
          }),
        ),
        draft_path: t.Optional(
          t.String({
            description:
              "User-typed path the editor has staged but not\nyet deployed. Sourced from the draft JSON's\n`draft_path` field (the editor only writes it\nwhen the typed path differs from the deployed\none). Lets the home list render the meaningful\nname instead of the autogenerated\n`u/{user}/draft_{uuid}` URL path. Omitted when\nunchanged.\n",
          }),
        ),
        draft_users: t.Optional(
          t.Array(t.Object({ username: t.Optional(t.Union([t.String(), t.Null()])) }), {
            description:
              "Workspace users (including the authed user, and\nthe legacy NULL-email row if any) who have a\nper-user draft at this path. Drives the home\npage's user-avatar circles inside the Draft\nbadge. Omitted when no drafts exist.\n",
          }),
        ),
      }),
    ]),
  ),
  getFlowHistoryParams: t.Object({ workspace: t.String(), path: t.String() }),
  getFlowHistoryQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getFlowHistoryResponse200: t.Array(FlowVersionSchema),
  getFlowLatestVersionParams: t.Object({ workspace: t.String(), path: t.String() }),
  listFlowPathsFromWorkspaceRunnableParams: t.Object({
    workspace: t.String(),
    runnable_kind: t.UnionEnum(['script', 'flow'], { default: undefined }),
    path: t.String(),
  }),
  listFlowPathsFromWorkspaceRunnableQuery: t.Object({ match_path_start: t.Optional(t.Boolean()) }),
  listFlowPathsFromWorkspaceRunnableResponse200: t.Array(t.String()),
  listFlowPathsLinkingAgentParams: t.Object({ workspace: t.String(), path: t.String() }),
  listFlowPathsLinkingAgentResponse200: t.Array(t.String()),
  getFlowVersionParams: t.Object({ workspace: t.String(), version: t.Number() }),
  updateFlowHistoryParams: t.Object({ workspace: t.String(), version: t.Number() }),
  updateFlowHistoryBody: t.Object({ deployment_msg: t.String() }),
  getFlowByPathParams: t.Object({ workspace: t.String(), path: t.String() }),
  getFlowByPathQuery: t.Object({
    with_starred_info: t.Optional(t.Boolean()),
    get_draft: t.Optional(t.Boolean()),
  }),
  getFlowByPathResponse200: t.Intersect([FlowSchema, UserDraftOverlaySchema]),
  getFlowDeploymentStatusParams: t.Object({ workspace: t.String(), path: t.String() }),
  getFlowDeploymentStatusResponse200: t.Object({
    lock_error_logs: t.Optional(t.String()),
    job_id: t.Optional(t.String({ format: 'uuid' })),
  }),
  getTriggersCountOfFlowParams: t.Object({ workspace: t.String(), path: t.String() }),
  listTokensOfFlowParams: t.Object({ workspace: t.String(), path: t.String() }),
  listTokensOfFlowResponse200: t.Array(TruncatedTokenSchema),
  toggleWorkspaceErrorHandlerForFlowParams: t.Object({ workspace: t.String(), path: t.String() }),
  toggleWorkspaceErrorHandlerForFlowBody: t.Object({ muted: t.Optional(t.Boolean()) }),
  existsFlowByPathParams: t.Object({ workspace: t.String(), path: t.String() }),
  existsFlowByPathResponse200: t.Boolean(),
  createFlowParams: t.Object({ workspace: t.String() }),
  createFlowQuery: t.Object({ skip_ci_tests: t.Optional(t.Boolean()) }),
  createFlowBody: t.Intersect([
    OpenFlowWPathSchema,
    t.Object({
      deployment_message: t.Optional(t.String()),
      skip_draft_deletion: t.Optional(
        t.Boolean({
          description:
            'When true (set by the CLI / git sync), deploying this flow does not delete an existing user draft at the same path.',
        }),
      ),
    }),
  ]),
  updateFlowParams: t.Object({ workspace: t.String(), path: t.String() }),
  updateFlowQuery: t.Object({ skip_ci_tests: t.Optional(t.Boolean()) }),
  updateFlowBody: t.Intersect([
    EditFlowSchema,
    t.Object({
      deployment_message: t.Optional(t.String()),
      skip_draft_deletion: t.Optional(
        t.Boolean({
          description:
            'When true (set by the CLI / git sync), deploying this flow does not delete an existing user draft at the same path.',
        }),
      ),
    }),
  ]),
  archiveFlowByPathParams: t.Object({ workspace: t.String(), path: t.String() }),
  archiveFlowByPathBody: t.Object({ archived: t.Optional(t.Boolean()) }),
  deleteFlowByPathParams: t.Object({ workspace: t.String(), path: t.String() }),
  deleteFlowByPathQuery: t.Object({ keep_captures: t.Optional(t.Boolean()) }),
  listFlowConversationsParams: t.Object({ workspace: t.String() }),
  listFlowConversationsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    flow_path: t.Optional(t.String()),
    kind: t.Optional(t.UnionEnum(['test', 'deployed', 'all'], { default: undefined })),
    mine: t.Optional(t.Boolean()),
  }),
  listFlowConversationsResponse200: t.Array(FlowConversationSchema),
  listSlackAgentChannelsParams: t.Object({ workspace: t.String() }),
  listSlackAgentChannelsResponse200: t.Array(SlackAgentChannelSchema),
  listAvailableSlackChannelsParams: t.Object({ workspace: t.String() }),
  listAvailableSlackChannelsQuery: t.Object({ cursor: t.Optional(t.String()) }),
  listAvailableSlackChannelsResponse200: t.Object({
    channels: t.Array(t.Object({ id: t.String(), name: t.String() })),
    next_cursor: t.Optional(t.String()),
  }),
  getSlackAgentsStatusParams: t.Object({ workspace: t.String() }),
  getSlackAgentsStatusResponse200: t.Object({
    signing_secret_set: t.Boolean({
      description:
        "agents answer in Slack only when the server has the Slack app's signing secret (SLACK_SIGNING_SECRET)",
    }),
  }),
  getAgentSlackChannelsParams: t.Object({ workspace: t.String(), path: t.String() }),
  getAgentSlackChannelsResponse200: t.Object({
    slack_team_name: t.Optional(
      t.String({
        description: 'the connected Slack workspace; absent when Slack is not connected',
      }),
    ),
    signing_secret_set: t.Boolean({
      description:
        "agents answer in Slack only when the server has the Slack app's signing secret (SLACK_SIGNING_SECRET)",
    }),
    bot_name: t.Optional(
      t.String({ description: "the bot's Slack handle; absent when Slack can't be reached" }),
    ),
    missing_scopes: t.Array(t.String(), {
      description:
        "agent scopes the workspace's Slack connection lacks, so it must be reconnected with AI agents enabled",
    }),
    runs_as: t.Optional(
      t.String({
        description:
          'who the agent runs as (its on_behalf_of); absent unless it runs on behalf of someone',
      }),
    ),
    anyone: t.Boolean({
      description:
        'whether anyone in its channels can ask it (its slack_anyone, kept only while it runs on behalf of someone), rather than workspace members only',
    }),
    can_share: t.Boolean({
      description:
        "whether the caller can change the agent's channels, as anyone who can edit it can",
    }),
    channels: t.Array(SlackAgentChannelSchema),
  }),
  shareAgentInSlackChannelParams: t.Object({ workspace: t.String(), path: t.String() }),
  shareAgentInSlackChannelBody: t.Object({
    channel_id: t.String(),
    channel_name: t.String(),
    is_default: t.Optional(
      t.Boolean({
        description: 'whether the agent answers bot mentions in the channel that name no agent',
      }),
    ),
  }),
  unshareAgentFromSlackChannelParams: t.Object({ workspace: t.String(), path: t.String() }),
  unshareAgentFromSlackChannelQuery: t.Object({ channel_id: t.String() }),
  updateFlowConversationParams: t.Object({
    workspace: t.String(),
    conversation_id: t.String({ format: 'uuid' }),
  }),
  updateFlowConversationBody: t.Object({ title: t.String({ description: "the chat's name" }) }),
  deleteFlowConversationParams: t.Object({
    workspace: t.String(),
    conversation_id: t.String({ format: 'uuid' }),
  }),
  listConversationMessagesParams: t.Object({
    workspace: t.String(),
    conversation_id: t.String({ format: 'uuid' }),
  }),
  listConversationMessagesQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    after_seq: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  listConversationMessagesResponse200: t.Array(FlowConversationMessageSchema),
  completeAiParams: t.Object({ workspace: t.String() }),
  completeAiBody: t.Object({
    system: t.String(),
    user: t.String(),
    model: t.Optional(AIProviderModelSchema),
    max_tokens: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  completeAiResponse200: t.Object({ text: t.String(), model: AIProviderModelSchema }),
  aiWebSearchParams: t.Object({ workspace: t.String() }),
  aiWebSearchBody: t.Object({
    query: t.String(),
    max_results: t.Optional(t.Integer({ minimum: 1, maximum: 10 })),
  }),
  aiWebSearchResponse200: t.Object({
    results: t.Array(
      t.Object({
        title: t.String(),
        url: t.String(),
        published_date: t.Optional(t.String()),
        content: t.String(),
      }),
    ),
  }),
  aiWebFetchParams: t.Object({ workspace: t.String() }),
  aiWebFetchBody: t.Object({ url: t.String() }),
  aiWebFetchResponse200: t.Object({
    url: t.String(),
    title: t.Optional(t.String()),
    content: t.String(),
    truncated: t.Boolean(),
  }),
  listEvalDatasetsParams: t.Object({ workspace: t.String() }),
  listEvalDatasetsResponse200: t.Array(EvalDatasetSchema),
  createEvalDatasetParams: t.Object({ workspace: t.String() }),
  createEvalDatasetBody: t.Object({
    path: t.String({ maxLength: 255 }),
    summary: t.Optional(t.String({ maxLength: 1000 })),
    scorers: t.Optional(t.Array(ScorerSchema, { maxItems: 20 })),
    cases: t.Optional(
      t.Array(NewEvalCaseSchema, {
        maxItems: 1000,
        description:
          'The cases to create the dataset holding, so one can be assembled in a single act rather than created empty and filled in afterwards.',
      }),
    ),
  }),
  getEvalDatasetParams: t.Object({ workspace: t.String(), path: t.String() }),
  updateEvalDatasetParams: t.Object({ workspace: t.String(), path: t.String() }),
  updateEvalDatasetBody: t.Object({
    path: t.Optional(
      t.String({
        maxLength: 255,
        description:
          'Renames the dataset. Its cases and experiments follow through the foreign keys, so a rename keeps the history it already has.\n',
      }),
    ),
    summary: t.Optional(
      t.String({
        maxLength: 1000,
        description: 'Left out to keep the stored summary; sent as "" to clear it.',
      }),
    ),
    scorers: t.Optional(
      t.Array(ScorerSchema, {
        maxItems: 20,
        description:
          "Left out to keep the dataset's columns as they are; sent to replace them wholesale.\n",
      }),
    ),
    cases: t.Optional(
      t.Array(SaveEvalCaseSchema, {
        maxItems: 1000,
        description:
          'The cases as they should stand afterwards: all of them, each carrying its id if the dataset already has it. Sent with the rest of an edit so that a rename the dataset refuses refuses the case edits with it.\n',
      }),
    ),
  }),
  deleteEvalDatasetParams: t.Object({ workspace: t.String(), path: t.String() }),
  listEvalCasesParams: t.Object({ workspace: t.String(), path: t.String() }),
  listEvalCasesQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listEvalCasesResponse200: t.Object({ cases: t.Array(EvalCaseSchema) }),
  evalSubjectStateParams: t.Object({ workspace: t.String() }),
  evalSubjectStateQuery: t.Object({ path: t.String() }),
  evalSubjectStateResponse200: t.Object({
    version: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  evalRunPayloadParams: t.Object({ workspace: t.String() }),
  evalRunPayloadQuery: t.Object({ job_id: t.String({ format: 'uuid' }) }),
  evalRunPayloadResponse200: t.Object({
    run: t.Object({}, { description: 'The case, the answer, and every tool call the agent made.' }),
    rendered: t.String({ description: 'The same run as a judge agent is shown it.' }),
  }),
  scorerDefaultsParams: t.Object({ workspace: t.String() }),
  scorerDefaultsResponse200: t.Object({
    judge_prompt: t.String({ description: 'The system prompt a judge agent is created with.' }),
    script_template: t.String(),
  }),
  recentScorersParams: t.Object({ workspace: t.String() }),
  recentScorersQuery: t.Object({
    kind: t.Optional(t.UnionEnum(['script', 'agent'], { default: undefined })),
  }),
  recentScorersResponse200: t.Array(
    t.Intersect([
      ScorerSchema,
      t.Object({ dataset: t.String({ description: 'The dataset it is a column of.' }) }),
    ]),
  ),
  runExperimentParams: t.Object({ workspace: t.String() }),
  runExperimentBody: t.Object({ dataset: t.String(), subject: EvalSubjectSchema }),
  collectExperimentParams: t.Object({ workspace: t.String() }),
  collectExperimentQuery: t.Object({ id: t.String({ format: 'uuid' }) }),
  collectExperimentResponse200: t.Integer({ maximum: 9007199254740991 }),
  listAllExperimentsParams: t.Object({ workspace: t.String() }),
  listAllExperimentsQuery: t.Object({ subject_path: t.Optional(t.String()) }),
  listAllExperimentsResponse200: t.Array(EvalExperimentSchema),
  experimentResultsParams: t.Object({ workspace: t.String(), path: t.String() }),
  experimentResultsQuery: t.Object({
    id: t.String({ format: 'uuid' }),
    baseline: t.Optional(t.String({ format: 'uuid' })),
  }),
  experimentResultsResponse200: t.Object({
    experiment: EvalExperimentSchema,
    baseline: t.Optional(EvalExperimentSchema),
    scorers: t.Array(ScorerSchema, {
      description: 'The columns, which belong to the dataset rather than the experiment.',
    }),
    rows: t.Array(ExperimentRowSchema),
    means: t.Array(ScorerMeanSchema),
    regressed: t.Integer({
      maximum: 9007199254740991,
      description: 'Cells scoring lower than the baseline, across every column.',
    }),
    subject_current_version: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The version the subject is on now. A row that ran against an earlier one describes an agent that no longer exists.\n',
      }),
    ),
    subject_deployed_hash: t.Optional(
      t.String({
        description:
          'What the agent hashes to as deployed. A run of unsaved edits carrying this hash ran exactly what is deployed now — the edits were saved — so it is a run of that version rather than of edits.\n',
      }),
    ),
  }),
  listPathAutocompletePathsParams: t.Object({ workspace: t.String() }),
  listPathAutocompletePathsQuery: t.Object({ force: t.Optional(t.Boolean()) }),
  listPathAutocompletePathsResponse200: t.Object({ paths: t.Array(t.String()) }),
  listRawAppsParams: t.Object({ workspace: t.String() }),
  listRawAppsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    order_desc: t.Optional(t.Boolean()),
    created_by: t.Optional(t.String()),
    path_start: t.Optional(t.String()),
    path_exact: t.Optional(t.String()),
    starred_only: t.Optional(t.Boolean()),
    label: t.Optional(t.String()),
    include_draft_only: t.Optional(t.Boolean()),
  }),
  listRawAppsResponse200: t.Array(ListableRawAppSchema),
  getSharedUiParams: t.Object({ workspace: t.String() }),
  getSharedUiResponse200: t.Object({
    files: t.Record(t.String(), t.String()),
    version: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    edited_at: t.Date(),
    edited_by: t.String(),
  }),
  listSharedUiParams: t.Object({ workspace: t.String() }),
  listSharedUiResponse200: t.Object({
    paths: t.Array(t.String()),
    sizes: t.Record(t.String(), t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    version: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    edited_at: t.Date(),
    edited_by: t.String(),
  }),
  getSharedUiVersionParams: t.Object({ workspace: t.String() }),
  getSharedUiVersionResponse200: t.Object({
    version: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateSharedUiParams: t.Object({ workspace: t.String() }),
  updateSharedUiBody: t.Object({ files: t.Record(t.String(), t.String()) }),
  listAiUsageParams: t.Object({ workspace: t.String() }),
  listAiUsageQuery: t.Object({
    days: t.Optional(t.Integer({ minimum: 1, maximum: 365 })),
    group_by: t.Optional(t.UnionEnum(['day', 'user', 'model'], { default: undefined })),
    scope: t.Optional(t.UnionEnum(['workspace', 'self'], { default: undefined })),
  }),
  listAiUsageResponse200: t.Object({
    buckets: t.Array(AITokenUsageBucketSchema),
    truncated: t.Boolean({
      description: 'more buckets matched than were returned, so summing them under-reports',
    }),
  }),
  recordAiUsageParams: t.Object({ workspace: t.String() }),
  recordAiUsageBody: t.Object({ events: t.Array(AITokenUsageEventSchema) }),
  callAiSessionToolParams: t.Object({ workspace: t.String(), name: t.String() }),
  callAiSessionToolBody: t.Object({
    args: t.Optional(t.Unknown()),
    context: t.Optional(
      t.Object(
        {
          live_editors: t.Optional(
            t.Array(
              t.Object({
                kind: t.String(),
                storage_path: t.String(),
                effective_path: t.Optional(t.String()),
              }),
            ),
          ),
          cells: t.Optional(
            t.Array(t.Object({ kind: t.String(), storage_path: t.String(), value: t.Unknown() })),
          ),
        },
        { description: 'browser-held state the tool reads' },
      ),
    ),
  }),
  callAiSessionToolResponse200: t.Object({
    text: t.String(),
    is_error: t.Boolean(),
    effects: t.Array(t.Object({})),
  }),
  openSecretRequestParams: t.Object({ workspace: t.String() }),
  openSecretRequestBody: t.Object({ token: t.String() }),
  openSecretRequestResponse200: t.Object({}),
  listAiSessionBackupsParams: t.Object({ workspace: t.String() }),
  listAiSessionBackupsResponse200: t.Object({
    enabled: t.Boolean(),
    storage_id: t.Optional(
      t.String({
        description:
          'names the storage answered from; sync state recorded against another one is void',
      }),
    ),
    backup_generation: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'bumped by every workspace key rotation; sync state recorded under another one is void',
      }),
    ),
    fallback: t.Optional(
      t.Boolean({
        description:
          "the storage answered from is the instance object store, standing in for a workspace without storage of its own; a removal owed to it is retired by any answer from the workspace's own storage",
      }),
    ),
    sessions: t.Array(AISessionBackupListingSchema, { description: 'the newest 500 at most' }),
    truncated: t.Optional(
      t.Boolean({ description: 'the user has more sessions than the answer names' }),
    ),
  }),
  pullAiSessionBackupsParams: t.Object({ workspace: t.String() }),
  pullAiSessionBackupsBody: t.Object({
    ids: t.Array(t.String(), { maxItems: 20 }),
    resume: t.Optional(AISessionBackupCursorSchema),
  }),
  pullAiSessionBackupsResponse200: t.Object({
    enabled: t.Boolean(),
    storage_id: t.Optional(t.String()),
    backup_generation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fallback: t.Optional(t.Boolean()),
    sessions: t.Array(AISessionBackupSchema),
    deferred: t.Array(t.String()),
  }),
  pushAiSessionBackupsParams: t.Object({ workspace: t.String() }),
  pushAiSessionBackupsBody: t.Object({
    owner: t.String({
      description:
        "the email the push was prepared for; refused with a 409 when it is not the caller's",
    }),
    sessions: t.Optional(t.Array(AISessionBackupPushSchema)),
    removed: t.Optional(t.Array(t.String())),
  }),
  pushAiSessionBackupsResponse200: t.Object({
    enabled: t.Boolean(),
    storage_id: t.Optional(t.String()),
    backup_generation: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fallback: t.Optional(t.Boolean()),
    results: t.Array(
      t.Object({
        id: t.String(),
        error: t.Optional(t.String()),
        needs_whole: t.Optional(
          t.Boolean({
            description:
              'nothing was written and the session must be pushed whole again; an incremental part found no listed session to ride on (the backup was removed, or a push split over parts is in progress or was abandoned), or a later part of a push split over parts found another push had superseded it',
          }),
        ),
      }),
    ),
  }),
  shareAiArtifactParams: t.Object({ workspace: t.String() }),
  shareAiArtifactBody: t.Object({
    artifact_id: t.String({ description: "the artifact's id in the author's session" }),
    name: t.String(),
    kind: t.UnionEnum(['md', 'html'], { default: undefined }),
    version: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
    content: t.String(),
  }),
  getAiArtifactShareStatusParams: t.Object({ workspace: t.String() }),
  getAiArtifactShareStatusQuery: t.Object({ artifact_id: t.String() }),
  getAiArtifactShareStatusResponse200: t.Object({
    retention_secs: t.Integer({ maximum: 9007199254740991 }),
    share: t.Optional(SharedAiArtifactInfoSchema),
  }),
  listSharedAiArtifactsParams: t.Object({ workspace: t.String() }),
  listSharedAiArtifactsResponse200: t.Array(SharedAiArtifactInfoSchema),
  getSharedAiArtifactParams: t.Object({ workspace: t.String(), id: t.String({ format: 'uuid' }) }),
  getSharedAiArtifactResponse200: t.Intersect([
    SharedAiArtifactInfoSchema,
    t.Object({
      content: t.String(),
      can_unshare: t.Boolean({
        description: 'whether the caller authored the share or is a workspace admin',
      }),
    }),
  ]),
  unshareAiArtifactParams: t.Object({ workspace: t.String(), id: t.String({ format: 'uuid' }) }),
  shareAiSessionParams: t.Object({ workspace: t.String() }),
  shareAiSessionBody: t.Object({
    session_id: t.String({ description: "the session's id in the author's browser" }),
    name: t.String(),
    is_public: t.Optional(
      t.Boolean({
        description: 'left as it is on an existing share when absent; a new share starts private',
      }),
    ),
    message_count: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    snapshot: t.Object({}),
  }),
  getAiSessionShareStatusParams: t.Object({ workspace: t.String() }),
  getAiSessionShareStatusQuery: t.Object({ session_id: t.String() }),
  getAiSessionShareStatusResponse200: t.Object({ share: t.Optional(SharedAiSessionInfoSchema) }),
  listSharedAiSessionsParams: t.Object({ workspace: t.String() }),
  listSharedAiSessionsResponse200: t.Array(
    t.Intersect([
      SharedAiSessionInfoSchema,
      t.Object({
        mine: t.Boolean(),
        session_id: t.Optional(t.String()),
        opened_at: t.Optional(
          t.Date({ description: 'when the caller last opened this share by link' }),
        ),
      }),
    ]),
  ),
  setAiSessionSharePublicParams: t.Object({
    workspace: t.String(),
    id: t.String({ format: 'uuid' }),
  }),
  setAiSessionSharePublicBody: t.Object({ is_public: t.Boolean() }),
  getSharedAiSessionParams: t.Object({ workspace: t.String(), id: t.String({ format: 'uuid' }) }),
  getSharedAiSessionResponse200: t.Intersect([
    SharedAiSessionInfoSchema,
    t.Object({
      snapshot: t.Object({}),
      can_unshare: t.Boolean({
        description: 'whether the caller authored the share or is a workspace admin',
      }),
      mine: t.Boolean({ description: 'whether the caller authored the share' }),
    }),
  ]),
  forgetOpenedAiSessionParams: t.Object({
    workspace: t.String(),
    id: t.String({ format: 'uuid' }),
  }),
  unshareAiSessionParams: t.Object({ workspace: t.String(), id: t.String({ format: 'uuid' }) }),
  getRawAppDataParams: t.Object({ workspace: t.String(), secretWithExtension: t.String() }),
  listSearchAppParams: t.Object({ workspace: t.String() }),
  listSearchAppResponse200: t.Array(t.Object({ path: t.String(), value: t.Unknown() })),
  listAppsParams: t.Object({ workspace: t.String() }),
  listAppsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    order_desc: t.Optional(t.Boolean()),
    created_by: t.Optional(t.String()),
    path_start: t.Optional(t.String()),
    path_exact: t.Optional(t.String()),
    starred_only: t.Optional(t.Boolean()),
    include_draft_only: t.Optional(t.Boolean()),
    with_deployment_msg: t.Optional(t.Boolean()),
    label: t.Optional(t.String()),
  }),
  listAppsResponse200: t.Array(ListableAppSchema),
  createAppParams: t.Object({ workspace: t.String() }),
  createAppBody: t.Object({
    path: t.String(),
    value: t.Unknown(),
    summary: t.String(),
    policy: PolicySchema,
    deployment_message: t.Optional(t.String()),
    custom_path: t.Optional(t.String()),
    preserve_on_behalf_of: t.Optional(
      t.Boolean({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
      }),
    ),
    labels: t.Optional(t.Array(t.String())),
    skip_draft_deletion: t.Optional(
      t.Boolean({
        description:
          'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
      }),
    ),
  }),
  createAppRawParams: t.Object({ workspace: t.String() }),
  createAppRawBody: t.Form({
    app: t.Optional(
      t.Form({
        path: t.String(),
        value: t.Unknown(),
        summary: t.String(),
        policy: PolicySchema,
        deployment_message: t.Optional(t.String()),
        custom_path: t.Optional(t.String()),
        preserve_on_behalf_of: t.Optional(
          t.BooleanString({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
          }),
        ),
        labels: t.Optional(t.ArrayQuery(t.String())),
        skip_draft_deletion: t.Optional(
          t.BooleanString({
            description:
              'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
          }),
        ),
      }),
    ),
    js: t.Optional(t.String()),
    css: t.Optional(t.String()),
  }),
  existsAppParams: t.Object({ workspace: t.String(), path: t.String() }),
  existsAppResponse200: t.Boolean(),
  getAppByPathParams: t.Object({ workspace: t.String(), path: t.String() }),
  getAppByPathQuery: t.Object({
    with_starred_info: t.Optional(t.Boolean()),
    get_draft: t.Optional(t.Boolean()),
    raw_app: t.Optional(t.Boolean()),
  }),
  getAppByPathResponse200: t.Intersect([AppWithLastVersionSchema, UserDraftOverlaySchema]),
  mintPreviewSdkTokenParams: t.Object({ workspace: t.String() }),
  mintPreviewSdkTokenBody: t.Object({
    path: t.String({ description: 'App being edited; may not be deployed yet.' }),
    scopes: t.Array(t.String(), {
      description:
        "Scopes from the policy being edited. Capped by the curated allowlist and by the caller's own scopes, and minted as the caller, so it grants nothing they could not mint themselves.\n",
    }),
  }),
  getAppEmbedTokenByPathParams: t.Object({ workspace: t.String(), path: t.String() }),
  getAppEmbedTokenByPathQuery: t.Object({ sdk_consent: t.Optional(t.Boolean()) }),
  getAppLiteByPathParams: t.Object({ workspace: t.String(), path: t.String() }),
  getAppHistoryByPathParams: t.Object({ workspace: t.String(), path: t.String() }),
  getAppHistoryByPathQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getAppHistoryByPathResponse200: t.Array(AppHistorySchema),
  getAppLatestVersionParams: t.Object({ workspace: t.String(), path: t.String() }),
  listAppPathsFromWorkspaceRunnableParams: t.Object({
    workspace: t.String(),
    runnable_kind: t.UnionEnum(['script', 'flow'], { default: undefined }),
    path: t.String(),
  }),
  listAppPathsFromWorkspaceRunnableResponse200: t.Array(t.String()),
  updateAppHistoryParams: t.Object({
    workspace: t.String(),
    id: t.Integer({ maximum: 9007199254740991 }),
    version: t.Integer({ maximum: 9007199254740991 }),
  }),
  updateAppHistoryBody: t.Object({ deployment_msg: t.Optional(t.String()) }),
  getGuestEntryParams: t.Object({ workspace: t.String(), path: t.String() }),
  getPublicAppBySecretParams: t.Object({ workspace: t.String(), path: t.String() }),
  getAppEmbedTokenBySecretParams: t.Object({ workspace: t.String(), secret: t.String() }),
  getAppEmbedTokenBySecretQuery: t.Object({ sdk_consent: t.Optional(t.Boolean()) }),
  getPublicResourceParams: t.Object({ workspace: t.String(), path: t.String() }),
  getPublicResourceResponse200: t.Unknown(),
  getPublicSecretOfAppParams: t.Object({ workspace: t.String(), path: t.String() }),
  getPublicSecretOfLatestVersionOfAppParams: t.Object({ workspace: t.String(), path: t.String() }),
  getAppByVersionParams: t.Object({
    workspace: t.String(),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteAppParams: t.Object({ workspace: t.String(), path: t.String() }),
  updateAppParams: t.Object({ workspace: t.String(), path: t.String() }),
  updateAppBody: t.Object({
    path: t.Optional(t.String()),
    summary: t.Optional(t.String()),
    value: t.Optional(t.Unknown()),
    policy: t.Optional(PolicySchema),
    execution_mode: t.Optional(
      t.UnionEnum(['viewer', 'publisher', 'guest', 'anonymous'], {
        description:
          "Changes who may open the app and leaves the rest of the deployed policy, its run-as user included, as it is. Applied under the same lock as a deploy, so neither overwrites the other. Cannot be sent with `policy`, which states its own mode. When the app runs as another user, refused to a caller who is neither an admin nor in 'wm_deployers', and to an operator with builder rights even in 'wm_deployers'; they change the mode by deploying.",
        default: undefined,
      }),
    ),
    deployment_message: t.Optional(t.String()),
    custom_path: t.Optional(t.String()),
    preserve_on_behalf_of: t.Optional(
      t.Boolean({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
      }),
    ),
    labels: t.Optional(t.Array(t.String())),
    skip_draft_deletion: t.Optional(
      t.Boolean({
        description:
          'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
      }),
    ),
    allow_kind_change: t.Optional(
      t.Boolean({
        description:
          'When true, this deploy may switch the app between low-code and raw. Without it, deploying a value to an app of the other kind is refused so an app is never converted by accident.',
      }),
    ),
  }),
  createAppRawSourceParams: t.Object({ workspace: t.String() }),
  createAppRawSourceBody: t.Object({
    path: t.String(),
    summary: t.String(),
    value: t.Object(
      {
        files: t.Record(t.String(), t.String()),
        runnables: t.Optional(t.Object({})),
        data: t.Optional(t.Object({})),
      },
      {
        description:
          "The raw app's value. `files` maps each source path to its content and must contain an entry point; `runnables` and `data` are carried through unchanged.",
      },
    ),
    policy: PolicySchema,
    deployment_message: t.Optional(t.String()),
    custom_path: t.Optional(t.String()),
    preserve_on_behalf_of: t.Optional(
      t.Boolean({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
      }),
    ),
    labels: t.Optional(t.Array(t.String())),
    skip_draft_deletion: t.Optional(
      t.Boolean({
        description:
          'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
      }),
    ),
  }),
  updateAppRawSourceParams: t.Object({ workspace: t.String(), path: t.String() }),
  updateAppRawSourceBody: t.Object({
    path: t.Optional(t.String()),
    summary: t.Optional(t.String()),
    value: t.Object(
      {
        files: t.Record(t.String(), t.String()),
        runnables: t.Optional(t.Object({})),
        data: t.Optional(t.Object({})),
      },
      {
        description:
          "The raw app's value. `files` maps each source path (e.g. `/index.tsx`, `/App.tsx`, `/package.json`) to its content and must contain an entry point (`/index.tsx`, `/index.ts` or `/index.js`); `runnables` and `data` are carried through unchanged.",
      },
    ),
    policy: t.Optional(PolicySchema),
    deployment_message: t.Optional(t.String()),
    custom_path: t.Optional(t.String()),
    preserve_on_behalf_of: t.Optional(
      t.Boolean({
        description:
          "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
      }),
    ),
    labels: t.Optional(t.Array(t.String())),
    skip_draft_deletion: t.Optional(
      t.Boolean({
        description:
          'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
      }),
    ),
    allow_kind_change: t.Optional(
      t.Boolean({
        description:
          'When true, this deploy may switch the app between low-code and raw. Without it, deploying a value to an app of the other kind is refused so an app is never converted by accident.',
      }),
    ),
  }),
  updateAppRawParams: t.Object({ workspace: t.String(), path: t.String() }),
  updateAppRawBody: t.Form({
    app: t.Optional(
      t.Form({
        path: t.Optional(t.String()),
        summary: t.Optional(t.String()),
        value: t.Optional(t.Unknown()),
        policy: t.Optional(PolicySchema),
        deployment_message: t.Optional(t.String()),
        custom_path: t.Optional(t.String()),
        preserve_on_behalf_of: t.Optional(
          t.BooleanString({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
          }),
        ),
        labels: t.Optional(t.ArrayQuery(t.String())),
        skip_draft_deletion: t.Optional(
          t.BooleanString({
            description:
              'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
          }),
        ),
        allow_kind_change: t.Optional(
          t.BooleanString({
            description:
              'When true, this deploy may switch the app between low-code and raw. Without it, deploying a value to an app of the other kind is refused so an app is never converted by accident.',
          }),
        ),
      }),
    ),
    js: t.Optional(t.String()),
    css: t.Optional(t.String()),
  }),
  customPathExistsParams: t.Object({ workspace: t.String(), custom_path: t.String() }),
  customPathExistsResponse200: t.Boolean(),
  signS3ObjectsParams: t.Object({ workspace: t.String() }),
  signS3ObjectsBody: t.Object({
    s3_objects: t.Array(S3ObjectSchema),
    expiry_secs: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'how long the signature stays valid, in seconds. Defaults to 43200 (12h) and is clamped server-side to [60, 604800] (1 minute to 7 days).',
      }),
    ),
  }),
  signS3ObjectsResponse200: t.Array(S3ObjectSchema),
  executeComponentParams: t.Object({ workspace: t.String(), path: t.String() }),
  executeComponentBody: t.Object({
    component: t.String(),
    path: t.Optional(t.String()),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    args: t.Unknown(),
    raw_code: t.Optional(
      t.Object({
        content: t.String(),
        language: t.String(),
        path: t.Optional(t.String()),
        lock: t.Optional(t.String()),
        cache_ttl: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        tag: t.Optional(t.String()),
        modules: t.Optional(
          t.Union([
            t.Record(t.String(), ScriptModuleSchema, {
              description:
                'Additional modules keyed by relative file path. Honored in preview only: a deployed app runs the modules stored with its runnable.',
            }),
            t.Null(),
          ]),
        ),
      }),
    ),
    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    force_viewer_static_fields: t.Optional(t.Object({})),
    force_viewer_one_of_fields: t.Optional(t.Object({})),
    force_viewer_allow_user_resources: t.Optional(t.Array(t.String())),
    force_viewer_sensitive_inputs: t.Optional(t.Array(t.String())),
    force_viewer_delete_after_secs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    run_query_params: t.Optional(t.Object({}, { description: 'Runnable query parameters' })),
    temp_script_refs: t.Optional(
      t.Union([
        t.Record(t.String(), t.String(), {
          description:
            'Map of relative-import script path -> temp storage hash. Only honored for inline-script (raw_code) execution so app dev resolves those imports from not-yet-deployed local content.',
        }),
        t.Null(),
      ]),
    ),
    on_behalf_of: t.Optional(
      t.Union([
        t.String({
          description:
            'Preview mode (force_viewer_static_fields set) only: run as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
        }),
        t.Null(),
      ]),
    ),
    viewer_data_access: t.Optional(
      t.Union([
        t.Boolean({
          description:
            "Preview mode only: the inline runnable's viewer_data_access policy setting (run mode reads it from the deployed policy).",
        }),
        t.Null(),
      ]),
    ),
  }),
  uploadS3FileFromAppParams: t.Object({ workspace: t.String(), path: t.String() }),
  uploadS3FileFromAppQuery: t.Object({
    file_key: t.Optional(t.String()),
    file_extension: t.Optional(t.String()),
    s3_resource_path: t.Optional(t.String()),
    resource_type: t.Optional(t.String()),
    storage: t.Optional(t.String()),
    content_type: t.Optional(t.String()),
    content_disposition: t.Optional(t.String()),
  }),
  uploadS3FileFromAppBody: t.Uint8Array(),
  uploadS3FileFromAppResponse200: t.Object({ file_key: t.String(), delete_token: t.String() }),
  deleteS3FileFromAppParams: t.Object({ workspace: t.String() }),
  deleteS3FileFromAppQuery: t.Object({ delete_token: t.String() }),
  appLoadFileMetadataParams: t.Object({ workspace: t.String(), path: t.String() }),
  appLoadFileMetadataQuery: t.Object({
    file_key: t.String(),
    storage: t.Optional(t.String()),
    sig: t.Optional(t.String()),
    exp: t.Optional(t.String()),
  }),
  appLoadFilePreviewParams: t.Object({ workspace: t.String(), path: t.String() }),
  appLoadFilePreviewQuery: t.Object({
    file_key: t.String(),
    file_size_in_bytes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    file_mime_type: t.Optional(t.String()),
    csv_separator: t.Optional(t.String()),
    csv_has_header: t.Optional(t.Boolean()),
    read_bytes_from: t.Integer({ maximum: 9007199254740991 }),
    read_bytes_length: t.Integer({ maximum: 9007199254740991 }),
    storage: t.Optional(t.String()),
    sig: t.Optional(t.String()),
    exp: t.Optional(t.String()),
  }),
  appLoadParquetPreviewParams: t.Object({ workspace: t.String(), path: t.String() }),
  appLoadParquetPreviewQuery: t.Object({
    file_key: t.String(),
    offset: t.Optional(t.Number()),
    limit: t.Optional(t.Number()),
    sort_col: t.Optional(t.String()),
    sort_desc: t.Optional(t.Boolean()),
    search_col: t.Optional(t.String()),
    search_term: t.Optional(t.String()),
    storage: t.Optional(t.String()),
    filters: t.Optional(t.String()),
    sig: t.Optional(t.String()),
    exp: t.Optional(t.String()),
  }),
  appLoadCsvPreviewParams: t.Object({ workspace: t.String(), path: t.String() }),
  appLoadCsvPreviewQuery: t.Object({
    file_key: t.String(),
    offset: t.Optional(t.Number()),
    limit: t.Optional(t.Number()),
    sort_col: t.Optional(t.String()),
    sort_desc: t.Optional(t.Boolean()),
    search_col: t.Optional(t.String()),
    search_term: t.Optional(t.String()),
    storage: t.Optional(t.String()),
    csv_separator: t.Optional(t.String()),
    csv_has_header: t.Optional(t.Boolean()),
    filters: t.Optional(t.String()),
    sig: t.Optional(t.String()),
    exp: t.Optional(t.String()),
  }),
  appLoadTableCountParams: t.Object({ workspace: t.String(), path: t.String() }),
  appLoadTableCountQuery: t.Object({
    file_key: t.String(),
    search_col: t.Optional(t.String()),
    search_term: t.Optional(t.String()),
    storage: t.Optional(t.String()),
    csv_separator: t.Optional(t.String()),
    csv_has_header: t.Optional(t.Boolean()),
    filters: t.Optional(t.String()),
    sig: t.Optional(t.String()),
    exp: t.Optional(t.String()),
  }),
  appLoadTableCountResponse200: t.Object({ count: t.Optional(t.Number()) }),
  appDownloadS3ParquetFileAsCsvParams: t.Object({ workspace: t.String(), path: t.String() }),
  appDownloadS3ParquetFileAsCsvQuery: t.Object({
    file_key: t.String(),
    storage: t.Optional(t.String()),
    sig: t.Optional(t.String()),
    exp: t.Optional(t.String()),
  }),
  runFlowByPathParams: t.Object({ workspace: t.String(), path: t.String() }),
  runFlowByPathQuery: t.Object({
    scheduled_for: t.Optional(t.Date()),
    scheduled_in_secs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    skip_preprocessor: t.Optional(t.Boolean()),
    parent_job: t.Optional(t.String({ format: 'uuid' })),
    tag: t.Optional(t.String()),
    job_id: t.Optional(t.String({ format: 'uuid' })),
    include_header: t.Optional(t.String()),
    invisible_to_owner: t.Optional(t.Boolean()),
    memory_id: t.Optional(t.String()),
    take_over: t.Optional(t.Boolean()),
  }),
  runFlowByVersionParams: t.Object({
    workspace: t.String(),
    version: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  runFlowByVersionQuery: t.Object({
    scheduled_for: t.Optional(t.Date()),
    scheduled_in_secs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    skip_preprocessor: t.Optional(t.Boolean()),
    parent_job: t.Optional(t.String({ format: 'uuid' })),
    tag: t.Optional(t.String()),
    job_id: t.Optional(t.String({ format: 'uuid' })),
    include_header: t.Optional(t.String()),
    invisible_to_owner: t.Optional(t.Boolean()),
    memory_id: t.Optional(t.String()),
    take_over: t.Optional(t.Boolean()),
  }),
  batchReRunJobsParams: t.Object({ workspace: t.String() }),
  batchReRunJobsBody: t.Object({
    job_ids: t.Array(t.String()),
    script_options_by_path: t.Record(
      t.String(),
      t.Object({
        input_transforms: t.Optional(t.Record(t.String(), InputTransformSchema)),
        use_latest_version: t.Optional(t.Boolean()),
      }),
    ),
    flow_options_by_path: t.Record(
      t.String(),
      t.Object({
        input_transforms: t.Optional(t.Record(t.String(), InputTransformSchema)),
        use_latest_version: t.Optional(t.Boolean()),
      }),
    ),
  }),
  restartFlowAtStepParams: t.Object({ workspace: t.String(), id: t.String({ format: 'uuid' }) }),
  restartFlowAtStepQuery: t.Object({
    scheduled_for: t.Optional(t.Date()),
    scheduled_in_secs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    parent_job: t.Optional(t.String({ format: 'uuid' })),
    tag: t.Optional(t.String()),
    job_id: t.Optional(t.String({ format: 'uuid' })),
    include_header: t.Optional(t.String()),
    invisible_to_owner: t.Optional(t.Boolean()),
  }),
  restartFlowAtStepBody: t.Object({
    step_id: t.String({
      description:
        'top-level step id to restart the flow from (or the outermost container when restarting at a nested step)',
    }),
    branch_or_iteration_n: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'for branchall or loop at the top level, the iteration at which the flow should restart (optional)',
      }),
    ),
    flow_version: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'specific flow version to use for restart (optional, uses current version if not specified)',
      }),
    ),
    failed_only: t.Optional(
      t.Boolean({
        description:
          'for a parallel for-loop or branch-all at the restart point (`step_id`, or the last `nested_path` entry), keep the iterations (branches) that succeeded and rerun only the others from their first step, each in its original position. Cannot be combined with an iteration to restart at on that same step.',
      }),
    ),
    from_failed_step: t.Optional(
      t.Boolean({
        description:
          'with `failed_only`, resume each failed iteration (branch) at the step where it failed, keeping the steps before it, rather than rerunning it from its first step.',
      }),
    ),
    nested_path: t.Optional(
      t.Array(
        t.Object({
          step_id: t.String({ description: 'step id at this nesting level' }),
          branch_or_iteration_n: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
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
  runScriptByHashParams: t.Object({ workspace: t.String(), hash: t.String() }),
  runScriptByHashQuery: t.Object({
    scheduled_for: t.Optional(t.Date()),
    scheduled_in_secs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    skip_preprocessor: t.Optional(t.Boolean()),
    parent_job: t.Optional(t.String({ format: 'uuid' })),
    tag: t.Optional(t.String()),
    cache_ttl: t.Optional(t.String()),
    job_id: t.Optional(t.String({ format: 'uuid' })),
    retry: t.Optional(t.String()),
    include_header: t.Optional(t.String()),
    invisible_to_owner: t.Optional(t.Boolean()),
  }),
  runScriptByHashBody: t.Object({}),
  runScriptPreviewParams: t.Object({ workspace: t.String() }),
  runScriptPreviewQuery: t.Object({
    include_header: t.Optional(t.String()),
    invisible_to_owner: t.Optional(t.Boolean()),
    timeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    job_id: t.Optional(t.String({ format: 'uuid' })),
  }),
  runScriptPreviewInlineParams: t.Object({ workspace: t.String() }),
  runScriptPreviewInlineResponse200: t.Unknown(),
  runScriptByPathInlineParams: t.Object({ workspace: t.String(), path: t.String() }),
  runScriptByPathInlineResponse200: t.Unknown(),
  runScriptByHashInlineParams: t.Object({ workspace: t.String(), hash: t.String() }),
  runScriptByHashInlineResponse200: t.Unknown(),
  runScriptPreviewAndWaitResultParams: t.Object({ workspace: t.String() }),
  runScriptPreviewAndWaitResultResponse200: t.Unknown(),
  runCodeWorkflowTaskParams: t.Object({
    workspace: t.String(),
    job_id: t.String(),
    entrypoint: t.String(),
  }),
  runRawScriptDependenciesParams: t.Object({ workspace: t.String() }),
  runRawScriptDependenciesBody: t.Object({
    raw_scripts: t.Array(RawScriptForDependenciesSchema),
    entrypoint: t.String(),
  }),
  runRawScriptDependenciesResponse201: t.Object({ lock: t.String() }),
  runRawScriptDependenciesAsyncParams: t.Object({ workspace: t.String() }),
  runRawScriptDependenciesAsyncBody: t.Object({
    raw_scripts: t.Array(RawScriptForDependenciesSchema),
    entrypoint: t.String(),
  }),
  runFlowDependenciesAsyncParams: t.Object({ workspace: t.String() }),
  runFlowDependenciesAsyncBody: t.Object({ path: t.String(), flow_value: FlowValueSchema }),
  runFlowTestParams: t.Object({ workspace: t.String(), path: t.String() }),
  runFlowTestQuery: t.Object({ job_id: t.Optional(t.String({ format: 'uuid' })) }),
  runFlowTestBody: t.Object({
    args: t.Optional(ScriptArgsSchema),
    steps: t.Optional(
      t.Record(
        t.String(),
        t.Object({
          return_value: t.Optional(t.Unknown()),
          function: t.Optional(
            t.String({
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
    caller_job_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'the job whose code defines the replacing functions, usually the calling test; a script run or a script preview. Required with a `function` override.',
      }),
    ),
  }),
  runFlowPreviewParams: t.Object({ workspace: t.String() }),
  runFlowPreviewQuery: t.Object({
    include_header: t.Optional(t.String()),
    invisible_to_owner: t.Optional(t.Boolean()),
    job_id: t.Optional(t.String({ format: 'uuid' })),
    memory_id: t.Optional(t.String()),
    take_over: t.Optional(t.Boolean()),
  }),
  runAgentParams: t.Object({ workspace: t.String(), path: t.String() }),
  runAgentQuery: t.Object({
    memory_id: t.Optional(t.String()),
    take_over: t.Optional(t.Boolean()),
  }),
  runAgentBody: t.Object({
    user_message: t.Optional(t.String()),
    user_attachments: t.Optional(t.Array(t.Unknown())),
    previous_messages: t.Optional(
      t.Array(t.Unknown(), {
        description:
          "The history to answer from, as chat messages, when the agent's memory is off.\nAn agent with managed memory reads its conversation instead and ignores this.\n",
      }),
    ),
  }),
  runFlowPreviewAndWaitResultParams: t.Object({ workspace: t.String() }),
  runFlowPreviewAndWaitResultQuery: t.Object({
    memory_id: t.Optional(t.String()),
    take_over: t.Optional(t.Boolean()),
  }),
  runFlowPreviewAndWaitResultResponse200: t.Unknown(),
  runDynamicSelectParams: t.Object({ workspace: t.String() }),
  listQueueParams: t.Object({ workspace: t.String() }),
  listQueueQuery: t.Object({
    order_desc: t.Optional(t.Boolean()),
    created_by: t.Optional(t.String()),
    parent_job: t.Optional(t.String({ format: 'uuid' })),
    worker: t.Optional(t.String()),
    script_path_exact: t.Optional(t.String()),
    script_path_start: t.Optional(t.String()),
    schedule_path: t.Optional(t.String()),
    trigger_path: t.Optional(t.String()),
    trigger_kind: t.Optional(t.String()),
    script_hash: t.Optional(t.String()),
    started_before: t.Optional(t.Date()),
    started_after: t.Optional(t.Date()),
    success: t.Optional(t.Boolean()),
    scheduled_for_before_now: t.Optional(t.Boolean()),
    job_kinds: t.Optional(t.String()),
    suspended: t.Optional(t.Boolean()),
    running: t.Optional(t.Boolean()),
    args: t.Optional(t.String()),
    result: t.Optional(t.String()),
    allow_wildcards: t.Optional(t.Boolean()),
    tag: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    all_workspaces: t.Optional(t.Boolean()),
    is_not_schedule: t.Optional(t.Boolean()),
  }),
  listQueueResponse200: t.Array(QueuedJobSchema),
  getQueueCountParams: t.Object({ workspace: t.String() }),
  getQueueCountQuery: t.Object({ all_workspaces: t.Optional(t.Boolean()) }),
  getQueueCountResponse200: t.Object({
    database_length: t.Integer({ maximum: 9007199254740991 }),
    suspended: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getOldestJobParams: t.Object({ workspace: t.String() }),
  getOldestJobQuery: t.Object({ all_workspaces: t.Optional(t.Boolean()) }),
  getOldestJobResponse200: t.Object({ created_at: t.Optional(t.Date()) }),
  getCompletedCountParams: t.Object({ workspace: t.String() }),
  getCompletedCountResponse200: t.Object({
    database_length: t.Integer({ maximum: 9007199254740991 }),
  }),
  countCompletedJobsParams: t.Object({ workspace: t.String() }),
  countCompletedJobsQuery: t.Object({
    completed_after_s_ago: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    success: t.Optional(t.Boolean()),
    tags: t.Optional(t.String()),
    all_workspaces: t.Optional(t.Boolean()),
  }),
  countCompletedJobsResponse200: t.Integer({ maximum: 9007199254740991 }),
  listFilteredJobsUuidsParams: t.Object({ workspace: t.String() }),
  listFilteredJobsUuidsQuery: t.Object({
    order_desc: t.Optional(t.Boolean()),
    created_by: t.Optional(t.String()),
    label: t.Optional(t.String()),
    worker: t.Optional(t.String()),
    parent_job: t.Optional(t.String({ format: 'uuid' })),
    script_path_exact: t.Optional(t.String()),
    script_path_start: t.Optional(t.String()),
    schedule_path: t.Optional(t.String()),
    script_hash: t.Optional(t.String()),
    started_before: t.Optional(t.Date()),
    started_after: t.Optional(t.Date()),
    created_before: t.Optional(t.Date()),
    created_after: t.Optional(t.Date()),
    completed_before: t.Optional(t.Date()),
    completed_after: t.Optional(t.Date()),
    created_before_queue: t.Optional(t.Date()),
    created_after_queue: t.Optional(t.Date()),
    running: t.Optional(t.Boolean()),
    scheduled_for_before_now: t.Optional(t.Boolean()),
    job_kinds: t.Optional(t.String()),
    suspended: t.Optional(t.Boolean()),
    args: t.Optional(t.String()),
    tag: t.Optional(t.String()),
    result: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    is_skipped: t.Optional(t.Boolean()),
    resolved: t.Optional(t.Boolean()),
    is_flow_step: t.Optional(t.Boolean()),
    has_null_parent: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
    status: t.Optional(
      t.UnionEnum(['success', 'failure', 'canceled', 'skipped'], { default: undefined }),
    ),
    all_workspaces: t.Optional(t.Boolean()),
    is_not_schedule: t.Optional(t.Boolean()),
  }),
  listFilteredJobsUuidsResponse200: t.Array(t.String()),
  listFilteredQueueUuidsParams: t.Object({ workspace: t.String() }),
  listFilteredQueueUuidsQuery: t.Object({
    order_desc: t.Optional(t.Boolean()),
    created_by: t.Optional(t.String()),
    parent_job: t.Optional(t.String({ format: 'uuid' })),
    script_path_exact: t.Optional(t.String()),
    script_path_start: t.Optional(t.String()),
    schedule_path: t.Optional(t.String()),
    script_hash: t.Optional(t.String()),
    started_before: t.Optional(t.Date()),
    started_after: t.Optional(t.Date()),
    success: t.Optional(t.Boolean()),
    scheduled_for_before_now: t.Optional(t.Boolean()),
    job_kinds: t.Optional(t.String()),
    suspended: t.Optional(t.Boolean()),
    running: t.Optional(t.Boolean()),
    args: t.Optional(t.String()),
    result: t.Optional(t.String()),
    allow_wildcards: t.Optional(t.Boolean()),
    tag: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    concurrency_key: t.Optional(t.String()),
    has_null_parent: t.Optional(t.Boolean()),
    all_workspaces: t.Optional(t.Boolean()),
    is_not_schedule: t.Optional(t.Boolean()),
  }),
  listFilteredQueueUuidsResponse200: t.Array(t.String()),
  runQueuedJobNowParams: t.Object({ workspace: t.String(), id: t.String({ format: 'uuid' }) }),
  cancelSelectionParams: t.Object({ workspace: t.String() }),
  cancelSelectionQuery: t.Object({
    force_cancel: t.Optional(t.Boolean()),
    all_workspaces: t.Optional(t.Boolean()),
  }),
  cancelSelectionBody: t.Array(t.String()),
  cancelSelectionResponse200: t.Array(t.String()),
  getJobOtelTracesParams: t.Object({ workspace: t.String(), id: t.String({ format: 'uuid' }) }),
  getJobOtelTracesResponse200: t.Array(t.Object({})),
  resumeSuspendedTriggerJobsParams: t.Object({
    workspace: t.String(),
    trigger_kind: t.UnionEnum(
      [
        'webhook',
        'default_email',
        'email',
        'schedule',
        'http',
        'websocket',
        'postgres',
        'kafka',
        'nats',
        'mqtt',
        'amqp',
        'sqs',
        'gcp',
        'azure',
        'google',
        'github',
        'asset',
        'freshness',
        'app',
        'ui',
      ],
      { description: 'job trigger kind (schedule, http, websocket...)', default: undefined },
    ),
    trigger_path: t.String(),
  }),
  resumeSuspendedTriggerJobsBody: t.Object({
    job_ids: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description:
          'Optional list of specific job UUIDs to reassign. If not provided, all suspended jobs for the trigger will be reassigned.',
      }),
    ),
  }),
  resumeSuspendedTriggerJobsResponse200: t.String(),
  cancelSuspendedTriggerJobsParams: t.Object({
    workspace: t.String(),
    trigger_kind: t.UnionEnum(
      [
        'webhook',
        'default_email',
        'email',
        'schedule',
        'http',
        'websocket',
        'postgres',
        'kafka',
        'nats',
        'mqtt',
        'amqp',
        'sqs',
        'gcp',
        'azure',
        'google',
        'github',
        'asset',
        'freshness',
        'app',
        'ui',
      ],
      { description: 'job trigger kind (schedule, http, websocket...)', default: undefined },
    ),
    trigger_path: t.String(),
  }),
  cancelSuspendedTriggerJobsBody: t.Object({
    job_ids: t.Optional(
      t.Array(t.String({ format: 'uuid' }), {
        description:
          'Optional list of specific job UUIDs to cancel. If not provided, all suspended jobs for the trigger will be canceled.',
      }),
    ),
  }),
  cancelSuspendedTriggerJobsResponse200: t.String(),
  listCompletedJobsParams: t.Object({ workspace: t.String() }),
  listCompletedJobsQuery: t.Object({
    order_desc: t.Optional(t.Boolean()),
    created_by: t.Optional(t.String()),
    label: t.Optional(t.String()),
    worker: t.Optional(t.String()),
    parent_job: t.Optional(t.String({ format: 'uuid' })),
    script_path_exact: t.Optional(t.String()),
    script_path_start: t.Optional(t.String()),
    schedule_path: t.Optional(t.String()),
    script_hash: t.Optional(t.String()),
    started_before: t.Optional(t.Date()),
    started_after: t.Optional(t.Date()),
    success: t.Optional(t.Boolean()),
    status: t.Optional(
      t.UnionEnum(['success', 'failure', 'canceled', 'skipped'], { default: undefined }),
    ),
    job_kinds: t.Optional(t.String()),
    args: t.Optional(t.String()),
    result: t.Optional(t.String()),
    allow_wildcards: t.Optional(t.Boolean()),
    tag: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    is_skipped: t.Optional(t.Boolean()),
    resolved: t.Optional(t.Boolean()),
    is_flow_step: t.Optional(t.Boolean()),
    has_null_parent: t.Optional(t.Boolean()),
    is_not_schedule: t.Optional(t.Boolean()),
  }),
  listCompletedJobsResponse200: t.Array(CompletedJobSchema),
  exportCompletedJobsParams: t.Object({ workspace: t.String() }),
  exportCompletedJobsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  exportCompletedJobsResponse200: t.Array(ExportableCompletedJobSchema),
  importCompletedJobsParams: t.Object({ workspace: t.String() }),
  importCompletedJobsBody: t.Array(ExportableCompletedJobSchema),
  exportQueuedJobsParams: t.Object({ workspace: t.String() }),
  exportQueuedJobsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  exportQueuedJobsResponse200: t.Array(ExportableQueuedJobSchema),
  importQueuedJobsParams: t.Object({ workspace: t.String() }),
  importQueuedJobsBody: t.Array(ExportableQueuedJobSchema),
  deleteJobsParams: t.Object({ workspace: t.String() }),
  deleteJobsBody: t.Array(t.String({ format: 'uuid' }), {
    description: 'Array of job IDs to delete',
  }),
  listRecentRunsParams: t.Object({ workspace: t.String() }),
  listRecentRunsQuery: t.Object({
    folder: t.Optional(t.String()),
    failed_ids_kind: t.Optional(t.UnionEnum(['script', 'flow', 'agent'], { default: undefined })),
    failed_ids_path: t.Optional(t.String()),
  }),
  listRecentRunsResponse200: t.Object({
    window_hours: t.Integer({ maximum: 9007199254740991 }),
    capped: t.Boolean({
      description:
        'the window holds more runs than were read, so counts cover the newest ones only',
    }),
    total_runs: t.Integer({ maximum: 9007199254740991 }),
    failed_runs: t.Integer({ maximum: 9007199254740991 }),
    failing_items: t.Integer({ maximum: 9007199254740991 }),
    running_items: t.Integer({ maximum: 9007199254740991 }),
    items: t.Array(
      t.Object({
        path: t.String(),
        kind: t.UnionEnum(['script', 'flow', 'agent'], { default: undefined }),
        summary: t.Optional(t.String()),
        status: RecentRunStatusSchema,
        failed_runs: t.Integer({
          maximum: 9007199254740991,
          description:
            'unresolved failed runs of the item over the whole window, not only those in runs',
        }),
        failed_run_ids: t.Optional(
          t.Array(t.String({ format: 'uuid' }), {
            description:
              'the ids of those failed runs, only for the item named by failed_ids_kind and failed_ids_path',
          }),
        ),
        runs: t.Array(
          t.Object({
            id: t.String({ format: 'uuid' }),
            status: RecentRunStatusSchema,
            ran_at: t.Date({
              description:
                'when the run started, or was created for one that has not reported a start',
            }),
            duration_ms: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
      }),
    ),
    hidden_items: t.Array(RecentRunHiddenItemSchema, {
      description:
        'the items the caller hid, within the folder, whether or not they ran in the window; their runs are left out of items and of every count',
    }),
  }),
  hideRecentRunItemsParams: t.Object({ workspace: t.String() }),
  unhideRecentRunItemsParams: t.Object({ workspace: t.String() }),
  listJobsParams: t.Object({ workspace: t.String() }),
  listJobsQuery: t.Object({
    created_by: t.Optional(t.String()),
    label: t.Optional(t.String()),
    worker: t.Optional(t.String()),
    parent_job: t.Optional(t.String({ format: 'uuid' })),
    script_path_exact: t.Optional(t.String()),
    script_path_start: t.Optional(t.String()),
    schedule_path: t.Optional(t.String()),
    script_hash: t.Optional(t.String()),
    started_before: t.Optional(t.Date()),
    started_after: t.Optional(t.Date()),
    created_before: t.Optional(t.Date()),
    created_after: t.Optional(t.Date()),
    completed_before: t.Optional(t.Date()),
    completed_after: t.Optional(t.Date()),
    created_before_queue: t.Optional(t.Date()),
    created_after_queue: t.Optional(t.Date()),
    running: t.Optional(t.Boolean()),
    scheduled_for_before_now: t.Optional(t.Boolean()),
    job_kinds: t.Optional(t.String()),
    suspended: t.Optional(t.Boolean()),
    args: t.Optional(t.String()),
    tag: t.Optional(t.String()),
    result: t.Optional(t.String()),
    allow_wildcards: t.Optional(t.Boolean()),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    trigger_kind: t.Optional(t.String()),
    is_skipped: t.Optional(t.Boolean()),
    resolved: t.Optional(t.Boolean()),
    is_flow_step: t.Optional(t.Boolean()),
    has_null_parent: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
    status: t.Optional(
      t.UnionEnum(['success', 'failure', 'canceled', 'skipped'], { default: undefined }),
    ),
    all_workspaces: t.Optional(t.Boolean()),
    is_not_schedule: t.Optional(t.Boolean()),
    excludes_entrypoint_override: t.Optional(t.Boolean()),
    broad_filter: t.Optional(t.String()),
  }),
  listJobsResponse200: t.Array(JobSchema),
  getJobParams: t.Object({ workspace: t.String(), id: t.String({ format: 'uuid' }) }),
  getJobQuery: t.Object({
    no_logs: t.Optional(t.Boolean()),
    no_code: t.Optional(t.Boolean()),
    approval_token: t.Optional(t.String()),
  }),
  getRootJobIdParams: t.Object({ workspace: t.String(), id: t.String({ format: 'uuid' }) }),
  getRootJobIdResponse200: t.String(),
  workerIsDrainingParams: t.Object({ workspace: t.String(), id: t.String({ format: 'uuid' }) }),
  workerIsDrainingResponse200: t.Boolean(),
  getJobLogsParams: t.Object({ workspace: t.String(), id: t.String({ format: 'uuid' }) }),
  getJobLogsQuery: t.Object({ remove_ansi_warnings: t.Optional(t.Boolean()) }),
  getFlowAllLogsParams: t.Object({ workspace: t.String(), id: t.String({ format: 'uuid' }) }),
  getFlowAllLogsStructuredParams: t.Object({
    workspace: t.String(),
    id: t.String({ format: 'uuid' }),
  }),
  getFlowAllLogsStructuredResponse200: t.Array(
    t.Object({
      job_id: t.String(),
      label: t.String({
        description: "human-readable label describing the job's position in the flow tree",
      }),
      kind: t.String({ description: 'job kind (script, flow, forloopflow, ...)' }),
      flow_step_id: t.Optional(t.Union([t.String(), t.Null()])),
      step_path: t.Optional(
        t.Union([t.String({ description: 'materialized step path (e.g. "a/b")' }), t.Null()]),
      ),
      depth: t.Integer({
        maximum: 9007199254740991,
        description: 'depth in the flow tree (0 for the root flow job)',
      }),
      parent_module_type: t.Optional(
        t.Union([
          t.String({ description: 'parent module type (forloopflow, branchall, ...)' }),
          t.Null(),
        ]),
      ),
      sibling_index: t.Integer({
        maximum: 9007199254740991,
        description: '1-based index of this job among siblings sharing the same step',
      }),
      sibling_count: t.Integer({
        maximum: 9007199254740991,
        description: 'total number of siblings sharing the same step',
      }),
      logs: t.String(),
    }),
  ),
  getFlowAllResultsParams: t.Object({ workspace: t.String(), id: t.String({ format: 'uuid' }) }),
  getFlowAllResultsQuery: t.Object({
    max_result_len: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    step: t.Optional(t.String()),
  }),
  getFlowAllResultsResponse200: t.Object({
    enclosing_job: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'set when the requested job is itself a step of a larger flow run; id of the flow run directly enclosing it',
      }),
    ),
    entries: t.Array(
      t.Object({
        job_id: t.String(),
        label: t.String({
          description: "human-readable label describing the job's position in the flow tree",
        }),
        kind: t.String({ description: 'job kind (script, flow, forloopflow, ...)' }),
        flow_step_id: t.Optional(t.Union([t.String(), t.Null()])),
        step_path: t.Optional(
          t.Union([t.String({ description: 'materialized step path (e.g. "a/b")' }), t.Null()]),
        ),
        depth: t.Integer({
          maximum: 9007199254740991,
          description: 'depth in the flow tree (0 for the root flow job)',
        }),
        parent_module_type: t.Optional(
          t.Union([
            t.String({ description: 'parent module type (forloopflow, branchall, ...)' }),
            t.Null(),
          ]),
        ),
        sibling_index: t.Integer({
          maximum: 9007199254740991,
          description: '1-based index of this job among siblings sharing the same step',
        }),
        sibling_count: t.Integer({
          maximum: 9007199254740991,
          description: 'total number of siblings sharing the same step',
        }),
        status: t.UnionEnum(
          ['success', 'failure', 'canceled', 'skipped', 'suspended', 'running', 'queued'],
          { default: undefined },
        ),
        success: t.Optional(t.Boolean()),
        duration_ms: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
        started_at: t.Optional(t.Date()),
        result_prefix: t.Optional(
          t.String({
            description:
              'result JSON text truncated to the per-entry budget; absent until the job has completed',
          }),
        ),
        result_length: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'full length in characters of the result JSON text (greater than the prefix length when truncated)',
          }),
        ),
      }),
    ),
    truncated: t.Optional(
      t.Boolean({
        description:
          'true when the tree has more jobs than the entry cap; entries then hold the depth-first prefix',
      }),
    ),
    scope_filtered: t.Optional(
      t.Boolean({
        description:
          "true when the caller's token is tag-scoped; steps running on other tags are omitted",
      }),
    ),
    step_error: t.Optional(
      t.String({
        description:
          'set when step was provided but could not be resolved; a diagnostic listing available step ids or iteration statuses',
      }),
    ),
  }),
  getCompletedJobLogsTailParams: t.Object({
    workspace: t.String(),
    id: t.String({ format: 'uuid' }),
  }),
  getJobArgsParams: t.Object({ workspace: t.String(), id: t.String({ format: 'uuid' }) }),
  getJobArgsResponse200: t.Unknown(),
  getStartedAtByIdsParams: t.Object({ workspace: t.String() }),
  getStartedAtByIdsBody: t.Array(t.String()),
  getStartedAtByIdsResponse200: t.Array(t.Date()),
  getJobUpdatesParams: t.Object({ workspace: t.String(), id: t.String({ format: 'uuid' }) }),
  getJobUpdatesQuery: t.Object({
    running: t.Optional(t.Boolean()),
    log_offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    stream_offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    get_progress: t.Optional(t.Boolean()),
    no_logs: t.Optional(t.Boolean()),
  }),
  getJobUpdatesResponse200: t.Object({
    running: t.Optional(t.Boolean()),
    completed: t.Optional(t.Boolean()),
    new_logs: t.Optional(t.String()),
    log_offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    mem_peak: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    progress: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    stream_offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    new_result_stream: t.Optional(t.String()),
    flow_status: t.Optional(FlowStatusSchema),
    workflow_as_code_status: t.Optional(WorkflowStatusSchema),
  }),
  getJobUpdatesSSEParams: t.Object({ workspace: t.String(), id: t.String({ format: 'uuid' }) }),
  getJobUpdatesSSEQuery: t.Object({
    running: t.Optional(t.Boolean()),
    log_offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    stream_offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    get_progress: t.Optional(t.Boolean()),
    only_result: t.Optional(t.Boolean()),
    no_logs: t.Optional(t.Boolean()),
    fast: t.Optional(t.Boolean()),
  }),
  getLogFileFromStoreParams: t.Object({ workspace: t.String(), path: t.String() }),
  getFlowDebugInfoParams: t.Object({ workspace: t.String(), id: t.String({ format: 'uuid' }) }),
  getFlowDebugInfoResponse200: t.Unknown(),
  getCompletedJobParams: t.Object({ workspace: t.String(), id: t.String({ format: 'uuid' }) }),
  getCompletedJobResultParams: t.Object({
    workspace: t.String(),
    id: t.String({ format: 'uuid' }),
  }),
  getCompletedJobResultQuery: t.Object({
    suspended_job: t.Optional(t.String()),
    resume_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    secret: t.Optional(t.String()),
    approver: t.Optional(t.String()),
  }),
  getCompletedJobResultResponse200: t.Unknown(),
  getCompletedJobResultShapeParams: t.Object({
    workspace: t.String(),
    id: t.String({ format: 'uuid' }),
  }),
  getCompletedJobResultShapeQuery: t.Object({ json_path: t.Optional(t.String()) }),
  getCompletedJobResultShapeResponse200: t.Object({
    type: t.String({ description: 'the JSON type of the value (object, array, string, ...)' }),
    length: t.Integer({
      maximum: 9007199254740991,
      description: "characters in the value's JSON text",
    }),
    keys: t.Optional(t.Array(t.String(), { description: 'up to 20 of the keys, for an object' })),
    item_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'the number of elements, for a list' }),
    ),
    items: t.Optional(
      t.Array(
        t.Object({
          length: t.Integer({ maximum: 9007199254740991 }),
          keys: t.Optional(t.Array(t.String())),
        }),
        { description: 'the first 100 elements, for a list' },
      ),
    ),
  }),
  getCompletedJobResultMaybeParams: t.Object({
    workspace: t.String(),
    id: t.String({ format: 'uuid' }),
  }),
  getCompletedJobResultMaybeQuery: t.Object({
    get_started: t.Optional(t.Boolean()),
    wait_for_child: t.Optional(t.Boolean()),
  }),
  getCompletedJobResultMaybeResponse200: t.Object({
    completed: t.Boolean(),
    result: t.Unknown(),
    success: t.Optional(t.Boolean()),
    started: t.Optional(t.Boolean()),
    is_skipped: t.Optional(
      t.Boolean({
        description:
          'set when the job is completed; true if it ended as skipped (also counted as success)',
      }),
    ),
  }),
  getCompletedJobTimingParams: t.Object({
    workspace: t.String(),
    id: t.String({ format: 'uuid' }),
  }),
  getCompletedJobTimingResponse200: t.Object({
    created_at: t.Date(),
    started_at: t.Optional(t.Date()),
    duration_ms: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listDispatchEventsParams: t.Object({ workspace: t.String(), id: t.String({ format: 'uuid' }) }),
  listDispatchEventsResponse200: t.Array(
    t.Object({
      subscriber_path: t.String(),
      asset_kind: t.UnionEnum(
        ['s3object', 'resource', 'variable', 'ducklake', 'datatable', 'volume', 'dbt'],
        { default: undefined },
      ),
      asset_path: t.String(),
      outcome: t.UnionEnum(['dispatched', 'join_pending', 'skipped'], { default: undefined }),
      child_job_id: t.Optional(t.String({ format: 'uuid' })),
      partition: t.Optional(t.String()),
      received_inputs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      required_inputs: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      debounce_s: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      reason: t.Optional(t.String()),
      created_at: t.Date(),
    }),
  ),
  listAssetDispatchEdgesParams: t.Object({ workspace: t.String() }),
  listAssetDispatchEdgesQuery: t.Object({
    path_start: t.String(),
    created_after: t.Optional(t.Date()),
  }),
  listAssetDispatchEdgesResponse200: t.Array(
    t.Object({
      producer_job_id: t.String({ format: 'uuid' }),
      child_job_id: t.Optional(
        t.String({
          format: 'uuid',
          description: 'Set for `dispatched`; absent for `join_pending` inputs.',
        }),
      ),
      subscriber_path: t.String(),
      outcome: t.UnionEnum(['dispatched', 'join_pending'], { default: undefined }),
      asset_kind: t.UnionEnum(
        ['s3object', 'resource', 'variable', 'ducklake', 'datatable', 'volume', 'dbt'],
        { default: undefined },
      ),
      asset_path: t.String(),
      created_at: t.Date(),
    }),
  ),
  deleteCompletedJobParams: t.Object({ workspace: t.String(), id: t.String({ format: 'uuid' }) }),
  resolveCompletedJobsParams: t.Object({ workspace: t.String() }),
  resolveCompletedJobsBody: t.Object({
    job_ids: t.Array(t.String({ format: 'uuid' }), { maxItems: 1000 }),
    note: t.Optional(
      t.String({
        maxLength: 2000,
        description:
          "a person's explanation of why the failure is considered handled. Enterprise-only: ignored outside enterprise",
      }),
    ),
    superseded_by: t.Optional(
      t.String({
        format: 'uuid',
        description:
          "id of a later successful run of the same runnable that supersedes the failure. Verified server-side, and the resulting note is the server's own wording, so it is recorded regardless of licence. A claim that cannot be verified resolves nothing",
      }),
    ),
  }),
  resolveCompletedJobsResponse200: t.Array(t.String({ format: 'uuid' })),
  unresolveCompletedJobsParams: t.Object({ workspace: t.String() }),
  unresolveCompletedJobsBody: t.Object({
    job_ids: t.Array(t.String({ format: 'uuid' }), { maxItems: 1000 }),
  }),
  unresolveCompletedJobsResponse200: t.Array(t.String({ format: 'uuid' })),
  cancelQueuedJobParams: t.Object({ workspace: t.String(), id: t.String({ format: 'uuid' }) }),
  cancelQueuedJobBody: t.Object({ reason: t.Optional(t.String()) }),
  cancelPersistentQueuedJobsParams: t.Object({ workspace: t.String(), path: t.String() }),
  cancelPersistentQueuedJobsBody: t.Object({ reason: t.Optional(t.String()) }),
  forceCancelQueuedJobParams: t.Object({ workspace: t.String(), id: t.String({ format: 'uuid' }) }),
  forceCancelQueuedJobBody: t.Object({ reason: t.Optional(t.String()) }),
  getQueuePositionParams: t.Object({
    workspace: t.String(),
    scheduled_for: t.Integer({
      maximum: 9007199254740991,
      description: 'The scheduled for timestamp in milliseconds',
    }),
  }),
  getQueuePositionResponse200: t.Object({
    position: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The position in queue (1-based), null if not in queue or already running',
      }),
    ),
  }),
  getScheduledForParams: t.Object({ workspace: t.String(), id: t.String({ format: 'uuid' }) }),
  getScheduledForResponse200: t.Integer({ maximum: 9007199254740991 }),
  createJobSignatureParams: t.Object({
    workspace: t.String(),
    id: t.String({ format: 'uuid' }),
    resume_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  createJobSignatureQuery: t.Object({ approver: t.Optional(t.String()) }),
  getResumeUrlsParams: t.Object({
    workspace: t.String(),
    id: t.String({ format: 'uuid' }),
    resume_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getResumeUrlsQuery: t.Object({
    approver: t.Optional(t.String()),
    flow_level: t.Optional(t.Boolean()),
  }),
  getResumeUrlsResponse200: t.Object({
    approvalPage: t.String(),
    resume: t.String(),
    cancel: t.String(),
  }),
  getWacApprovalUrlsParams: t.Object({
    workspace: t.String(),
    id: t.String({ format: 'uuid' }),
    step_key: t.String(),
  }),
  getWacApprovalUrlsQuery: t.Object({ approver: t.Optional(t.String()) }),
  getWacApprovalUrlsResponse200: t.Object({
    approvalPage: t.String(),
    resume: t.String(),
    cancel: t.String(),
  }),
  getSlackApprovalPayloadParams: t.Object({
    workspace: t.String(),
    id: t.String({ format: 'uuid' }),
  }),
  getSlackApprovalPayloadQuery: t.Object({
    approver: t.Optional(t.String()),
    message: t.Optional(t.String()),
    slack_resource_path: t.String(),
    channel_id: t.String(),
    flow_step_id: t.String(),
    default_args_json: t.Optional(t.String()),
    dynamic_enums_json: t.Optional(t.String()),
    resume_button_text: t.Optional(t.String()),
    cancel_button_text: t.Optional(t.String()),
  }),
  getTeamsApprovalPayloadParams: t.Object({
    workspace: t.String(),
    id: t.String({ format: 'uuid' }),
  }),
  getTeamsApprovalPayloadQuery: t.Object({
    approver: t.Optional(t.String()),
    message: t.Optional(t.String()),
    team_name: t.String(),
    channel_name: t.String(),
    flow_step_id: t.String(),
    default_args_json: t.Optional(t.String()),
    dynamic_enums_json: t.Optional(t.String()),
    resume_button_text: t.Optional(t.String()),
    cancel_button_text: t.Optional(t.String()),
  }),
  resumeSuspendedParams: t.Object({ workspace: t.String(), job_id: t.String({ format: 'uuid' }) }),
  resumeSuspendedBody: t.Object({
    payload: t.Optional(t.Unknown()),
    approval_token: t.Optional(
      t.String({ description: 'approval token for unauthenticated access' }),
    ),
    approved: t.Optional(
      t.Boolean({
        description: 'whether to approve (true) or cancel (false) the job',
        default: true,
      }),
    ),
  }),
  getApprovalInfoParams: t.Object({ workspace: t.String(), job_id: t.String({ format: 'uuid' }) }),
  getApprovalInfoQuery: t.Object({ token: t.Optional(t.String()) }),
  getApprovalInfoResponse200: t.Object({
    flow_id: t.String({ format: 'uuid' }),
    form_schema: t.Optional(t.Unknown()),
    description: t.Optional(t.Unknown()),
    approval_conditions: t.Optional(
      t.Object({
        user_auth_required: t.Boolean(),
        user_groups_required: t.Array(t.String()),
        self_approval_disabled: t.Boolean(),
      }),
    ),
    can_approve: t.Boolean({ description: 'whether the current user/token holder can approve' }),
    user_auth_required: t.Boolean({
      description: 'whether user authentication is required to approve',
    }),
    hide_cancel: t.Optional(
      t.Boolean({ description: 'whether to hide the cancel button in the UI' }),
    ),
    skin: t.UnionEnum(['detailed', 'minimal'], {
      description: 'how the approval page presents the request',
      default: undefined,
    }),
    step_summary: t.Optional(
      t.String({ description: 'summary of the approval step, for the page title' }),
    ),
    flow_summary: t.Optional(
      t.String({ description: 'summary of the flow or workflow the approval belongs to' }),
    ),
    required_events: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'approvals the step requires; absent for a workflow as code',
      }),
    ),
    approvers: t.Array(
      t.Object({
        resume_id: t.Integer({ maximum: 9007199254740991 }),
        approver: t.String(),
        approved_at: t.Optional(t.Date()),
        approved: t.Optional(t.Boolean()),
      }),
    ),
    view_token: t.Optional(
      t.String({
        description:
          "Share-read-link token for the flow. An authenticated workspace member can append it as a `view_token` query param on the run page to read a flow they don't otherwise have access to.",
      }),
    ),
  }),
  resumeSuspendedJobGetParams: t.Object({
    workspace: t.String(),
    id: t.String({ format: 'uuid' }),
    resume_id: t.Integer({ maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  resumeSuspendedJobGetQuery: t.Object({
    payload: t.Optional(t.String()),
    approver: t.Optional(t.String()),
  }),
  resumeSuspendedJobPostParams: t.Object({
    workspace: t.String(),
    id: t.String({ format: 'uuid' }),
    resume_id: t.Integer({ maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  resumeSuspendedJobPostQuery: t.Object({ approver: t.Optional(t.String()) }),
  resumeSuspendedJobPostBody: t.Object({}),
  getFlowUserStateParams: t.Object({
    workspace: t.String(),
    id: t.String({ format: 'uuid' }),
    key: t.String(),
  }),
  getFlowUserStateResponse200: t.Unknown(),
  setFlowUserStateParams: t.Object({
    workspace: t.String(),
    id: t.String({ format: 'uuid' }),
    key: t.String(),
  }),
  setFlowUserStateBody: t.Unknown(),
  resumeSuspendedFlowAsOwnerParams: t.Object({
    workspace: t.String(),
    id: t.String({ format: 'uuid' }),
  }),
  resumeSuspendedFlowAsOwnerBody: t.Object({}),
  cancelSuspendedJobGetParams: t.Object({
    workspace: t.String(),
    id: t.String({ format: 'uuid' }),
    resume_id: t.Integer({ maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  cancelSuspendedJobGetQuery: t.Object({ approver: t.Optional(t.String()) }),
  cancelSuspendedJobPostParams: t.Object({
    workspace: t.String(),
    id: t.String({ format: 'uuid' }),
    resume_id: t.Integer({ maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  cancelSuspendedJobPostQuery: t.Object({ approver: t.Optional(t.String()) }),
  cancelSuspendedJobPostBody: t.Object({}),
  getSuspendedJobFlowParams: t.Object({
    workspace: t.String(),
    id: t.String({ format: 'uuid' }),
    resume_id: t.Integer({ maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSuspendedJobFlowQuery: t.Object({ approver: t.Optional(t.String()) }),
  getSuspendedJobFlowResponse200: t.Object({
    job: JobSchema,
    approvers: t.Array(
      t.Object({
        resume_id: t.Integer({ maximum: 9007199254740991 }),
        approver: t.String(),
        approved_at: t.Optional(t.Date()),
        approved: t.Optional(t.Boolean()),
      }),
    ),
    view_token: t.Optional(
      t.String({
        description:
          "Share-read-link token for the parent flow. An authenticated workspace member can append it as a `view_token` query param on the run page to read a flow they don't otherwise have access to.",
      }),
    ),
  }),
  createScheduleParams: t.Object({ workspace: t.String() }),
  updateScheduleParams: t.Object({ workspace: t.String(), path: t.String() }),
  setScheduleEnabledParams: t.Object({ workspace: t.String(), path: t.String() }),
  setScheduleEnabledBody: t.Object({
    enabled: t.Boolean(),
    force: t.Optional(
      t.Boolean({
        description:
          'Bypass the parent-state conflict warning when enabling a schedule in a fork whose parent has the same path enabled.\n',
      }),
    ),
  }),
  deleteScheduleParams: t.Object({ workspace: t.String(), path: t.String() }),
  getScheduleParams: t.Object({ workspace: t.String(), path: t.String() }),
  getScheduleQuery: t.Object({ get_draft: t.Optional(t.Boolean()) }),
  getScheduleResponse200: t.Intersect([ScheduleSchema, UserDraftOverlaySchema]),
  existsScheduleParams: t.Object({ workspace: t.String(), path: t.String() }),
  existsScheduleResponse200: t.Boolean(),
  listSchedulesParams: t.Object({ workspace: t.String() }),
  listSchedulesQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    args: t.Optional(t.String()),
    path: t.Optional(t.String()),
    is_flow: t.Optional(t.Boolean()),
    path_start: t.Optional(t.String()),
    schedule_path: t.Optional(t.String()),
    description: t.Optional(t.String()),
    summary: t.Optional(t.String()),
    broad_filter: t.Optional(t.String()),
    label: t.Optional(t.String()),
    include_draft_only: t.Optional(t.Boolean()),
  }),
  listSchedulesResponse200: t.Array(ScheduleSchema),
  listSchedulesWithJobsParams: t.Object({ workspace: t.String() }),
  listSchedulesWithJobsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listSchedulesWithJobsResponse200: t.Array(ScheduleWJobsSchema),
  setDefaultErrorOrRecoveryHandlerParams: t.Object({ workspace: t.String() }),
  setDefaultErrorOrRecoveryHandlerBody: t.Object({
    handler_type: t.UnionEnum(['error', 'recovery', 'success'], { default: undefined }),
    override_existing: t.Boolean(),
    path: t.Optional(t.String()),
    extra_args: t.Optional(t.Object({})),
    number_of_occurence: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    number_of_occurence_exact: t.Optional(t.Boolean()),
    workspace_handler_muted: t.Optional(t.Boolean()),
  }),
  generateOpenapiSpecParams: t.Object({ workspace: t.String() }),
  DownloadOpenapiSpecParams: t.Object({ workspace: t.String() }),
  createHttpTriggersParams: t.Object({ workspace: t.String() }),
  createHttpTriggersBody: t.Array(NewHttpTriggerSchema),
  createHttpTriggerParams: t.Object({ workspace: t.String() }),
  updateHttpTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  deleteHttpTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  getHttpTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  getHttpTriggerQuery: t.Object({ get_draft: t.Optional(t.Boolean()) }),
  getHttpTriggerResponse200: t.Intersect([HttpTriggerSchema, UserDraftOverlaySchema]),
  listHttpTriggersParams: t.Object({ workspace: t.String() }),
  listHttpTriggersQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    path: t.Optional(t.String()),
    is_flow: t.Optional(t.Boolean()),
    path_start: t.Optional(t.String()),
    label: t.Optional(t.String()),
    include_draft_only: t.Optional(t.Boolean()),
  }),
  listHttpTriggersResponse200: t.Array(HttpTriggerSchema),
  existsHttpTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  existsHttpTriggerResponse200: t.Boolean(),
  existsRouteParams: t.Object({ workspace: t.String() }),
  existsRouteBody: t.Object({
    route_path: t.String(),
    http_method: HttpMethodSchema,
    trigger_path: t.Optional(t.String()),
    workspaced_route: t.Optional(t.Boolean()),
  }),
  existsRouteResponse200: t.Boolean(),
  setHttpTriggerModeParams: t.Object({ workspace: t.String(), path: t.String() }),
  setHttpTriggerModeBody: t.Object({
    mode: TriggerModeSchema,
    force: t.Optional(
      t.Boolean({
        description:
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
      }),
    ),
  }),
  createWebsocketTriggerParams: t.Object({ workspace: t.String() }),
  updateWebsocketTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  deleteWebsocketTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  getWebsocketTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  getWebsocketTriggerQuery: t.Object({ get_draft: t.Optional(t.Boolean()) }),
  getWebsocketTriggerResponse200: t.Intersect([WebsocketTriggerSchema, UserDraftOverlaySchema]),
  listWebsocketTriggersParams: t.Object({ workspace: t.String() }),
  listWebsocketTriggersQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    path: t.Optional(t.String()),
    is_flow: t.Optional(t.Boolean()),
    path_start: t.Optional(t.String()),
    label: t.Optional(t.String()),
    include_draft_only: t.Optional(t.Boolean()),
  }),
  listWebsocketTriggersResponse200: t.Array(WebsocketTriggerSchema),
  existsWebsocketTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  existsWebsocketTriggerResponse200: t.Boolean(),
  setWebsocketTriggerModeParams: t.Object({ workspace: t.String(), path: t.String() }),
  setWebsocketTriggerModeBody: t.Object({
    mode: TriggerModeSchema,
    force: t.Optional(
      t.Boolean({
        description:
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
      }),
    ),
  }),
  testWebsocketConnectionParams: t.Object({ workspace: t.String() }),
  testWebsocketConnectionBody: t.Object({
    url: t.String(),
    url_runnable_args: t.Optional(ScriptArgsSchema),
    can_return_message: t.Boolean(),
  }),
  createKafkaTriggerParams: t.Object({ workspace: t.String() }),
  updateKafkaTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  deleteKafkaTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  getKafkaTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  getKafkaTriggerQuery: t.Object({ get_draft: t.Optional(t.Boolean()) }),
  getKafkaTriggerResponse200: t.Intersect([KafkaTriggerSchema, UserDraftOverlaySchema]),
  listKafkaTriggersParams: t.Object({ workspace: t.String() }),
  listKafkaTriggersQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    path: t.Optional(t.String()),
    is_flow: t.Optional(t.Boolean()),
    path_start: t.Optional(t.String()),
    label: t.Optional(t.String()),
    include_draft_only: t.Optional(t.Boolean()),
  }),
  listKafkaTriggersResponse200: t.Array(KafkaTriggerSchema),
  existsKafkaTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  existsKafkaTriggerResponse200: t.Boolean(),
  setKafkaTriggerModeParams: t.Object({ workspace: t.String(), path: t.String() }),
  setKafkaTriggerModeBody: t.Object({
    mode: TriggerModeSchema,
    force: t.Optional(
      t.Boolean({
        description:
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
      }),
    ),
  }),
  testKafkaConnectionParams: t.Object({ workspace: t.String() }),
  testKafkaConnectionBody: t.Object({ connection: t.Object({}) }),
  resetKafkaOffsetsParams: t.Object({ workspace: t.String(), path: t.String() }),
  commitKafkaOffsetsParams: t.Object({ workspace: t.String(), path: t.String() }),
  commitKafkaOffsetsBody: t.Object({
    topic: t.String(),
    partition: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    offset: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  createNatsTriggerParams: t.Object({ workspace: t.String() }),
  updateNatsTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  deleteNatsTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  getNatsTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  getNatsTriggerQuery: t.Object({ get_draft: t.Optional(t.Boolean()) }),
  getNatsTriggerResponse200: t.Intersect([NatsTriggerSchema, UserDraftOverlaySchema]),
  listNatsTriggersParams: t.Object({ workspace: t.String() }),
  listNatsTriggersQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    path: t.Optional(t.String()),
    is_flow: t.Optional(t.Boolean()),
    path_start: t.Optional(t.String()),
    label: t.Optional(t.String()),
    include_draft_only: t.Optional(t.Boolean()),
  }),
  listNatsTriggersResponse200: t.Array(NatsTriggerSchema),
  existsNatsTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  existsNatsTriggerResponse200: t.Boolean(),
  setNatsTriggerModeParams: t.Object({ workspace: t.String(), path: t.String() }),
  setNatsTriggerModeBody: t.Object({
    mode: TriggerModeSchema,
    force: t.Optional(
      t.Boolean({
        description:
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
      }),
    ),
  }),
  testNatsConnectionParams: t.Object({ workspace: t.String() }),
  testNatsConnectionBody: t.Object({ connection: t.Object({}) }),
  createSqsTriggerParams: t.Object({ workspace: t.String() }),
  updateSqsTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  deleteSqsTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  getSqsTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  getSqsTriggerQuery: t.Object({ get_draft: t.Optional(t.Boolean()) }),
  getSqsTriggerResponse200: t.Intersect([SqsTriggerSchema, UserDraftOverlaySchema]),
  listSqsTriggersParams: t.Object({ workspace: t.String() }),
  listSqsTriggersQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    path: t.Optional(t.String()),
    is_flow: t.Optional(t.Boolean()),
    path_start: t.Optional(t.String()),
    label: t.Optional(t.String()),
    include_draft_only: t.Optional(t.Boolean()),
  }),
  listSqsTriggersResponse200: t.Array(SqsTriggerSchema),
  existsSqsTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  existsSqsTriggerResponse200: t.Boolean(),
  setSqsTriggerModeParams: t.Object({ workspace: t.String(), path: t.String() }),
  setSqsTriggerModeBody: t.Object({
    mode: TriggerModeSchema,
    force: t.Optional(
      t.Boolean({
        description:
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
      }),
    ),
  }),
  testSqsConnectionParams: t.Object({ workspace: t.String() }),
  testSqsConnectionBody: t.Object({ connection: t.Object({}) }),
  listNativeTriggerServicesParams: t.Object({ workspace: t.String() }),
  listNativeTriggerServicesResponse200: t.Array(WorkspaceIntegrationsSchema),
  listNativeTriggerWorkspaceAppsParams: t.Object({ workspace: t.String() }),
  listNativeTriggerWorkspaceAppsResponse200: t.Array(NativeServiceNameSchema),
  getNativeTriggerRequiredScopesParams: t.Object({
    workspace: t.String(),
    service_name: t.UnionEnum(['nextcloud', 'google', 'github'], { default: undefined }),
  }),
  getNativeTriggerRequiredScopesResponse200: t.Array(t.String()),
  checkIfNativeTriggersServiceExistsParams: t.Object({
    workspace: t.String(),
    service_name: t.UnionEnum(['nextcloud', 'google', 'github'], { default: undefined }),
  }),
  checkIfNativeTriggersServiceExistsResponse200: t.Boolean(),
  createNativeTriggerServiceParams: t.Object({
    workspace: t.String(),
    service_name: t.UnionEnum(['nextcloud', 'google', 'github'], { default: undefined }),
  }),
  generateNativeTriggerServiceConnectUrlParams: t.Object({
    workspace: t.String(),
    service_name: t.UnionEnum(['nextcloud', 'google', 'github'], { default: undefined }),
  }),
  generateNativeTriggerServiceConnectUrlBody: t.Object({ scopes: t.Optional(t.Array(t.String())) }),
  generateNativeTriggerServiceConnectUrlResponse200: t.String(),
  checkInstanceSharingAvailableParams: t.Object({
    workspace: t.String(),
    service_name: t.UnionEnum(['nextcloud', 'google', 'github'], { default: undefined }),
  }),
  checkInstanceSharingAvailableResponse200: t.Boolean(),
  listNativeTriggerConnectionsParams: t.Object({
    workspace: t.String(),
    service_name: t.UnionEnum(['nextcloud', 'google', 'github'], { default: undefined }),
  }),
  listNativeTriggerConnectionsResponse200: t.Array(NativeTriggerConnectionSchema),
  deleteNativeTriggerConnectionParams: t.Object({
    workspace: t.String(),
    service_name: t.UnionEnum(['nextcloud', 'google', 'github'], { default: undefined }),
  }),
  deleteNativeTriggerConnectionQuery: t.Object({ path: t.String() }),
  deleteNativeTriggerConnectionResponse200: t.String(),
  setNativeTriggerWorkspaceConnectionParams: t.Object({
    workspace: t.String(),
    service_name: t.UnionEnum(['nextcloud', 'google', 'github'], { default: undefined }),
  }),
  setNativeTriggerWorkspaceConnectionBody: t.Object({
    path: t.Optional(
      t.Union([
        t.String({ description: 'The connection to share, or null to stop sharing' }),
        t.Null(),
      ]),
    ),
  }),
  setNativeTriggerWorkspaceConnectionResponse200: t.String(),
  deleteNativeTriggerServiceParams: t.Object({
    workspace: t.String(),
    service_name: t.UnionEnum(['nextcloud', 'google', 'github'], { default: undefined }),
  }),
  nativeTriggerServiceCallbackParams: t.Object({
    workspace: t.String(),
    service_name: t.UnionEnum(['nextcloud', 'google', 'github'], { default: undefined }),
  }),
  nativeTriggerServiceCallbackBody: t.Object({ code: t.String(), state: t.String() }),
  createNativeTriggerParams: t.Object({
    workspace: t.String(),
    service_name: t.UnionEnum(['nextcloud', 'google', 'github'], { default: undefined }),
  }),
  updateNativeTriggerParams: t.Object({
    workspace: t.String(),
    service_name: t.UnionEnum(['nextcloud', 'google', 'github'], { default: undefined }),
    external_id: t.String(),
  }),
  getNativeTriggerParams: t.Object({
    workspace: t.String(),
    service_name: t.UnionEnum(['nextcloud', 'google', 'github'], { default: undefined }),
    external_id: t.String(),
  }),
  deleteNativeTriggerParams: t.Object({
    workspace: t.String(),
    service_name: t.UnionEnum(['nextcloud', 'google', 'github'], { default: undefined }),
    external_id: t.String(),
  }),
  setNativeTriggerEnabledParams: t.Object({
    workspace: t.String(),
    service_name: t.UnionEnum(['nextcloud', 'google', 'github'], { default: undefined }),
    external_id: t.String(),
  }),
  setNativeTriggerEnabledBody: t.Object({ enabled: t.Boolean() }),
  listNativeTriggersParams: t.Object({
    workspace: t.String(),
    service_name: t.UnionEnum(['nextcloud', 'google', 'github'], { default: undefined }),
  }),
  listNativeTriggersQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    path: t.Optional(t.String()),
    is_flow: t.Optional(t.Boolean()),
    label: t.Optional(t.String()),
    include_draft_only: t.Optional(t.Boolean()),
  }),
  listNativeTriggersResponse200: t.Array(NativeTriggerSchema),
  existsNativeTriggerParams: t.Object({
    workspace: t.String(),
    service_name: t.UnionEnum(['nextcloud', 'google', 'github'], { default: undefined }),
    external_id: t.String(),
  }),
  existsNativeTriggerResponse200: t.Boolean(),
  syncNativeTriggersParams: t.Object({
    workspace: t.String(),
    service_name: t.UnionEnum(['nextcloud', 'google', 'github'], { default: undefined }),
  }),
  listNextCloudEventsParams: t.Object({ workspace: t.String() }),
  listNextCloudEventsQuery: t.Object({ connection_path: t.Optional(t.String()) }),
  listNextCloudEventsResponse200: t.Array(NextCloudEventTypeSchema),
  listGoogleCalendarsParams: t.Object({ workspace: t.String() }),
  listGoogleCalendarsQuery: t.Object({ connection_path: t.Optional(t.String()) }),
  listGoogleCalendarsResponse200: t.Array(GoogleCalendarEntrySchema),
  listGoogleDriveFilesParams: t.Object({ workspace: t.String() }),
  listGoogleDriveFilesQuery: t.Object({
    connection_path: t.Optional(t.String()),
    q: t.Optional(t.String()),
    parent_id: t.Optional(t.String()),
    page_token: t.Optional(t.String()),
    shared_with_me: t.Optional(t.Boolean({ default: false })),
  }),
  listGoogleSharedDrivesParams: t.Object({ workspace: t.String() }),
  listGoogleSharedDrivesQuery: t.Object({ connection_path: t.Optional(t.String()) }),
  listGoogleSharedDrivesResponse200: t.Array(SharedDriveEntrySchema),
  listGithubReposParams: t.Object({ workspace: t.String() }),
  listGithubReposQuery: t.Object({ connection_path: t.Optional(t.String()) }),
  listGithubReposResponse200: t.Array(GithubRepoEntrySchema),
  createMqttTriggerParams: t.Object({ workspace: t.String() }),
  updateMqttTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  deleteMqttTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  getMqttTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  getMqttTriggerQuery: t.Object({ get_draft: t.Optional(t.Boolean()) }),
  getMqttTriggerResponse200: t.Intersect([MqttTriggerSchema, UserDraftOverlaySchema]),
  listMqttTriggersParams: t.Object({ workspace: t.String() }),
  listMqttTriggersQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    path: t.Optional(t.String()),
    is_flow: t.Optional(t.Boolean()),
    path_start: t.Optional(t.String()),
    label: t.Optional(t.String()),
    include_draft_only: t.Optional(t.Boolean()),
  }),
  listMqttTriggersResponse200: t.Array(MqttTriggerSchema),
  existsMqttTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  existsMqttTriggerResponse200: t.Boolean(),
  setMqttTriggerModeParams: t.Object({ workspace: t.String(), path: t.String() }),
  setMqttTriggerModeBody: t.Object({
    mode: TriggerModeSchema,
    force: t.Optional(
      t.Boolean({
        description:
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
      }),
    ),
  }),
  testMqttConnectionParams: t.Object({ workspace: t.String() }),
  testMqttConnectionBody: t.Object({ connection: t.Object({}) }),
  createAmqpTriggerParams: t.Object({ workspace: t.String() }),
  updateAmqpTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  deleteAmqpTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  getAmqpTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  getAmqpTriggerQuery: t.Object({ get_draft: t.Optional(t.Boolean()) }),
  getAmqpTriggerResponse200: t.Intersect([AmqpTriggerSchema, UserDraftOverlaySchema]),
  listAmqpTriggersParams: t.Object({ workspace: t.String() }),
  listAmqpTriggersQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    path: t.Optional(t.String()),
    is_flow: t.Optional(t.Boolean()),
    path_start: t.Optional(t.String()),
    label: t.Optional(t.String()),
    include_draft_only: t.Optional(t.Boolean()),
  }),
  listAmqpTriggersResponse200: t.Array(AmqpTriggerSchema),
  existsAmqpTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  existsAmqpTriggerResponse200: t.Boolean(),
  setAmqpTriggerModeParams: t.Object({ workspace: t.String(), path: t.String() }),
  setAmqpTriggerModeBody: t.Object({
    mode: TriggerModeSchema,
    force: t.Optional(
      t.Boolean({
        description:
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
      }),
    ),
  }),
  testAmqpConnectionParams: t.Object({ workspace: t.String() }),
  testAmqpConnectionBody: t.Object({
    amqp_resource_path: t.String({
      description: 'Path to the AMQP resource containing broker connection configuration',
    }),
  }),
  createGcpTriggerParams: t.Object({ workspace: t.String() }),
  updateGcpTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  deleteGcpTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  getGcpTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  getGcpTriggerQuery: t.Object({ get_draft: t.Optional(t.Boolean()) }),
  getGcpTriggerResponse200: t.Intersect([GcpTriggerSchema, UserDraftOverlaySchema]),
  listGcpTriggersParams: t.Object({ workspace: t.String() }),
  listGcpTriggersQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    path: t.Optional(t.String()),
    is_flow: t.Optional(t.Boolean()),
    path_start: t.Optional(t.String()),
    label: t.Optional(t.String()),
    include_draft_only: t.Optional(t.Boolean()),
  }),
  listGcpTriggersResponse200: t.Array(GcpTriggerSchema),
  existsGcpTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  existsGcpTriggerResponse200: t.Boolean(),
  setGcpTriggerModeParams: t.Object({ workspace: t.String(), path: t.String() }),
  setGcpTriggerModeBody: t.Object({
    mode: TriggerModeSchema,
    force: t.Optional(
      t.Boolean({
        description:
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
      }),
    ),
  }),
  testGcpConnectionParams: t.Object({ workspace: t.String() }),
  testGcpConnectionBody: t.Object({ connection: t.Object({}) }),
  deleteGcpSubscriptionParams: t.Object({ workspace: t.String(), path: t.String() }),
  deleteGcpSubscriptionWithDefaultCredentialsParams: t.Object({ workspace: t.String() }),
  listGoogleTopicsParams: t.Object({ workspace: t.String(), path: t.String() }),
  listGoogleTopicsQuery: t.Object({ project_id: t.Optional(t.String()) }),
  listGoogleTopicsResponse200: t.Array(t.String()),
  listGoogleTopicsWithDefaultCredentialsParams: t.Object({ workspace: t.String() }),
  listGoogleTopicsWithDefaultCredentialsQuery: t.Object({ project_id: t.Optional(t.String()) }),
  listGoogleTopicsWithDefaultCredentialsResponse200: t.Array(t.String()),
  listAllTGoogleTopicSubscriptionsParams: t.Object({ workspace: t.String(), path: t.String() }),
  listAllTGoogleTopicSubscriptionsResponse200: t.Array(t.String()),
  listAllTGoogleTopicSubscriptionsWithDefaultCredentialsParams: t.Object({ workspace: t.String() }),
  listAllTGoogleTopicSubscriptionsWithDefaultCredentialsResponse200: t.Array(t.String()),
  createAzureTriggerParams: t.Object({ workspace: t.String() }),
  updateAzureTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  deleteAzureTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  getAzureTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  getAzureTriggerQuery: t.Object({ get_draft: t.Optional(t.Boolean()) }),
  getAzureTriggerResponse200: t.Intersect([AzureTriggerSchema, UserDraftOverlaySchema]),
  listAzureTriggersParams: t.Object({ workspace: t.String() }),
  listAzureTriggersQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    path: t.Optional(t.String()),
    is_flow: t.Optional(t.Boolean()),
    path_start: t.Optional(t.String()),
    include_draft_only: t.Optional(t.Boolean()),
  }),
  listAzureTriggersResponse200: t.Array(AzureTriggerSchema),
  existsAzureTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  existsAzureTriggerResponse200: t.Boolean(),
  setAzureTriggerModeParams: t.Object({ workspace: t.String(), path: t.String() }),
  setAzureTriggerModeBody: t.Object({
    mode: TriggerModeSchema,
    force: t.Optional(
      t.Boolean({
        description:
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
      }),
    ),
  }),
  testAzureConnectionParams: t.Object({ workspace: t.String() }),
  listAzureNamespaceTopicsParams: t.Object({ workspace: t.String(), path: t.String() }),
  listAzureNamespaceTopicsResponse200: t.Array(t.Object({})),
  listAzureNamespaceSubscriptionsParams: t.Object({ workspace: t.String(), path: t.String() }),
  listAzureNamespaceSubscriptionsResponse200: t.Array(t.Object({})),
  deleteAzureSubscriptionParams: t.Object({ workspace: t.String(), path: t.String() }),
  listAzureNamespacesParams: t.Object({ workspace: t.String(), path: t.String() }),
  listAzureNamespacesResponse200: t.Array(AzureArmResourceSchema),
  listAzureBasicTopicsParams: t.Object({ workspace: t.String(), path: t.String() }),
  listAzureBasicTopicsResponse200: t.Array(AzureArmResourceSchema),
  getPostgresVersionParams: t.Object({ workspace: t.String(), path: t.String() }),
  getPostgresVersionResponse200: t.String(),
  isValidPostgresConfigurationParams: t.Object({ workspace: t.String(), path: t.String() }),
  isValidPostgresConfigurationResponse200: t.Boolean(),
  createTemplateScriptParams: t.Object({ workspace: t.String() }),
  getTemplateScriptParams: t.Object({ workspace: t.String(), id: t.String() }),
  listPostgresReplicationSlotParams: t.Object({ workspace: t.String(), path: t.String() }),
  listPostgresReplicationSlotResponse200: t.Array(SlotListSchema),
  createPostgresReplicationSlotParams: t.Object({ workspace: t.String(), path: t.String() }),
  deletePostgresReplicationSlotParams: t.Object({ workspace: t.String(), path: t.String() }),
  listPostgresPublicationParams: t.Object({ workspace: t.String(), path: t.String() }),
  listPostgresPublicationResponse200: t.Array(t.String()),
  getPostgresPublicationParams: t.Object({
    workspace: t.String(),
    path: t.String(),
    publication: t.String(),
  }),
  createPostgresPublicationParams: t.Object({
    workspace: t.String(),
    path: t.String(),
    publication: t.String(),
  }),
  updatePostgresPublicationParams: t.Object({
    workspace: t.String(),
    path: t.String(),
    publication: t.String(),
  }),
  deletePostgresPublicationParams: t.Object({
    workspace: t.String(),
    path: t.String(),
    publication: t.String(),
  }),
  createPostgresTriggerParams: t.Object({ workspace: t.String() }),
  updatePostgresTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  deletePostgresTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  getPostgresTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  getPostgresTriggerQuery: t.Object({ get_draft: t.Optional(t.Boolean()) }),
  getPostgresTriggerResponse200: t.Intersect([PostgresTriggerSchema, UserDraftOverlaySchema]),
  listPostgresTriggersParams: t.Object({ workspace: t.String() }),
  listPostgresTriggersQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    path: t.Optional(t.String()),
    is_flow: t.Optional(t.Boolean()),
    path_start: t.Optional(t.String()),
    label: t.Optional(t.String()),
    include_draft_only: t.Optional(t.Boolean()),
  }),
  listPostgresTriggersResponse200: t.Array(PostgresTriggerSchema),
  existsPostgresTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  existsPostgresTriggerResponse200: t.Boolean(),
  setPostgresTriggerModeParams: t.Object({ workspace: t.String(), path: t.String() }),
  setPostgresTriggerModeBody: t.Object({
    mode: TriggerModeSchema,
    force: t.Optional(
      t.Boolean({
        description:
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
      }),
    ),
  }),
  testPostgresConnectionParams: t.Object({ workspace: t.String() }),
  testPostgresConnectionBody: t.Object({ database: t.String() }),
  createEmailTriggerParams: t.Object({ workspace: t.String() }),
  updateEmailTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  deleteEmailTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  getEmailTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  getEmailTriggerQuery: t.Object({ get_draft: t.Optional(t.Boolean()) }),
  getEmailTriggerResponse200: t.Intersect([EmailTriggerSchema, UserDraftOverlaySchema]),
  listEmailTriggersParams: t.Object({ workspace: t.String() }),
  listEmailTriggersQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    path: t.Optional(t.String()),
    is_flow: t.Optional(t.Boolean()),
    path_start: t.Optional(t.String()),
    label: t.Optional(t.String()),
    include_draft_only: t.Optional(t.Boolean()),
  }),
  listEmailTriggersResponse200: t.Array(EmailTriggerSchema),
  existsEmailTriggerParams: t.Object({ workspace: t.String(), path: t.String() }),
  existsEmailTriggerResponse200: t.Boolean(),
  existsEmailLocalPartParams: t.Object({ workspace: t.String() }),
  existsEmailLocalPartBody: t.Object({
    local_part: t.String(),
    workspaced_local_part: t.Optional(t.Boolean()),
    trigger_path: t.Optional(t.String()),
  }),
  existsEmailLocalPartResponse200: t.Boolean(),
  setEmailTriggerModeParams: t.Object({ workspace: t.String(), path: t.String() }),
  setEmailTriggerModeBody: t.Object({
    mode: TriggerModeSchema,
    force: t.Optional(
      t.Boolean({
        description:
          'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
      }),
    ),
  }),
  listGroupsParams: t.Object({ workspace: t.String() }),
  listGroupsQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listGroupsResponse200: t.Array(GroupSchema),
  listGroupNamesParams: t.Object({ workspace: t.String() }),
  listGroupNamesQuery: t.Object({ only_member_of: t.Optional(t.Boolean()) }),
  listGroupNamesResponse200: t.Array(t.String()),
  createGroupParams: t.Object({ workspace: t.String() }),
  createGroupBody: t.Object({ name: t.String(), summary: t.Optional(t.String()) }),
  updateGroupParams: t.Object({ workspace: t.String(), name: t.String() }),
  updateGroupBody: t.Object({ summary: t.Optional(t.String()) }),
  deleteGroupParams: t.Object({ workspace: t.String(), name: t.String() }),
  getGroupParams: t.Object({ workspace: t.String(), name: t.String() }),
  addUserToGroupParams: t.Object({ workspace: t.String(), name: t.String() }),
  addUserToGroupBody: t.Object({ username: t.Optional(t.String()) }),
  removeUserToGroupParams: t.Object({ workspace: t.String(), name: t.String() }),
  removeUserToGroupBody: t.Object({ username: t.Optional(t.String()) }),
  getGroupPermissionHistoryParams: t.Object({ workspace: t.String(), name: t.String() }),
  getGroupPermissionHistoryQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getGroupPermissionHistoryResponse200: t.Array(
    t.Object({
      id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      changed_by: t.Optional(t.String()),
      changed_at: t.Optional(t.Date()),
      change_type: t.Optional(t.String()),
      member_affected: t.Optional(t.Union([t.String(), t.Null()])),
    }),
  ),
  listTriggerHistoryParams: t.Object({ workspace: t.String() }),
  listTriggerHistoryQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    trigger_kind: t.Optional(t.String()),
    path: t.Optional(t.String()),
  }),
  listTriggerHistoryResponse200: t.Array(TriggerHistoryEntrySchema),
  listFoldersParams: t.Object({ workspace: t.String() }),
  listFoldersQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listFoldersResponse200: t.Array(FolderSchema),
  listFolderNamesParams: t.Object({ workspace: t.String() }),
  listFolderNamesQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    only_member_of: t.Optional(t.Boolean()),
  }),
  listFolderNamesResponse200: t.Array(t.String()),
  createFolderParams: t.Object({ workspace: t.String() }),
  createFolderBody: t.Object({
    name: t.String(),
    display_name: t.Optional(t.String({ description: 'Defaults to the name.' })),
    summary: t.Optional(t.String()),
    owners: t.Optional(t.Array(t.String())),
    extra_perms: t.Optional(t.Record(t.String(), t.Boolean())),
    default_permissioned_as: t.Optional(FolderDefaultPermissionedAsSchema),
    labels: t.Optional(t.Array(t.String())),
  }),
  updateFolderParams: t.Object({ workspace: t.String(), name: t.String() }),
  updateFolderBody: t.Object({
    summary: t.Optional(t.String()),
    display_name: t.Optional(t.String()),
    owners: t.Optional(t.Array(t.String())),
    extra_perms: t.Optional(t.Record(t.String(), t.Boolean())),
    default_permissioned_as: t.Optional(FolderDefaultPermissionedAsSchema),
    labels: t.Optional(t.Array(t.String())),
  }),
  deleteFolderParams: t.Object({ workspace: t.String(), name: t.String() }),
  getFolderParams: t.Object({ workspace: t.String(), name: t.String() }),
  existsFolderParams: t.Object({ workspace: t.String(), name: t.String() }),
  existsFolderResponse200: t.Boolean(),
  getFolderUsageParams: t.Object({ workspace: t.String(), name: t.String() }),
  getFolderUsageResponse200: t.Object({
    scripts: t.Number(),
    flows: t.Number(),
    apps: t.Number(),
    resources: t.Number({ description: 'resources other than AI agents' }),
    agents: t.Number({ description: 'saved AI agents (resources of type `ai_agent`)' }),
    variables: t.Number(),
    schedules: t.Number(),
  }),
  addOwnerToFolderParams: t.Object({ workspace: t.String(), name: t.String() }),
  addOwnerToFolderBody: t.Object({ owner: t.String() }),
  removeOwnerToFolderParams: t.Object({ workspace: t.String(), name: t.String() }),
  removeOwnerToFolderBody: t.Object({ owner: t.String(), write: t.Optional(t.Boolean()) }),
  getFolderPermissionHistoryParams: t.Object({ workspace: t.String(), name: t.String() }),
  getFolderPermissionHistoryQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getFolderPermissionHistoryResponse200: t.Array(
    t.Object({
      id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      changed_by: t.Optional(t.String()),
      changed_at: t.Optional(t.Date()),
      change_type: t.Optional(t.String()),
      affected: t.Optional(t.Union([t.String(), t.Null()])),
    }),
  ),
  getPrincipalAccessParams: t.Object({ workspace: t.String() }),
  getPrincipalAccessQuery: t.Object({ principal: t.String() }),
  getGranularAclsParams: t.Object({
    workspace: t.String(),
    path: t.String(),
    kind: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  }),
  getGranularAclsResponse200: t.Record(t.String(), t.Boolean()),
  addGranularAclsParams: t.Object({
    workspace: t.String(),
    path: t.String(),
    kind: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  }),
  addGranularAclsBody: t.Object({ owner: t.String(), write: t.Optional(t.Boolean()) }),
  removeGranularAclsParams: t.Object({
    workspace: t.String(),
    path: t.String(),
    kind: t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  }),
  removeGranularAclsBody: t.Object({ owner: t.String() }),
  setCaptureConfigParams: t.Object({ workspace: t.String() }),
  setCaptureConfigBody: t.Object({
    trigger_kind: CaptureTriggerKindSchema,
    path: t.String(),
    is_flow: t.Boolean(),
    trigger_config: t.Optional(t.Object({})),
  }),
  setCaptureConfigResponse200: t.Object({}),
  pingCaptureConfigParams: t.Object({
    workspace: t.String(),
    trigger_kind: t.UnionEnum(
      [
        'webhook',
        'http',
        'websocket',
        'kafka',
        'default_email',
        'nats',
        'postgres',
        'sqs',
        'mqtt',
        'amqp',
        'gcp',
        'azure',
        'email',
      ],
      { default: undefined },
    ),
    runnable_kind: t.UnionEnum(['script', 'flow'], { default: undefined }),
    path: t.String(),
  }),
  getCaptureConfigsParams: t.Object({
    workspace: t.String(),
    runnable_kind: t.UnionEnum(['script', 'flow'], { default: undefined }),
    path: t.String(),
  }),
  getCaptureConfigsResponse200: t.Array(CaptureConfigSchema),
  listCapturesParams: t.Object({
    workspace: t.String(),
    runnable_kind: t.UnionEnum(['script', 'flow'], { default: undefined }),
    path: t.String(),
  }),
  listCapturesQuery: t.Object({
    trigger_kind: t.Optional(
      t.UnionEnum(
        [
          'webhook',
          'http',
          'websocket',
          'kafka',
          'default_email',
          'nats',
          'postgres',
          'sqs',
          'mqtt',
          'amqp',
          'gcp',
          'azure',
          'email',
        ],
        { default: undefined },
      ),
    ),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listCapturesResponse200: t.Array(CaptureSchema),
  moveCapturesAndConfigsParams: t.Object({
    workspace: t.String(),
    runnable_kind: t.UnionEnum(['script', 'flow'], { default: undefined }),
    path: t.String(),
  }),
  moveCapturesAndConfigsBody: t.Object({ new_path: t.Optional(t.String()) }),
  getCaptureParams: t.Object({
    workspace: t.String(),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteCaptureParams: t.Object({
    workspace: t.String(),
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  starParams: t.Object({ workspace: t.String() }),
  starBody: t.Object({
    path: t.Optional(t.String()),
    favorite_kind: t.Optional(
      t.UnionEnum(['flow', 'app', 'script', 'raw_app', 'asset', 'agent'], { default: undefined }),
    ),
  }),
  unstarParams: t.Object({ workspace: t.String() }),
  unstarBody: t.Object({
    path: t.Optional(t.String()),
    favorite_kind: t.Optional(
      t.UnionEnum(['flow', 'app', 'script', 'raw_app', 'asset', 'agent'], { default: undefined }),
    ),
  }),
  getInputHistoryParams: t.Object({ workspace: t.String() }),
  getInputHistoryQuery: t.Object({
    runnable_id: t.Optional(t.String()),
    runnable_type: t.Optional(
      t.UnionEnum(['ScriptHash', 'ScriptPath', 'FlowPath'], { default: undefined }),
    ),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    args: t.Optional(t.String()),
    include_preview: t.Optional(t.Boolean()),
  }),
  getInputHistoryResponse200: t.Array(InputSchema),
  getArgsFromHistoryOrSavedInputParams: t.Object({
    workspace: t.String(),
    jobOrInputId: t.String(),
  }),
  getArgsFromHistoryOrSavedInputQuery: t.Object({
    input: t.Optional(t.Boolean()),
    allow_large: t.Optional(t.Boolean()),
  }),
  getArgsFromHistoryOrSavedInputResponse200: t.Unknown(),
  listInputsParams: t.Object({ workspace: t.String() }),
  listInputsQuery: t.Object({
    runnable_id: t.Optional(t.String()),
    runnable_type: t.Optional(
      t.UnionEnum(['ScriptHash', 'ScriptPath', 'FlowPath'], { default: undefined }),
    ),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  listInputsResponse200: t.Array(InputSchema),
  createInputParams: t.Object({ workspace: t.String() }),
  createInputQuery: t.Object({
    runnable_id: t.Optional(t.String()),
    runnable_type: t.Optional(
      t.UnionEnum(['ScriptHash', 'ScriptPath', 'FlowPath'], { default: undefined }),
    ),
  }),
  updateInputParams: t.Object({ workspace: t.String() }),
  deleteInputParams: t.Object({ workspace: t.String(), input: t.String() }),
  duckdbConnectionSettingsParams: t.Object({ workspace: t.String() }),
  duckdbConnectionSettingsBody: t.Object({ s3_resource: t.Optional(S3ResourceSchema) }),
  duckdbConnectionSettingsResponse200: t.Object({
    connection_settings_str: t.Optional(t.String()),
  }),
  duckdbConnectionSettingsV2Params: t.Object({ workspace: t.String() }),
  duckdbConnectionSettingsV2Body: t.Object({ s3_resource_path: t.Optional(t.String()) }),
  duckdbConnectionSettingsV2Response200: t.Object({
    connection_settings_str: t.String(),
    azure_container_path: t.Optional(t.String()),
  }),
  polarsConnectionSettingsParams: t.Object({ workspace: t.String() }),
  polarsConnectionSettingsBody: t.Object({ s3_resource: t.Optional(S3ResourceSchema) }),
  polarsConnectionSettingsResponse200: t.Object({
    endpoint_url: t.String(),
    key: t.Optional(t.String()),
    secret: t.Optional(t.String()),
    use_ssl: t.Boolean(),
    cache_regions: t.Boolean(),
    client_kwargs: PolarsClientKwargsSchema,
  }),
  polarsConnectionSettingsV2Params: t.Object({ workspace: t.String() }),
  polarsConnectionSettingsV2Body: t.Object({ s3_resource_path: t.Optional(t.String()) }),
  polarsConnectionSettingsV2Response200: t.Object({
    s3fs_args: t.Object({
      endpoint_url: t.String(),
      key: t.Optional(t.String()),
      secret: t.Optional(t.String()),
      use_ssl: t.Boolean(),
      cache_regions: t.Boolean(),
      client_kwargs: PolarsClientKwargsSchema,
    }),
    storage_options: t.Object({
      aws_endpoint_url: t.String(),
      aws_access_key_id: t.Optional(t.String()),
      aws_secret_access_key: t.Optional(t.String()),
      aws_region: t.String(),
      aws_allow_http: t.String(),
    }),
  }),
  s3ResourceInfoParams: t.Object({ workspace: t.String() }),
  s3ResourceInfoBody: t.Object({ s3_resource_path: t.Optional(t.String()) }),
  s3ProxyBucketParams: t.Object({ workspace: t.String() }),
  s3ProxyBucketQuery: t.Object({ storage: t.Optional(t.String()) }),
  s3ProxyBucketResponse200: t.Object({ bucket: t.Optional(t.Union([t.String(), t.Null()])) }),
  datasetStorageTestConnectionParams: t.Object({ workspace: t.String() }),
  datasetStorageTestConnectionQuery: t.Object({
    storage: t.Optional(t.String()),
    s3_resource_path: t.Optional(t.String()),
  }),
  datasetStorageTestConnectionResponse200: t.Unknown(),
  getStorageUsageParams: t.Object({ workspace: t.String() }),
  getStorageUsageQuery: t.Object({ refresh: t.Optional(t.Boolean()) }),
  getStorageUsageResponse200: t.Object({
    total_bytes: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    quota_bytes: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'only present on Community Edition, where workspace storage is capped',
      }),
    ),
    storages: t.Array(
      t.Object({
        storage: t.String(),
        bytes: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
        computed_at: t.Date(),
      }),
    ),
  }),
  listStoredFilesParams: t.Object({ workspace: t.String() }),
  listStoredFilesQuery: t.Object({
    max_keys: t.Integer({ maximum: 9007199254740991 }),
    marker: t.Optional(t.String()),
    prefix: t.Optional(t.String()),
    search: t.Optional(t.String()),
    storage: t.Optional(t.String()),
    s3_resource_path: t.Optional(t.String()),
  }),
  listStoredFilesResponse200: t.Object({
    next_marker: t.Optional(t.String()),
    windmill_large_files: t.Array(WindmillLargeFileSchema),
    restricted_access: t.Optional(t.Boolean()),
  }),
  listStoredFilesPagedParams: t.Object({ workspace: t.String() }),
  listStoredFilesPagedQuery: t.Object({
    prefix: t.Optional(t.String()),
    max_keys: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 100 })),
    page_token: t.Optional(t.String()),
    storage: t.Optional(t.String()),
    s3_resource_path: t.Optional(t.String()),
  }),
  listStoredFilesPagedResponse200: t.Object({
    folders: t.Array(StorageFolderSchema),
    files: t.Array(StorageFileSchema),
    next_page_token: t.Optional(
      t.String({ description: 'When set, more entries remain at this level' }),
    ),
    restricted_access: t.Boolean(),
  }),
  loadFileMetadataParams: t.Object({ workspace: t.String() }),
  loadFileMetadataQuery: t.Object({
    file_key: t.String(),
    storage: t.Optional(t.String()),
    s3_resource_path: t.Optional(t.String()),
  }),
  loadFilePreviewParams: t.Object({ workspace: t.String() }),
  loadFilePreviewQuery: t.Object({
    file_key: t.String(),
    file_size_in_bytes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    file_mime_type: t.Optional(t.String()),
    csv_separator: t.Optional(t.String()),
    csv_has_header: t.Optional(t.Boolean()),
    read_bytes_from: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    read_bytes_length: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    storage: t.Optional(t.String()),
    s3_resource_path: t.Optional(t.String()),
  }),
  listGitRepoFilesParams: t.Object({ workspace: t.String() }),
  listGitRepoFilesQuery: t.Object({
    max_keys: t.Integer({ maximum: 9007199254740991 }),
    marker: t.Optional(t.String()),
    prefix: t.Optional(
      t.String({ description: 'Must follow format gitrepos/{workspace_id}/{resource_path}/...' }),
    ),
    storage: t.Optional(t.String()),
  }),
  listGitRepoFilesResponse200: t.Object({
    next_marker: t.Optional(t.String()),
    windmill_large_files: t.Array(WindmillLargeFileSchema),
    restricted_access: t.Optional(t.Boolean()),
  }),
  loadGitRepoFilePreviewParams: t.Object({ workspace: t.String() }),
  loadGitRepoFilePreviewQuery: t.Object({
    file_key: t.String({
      description: 'Must follow format gitrepos/{workspace_id}/{resource_path}/...',
    }),
    file_size_in_bytes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    file_mime_type: t.Optional(t.String()),
    csv_separator: t.Optional(t.String()),
    csv_has_header: t.Optional(t.Boolean()),
    read_bytes_from: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    read_bytes_length: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    storage: t.Optional(t.String()),
  }),
  loadGitRepoFileMetadataParams: t.Object({ workspace: t.String() }),
  loadGitRepoFileMetadataQuery: t.Object({
    file_key: t.String({
      description: 'Must follow format gitrepos/{workspace_id}/{resource_path}/...',
    }),
    storage: t.Optional(t.String()),
  }),
  checkS3FolderExistsParams: t.Object({ workspace: t.String() }),
  checkS3FolderExistsQuery: t.Object({ file_key: t.String(), marker_file: t.Optional(t.String()) }),
  checkS3FolderExistsResponse200: t.Object({
    exists: t.Boolean({ description: 'Whether the path exists' }),
    is_folder: t.Boolean({ description: 'Whether the path is a folder (true) or file (false)' }),
  }),
  loadParquetPreviewParams: t.Object({ workspace: t.String(), path: t.String() }),
  loadParquetPreviewQuery: t.Object({
    offset: t.Optional(t.Number()),
    limit: t.Optional(t.Number()),
    sort_col: t.Optional(t.String()),
    sort_desc: t.Optional(t.Boolean()),
    search_col: t.Optional(t.String()),
    search_term: t.Optional(t.String()),
    storage: t.Optional(t.String()),
    s3_resource_path: t.Optional(t.String()),
    filters: t.Optional(t.String()),
  }),
  loadTableRowCountParams: t.Object({ workspace: t.String(), path: t.String() }),
  loadTableRowCountQuery: t.Object({
    search_col: t.Optional(t.String()),
    search_term: t.Optional(t.String()),
    storage: t.Optional(t.String()),
    s3_resource_path: t.Optional(t.String()),
    csv_separator: t.Optional(t.String()),
    csv_has_header: t.Optional(t.Boolean()),
    filters: t.Optional(t.String()),
  }),
  loadTableRowCountResponse200: t.Object({ count: t.Optional(t.Number()) }),
  loadCsvPreviewParams: t.Object({ workspace: t.String(), path: t.String() }),
  loadCsvPreviewQuery: t.Object({
    offset: t.Optional(t.Number()),
    limit: t.Optional(t.Number()),
    sort_col: t.Optional(t.String()),
    sort_desc: t.Optional(t.Boolean()),
    search_col: t.Optional(t.String()),
    search_term: t.Optional(t.String()),
    storage: t.Optional(t.String()),
    s3_resource_path: t.Optional(t.String()),
    csv_separator: t.Optional(t.String()),
    csv_has_header: t.Optional(t.Boolean()),
    filters: t.Optional(t.String()),
  }),
  deleteS3FileParams: t.Object({ workspace: t.String() }),
  deleteS3FileQuery: t.Object({
    file_key: t.String(),
    storage: t.Optional(t.String()),
    s3_resource_path: t.Optional(t.String()),
  }),
  deleteS3FileResponse200: t.Unknown(),
  moveS3FileParams: t.Object({ workspace: t.String() }),
  moveS3FileQuery: t.Object({
    src_file_key: t.String(),
    dest_file_key: t.String(),
    storage: t.Optional(t.String()),
    s3_resource_path: t.Optional(t.String()),
  }),
  moveS3FileResponse200: t.Unknown(),
  fileUploadParams: t.Object({ workspace: t.String() }),
  fileUploadQuery: t.Object({
    file_key: t.Optional(t.String()),
    file_extension: t.Optional(t.String()),
    s3_resource_path: t.Optional(t.String()),
    resource_type: t.Optional(t.String()),
    storage: t.Optional(t.String()),
    content_type: t.Optional(t.String()),
    content_disposition: t.Optional(t.String()),
  }),
  fileUploadBody: t.Uint8Array(),
  fileUploadResponse200: t.Object({ file_key: t.String() }),
  gitRepoViewerFileUploadParams: t.Object({ workspace: t.String() }),
  gitRepoViewerFileUploadQuery: t.Object({
    file_key: t.Optional(t.String()),
    file_extension: t.Optional(t.String()),
    s3_resource_path: t.Optional(t.String()),
    resource_type: t.Optional(t.String()),
    storage: t.Optional(t.String()),
    content_type: t.Optional(t.String()),
    content_disposition: t.Optional(t.String()),
  }),
  gitRepoViewerFileUploadBody: t.Uint8Array(),
  gitRepoViewerFileUploadResponse200: t.Object({ file_key: t.String() }),
  fileDownloadParams: t.Object({ workspace: t.String() }),
  fileDownloadQuery: t.Object({
    file_key: t.String(),
    s3_resource_path: t.Optional(t.String()),
    resource_type: t.Optional(t.String()),
    storage: t.Optional(t.String()),
  }),
  fileDownloadParquetAsCsvParams: t.Object({ workspace: t.String() }),
  fileDownloadParquetAsCsvQuery: t.Object({
    file_key: t.String(),
    s3_resource_path: t.Optional(t.String()),
    resource_type: t.Optional(t.String()),
  }),
  getJobMetricsParams: t.Object({ workspace: t.String(), id: t.String({ format: 'uuid' }) }),
  getJobMetricsBody: t.Object({
    timeseries_max_datapoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    from_timestamp: t.Optional(t.Date()),
    to_timestamp: t.Optional(t.Date()),
  }),
  getJobMetricsResponse200: t.Object({
    metrics_metadata: t.Optional(t.Array(MetricMetadataSchema)),
    scalar_metrics: t.Optional(t.Array(ScalarMetricSchema)),
    timeseries_metrics: t.Optional(t.Array(TimeseriesMetricSchema)),
  }),
  setJobProgressParams: t.Object({ workspace: t.String(), id: t.String({ format: 'uuid' }) }),
  setJobProgressBody: t.Object({
    percent: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    flow_job_id: t.Optional(t.String({ format: 'uuid' })),
  }),
  setJobProgressResponse200: t.Unknown(),
  getJobProgressParams: t.Object({ workspace: t.String(), id: t.String({ format: 'uuid' }) }),
  getJobProgressResponse200: t.Integer({ maximum: 9007199254740991 }),
  listExtendedJobsParams: t.Object({ workspace: t.String() }),
  listExtendedJobsQuery: t.Object({
    concurrency_key: t.Optional(t.String()),
    row_limit: t.Optional(t.Number()),
    created_by: t.Optional(t.String()),
    label: t.Optional(t.String()),
    parent_job: t.Optional(t.String({ format: 'uuid' })),
    script_path_exact: t.Optional(t.String()),
    script_path_start: t.Optional(t.String()),
    schedule_path: t.Optional(t.String()),
    script_hash: t.Optional(t.String()),
    started_before: t.Optional(t.Date()),
    started_after: t.Optional(t.Date()),
    running: t.Optional(t.Boolean()),
    scheduled_for_before_now: t.Optional(t.Boolean()),
    completed_before: t.Optional(t.Date()),
    completed_after: t.Optional(t.Date()),
    created_before_queue: t.Optional(t.Date()),
    created_after_queue: t.Optional(t.Date()),
    job_kinds: t.Optional(t.String()),
    args: t.Optional(t.String()),
    tag: t.Optional(t.String()),
    result: t.Optional(t.String()),
    allow_wildcards: t.Optional(t.Boolean()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    per_page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    trigger_kind: t.Optional(t.String()),
    is_skipped: t.Optional(t.Boolean()),
    resolved: t.Optional(t.Boolean()),
    is_flow_step: t.Optional(t.Boolean()),
    has_null_parent: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
    status: t.Optional(
      t.UnionEnum(['success', 'failure', 'canceled', 'skipped'], { default: undefined }),
    ),
    all_workspaces: t.Optional(t.Boolean()),
    is_not_schedule: t.Optional(t.Boolean()),
  }),
  listAssetsParams: t.Object({ workspace: t.String() }),
  listAssetsQuery: t.Object({
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 50 })),
    cursor_created_at: t.Optional(t.Date()),
    cursor_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    asset_path: t.Optional(t.String()),
    usage_path: t.Optional(t.String()),
    asset_kinds: t.Optional(t.String()),
    path: t.Optional(t.String()),
    columns: t.Optional(t.String()),
    broad_filter: t.Optional(t.String()),
  }),
  listAssetsResponse200: t.Object({
    assets: t.Array(
      t.Object({
        path: t.String(),
        kind: AssetKindSchema,
        usages: t.Array(
          t.Object({
            path: t.String(),
            kind: AssetUsageKindSchema,
            access_type: t.Optional(AssetUsageAccessTypeSchema),
            columns: t.Optional(
              t.Record(t.String(), AssetUsageAccessTypeSchema, {
                description: 'The columns used (for tables)',
              }),
            ),
            created_at: t.Optional(t.Date({ description: 'When the asset was detected' })),
            metadata: t.Optional(
              t.Object({
                runnable_path: t.Optional(
                  t.String({
                    description:
                      "The path of the script/flow that was run (only present when kind is 'job')",
                  }),
                ),
                job_kind: t.Optional(
                  t.String({
                    description:
                      "The kind of job (script, flow, preview, etc.) (only present when kind is 'job')",
                  }),
                ),
              }),
            ),
          }),
        ),
        metadata: t.Optional(
          t.Object({
            resource_type: t.Optional(
              t.String({
                description: "The type of the resource (only present when kind is 'resource')",
              }),
            ),
          }),
        ),
      }),
    ),
    next_cursor: t.Optional(
      t.Union([
        t.Object(
          {
            created_at: t.Optional(t.Date({ description: 'Timestamp to use for next page' })),
            id: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                description: 'ID to use for next page',
              }),
            ),
          },
          { description: 'Cursor for the next page (null if no more pages)' },
        ),
        t.Null(),
      ]),
    ),
  }),
  listAssetsByUsageParams: t.Object({ workspace: t.String() }),
  listAssetsByUsageBody: t.Object({
    usages: t.Array(t.Object({ path: t.String(), kind: AssetUsageKindSchema })),
  }),
  listAssetsByUsageResponse200: t.Array(
    t.Array(
      t.Object({
        path: t.String(),
        kind: AssetKindSchema,
        access_type: t.Optional(AssetUsageAccessTypeSchema),
      }),
    ),
  ),
  listFavoriteAssetsParams: t.Object({ workspace: t.String() }),
  listFavoriteAssetsResponse200: t.Array(
    t.Object({ path: t.String({ description: 'The asset path' }) }),
  ),
  getAssetsGraphParams: t.Object({ workspace: t.String() }),
  getAssetsGraphQuery: t.Object({
    asset_kinds: t.Optional(t.String()),
    folder: t.Optional(t.String()),
    dbt_script_hash: t.Optional(t.String()),
  }),
  getDbtColumnLineageParams: t.Object({ workspace: t.String() }),
  getDbtColumnLineageQuery: t.Object({
    asset_path: t.Array(t.String(), { minItems: 1, maxItems: 1000 }),
    dbt_script_hash: t.Optional(t.String()),
  }),
  listWorkspaceMacrosParams: t.Object({ workspace: t.String() }),
  listWorkspaceMacrosResponse200: t.Array(
    t.Object({
      name: t.String(),
      params: t.String({ description: 'verbatim parameter list' }),
      body: t.String({ description: 'verbatim body after AS [TABLE]' }),
      is_table: t.Boolean(),
      provider_path: t.String({ description: 'path of the `// macros` library script' }),
    }),
  ),
  listPipelineFoldersParams: t.Object({ workspace: t.String() }),
  listPipelineFoldersResponse200: t.Array(
    t.Object({
      folder: t.String({ description: 'The folder name (without the `f/` prefix)' }),
      script_count: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Number of pipeline-member scripts in the folder',
      }),
    }),
  ),
  listAssetPartitionsParams: t.Object({ workspace: t.String() }),
  listAssetPartitionsQuery: t.Object({ path: t.String() }),
  listAssetPartitionsResponse200: t.Array(MaterializedPartitionSchema),
  getDbtResumableParams: t.Object({ workspace: t.String(), id: t.String({ format: 'uuid' }) }),
  getDbtResumableResponse200: t.Union([t.String({ format: 'uuid' }), t.Null()]),
  getDbtResumableForScriptParams: t.Object({ workspace: t.String(), path: t.String() }),
  getDbtResumableForScriptResponse200: t.Union([t.String({ format: 'uuid' }), t.Null()]),
  getDbtRunGraphParams: t.Object({ workspace: t.String(), id: t.String({ format: 'uuid' }) }),
  getDbtRunGraphQuery: t.Object({
    asset_kinds: t.Optional(t.String()),
    folder: t.Optional(t.String()),
    dbt_script_hash: t.Optional(t.String()),
  }),
  getDbtRunColumnLineageParams: t.Object({
    workspace: t.String(),
    id: t.String({ format: 'uuid' }),
  }),
  getDbtRunColumnLineageQuery: t.Object({
    asset_path: t.Array(t.String(), { minItems: 1, maxItems: 1000 }),
  }),
  getRunProgressParams: t.Object({ workspace: t.String(), id: t.String({ format: 'uuid' }) }),
  getRunProgressResponse200: t.Array(AssetProgressSchema),
  listRunAssetsParams: t.Object({ workspace: t.String(), id: t.String({ format: 'uuid' }) }),
  listRunAssetsResponse200: t.Object({
    truncated: t.Boolean({ description: 'whether the run touched more assets than are listed' }),
    assets: t.Array(
      t.Object({
        path: t.String(),
        kind: AssetKindSchema,
        access_type: t.Optional(AssetUsageAccessTypeSchema),
      }),
    ),
  }),
  listAssetPartitionsInRangeParams: t.Object({ workspace: t.String() }),
  listAssetPartitionsInRangeQuery: t.Object({ path: t.String(), from: t.Date(), to: t.Date() }),
  listAssetSchemasParams: t.Object({ workspace: t.String() }),
  listAssetSchemasQuery: t.Object({ path: t.String() }),
  listAssetSchemasResponse200: t.Array(AssetSchemaVersionSchema),
  listVolumesParams: t.Object({ workspace: t.String() }),
  listVolumesResponse200: t.Array(VolumeSchema),
  getVolumeStorageParams: t.Object({ workspace: t.String() }),
  getVolumeStorageResponse200: t.Union([t.String(), t.Null()]),
  createVolumeParams: t.Object({ workspace: t.String() }),
  createVolumeBody: t.Object({ name: t.String() }),
  deleteVolumeParams: t.Object({ workspace: t.String(), name: t.String() }),
  publishHubDraftParams: t.Object({ workspace: t.String() }),
  publishHubDraftQuery: t.Object({ folder: t.String() }),
  publishHubScriptParams: t.Object({ workspace: t.String() }),
  publishHubScriptQuery: t.Object({ folder: t.String() }),
  publishHubFlowParams: t.Object({ workspace: t.String() }),
  publishHubFlowQuery: t.Object({ folder: t.String() }),
  publishHubAppParams: t.Object({ workspace: t.String() }),
  publishHubAppQuery: t.Object({ folder: t.String() }),
  publishHubRawAppParams: t.Object({ workspace: t.String() }),
  publishHubRawAppQuery: t.Object({ folder: t.String() }),
  publishHubRawAppRecordingParams: t.Object({
    workspace: t.String(),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  publishHubRawAppRecordingQuery: t.Object({ folder: t.String() }),
  publishHubScriptRecordingParams: t.Object({
    workspace: t.String(),
    ask_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  publishHubScriptRecordingQuery: t.Object({ folder: t.String() }),
  publishHubFlowRecordingParams: t.Object({
    workspace: t.String(),
    flow_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  publishHubFlowRecordingQuery: t.Object({ folder: t.String() }),
  publishHubPipelineRecordingParams: t.Object({
    workspace: t.String(),
    slug: t.String({
      pattern: '^[a-z0-9][a-z0-9-]*[a-z0-9]$',
      minLength: 3,
      maxLength: 50,
      description:
        'hub project slug (3-50 chars, lowercase alphanumeric and hyphens, no leading/trailing hyphen)',
    }),
  }),
  publishHubPipelineRecordingQuery: t.Object({ folder: t.String() }),
  publishHubResourceTypeParams: t.Object({ workspace: t.String() }),
  publishHubResourceTypeQuery: t.Object({ folder: t.String() }),
  publishHubResourcesParams: t.Object({ workspace: t.String() }),
  publishHubResourcesQuery: t.Object({ folder: t.String() }),
  publishHubTriggersParams: t.Object({ workspace: t.String() }),
  publishHubTriggersQuery: t.Object({ folder: t.String() }),
  publishHubMigrationsParams: t.Object({ workspace: t.String() }),
  publishHubMigrationsQuery: t.Object({ folder: t.String() }),
  getHubProjectExportParams: t.Object({
    workspace: t.String(),
    slug: t.String({ pattern: '^[a-z0-9][a-z0-9-]*[a-z0-9]$', minLength: 3, maxLength: 50 }),
  }),
  getHubProjectExportQuery: t.Object({
    folder: t.Optional(t.String()),
    version: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  publishHubProjectLogoParams: t.Object({
    workspace: t.String(),
    slug: t.String({
      pattern: '^[a-z0-9][a-z0-9-]*[a-z0-9]$',
      minLength: 3,
      maxLength: 50,
      description:
        'hub project slug (3-50 chars, lowercase alphanumeric and hyphens, no leading/trailing hyphen)',
    }),
  }),
  publishHubProjectLogoQuery: t.Object({ folder: t.String() }),
  submitHubProjectParams: t.Object({
    workspace: t.String(),
    slug: t.String({ pattern: '^[a-z0-9][a-z0-9-]*[a-z0-9]$', minLength: 3, maxLength: 50 }),
  }),
  submitHubProjectQuery: t.Object({ folder: t.String() }),
  withdrawHubProjectParams: t.Object({
    workspace: t.String(),
    slug: t.String({ pattern: '^[a-z0-9][a-z0-9-]*[a-z0-9]$', minLength: 3, maxLength: 50 }),
  }),
  withdrawHubProjectQuery: t.Object({ folder: t.String() }),
  discardHubProjectUpdateParams: t.Object({
    workspace: t.String(),
    slug: t.String({ pattern: '^[a-z0-9][a-z0-9-]*[a-z0-9]$', minLength: 3, maxLength: 50 }),
  }),
  discardHubProjectUpdateQuery: t.Object({ folder: t.String() }),
  listHubProjectsParams: t.Object({ workspace: t.String() }),
  getHubProjectBySourceParams: t.Object({ workspace: t.String() }),
  getHubProjectBySourceQuery: t.Object({ folder: t.String() }),
} as const

export type WModel = { [k in keyof typeof WModel]: UnwrapSchema<(typeof WModel)[k]> }
