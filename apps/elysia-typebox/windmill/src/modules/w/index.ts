import { Elysia, t } from 'elysia'
import {
  AIConfigSchema,
  AIProviderSchema,
  AIProviderConfigSchema,
  AIProviderModelSchema,
  AISessionBackupSchema,
  AISessionBackupChatSchema,
  AISessionBackupCursorSchema,
  AISessionBackupImageSchema,
  AISessionBackupListingSchema,
  AISessionBackupPushSchema,
  AITokenUsageBucketSchema,
  AITokenUsageEventSchema,
  AIWebSearchConfigSchema,
  AccessReasonSchema,
  AclChangeSchema,
  AclChangeGrantSchema,
  AclChangeRequestSchema,
  AclChangeRevokeSchema,
  AclChangeSetOwnerSchema,
  AclGrantSchema,
  AclGrantScopeSchema,
  AclObjectSchema,
  AclPlanSchema,
  AclSourceSchema,
  AclTargetSchema,
  AclTargetDatabaseSchema,
  AclTargetSchemaSchema,
  AclTargetTableSchema,
  AgentDraftSchema,
  AiAgentSchema,
  AiDecisionSchema,
  AiTransformSchema,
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
  AuthorLevelSchema,
  AutoInviteConfigSchema,
  AutoPullModeSchema,
  AutoPullSettingsSchema,
  AutoPullStatusSchema,
  AwsAuthResourceTypeSchema,
  AzureArmResourceSchema,
  AzureDeleteSubscriptionSchema,
  AzureListSubscriptionsSchema,
  AzureListTopicsSchema,
  AzureModeSchema,
  AzureTriggerSchema,
  AzureTriggerDataSchema,
  BranchAllSchema,
  BranchOneSchema,
  CaptureSchema,
  CaptureConfigSchema,
  CaptureTriggerKindSchema,
  CellScoreSchema,
  CiTestResultSchema,
  CompareSummarySchema,
  CompletedJobSchema,
  ContextualVariableSchema,
  ContractWarningSchema,
  CreateInputSchema,
  CreateResourceSchema,
  CreateTriggerResponseSchema,
  CreateVariableSchema,
  CreateWorkspaceForkSchema,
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
  DatatableRoleClusterSchema,
  DatatableRoleTenantsSchema,
  DbtAssetProvenanceSchema,
  DbtColumnLineageSchema,
  DbtWarehouseConnectionSchema,
  DbtWarehousesSchema,
  DeleteGcpSubscriptionSchema,
  DeliveryTypeSchema,
  DependencyDependentSchema,
  DependencyMapSchema,
  DependentsAmountSchema,
  DeployEventKindSchema,
  DeployEventOriginSchema,
  DeploymentRequestSchema,
  DeploymentRequestAssigneeSchema,
  DeploymentRequestCommentSchema,
  DeploymentRequestEligibleDeployerSchema,
  DraftItemRefSchema,
  DucklakeSettingsSchema,
  DynamicInputDataSchema,
  EditAmqpTriggerSchema,
  EditEmailTriggerSchema,
  EditErrorHandlerSchema,
  EditErrorHandlerLegacySchema,
  EditErrorHandlerNewSchema,
  EditFlowSchema,
  EditHttpTriggerSchema,
  EditKafkaTriggerSchema,
  EditMqttTriggerSchema,
  EditNatsTriggerSchema,
  EditPostgresTriggerSchema,
  EditResourceSchema,
  EditResourceTypeSchema,
  EditScheduleSchema,
  EditSqsTriggerSchema,
  EditSuccessHandlerSchema,
  EditSuccessHandlerLegacySchema,
  EditSuccessHandlerNewSchema,
  EditVariableSchema,
  EditVariableExpirationHandlerSchema,
  EditWebsocketTriggerSchema,
  EditWorkspaceUserSchema,
  EffectiveRoleSchema,
  EmailTriggerSchema,
  EmbedTokenResponseSchema,
  ErrorHandlerConfigSchema,
  EvalCaseSchema,
  EvalCaseInputSchema,
  EvalDatasetSchema,
  EvalExperimentSchema,
  EvalSubjectSchema,
  ExperimentRowSchema,
  ExperimentScoreSchema,
  ExportableCompletedJobSchema,
  ExportableQueuedJobSchema,
  ExtendedJobsSchema,
  ExtraPermsSchema,
  FlowSchema,
  FlowConversationSchema,
  FlowConversationMessageSchema,
  FlowMetadataSchema,
  FlowModuleSchema,
  FlowModuleValueSchema,
  FlowNoteSchema,
  FlowPreviewSchema,
  FlowStatusSchema,
  FlowStatusModuleSchema,
  FlowValueSchema,
  FlowVersionSchema,
  FolderSchema,
  FolderDefaultPermissionedAsSchema,
  ForkRoleMappingSchema,
  ForloopFlowSchema,
  FreeTierInfoSchema,
  GcpTriggerSchema,
  GcpTriggerDataSchema,
  GenerateOpenapiSpecSchema,
  GetAllTopicSubscriptionSchema,
  GitCredentialStatusSchema,
  GitRepositorySettingsSchema,
  GitSyncObjectTypeSchema,
  GithubRepoEntrySchema,
  GitlabProjectSchema,
  GoogleCalendarEntrySchema,
  GoogleDriveFileSchema,
  GoogleDriveFilesResponseSchema,
  GroupSchema,
  GuestEntrySchema,
  GuestUsageSchema,
  HiddenItemSchema,
  HiddenItemsSummarySchema,
  HttpMethodSchema,
  HttpRequestTypeSchema,
  HttpTriggerSchema,
  HubProjectSlugSchema,
  IdentitySchema,
  InlineScriptArgsSchema,
  InputSchema,
  InputTransformSchema,
  InstanceAIProviderSummarySchema,
  InstanceAISummarySchema,
  InstanceDatatableRoleSchema,
  JavascriptTransformSchema,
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
  MemoryConfigSchema,
  MetricDataPointSchema,
  MetricMetadataSchema,
  ModelPriceOverrideSchema,
  MqttClientVersionSchema,
  MqttQoSSchema,
  MqttSubscribeTopicSchema,
  MqttTriggerSchema,
  MqttV3ConfigSchema,
  MqttV5ConfigSchema,
  NativeServiceNameSchema,
  NativeTriggerSchema,
  NativeTriggerConnectionSchema,
  NativeTriggerDataSchema,
  NativeTriggerWithExternalSchema,
  NatsTriggerSchema,
  NewAmqpTriggerSchema,
  NewEmailTriggerSchema,
  NewEvalCaseSchema,
  NewHttpTriggerSchema,
  NewKafkaTriggerSchema,
  NewMqttTriggerSchema,
  NewNatsTriggerSchema,
  NewPostgresTriggerSchema,
  NewScheduleSchema,
  NewScriptSchema,
  NewSqsTriggerSchema,
  NewWebsocketTriggerSchema,
  NewWorkspaceDependenciesSchema,
  NextCloudEventTypeSchema,
  ObscuredJobSchema,
  OffboardAffectedPathsSchema,
  OffboardPathConflictSchema,
  OffboardPreviewSchema,
  OffboardRequestSchema,
  OffboardResponseSchema,
  OffboardSummarySchema,
  OffboardTokenInfoSchema,
  OpenFlowSchema,
  OpenFlowWPathSchema,
  OpenapiHttpRouteFiltersSchema,
  OpenapiSpecFormatSchema,
  OpenapiV3InfoSchema,
  OperatorSettingsSchema,
  PartitionsInRangeSchema,
  PathFlowSchema,
  PathScriptSchema,
  PipelineRecordingBodySchema,
  PolarsClientKwargsSchema,
  PolicySchema,
  PostgresTriggerSchema,
  PreviewSchema,
  PreviewInlineSchema,
  PrincipalAccessSchema,
  ProjectLogoBodySchema,
  ProtectionRuleKindSchema,
  ProtectionRulesSchema,
  ProtectionRulesetSchema,
  ProviderConfigSchema,
  ProviderTransformSchema,
  PublicationDataSchema,
  PublishAppBodySchema,
  PublishDraftBodySchema,
  PublishFlowBodySchema,
  PublishFlowInnerSchema,
  PublishMigrationBodySchema,
  PublishMigrationsBodySchema,
  PublishRawAppBodySchema,
  PublishResourceBodySchema,
  PublishResourceTypeBodySchema,
  PublishResourcesBodySchema,
  PublishScriptBodySchema,
  PublishTriggerBodySchema,
  PublishTriggersBodySchema,
  PushConfigSchema,
  QueuedJobSchema,
  QuotaInfoSchema,
  RawScriptSchema,
  RawScriptForDependenciesSchema,
  RecentRunHiddenItemSchema,
  RecentRunItemRefsSchema,
  RecentRunStatusSchema,
  RecordingBodySchema,
  RelationsSchema,
  RemoteDeployConnectionSchema,
  RemoteDeployStatusSchema,
  RemoteDeployTargetSchema,
  ResourceTypeSchema,
  ResourceVersionSchema,
  RestartedFromSchema,
  RetrySchema,
  RoleCapabilitiesSchema,
  RoleCapabilitiesPatchSchema,
  RoleOverrideSchema,
  RoleOverridesSchema,
  RoleVisibilitySchema,
  RuleBypasserGroupsSchema,
  RuleBypasserUsersSchema,
  RunnableItemSchema,
  RunnableKindSchema,
  S3ObjectSchema,
  S3PermissionRuleSchema,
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
  SlotSchema,
  SlotListSchema,
  SqsTriggerSchema,
  StaticTransformSchema,
  StopAfterIfSchema,
  StorageFileSchema,
  StorageFolderSchema,
  SubscriptionModeSchema,
  SuccessHandlerConfigSchema,
  TableToTrackSchema,
  TemplateScriptSchema,
  TestAzureConnectionSchema,
  TimeseriesMetricSchema,
  TokenResponseSchema,
  TokenRiskSchema,
  TrashItemSchema,
  TrashItemWithDataSchema,
  TriggerExtraPropertySchema,
  TriggerFilterSchema,
  TriggerHistoryEntrySchema,
  TriggerModeSchema,
  TriggersCountSchema,
  TruncatedTokenSchema,
  UpdateInputSchema,
  UserSchema,
  UserDraftItemKindSchema,
  UserDraftOverlaySchema,
  UserSourceSchema,
  UserUsageSchema,
  VariableExpirationHandlerConfigSchema,
  VolumeSchema,
  WebhookFiltersSchema,
  WebsocketHeartbeatSchema,
  WebsocketTriggerSchema,
  WebsocketTriggerInitialMessageSchema,
  WhileloopFlowSchema,
  WindmillFileMetadataSchema,
  WindmillFilePreviewSchema,
  WindmillLargeFileSchema,
  WorkflowStatusSchema,
  WorkflowTaskSchema,
  WorkspaceSchema,
  WorkspaceComparisonSchema,
  WorkspaceDefaultScriptsSchema,
  WorkspaceDependenciesSchema,
  WorkspaceDeployUISettingsSchema,
  WorkspaceGitSyncSettingsSchema,
  WorkspaceIntegrationsSchema,
  WorkspaceInviteSchema,
  WorkspaceItemDiffSchema,
  WorkspaceOAuthConfigSchema,
  WorkspaceRolesSchema,
  WorkspaceWebhookEventTypeSchema,
} from '../../components/schemas'
import { WModel } from './model'

export const w = new Elysia()
  .model({
    AIConfig: AIConfigSchema,
    AIProvider: AIProviderSchema,
    AIProviderConfig: AIProviderConfigSchema,
    AIProviderModel: AIProviderModelSchema,
    AISessionBackup: AISessionBackupSchema,
    AISessionBackupChat: AISessionBackupChatSchema,
    AISessionBackupCursor: AISessionBackupCursorSchema,
    AISessionBackupImage: AISessionBackupImageSchema,
    AISessionBackupListing: AISessionBackupListingSchema,
    AISessionBackupPush: AISessionBackupPushSchema,
    AITokenUsageBucket: AITokenUsageBucketSchema,
    AITokenUsageEvent: AITokenUsageEventSchema,
    AIWebSearchConfig: AIWebSearchConfigSchema,
    AccessReason: AccessReasonSchema,
    AclChange: AclChangeSchema,
    AclChangeGrant: AclChangeGrantSchema,
    AclChangeRequest: AclChangeRequestSchema,
    AclChangeRevoke: AclChangeRevokeSchema,
    AclChangeSetOwner: AclChangeSetOwnerSchema,
    AclGrant: AclGrantSchema,
    AclGrantScope: AclGrantScopeSchema,
    AclObject: AclObjectSchema,
    AclPlan: AclPlanSchema,
    AclSource: AclSourceSchema,
    AclTarget: AclTargetSchema,
    AclTargetDatabase: AclTargetDatabaseSchema,
    AclTargetSchema: AclTargetSchemaSchema,
    AclTargetTable: AclTargetTableSchema,
    AgentDraft: AgentDraftSchema,
    AiAgent: AiAgentSchema,
    AiDecision: AiDecisionSchema,
    AiTransform: AiTransformSchema,
    AmqpExchange: AmqpExchangeSchema,
    AmqpOptions: AmqpOptionsSchema,
    AmqpTrigger: AmqpTriggerSchema,
    AppDeployed: AppDeployedSchema,
    AppHistory: AppHistorySchema,
    AppWithLastVersion: AppWithLastVersionSchema,
    AssetGraph: AssetGraphSchema,
    AssetKind: AssetKindSchema,
    AssetProgress: AssetProgressSchema,
    AssetSchemaVersion: AssetSchemaVersionSchema,
    AssetUsageAccessType: AssetUsageAccessTypeSchema,
    AssetUsageKind: AssetUsageKindSchema,
    AuditLog: AuditLogSchema,
    AuthenticationMethod: AuthenticationMethodSchema,
    AuthorLevel: AuthorLevelSchema,
    AutoInviteConfig: AutoInviteConfigSchema,
    AutoPullMode: AutoPullModeSchema,
    AutoPullSettings: AutoPullSettingsSchema,
    AutoPullStatus: AutoPullStatusSchema,
    AwsAuthResourceType: AwsAuthResourceTypeSchema,
    AzureArmResource: AzureArmResourceSchema,
    AzureDeleteSubscription: AzureDeleteSubscriptionSchema,
    AzureListSubscriptions: AzureListSubscriptionsSchema,
    AzureListTopics: AzureListTopicsSchema,
    AzureMode: AzureModeSchema,
    AzureTrigger: AzureTriggerSchema,
    AzureTriggerData: AzureTriggerDataSchema,
    BranchAll: BranchAllSchema,
    BranchOne: BranchOneSchema,
    Capture: CaptureSchema,
    CaptureConfig: CaptureConfigSchema,
    CaptureTriggerKind: CaptureTriggerKindSchema,
    CellScore: CellScoreSchema,
    CiTestResult: CiTestResultSchema,
    CompareSummary: CompareSummarySchema,
    CompletedJob: CompletedJobSchema,
    ContextualVariable: ContextualVariableSchema,
    ContractWarning: ContractWarningSchema,
    CreateInput: CreateInputSchema,
    CreateResource: CreateResourceSchema,
    CreateTriggerResponse: CreateTriggerResponseSchema,
    CreateVariable: CreateVariableSchema,
    CreateWorkspaceFork: CreateWorkspaceForkSchema,
    CriticalAlert: CriticalAlertSchema,
    DataMetric: DataMetricSchema,
    DataTableSchema: DataTableSchemaSchema,
    DataTableSettings: DataTableSettingsSchema,
    DataTableTableSchema: DataTableTableSchemaSchema,
    DataTableTables: DataTableTablesSchema,
    DatatableAclInfo: DatatableAclInfoSchema,
    DatatableMigration: DatatableMigrationSchema,
    DatatableMigrationWithStatus: DatatableMigrationWithStatusSchema,
    DatatablePermissions: DatatablePermissionsSchema,
    DatatableRoleCluster: DatatableRoleClusterSchema,
    DatatableRoleTenants: DatatableRoleTenantsSchema,
    DbtAssetProvenance: DbtAssetProvenanceSchema,
    DbtColumnLineage: DbtColumnLineageSchema,
    DbtWarehouseConnection: DbtWarehouseConnectionSchema,
    DbtWarehouses: DbtWarehousesSchema,
    DeleteGcpSubscription: DeleteGcpSubscriptionSchema,
    DeliveryType: DeliveryTypeSchema,
    DependencyDependent: DependencyDependentSchema,
    DependencyMap: DependencyMapSchema,
    DependentsAmount: DependentsAmountSchema,
    DeployEventKind: DeployEventKindSchema,
    DeployEventOrigin: DeployEventOriginSchema,
    DeploymentRequest: DeploymentRequestSchema,
    DeploymentRequestAssignee: DeploymentRequestAssigneeSchema,
    DeploymentRequestComment: DeploymentRequestCommentSchema,
    DeploymentRequestEligibleDeployer: DeploymentRequestEligibleDeployerSchema,
    DraftItemRef: DraftItemRefSchema,
    DucklakeSettings: DucklakeSettingsSchema,
    DynamicInputData: DynamicInputDataSchema,
    EditAmqpTrigger: EditAmqpTriggerSchema,
    EditEmailTrigger: EditEmailTriggerSchema,
    EditErrorHandler: EditErrorHandlerSchema,
    EditErrorHandlerLegacy: EditErrorHandlerLegacySchema,
    EditErrorHandlerNew: EditErrorHandlerNewSchema,
    EditFlow: EditFlowSchema,
    EditHttpTrigger: EditHttpTriggerSchema,
    EditKafkaTrigger: EditKafkaTriggerSchema,
    EditMqttTrigger: EditMqttTriggerSchema,
    EditNatsTrigger: EditNatsTriggerSchema,
    EditPostgresTrigger: EditPostgresTriggerSchema,
    EditResource: EditResourceSchema,
    EditResourceType: EditResourceTypeSchema,
    EditSchedule: EditScheduleSchema,
    EditSqsTrigger: EditSqsTriggerSchema,
    EditSuccessHandler: EditSuccessHandlerSchema,
    EditSuccessHandlerLegacy: EditSuccessHandlerLegacySchema,
    EditSuccessHandlerNew: EditSuccessHandlerNewSchema,
    EditVariable: EditVariableSchema,
    EditVariableExpirationHandler: EditVariableExpirationHandlerSchema,
    EditWebsocketTrigger: EditWebsocketTriggerSchema,
    EditWorkspaceUser: EditWorkspaceUserSchema,
    EffectiveRole: EffectiveRoleSchema,
    EmailTrigger: EmailTriggerSchema,
    EmbedTokenResponse: EmbedTokenResponseSchema,
    ErrorHandlerConfig: ErrorHandlerConfigSchema,
    EvalCase: EvalCaseSchema,
    EvalCaseInput: EvalCaseInputSchema,
    EvalDataset: EvalDatasetSchema,
    EvalExperiment: EvalExperimentSchema,
    EvalSubject: EvalSubjectSchema,
    ExperimentRow: ExperimentRowSchema,
    ExperimentScore: ExperimentScoreSchema,
    ExportableCompletedJob: ExportableCompletedJobSchema,
    ExportableQueuedJob: ExportableQueuedJobSchema,
    ExtendedJobs: ExtendedJobsSchema,
    ExtraPerms: ExtraPermsSchema,
    Flow: FlowSchema,
    FlowConversation: FlowConversationSchema,
    FlowConversationMessage: FlowConversationMessageSchema,
    FlowMetadata: FlowMetadataSchema,
    FlowModule: FlowModuleSchema,
    FlowModuleValue: FlowModuleValueSchema,
    FlowNote: FlowNoteSchema,
    FlowPreview: FlowPreviewSchema,
    FlowStatus: FlowStatusSchema,
    FlowStatusModule: FlowStatusModuleSchema,
    FlowValue: FlowValueSchema,
    FlowVersion: FlowVersionSchema,
    Folder: FolderSchema,
    FolderDefaultPermissionedAs: FolderDefaultPermissionedAsSchema,
    ForkRoleMapping: ForkRoleMappingSchema,
    ForloopFlow: ForloopFlowSchema,
    FreeTierInfo: FreeTierInfoSchema,
    GcpTrigger: GcpTriggerSchema,
    GcpTriggerData: GcpTriggerDataSchema,
    GenerateOpenapiSpec: GenerateOpenapiSpecSchema,
    GetAllTopicSubscription: GetAllTopicSubscriptionSchema,
    GitCredentialStatus: GitCredentialStatusSchema,
    GitRepositorySettings: GitRepositorySettingsSchema,
    GitSyncObjectType: GitSyncObjectTypeSchema,
    GithubRepoEntry: GithubRepoEntrySchema,
    GitlabProject: GitlabProjectSchema,
    GoogleCalendarEntry: GoogleCalendarEntrySchema,
    GoogleDriveFile: GoogleDriveFileSchema,
    GoogleDriveFilesResponse: GoogleDriveFilesResponseSchema,
    Group: GroupSchema,
    GuestEntry: GuestEntrySchema,
    GuestUsage: GuestUsageSchema,
    HiddenItem: HiddenItemSchema,
    HiddenItemsSummary: HiddenItemsSummarySchema,
    HttpMethod: HttpMethodSchema,
    HttpRequestType: HttpRequestTypeSchema,
    HttpTrigger: HttpTriggerSchema,
    HubProjectSlug: HubProjectSlugSchema,
    Identity: IdentitySchema,
    InlineScriptArgs: InlineScriptArgsSchema,
    Input: InputSchema,
    InputTransform: InputTransformSchema,
    InstanceAIProviderSummary: InstanceAIProviderSummarySchema,
    InstanceAISummary: InstanceAISummarySchema,
    InstanceDatatableRole: InstanceDatatableRoleSchema,
    JavascriptTransform: JavascriptTransformSchema,
    Job: JobSchema,
    JobTriggerKind: JobTriggerKindSchema,
    KafkaTrigger: KafkaTriggerSchema,
    Language: LanguageSchema,
    LargeFileStorage: LargeFileStorageSchema,
    ListableApp: ListableAppSchema,
    ListableRawApp: ListableRawAppSchema,
    ListableResource: ListableResourceSchema,
    ListableScript: ListableScriptSchema,
    ListableVariable: ListableVariableSchema,
    MaterializedPartition: MaterializedPartitionSchema,
    MemoryConfig: MemoryConfigSchema,
    MetricDataPoint: MetricDataPointSchema,
    MetricMetadata: MetricMetadataSchema,
    ModelPriceOverride: ModelPriceOverrideSchema,
    MqttClientVersion: MqttClientVersionSchema,
    MqttQoS: MqttQoSSchema,
    MqttSubscribeTopic: MqttSubscribeTopicSchema,
    MqttTrigger: MqttTriggerSchema,
    MqttV3Config: MqttV3ConfigSchema,
    MqttV5Config: MqttV5ConfigSchema,
    NativeServiceName: NativeServiceNameSchema,
    NativeTrigger: NativeTriggerSchema,
    NativeTriggerConnection: NativeTriggerConnectionSchema,
    NativeTriggerData: NativeTriggerDataSchema,
    NativeTriggerWithExternal: NativeTriggerWithExternalSchema,
    NatsTrigger: NatsTriggerSchema,
    NewAmqpTrigger: NewAmqpTriggerSchema,
    NewEmailTrigger: NewEmailTriggerSchema,
    NewEvalCase: NewEvalCaseSchema,
    NewHttpTrigger: NewHttpTriggerSchema,
    NewKafkaTrigger: NewKafkaTriggerSchema,
    NewMqttTrigger: NewMqttTriggerSchema,
    NewNatsTrigger: NewNatsTriggerSchema,
    NewPostgresTrigger: NewPostgresTriggerSchema,
    NewSchedule: NewScheduleSchema,
    NewScript: NewScriptSchema,
    NewSqsTrigger: NewSqsTriggerSchema,
    NewWebsocketTrigger: NewWebsocketTriggerSchema,
    NewWorkspaceDependencies: NewWorkspaceDependenciesSchema,
    NextCloudEventType: NextCloudEventTypeSchema,
    ObscuredJob: ObscuredJobSchema,
    OffboardAffectedPaths: OffboardAffectedPathsSchema,
    OffboardPathConflict: OffboardPathConflictSchema,
    OffboardPreview: OffboardPreviewSchema,
    OffboardRequest: OffboardRequestSchema,
    OffboardResponse: OffboardResponseSchema,
    OffboardSummary: OffboardSummarySchema,
    OffboardTokenInfo: OffboardTokenInfoSchema,
    OpenFlow: OpenFlowSchema,
    OpenFlowWPath: OpenFlowWPathSchema,
    OpenapiHttpRouteFilters: OpenapiHttpRouteFiltersSchema,
    OpenapiSpecFormat: OpenapiSpecFormatSchema,
    OpenapiV3Info: OpenapiV3InfoSchema,
    OperatorSettings: OperatorSettingsSchema,
    PartitionsInRange: PartitionsInRangeSchema,
    PathFlow: PathFlowSchema,
    PathScript: PathScriptSchema,
    PipelineRecordingBody: PipelineRecordingBodySchema,
    PolarsClientKwargs: PolarsClientKwargsSchema,
    Policy: PolicySchema,
    PostgresTrigger: PostgresTriggerSchema,
    Preview: PreviewSchema,
    PreviewInline: PreviewInlineSchema,
    PrincipalAccess: PrincipalAccessSchema,
    ProjectLogoBody: ProjectLogoBodySchema,
    ProtectionRuleKind: ProtectionRuleKindSchema,
    ProtectionRules: ProtectionRulesSchema,
    ProtectionRuleset: ProtectionRulesetSchema,
    ProviderConfig: ProviderConfigSchema,
    ProviderTransform: ProviderTransformSchema,
    PublicationData: PublicationDataSchema,
    PublishAppBody: PublishAppBodySchema,
    PublishDraftBody: PublishDraftBodySchema,
    PublishFlowBody: PublishFlowBodySchema,
    PublishFlowInner: PublishFlowInnerSchema,
    PublishMigrationBody: PublishMigrationBodySchema,
    PublishMigrationsBody: PublishMigrationsBodySchema,
    PublishRawAppBody: PublishRawAppBodySchema,
    PublishResourceBody: PublishResourceBodySchema,
    PublishResourceTypeBody: PublishResourceTypeBodySchema,
    PublishResourcesBody: PublishResourcesBodySchema,
    PublishScriptBody: PublishScriptBodySchema,
    PublishTriggerBody: PublishTriggerBodySchema,
    PublishTriggersBody: PublishTriggersBodySchema,
    PushConfig: PushConfigSchema,
    QueuedJob: QueuedJobSchema,
    QuotaInfo: QuotaInfoSchema,
    RawScript: RawScriptSchema,
    RawScriptForDependencies: RawScriptForDependenciesSchema,
    RecentRunHiddenItem: RecentRunHiddenItemSchema,
    RecentRunItemRefs: RecentRunItemRefsSchema,
    RecentRunStatus: RecentRunStatusSchema,
    RecordingBody: RecordingBodySchema,
    Relations: RelationsSchema,
    RemoteDeployConnection: RemoteDeployConnectionSchema,
    RemoteDeployStatus: RemoteDeployStatusSchema,
    RemoteDeployTarget: RemoteDeployTargetSchema,
    ResourceType: ResourceTypeSchema,
    ResourceVersion: ResourceVersionSchema,
    RestartedFrom: RestartedFromSchema,
    Retry: RetrySchema,
    RoleCapabilities: RoleCapabilitiesSchema,
    RoleCapabilitiesPatch: RoleCapabilitiesPatchSchema,
    RoleOverride: RoleOverrideSchema,
    RoleOverrides: RoleOverridesSchema,
    RoleVisibility: RoleVisibilitySchema,
    RuleBypasserGroups: RuleBypasserGroupsSchema,
    RuleBypasserUsers: RuleBypasserUsersSchema,
    RunnableItem: RunnableItemSchema,
    RunnableKind: RunnableKindSchema,
    S3Object: S3ObjectSchema,
    S3PermissionRule: S3PermissionRuleSchema,
    S3Resource: S3ResourceSchema,
    SaveEvalCase: SaveEvalCaseSchema,
    ScalarMetric: ScalarMetricSchema,
    Schedule: ScheduleSchema,
    ScheduleWJobs: ScheduleWJobsSchema,
    Scorer: ScorerSchema,
    ScorerMean: ScorerMeanSchema,
    Script: ScriptSchema,
    ScriptArgs: ScriptArgsSchema,
    ScriptHistory: ScriptHistorySchema,
    ScriptLang: ScriptLangSchema,
    ScriptModule: ScriptModuleSchema,
    SharedAiArtifactInfo: SharedAiArtifactInfoSchema,
    SharedAiSessionInfo: SharedAiSessionInfoSchema,
    SharedDriveEntry: SharedDriveEntrySchema,
    SlackAgentChannel: SlackAgentChannelSchema,
    Slot: SlotSchema,
    SlotList: SlotListSchema,
    SqsTrigger: SqsTriggerSchema,
    StaticTransform: StaticTransformSchema,
    StopAfterIf: StopAfterIfSchema,
    StorageFile: StorageFileSchema,
    StorageFolder: StorageFolderSchema,
    SubscriptionMode: SubscriptionModeSchema,
    SuccessHandlerConfig: SuccessHandlerConfigSchema,
    TableToTrack: TableToTrackSchema,
    TemplateScript: TemplateScriptSchema,
    TestAzureConnection: TestAzureConnectionSchema,
    TimeseriesMetric: TimeseriesMetricSchema,
    TokenResponse: TokenResponseSchema,
    TokenRisk: TokenRiskSchema,
    TrashItem: TrashItemSchema,
    TrashItemWithData: TrashItemWithDataSchema,
    TriggerExtraProperty: TriggerExtraPropertySchema,
    TriggerFilter: TriggerFilterSchema,
    TriggerHistoryEntry: TriggerHistoryEntrySchema,
    TriggerMode: TriggerModeSchema,
    TriggersCount: TriggersCountSchema,
    TruncatedToken: TruncatedTokenSchema,
    UpdateInput: UpdateInputSchema,
    User: UserSchema,
    UserDraftItemKind: UserDraftItemKindSchema,
    UserDraftOverlay: UserDraftOverlaySchema,
    UserSource: UserSourceSchema,
    UserUsage: UserUsageSchema,
    VariableExpirationHandlerConfig: VariableExpirationHandlerConfigSchema,
    Volume: VolumeSchema,
    WebhookFilters: WebhookFiltersSchema,
    WebsocketHeartbeat: WebsocketHeartbeatSchema,
    WebsocketTrigger: WebsocketTriggerSchema,
    WebsocketTriggerInitialMessage: WebsocketTriggerInitialMessageSchema,
    WhileloopFlow: WhileloopFlowSchema,
    WindmillFileMetadata: WindmillFileMetadataSchema,
    WindmillFilePreview: WindmillFilePreviewSchema,
    WindmillLargeFile: WindmillLargeFileSchema,
    WorkflowStatus: WorkflowStatusSchema,
    WorkflowTask: WorkflowTaskSchema,
    Workspace: WorkspaceSchema,
    WorkspaceComparison: WorkspaceComparisonSchema,
    WorkspaceDefaultScripts: WorkspaceDefaultScriptsSchema,
    WorkspaceDependencies: WorkspaceDependenciesSchema,
    WorkspaceDeployUISettings: WorkspaceDeployUISettingsSchema,
    WorkspaceGitSyncSettings: WorkspaceGitSyncSettingsSchema,
    WorkspaceIntegrations: WorkspaceIntegrationsSchema,
    WorkspaceInvite: WorkspaceInviteSchema,
    WorkspaceItemDiff: WorkspaceItemDiffSchema,
    WorkspaceOAuthConfig: WorkspaceOAuthConfigSchema,
    WorkspaceRoles: WorkspaceRolesSchema,
    WorkspaceWebhookEventType: WorkspaceWebhookEventTypeSchema,
  })
  .get('/w/:workspace/audit/get/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getAuditLogParams,
    response: { 200: 'AuditLog' },
    detail: {
      tags: ['audit'],
      summary: 'get audit log (requires admin privilege)',
      operationId: 'getAuditLog',
    },
  })
  .get('/w/:workspace/audit/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listAuditLogsParams,
    query: WModel.listAuditLogsQuery,
    response: { 200: WModel.listAuditLogsResponse200 },
    detail: {
      tags: ['audit'],
      summary: 'list audit logs (requires admin privilege)',
      operationId: 'listAuditLogs',
    },
  })
  .get('/w/:workspace/trash/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listTrashParams,
    query: WModel.listTrashQuery,
    response: { 200: WModel.listTrashResponse200 },
    detail: {
      tags: ['trash'],
      summary: 'list the workspace trashbin (requires admin privilege)',
      operationId: 'listTrash',
    },
  })
  .get('/w/:workspace/trash/get/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getTrashItemParams,
    response: { 200: 'TrashItemWithData' },
    detail: {
      tags: ['trash'],
      summary: 'get a trashed item with the data it was deleted with (requires admin privilege)',
      operationId: 'getTrashItem',
    },
  })
  .post('/w/:workspace/trash/restore/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.restoreTrashItemParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['trash'],
      summary: 'restore a trashed item to its path (requires admin privilege)',
      operationId: 'restoreTrashItem',
    },
  })
  .delete('/w/:workspace/trash/delete/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.permanentlyDeleteTrashItemParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['trash'],
      summary: 'permanently delete a trashed item (requires admin privilege)',
      operationId: 'permanentlyDeleteTrashItem',
    },
  })
  .post('/w/:workspace/trash/empty', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.emptyTrashParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['trash'],
      summary: 'permanently delete every item in the workspace trashbin (requires admin privilege)',
      operationId: 'emptyTrash',
    },
  })
  .get('/w/:workspace/users/get/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getUserParams,
    response: { 200: 'User' },
    detail: {
      tags: ['user', 'admin'],
      summary: 'get user (require admin privilege)',
      operationId: 'getUser',
    },
  })
  .post('/w/:workspace/users/update/:username', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.updateUserParams,
    body: 'EditWorkspaceUser',
    response: { 200: t.Void() },
    detail: {
      tags: ['user', 'admin'],
      summary: 'update user (require admin privilege)',
      operationId: 'updateUser',
    },
  })
  .get('/w/:workspace/users/is_owner/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.isOwnerOfPathParams,
    response: { 200: WModel.isOwnerOfPathResponse200 },
    detail: { tags: ['user'], summary: 'is owner of path', operationId: 'isOwnerOfPath' },
  })
  .delete('/w/:workspace/users/delete/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteUserParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['user', 'admin'],
      summary:
        'delete user (require admin privilege, except for the creator of a fork removing a non-admin member of the fork)',
      operationId: 'deleteUser',
    },
  })
  .get('/w/:workspace/users/offboard_preview/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.offboardPreviewParams,
    response: { 200: 'OffboardPreview' },
    detail: {
      tags: ['user', 'admin'],
      summary: 'preview offboarding for a workspace user (require admin privilege)',
      operationId: 'offboardPreview',
    },
  })
  .post('/w/:workspace/users/offboard/:username', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.offboardWorkspaceUserParams,
    body: 'OffboardRequest',
    response: { 200: 'OffboardResponse' },
    detail: {
      tags: ['user', 'admin'],
      summary: 'offboard a workspace user (reassign objects, optionally delete user)',
      operationId: 'offboardWorkspaceUser',
    },
  })
  .post('/w/:workspace/users/convert_to_group/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.convertUserToGroupParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['user', 'admin'],
      summary: 'convert manual user to group user (require admin privilege)',
      operationId: 'convertUserToGroup',
    },
  })
  .get('/w/:workspace/workspaces/get_as_superadmin', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getWorkspaceAsSuperAdminParams,
    response: { 200: 'Workspace' },
    detail: {
      tags: ['workspace'],
      summary: 'get workspace as super admin (require to be super admin)',
      operationId: 'getWorkspaceAsSuperAdmin',
    },
  })
  .post('/w/:workspace/workspaces/create_workspace_fork_branch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createWorkspaceForkGitBranchParams,
    body: 'CreateWorkspaceFork',
    response: { 201: WModel.createWorkspaceForkGitBranchResponse201 },
    detail: {
      tags: ['workspace'],
      summary: 'create forked workspace branch with git sync',
      operationId: 'createWorkspaceForkGitBranch',
    },
  })
  .post('/w/:workspace/workspaces/create_fork', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createWorkspaceForkParams,
    query: WModel.createWorkspaceForkQuery,
    body: 'CreateWorkspaceFork',
    response: { 201: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'create forked workspace',
      operationId: 'createWorkspaceFork',
    },
  })
  .get('/w/:workspace/workspaces/fork_creation_status/:creation_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getForkCreationStatusParams,
    response: { 200: WModel.getForkCreationStatusResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'get the status of a fork created in the background',
      operationId: 'getForkCreationStatus',
    },
  })
  .post('/w/:workspace/workspaces/attach_dev_workspace', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.attachDevWorkspaceParams,
    body: WModel.attachDevWorkspaceBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'attach an existing workspace as the dev workspace of this (prod) workspace',
      operationId: 'attachDevWorkspace',
    },
  })
  .post('/w/:workspace/workspaces/detach_dev_workspace', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.detachDevWorkspaceParams,
    body: WModel.detachDevWorkspaceBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'detach the dev workspace from this (prod) workspace',
      operationId: 'detachDevWorkspace',
    },
  })
  .get('/w/:workspace/workspaces/get_dev_workspace', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getDevWorkspaceParams,
    response: { 200: WModel.getDevWorkspaceResponse200 },
    detail: {
      tags: ['workspace'],
      summary: "this workspace's active canonical dev workspace, if any",
      operationId: 'getDevWorkspace',
    },
  })
  .get('/w/:workspace/users/whoami', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.whoamiParams,
    response: { 200: 'User' },
    detail: { tags: ['user'], summary: 'whoami', operationId: 'whoami' },
  })
  .post('/w/:workspace/github_app/token', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.getGithubAppTokenParams,
    body: WModel.getGithubAppTokenBody,
    response: { 200: WModel.getGithubAppTokenResponse200 },
    detail: {
      tags: ['workspace'],
      summary:
        'get the git credential for a git-sync job (GitHub App token, or the credential stored for the repository)',
      operationId: 'getGithubAppToken',
    },
  })
  .get('/w/:workspace/github_app/repo_archive/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getGithubAppRepoArchiveParams,
    query: WModel.getGithubAppRepoArchiveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'download a gzipped tarball of a GitHub App repository',
      operationId: 'getGithubAppRepoArchive',
    },
  })
  .post('/w/:workspace/github_app/install_from_workspace', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.installFromWorkspaceParams,
    body: WModel.installFromWorkspaceBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Git Sync'],
      summary: 'Install a GitHub installation from another workspace',
      operationId: 'installFromWorkspace',
    },
  })
  .delete('/w/:workspace/github_app/installation/:installation_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteFromWorkspaceParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Git Sync'],
      summary: 'Delete a GitHub installation from a workspace',
      description:
        'Removes a GitHub installation from the specified workspace. Requires admin privileges.',
      operationId: 'deleteFromWorkspace',
    },
  })
  .get('/w/:workspace/github_app/export/:installationId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.exportInstallationParams,
    response: { 200: WModel.exportInstallationResponse200 },
    detail: {
      tags: ['Git Sync'],
      summary: 'Export GitHub installation JWT token',
      description: 'Exports the JWT token for a specific GitHub installation in the workspace',
      operationId: 'exportInstallation',
    },
  })
  .post('/w/:workspace/github_app/import', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.importInstallationParams,
    body: WModel.importInstallationBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Git Sync'],
      summary: 'Import GitHub installation from JWT token',
      description: 'Imports a GitHub installation from a JWT token exported from another instance',
      operationId: 'importInstallation',
    },
  })
  .post('/w/:workspace/git_sync/gitlab/projects', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.listGitlabProjectsParams,
    body: WModel.listGitlabProjectsBody,
    response: { 200: WModel.listGitlabProjectsResponse200 },
    detail: {
      tags: ['Git Sync'],
      summary: 'List the GitLab projects a token can sync',
      description:
        'Lists the projects the supplied GitLab token can push to, so a git repository resource can be filled in without hand-writing a project path. The token is used for this call only and is never stored. Requires workspace admin.',
      operationId: 'listGitlabProjects',
    },
  })
  .get('/w/:workspace/git_sync/credential/origin', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getCredentialOriginParams,
    query: WModel.getCredentialOriginQuery,
    response: { 200: WModel.getCredentialOriginResponse200 },
    detail: {
      tags: ['Git Sync'],
      summary: "Where a repository's credential comes from",
      description:
        "Whether Windmill holds this repository's access token, and which host it talks to. `held` means this workspace stores it, `borrowed` means an ancestor does and it is not this workspace's to replace. Both absent means the repository authenticates with whatever its URL carries. Returns no secret. Requires workspace admin.",
      operationId: 'getCredentialOrigin',
    },
  })
  .post('/w/:workspace/git_sync/credential', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.setGitCredentialParams,
    body: WModel.setGitCredentialBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Git Sync'],
      summary: 'Store the credential for a git repository',
      description:
        'Stores the access token a git repository authenticates with, so it does not have to be written into the repository URL or a workspace variable. The token is write-only: it is served only to a git-sync job that presents its own job token, and a fork of this workspace reads this copy instead of holding one of its own. Requires workspace admin.',
      operationId: 'setGitCredential',
    },
  })
  .post('/w/:workspace/github_app/ghes_installation_callback', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.ghesInstallationCallbackParams,
    body: WModel.ghesInstallationCallbackBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Git Sync'],
      summary: 'GHES installation callback',
      description: 'Register a self-managed GitHub App installation from GitHub Enterprise Server',
      operationId: 'ghesInstallationCallback',
    },
  })
  .post('/w/:workspace/workspaces/invite_user', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.inviteUserParams,
    body: WModel.inviteUserBody,
    response: { 200: t.Void() },
    detail: { tags: ['workspace'], summary: 'invite user to workspace', operationId: 'inviteUser' },
  })
  .post('/w/:workspace/workspaces/add_user', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.addUserParams,
    body: WModel.addUserBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace'],
      summary:
        'add user to workspace (require admin privilege, except for the creator of a fork adding a developer/admin of its parent workspace as a developer of the fork)',
      operationId: 'addUser',
    },
  })
  .post('/w/:workspace/workspaces/create_service_account', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createServiceAccountParams,
    body: WModel.createServiceAccountBody,
    response: { 201: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'create a service account',
      operationId: 'createServiceAccount',
    },
  })
  .post('/w/:workspace/users/impersonate_service_account', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.impersonateServiceAccountParams,
    body: WModel.impersonateServiceAccountBody,
    response: { 201: t.Void() },
    detail: {
      tags: ['user'],
      summary: 'impersonate a service account',
      operationId: 'impersonateServiceAccount',
    },
  })
  .post('/w/:workspace/users/exit_impersonation', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.exitImpersonationParams,
    body: WModel.exitImpersonationBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['user'],
      summary: 'exit service account impersonation',
      operationId: 'exitImpersonation',
    },
  })
  .post('/w/:workspace/workspaces/delete_invite', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteInviteParams,
    body: WModel.deleteInviteBody,
    response: { 200: t.Void() },
    detail: { tags: ['workspace'], summary: 'delete user invite', operationId: 'delete invite' },
  })
  .post('/w/:workspace/workspaces/archive', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.archiveWorkspaceParams,
    response: { 200: t.Void() },
    detail: { tags: ['workspace'], summary: 'archive workspace', operationId: 'archiveWorkspace' },
  })
  .post('/w/:workspace/workspaces/leave', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.leaveWorkspaceParams,
    response: { 200: t.Void() },
    detail: { tags: ['workspace'], summary: 'leave workspace', operationId: 'leaveWorkspace' },
  })
  .get('/w/:workspace/workspaces/get_workspace_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getWorkspaceNameParams,
    response: { 200: t.Void() },
    detail: { tags: ['workspace'], summary: 'get workspace name', operationId: 'getWorkspaceName' },
  })
  .post('/w/:workspace/workspaces/change_workspace_name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.changeWorkspaceNameParams,
    body: WModel.changeWorkspaceNameBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'change workspace name',
      operationId: 'changeWorkspaceName',
    },
  })
  .post('/w/:workspace/workspaces/change_workspace_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.changeWorkspaceIdParams,
    body: WModel.changeWorkspaceIdBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'change workspace id',
      operationId: 'changeWorkspaceId',
    },
  })
  .post('/w/:workspace/workspaces/change_workspace_color', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.changeWorkspaceColorParams,
    body: WModel.changeWorkspaceColorBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'change workspace id',
      operationId: 'changeWorkspaceColor',
    },
  })
  .get('/w/:workspace/users/whois/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.whoisParams,
    response: { 200: 'User' },
    detail: { tags: ['user'], summary: 'whois', operationId: 'whois' },
  })
  .post('/w/:workspace/workspaces/operator_settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.updateOperatorSettingsParams,
    body: 'OperatorSettings',
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'Update operator settings for a workspace',
      description:
        'Updates the operator settings for a specific workspace. Requires workspace admin privileges.',
      operationId: 'updateOperatorSettings',
    },
  })
  .get('/w/:workspace/workspaces/roles', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listWorkspaceRolesParams,
    response: { 200: 'WorkspaceRoles' },
    detail: {
      tags: ['workspace'],
      summary: "List the workspace's roles",
      description:
        "The roles members of this workspace can hold, as they apply here (instance definition with the workspace's override applied, then workspace-only roles), the stored overrides, and the caller's own role and capabilities.",
      operationId: 'listWorkspaceRoles',
    },
  })
  .post('/w/:workspace/workspaces/role_overrides', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.updateWorkspaceRoleOverridesParams,
    body: 'RoleOverrides',
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: "Replace the workspace's role overrides",
      description:
        "Replaces the workspace's overrides of instance roles, and its workspace-only roles (EE). Refuses removing a workspace-only role still held or referenced, and a change exceeding an offline license's seat cap. Requires workspace admin privileges.",
      operationId: 'updateWorkspaceRoleOverrides',
    },
  })
  .get('/w/:workspace/workspaces/compare/:target_workspace_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.compareWorkspacesParams,
    response: { 200: 'WorkspaceComparison' },
    detail: {
      tags: ['workspace'],
      summary: 'Compare two workspaces',
      description:
        'Compares the current workspace with a target workspace to find differences in scripts, flows, apps, resources, and variables. Returns information about items that are ahead, behind, or in conflict.',
      operationId: 'compareWorkspaces',
    },
  })
  .post('/w/:workspace/workspaces/seed_full_diff/:target_workspace_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.seedFullDiffScanParams,
    response: { 200: WModel.seedFullDiffScanResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'Seed the diff candidate set against an arbitrary workspace',
      description:
        'Enumerates every item of both workspaces as an undecided diff candidate so `compareWorkspaces` can compare a pair the fork lineage does not track. Requires being an admin of both workspaces, and is rejected for a pair already linked by the lineage (whose diff is tallied continuously). The comparison itself is what compares the candidates, and is the expensive step.',
      operationId: 'seedFullDiffScan',
    },
  })
  .post('/w/:workspace/workspaces/reset_diff_tally/:fork_workspace_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.resetDiffTallyParams,
    response: { 200: WModel.resetDiffTallyResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'Resets the ahead and behind deployement counter after a deployement',
      description: 'This endpoint should be called after a fork deployement',
      operationId: 'resetDiffTally',
    },
  })
  .get('/w/:workspace/workspaces/list_pending_invites', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listPendingInvitesParams,
    response: { 200: WModel.listPendingInvitesResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'list pending invites for a workspace',
      operationId: 'listPendingInvites',
    },
  })
  .get('/w/:workspace/workspaces/get_public_settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getPublicSettingsParams,
    response: { 200: WModel.getPublicSettingsResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'get public settings',
      description:
        'Returns the subset of workspace settings safe to expose to any workspace member. The full settings struct is admin-only via `getSettings`.',
      operationId: 'getPublicSettings',
    },
  })
  .get('/w/:workspace/workspaces/get_settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getSettingsParams,
    response: { 200: WModel.getSettingsResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'get settings (admin only)',
      description:
        'Returns the full workspace settings including admin-managed integration credentials. Admin-only — non-admin callers should use `getPublicSettings`.',
      operationId: 'getSettings',
    },
  })
  .get('/w/:workspace/workspaces/get_deploy_to', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getDeployToParams,
    response: { 200: WModel.getDeployToResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'get the workspace this one deploys into (its fork parent)',
      operationId: 'getDeployTo',
    },
  })
  .get('/w/:workspace/remote_deploy/target', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getRemoteDeployTargetParams,
    response: { 200: 'RemoteDeployStatus' },
    detail: {
      tags: ['workspace'],
      summary:
        "get the workspace's deploy target on another instance, and the caller's connection to it",
      description:
        "Once connected, deploy calls aimed at the target go through\n`/w/{workspace}/remote_deploy/proxy/{proxy_key}/{route}`, which forwards any method to\n`{base_url}/api/w/{target workspace}/{route}` with the caller's stored token.\n",
      operationId: 'getRemoteDeployTarget',
    },
  })
  .post('/w/:workspace/remote_deploy/target', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.setRemoteDeployTargetParams,
    body: WModel.setRemoteDeployTargetBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: "set or clear the workspace's deploy target on another instance",
      description: 'Changing the target drops every token stored for the previous one.',
      operationId: 'setRemoteDeployTarget',
    },
  })
  .post('/w/:workspace/remote_deploy/connect', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.connectRemoteDeployParams,
    body: WModel.connectRemoteDeployBody,
    response: { 200: 'RemoteDeployConnection' },
    detail: {
      tags: ['workspace'],
      summary: "store the caller's own token for the remote deploy target",
      description:
        "The token is checked against the target's whoami before it is stored. `target` names the\ntarget the token was obtained for, and the request is refused if the workspace now points\nelsewhere, so a token is never sent to an instance it was not meant for.\n",
      operationId: 'connectRemoteDeploy',
    },
  })
  .post('/w/:workspace/remote_deploy/disconnect', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.disconnectRemoteDeployParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: "forget the caller's token for the remote deploy target",
      operationId: 'disconnectRemoteDeploy',
    },
  })
  .get('/w/:workspace/workspaces/is_premium', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getIsPremiumParams,
    response: { 200: WModel.getIsPremiumResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'get if workspace is premium',
      operationId: 'getIsPremium',
    },
  })
  .get('/w/:workspace/workspaces/billable_seats', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getBillableSeatsParams,
    response: { 200: WModel.getBillableSeatsResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'get the billable seats of the workspace the plan is billed on',
      operationId: 'getBillableSeats',
    },
  })
  .get('/w/:workspace/workspaces/premium_info', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getPremiumInfoParams,
    query: WModel.getPremiumInfoQuery,
    response: { 200: WModel.getPremiumInfoResponse200 },
    detail: { tags: ['workspace'], summary: 'get premium info', operationId: 'getPremiumInfo' },
  })
  .get('/w/:workspace/workspaces/threshold_alert', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getThresholdAlertParams,
    response: { 200: WModel.getThresholdAlertResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'get threshold alert info',
      operationId: 'getThresholdAlert',
    },
  })
  .post('/w/:workspace/workspaces/threshold_alert', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.setThresholdAlertParams,
    body: WModel.setThresholdAlertBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'set threshold alert info',
      operationId: 'setThresholdAlert',
    },
  })
  .post('/w/:workspace/workspaces/rebuild_dependency_map', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.rebuildDependencyMapParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'rebuild dependency map',
      operationId: 'rebuildDependencyMap',
    },
  })
  .get('/w/:workspace/workspaces/get_dependents/:imported_path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getDependentsParams,
    response: { 200: WModel.getDependentsResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'get dependents of an imported path',
      operationId: 'getDependents',
    },
  })
  .get('/w/:workspace/workspaces/get_imports/:importer_path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getImportsParams,
    response: { 200: WModel.getImportsResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'get script imports for an importer path',
      operationId: 'getImports',
    },
  })
  .post('/w/:workspace/workspaces/get_dependents_amounts', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.getDependentsAmountsParams,
    body: WModel.getDependentsAmountsBody,
    response: { 200: WModel.getDependentsAmountsResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'get dependents amounts for multiple imported paths',
      operationId: 'getDependentsAmounts',
    },
  })
  .get('/w/:workspace/workspaces/get_dependency_map', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getDependencyMapParams,
    response: { 200: WModel.getDependencyMapResponse200 },
    detail: { tags: ['workspace'], summary: 'get dependency map', operationId: 'getDependencyMap' },
  })
  .post('/w/:workspace/workspaces/edit_slack_command', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.editSlackCommandParams,
    body: WModel.editSlackCommandBody,
    response: { 200: t.Void() },
    detail: { tags: ['workspace'], summary: 'edit slack command', operationId: 'editSlackCommand' },
  })
  .get('/w/:workspace/workspaces/slack_oauth_config', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getWorkspaceSlackOauthConfigParams,
    response: { 200: WModel.getWorkspaceSlackOauthConfigResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'get workspace slack oauth config',
      operationId: 'getWorkspaceSlackOauthConfig',
    },
  })
  .post('/w/:workspace/workspaces/slack_oauth_config', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.setWorkspaceSlackOauthConfigParams,
    body: WModel.setWorkspaceSlackOauthConfigBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'set workspace slack oauth config',
      operationId: 'setWorkspaceSlackOauthConfig',
    },
  })
  .delete('/w/:workspace/workspaces/slack_oauth_config', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteWorkspaceSlackOauthConfigParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'delete workspace slack oauth config',
      operationId: 'deleteWorkspaceSlackOauthConfig',
    },
  })
  .post('/w/:workspace/workspaces/slack_signing_secret', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.setWorkspaceSlackSigningSecretParams,
    body: WModel.setWorkspaceSlackSigningSecretBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: "set the signing secret of the workspace's own slack app",
      operationId: 'setWorkspaceSlackSigningSecret',
    },
  })
  .post('/w/:workspace/workspaces/edit_teams_command', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.editTeamsCommandParams,
    body: WModel.editTeamsCommandBody,
    response: { 200: t.Void() },
    detail: { tags: ['workspace'], summary: 'edit teams command', operationId: 'editTeamsCommand' },
  })
  .get('/w/:workspace/workspaces/available_teams_ids', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listAvailableTeamsIdsParams,
    query: WModel.listAvailableTeamsIdsQuery,
    response: { 200: WModel.listAvailableTeamsIdsResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'list available teams ids',
      operationId: 'listAvailableTeamsIds',
    },
  })
  .get('/w/:workspace/workspaces/available_teams_channels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listAvailableTeamsChannelsParams,
    query: WModel.listAvailableTeamsChannelsQuery,
    response: { 200: WModel.listAvailableTeamsChannelsResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'list available channels for a specific team',
      operationId: 'listAvailableTeamsChannels',
    },
  })
  .post('/w/:workspace/workspaces/connect_teams', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.connectTeamsParams,
    body: WModel.connectTeamsBody,
    response: { 200: t.Void() },
    detail: { tags: ['workspace'], summary: 'connect teams', operationId: 'connectTeams' },
  })
  .post('/w/:workspace/workspaces/connect_slack', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.connectSlackParams,
    body: WModel.connectSlackBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'connect slack (non-interactive; pre-minted bot token)',
      operationId: 'connectSlack',
    },
  })
  .post('/w/:workspace/workspaces/run_slack_message_test_job', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.runSlackMessageTestJobParams,
    body: WModel.runSlackMessageTestJobBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'run a job that sends a message to Slack',
      operationId: 'runSlackMessageTestJob',
    },
  })
  .post('/w/:workspace/workspaces/run_teams_message_test_job', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.runTeamsMessageTestJobParams,
    body: WModel.runTeamsMessageTestJobBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'run a job that sends a message to Teams',
      operationId: 'runTeamsMessageTestJob',
    },
  })
  .post('/w/:workspace/workspaces/edit_auto_invite', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.editAutoInviteParams,
    body: WModel.editAutoInviteBody,
    response: { 200: t.Void() },
    detail: { tags: ['workspace'], summary: 'edit auto invite', operationId: 'editAutoInvite' },
  })
  .post('/w/:workspace/workspaces/edit_instance_groups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.editInstanceGroupsParams,
    body: WModel.editInstanceGroupsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'edit instance groups',
      operationId: 'editInstanceGroups',
    },
  })
  .post('/w/:workspace/workspaces/edit_webhook', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.editWebhookParams,
    body: WModel.editWebhookBody,
    response: { 200: t.Void() },
    detail: { tags: ['workspace'], summary: 'edit webhook', operationId: 'editWebhook' },
  })
  .post('/w/:workspace/workspaces/edit_copilot_config', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.editCopilotConfigParams,
    body: 'AIConfig',
    response: { 200: WModel.editCopilotConfigResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'edit copilot config',
      operationId: 'editCopilotConfig',
    },
  })
  .get('/w/:workspace/workspaces/settings_document', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getWorkspaceSettingsDocumentParams,
    query: WModel.getWorkspaceSettingsDocumentQuery,
    response: { 200: WModel.getWorkspaceSettingsDocumentResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'get the workspace settings document',
      description:
        "The workspace's settings in the layout of the settings.yaml that `wmill sync` writes. Admin only.",
      operationId: 'getWorkspaceSettingsDocument',
    },
  })
  .post('/w/:workspace/workspaces/settings_document', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.applyWorkspaceSettingsDocumentParams,
    body: WModel.applyWorkspaceSettingsDocumentBody,
    response: { 200: WModel.applyWorkspaceSettingsDocumentResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'apply a workspace settings document',
      description:
        'Applies a settings document, each setting through the endpoint that owns it. Admin only.',
      operationId: 'applyWorkspaceSettingsDocument',
    },
  })
  .get('/w/:workspace/workspaces/get_copilot_settings_state', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getCopilotSettingsStateParams,
    response: { 200: WModel.getCopilotSettingsStateResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'get copilot settings state',
      operationId: 'getCopilotSettingsState',
    },
  })
  .get('/w/:workspace/workspaces/get_copilot_info', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getCopilotInfoParams,
    response: { 200: 'AIConfig' },
    detail: { tags: ['workspace'], summary: 'get copilot info', operationId: 'getCopilotInfo' },
  })
  .post('/w/:workspace/workspaces/edit_error_handler', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.editErrorHandlerParams,
    body: 'EditErrorHandler',
    response: { 200: t.Void() },
    detail: { tags: ['workspace'], summary: 'edit error handler', operationId: 'editErrorHandler' },
  })
  .post('/w/:workspace/workspaces/edit_variable_expiration_handler', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.editVariableExpirationHandlerParams,
    body: 'EditVariableExpirationHandler',
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'edit variable expiration handler',
      operationId: 'editVariableExpirationHandler',
    },
  })
  .post('/w/:workspace/workspaces/edit_success_handler', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.editSuccessHandlerParams,
    body: 'EditSuccessHandler',
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'edit success handler',
      operationId: 'editSuccessHandler',
    },
  })
  .post('/w/:workspace/workspaces/edit_large_file_storage_config', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.editLargeFileStorageConfigParams,
    body: WModel.editLargeFileStorageConfigBody,
    response: { 200: WModel.editLargeFileStorageConfigResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'edit large file storage settings',
      operationId: 'editLargeFileStorageConfig',
    },
  })
  .post('/w/:workspace/workspaces/edit_dbt_warehouses', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.editDbtWarehousesParams,
    body: WModel.editDbtWarehousesBody,
    response: { 200: WModel.editDbtWarehousesResponse200 },
    detail: {
      tags: ['workspace'],
      summary: "edit the workspace's dbt warehouses",
      operationId: 'editDbtWarehouses',
    },
  })
  .post('/w/:workspace/dbt/run_progress', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.recordDbtRunProgressParams,
    body: WModel.recordDbtRunProgressBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['dbt'],
      summary: "record the running job's settled dbt nodes",
      description:
        'Job-scoped: needs a job token, and the job is taken from the token rather than the body. For workers with no database access.',
      operationId: 'recordDbtRunProgress',
    },
  })
  .get('/w/:workspace/dbt/warehouse/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getDbtWarehouseParams,
    response: { 200: 'DbtWarehouseConnection' },
    detail: {
      tags: ['dbt'],
      summary: 'resolve a dbt warehouse to the connection it names',
      description:
        "Job-scoped: needs a job token, because the response carries the warehouse's credentials. dbt is unpermissioned by design, so a running job reaches any warehouse the workspace configures.",
      operationId: 'getDbtWarehouse',
    },
  })
  .get('/w/:workspace/dbt/warehouse_exists/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.dbtWarehouseExistsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['dbt'],
      summary: 'check that a dbt warehouse is configured, without resolving it',
      description:
        'Job-scoped: needs a job token. For a project bringing its own `profiles.yml`, which names a warehouse only to say where its assets belong and never opens the connection.',
      operationId: 'dbtWarehouseExists',
    },
  })
  .get('/w/:workspace/workspaces/list_ducklakes', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listDucklakesParams,
    response: { 200: WModel.listDucklakesResponse200 },
    detail: { tags: ['workspace'], summary: 'list ducklakes', operationId: 'listDucklakes' },
  })
  .get('/w/:workspace/data_metrics/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listDataMetricsParams,
    query: WModel.listDataMetricsQuery,
    response: { 200: WModel.listDataMetricsResponse200 },
    detail: {
      tags: ['data_metric'],
      summary: 'list declared measures and dimensions on DuckLake tables',
      description:
        "Call this before writing any aggregate query over a DuckLake table. A declared measure is the canonical definition of that number, and reproducing it yourself will silently disagree with it (a `revenue` measure typically excludes refunds or test rows). Filter by `table` for one table's declarations, or by `path_prefix` (e.g. `f/analytics`) for everything declared under a folder; omit both to browse the whole catalog. Results are keyset-paged: a full page may mean more remain, so continue with the `cursor_*` params rather than assuming a measure does not exist. Use each returned `expr` verbatim, and when a measure has a `filter` write it as `expr FILTER (WHERE filter)` so measures with different predicates can share one GROUP BY. If a number you need has no declared measure, write your own aggregate as usual. Results are limited to declarations whose producing script the caller can read.\n",
      operationId: 'listDataMetrics',
    },
  })
  .get('/w/:workspace/workspaces/list_datatables', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listDataTablesParams,
    response: { 200: WModel.listDataTablesResponse200 },
    detail: { tags: ['workspace'], summary: 'list Datatables', operationId: 'listDataTables' },
  })
  .get('/w/:workspace/workspaces/datatable_permissions/:datatable_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getDatatablePermissionsParams,
    response: { 200: 'DatatablePermissions' },
    detail: {
      tags: ['workspace'],
      summary: 'get who may connect to a data table as which role',
      operationId: 'getDatatablePermissions',
    },
  })
  .post(
    '/w/:workspace/workspaces/datatable_permissions/:datatable_name',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: WModel.setDatatablePermissionsParams,
      body: WModel.setDatatablePermissionsBody,
      response: { 200: t.Void() },
      detail: {
        tags: ['workspace'],
        summary: 'set who may connect to a data table as which role',
        operationId: 'setDatatablePermissions',
      },
    },
  )
  .get('/w/:workspace/workspaces/datatable_acl/:datatable_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getDatatableAclParams,
    query: WModel.getDatatableAclQuery,
    response: { 200: 'DatatableAclInfo' },
    detail: {
      tags: ['workspace'],
      summary: "read the owner and grants of an instance data table's database, schema or table",
      operationId: 'getDatatableAcl',
    },
  })
  .post('/w/:workspace/workspaces/datatable_acl/:datatable_name/plan', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.planDatatableAclParams,
    body: 'AclChangeRequest',
    response: { 200: 'AclPlan' },
    detail: {
      tags: ['workspace'],
      summary:
        'preview the SQL an ownership or grant change would run (data table administrators only)',
      operationId: 'planDatatableAcl',
    },
  })
  .post('/w/:workspace/workspaces/datatable_acl/:datatable_name/apply', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.applyDatatableAclParams,
    body: 'AclChangeRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace'],
      summary:
        'run an ownership or grant change exactly as planned (data table administrators only)',
      operationId: 'applyDatatableAcl',
    },
  })
  .get('/w/:workspace/workspaces/datatable_usable_roles/:datatable_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listUsableDatatableRolesParams,
    response: { 200: WModel.listUsableDatatableRolesResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'list the data table roles the caller may connect as',
      operationId: 'listUsableDatatableRoles',
    },
  })
  .get('/w/:workspace/workspaces/list_datatable_schemas', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listDataTableSchemasParams,
    response: { 200: WModel.listDataTableSchemasResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'list schemas of all connected Datatables',
      operationId: 'listDataTableSchemas',
    },
  })
  .get('/w/:workspace/workspaces/test_datatable_connection/:datatable_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.testDataTableConnectionParams,
    response: { 200: WModel.testDataTableConnectionResponse200 },
    detail: {
      tags: ['workspace'],
      summary: "check what the data table's database lets its role do",
      operationId: 'testDataTableConnection',
    },
  })
  .get('/w/:workspace/workspaces/list_datatable_tables', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listDataTableTablesParams,
    query: WModel.listDataTableTablesQuery,
    response: { 200: WModel.listDataTableTablesResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'list tables of all connected Datatables',
      operationId: 'listDataTableTables',
    },
  })
  .get('/w/:workspace/workspaces/get_datatable_table_schema', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getDataTableTableSchemaParams,
    query: WModel.getDataTableTableSchemaQuery,
    response: { 200: 'DataTableTableSchema' },
    detail: {
      tags: ['workspace'],
      summary: 'get one Datatable table schema',
      operationId: 'getDataTableTableSchema',
    },
  })
  .post('/w/:workspace/workspaces/edit_ducklake_config', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.editDucklakeConfigParams,
    body: WModel.editDucklakeConfigBody,
    response: { 200: WModel.editDucklakeConfigResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'edit ducklake settings',
      operationId: 'editDucklakeConfig',
    },
  })
  .post('/w/:workspace/workspaces/edit_datatable_config', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.editDataTableConfigParams,
    body: WModel.editDataTableConfigBody,
    response: { 200: WModel.editDataTableConfigResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'edit datatable settings',
      operationId: 'editDataTableConfig',
    },
  })
  .post(
    '/w/:workspace/workspaces/run_datatable_migrations/:datatable_name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: WModel.runDatatableMigrationsParams,
      query: WModel.runDatatableMigrationsQuery,
      response: { 200: WModel.runDatatableMigrationsResponse200 },
      detail: {
        tags: ['workspace'],
        summary: 'run pending datatable migrations against a datatable',
        operationId: 'runDatatableMigrations',
      },
    },
  )
  .post(
    '/w/:workspace/workspaces/rollback_datatable_migrations/:datatable_name',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: WModel.rollbackDatatableMigrationsParams,
      query: WModel.rollbackDatatableMigrationsQuery,
      response: { 200: WModel.rollbackDatatableMigrationsResponse200 },
      detail: {
        tags: ['workspace'],
        summary: 'roll back the most recently applied migration on a datatable',
        operationId: 'rollbackDatatableMigrations',
      },
    },
  )
  .get('/w/:workspace/workspaces/list_datatable_migrations', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listDatatableMigrationsParams,
    response: { 200: WModel.listDatatableMigrationsResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'list datatable migrations for a workspace',
      operationId: 'listDatatableMigrations',
    },
  })
  .get('/w/:workspace/workspaces/datatable_migrations_status/:datatable_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getDatatableMigrationsStatusParams,
    response: { 200: WModel.getDatatableMigrationsStatusResponse200 },
    detail: {
      tags: ['workspace'],
      summary: "list a datatable's migrations with their applied status",
      operationId: 'getDatatableMigrationsStatus',
    },
  })
  .post(
    '/w/:workspace/workspaces/enable_datatable_migrations/:datatable_name',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: WModel.enableDatatableMigrationsParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['workspace'],
        summary: 'opt a datatable in to migrations (admins / super admins only)',
        operationId: 'enableDatatableMigrations',
      },
    },
  )
  .post(
    '/w/:workspace/workspaces/disable_datatable_migrations/:datatable_name',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: WModel.disableDatatableMigrationsParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['workspace'],
        summary:
          'opt a datatable out of migrations, deleting all of them (admins / super admins only)',
        operationId: 'disableDatatableMigrations',
      },
    },
  )
  .post(
    '/w/:workspace/workspaces/create_datatable_migration/:datatable_name',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: WModel.createDatatableMigrationParams,
      body: WModel.createDatatableMigrationBody,
      response: { 200: 'DatatableMigration' },
      detail: {
        tags: ['workspace'],
        summary: 'create a single datatable migration (version generated server-side)',
        operationId: 'createDatatableMigration',
      },
    },
  )
  .delete(
    '/w/:workspace/workspaces/delete_datatable_migration/:datatable_name/:timestamp',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: WModel.deleteDatatableMigrationParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['workspace'],
        summary: 'delete a single datatable migration definition',
        operationId: 'deleteDatatableMigration',
      },
    },
  )
  .post(
    '/w/:workspace/workspaces/upsert_datatable_migration/:datatable_name',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: WModel.upsertDatatableMigrationParams,
      body: WModel.upsertDatatableMigrationBody,
      response: { 200: t.Void() },
      detail: {
        tags: ['workspace'],
        summary: 'insert or update a single datatable migration at an explicit version',
        operationId: 'upsertDatatableMigration',
      },
    },
  )
  .post(
    '/w/:workspace/workspaces/generate_initial_datatable_migration/:datatable_name',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: WModel.generateInitialDatatableMigrationParams,
      response: { 200: 'DatatableMigration' },
      detail: {
        tags: ['workspace'],
        summary: 'snapshot the current schema as an already-installed initial migration',
        operationId: 'generateInitialDatatableMigration',
      },
    },
  )
  .post('/w/:workspace/workspaces/create_pg_database', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createPgDatabaseParams,
    body: WModel.createPgDatabaseBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'create a new PostgreSQL database for a datatable',
      operationId: 'createPgDatabase',
    },
  })
  .post('/w/:workspace/workspaces/drop_forked_datatable_databases', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.dropForkedDatatableDatabasesParams,
    body: WModel.dropForkedDatatableDatabasesBody,
    response: { 200: WModel.dropForkedDatatableDatabasesResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'drop forked datatable databases',
      operationId: 'dropForkedDatatableDatabases',
    },
  })
  .post('/w/:workspace/workspaces/drop_forked_ducklake_namespaces', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.dropForkedDucklakeNamespacesParams,
    response: { 200: WModel.dropForkedDucklakeNamespacesResponse200 },
    detail: {
      tags: ['workspace'],
      summary:
        "drop this fork workspace's ducklake namespaces (catalog metadata schemas + data files)",
      operationId: 'dropForkedDucklakeNamespaces',
    },
  })
  .post('/w/:workspace/workspaces/import_pg_database', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.importPgDatabaseParams,
    body: WModel.importPgDatabaseBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'import a PostgreSQL database from source to target via pg_dump',
      operationId: 'importPgDatabase',
    },
  })
  .post('/w/:workspace/workspaces/export_pg_schema', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.exportPgSchemaParams,
    body: WModel.exportPgSchemaBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'export the schema of a PostgreSQL database',
      operationId: 'exportPgSchema',
    },
  })
  .post('/w/:workspace/workspaces/get_datatable_full_schema', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.getDatatableFullSchemaParams,
    body: WModel.getDatatableFullSchemaBody,
    response: { 200: WModel.getDatatableFullSchemaResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'get the full schema of a datatable database as TableEditorValues',
      operationId: 'getDatatableFullSchema',
    },
  })
  .get('/w/:workspace/workspaces/git_sync_enabled', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getGitSyncEnabledParams,
    response: { 200: WModel.getGitSyncEnabledResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'Check if git sync is available for this workspace',
      operationId: 'getGitSyncEnabled',
    },
  })
  .get('/w/:workspace/workspaces/git_sync_deploy_mode', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getGitSyncDeployModeParams,
    query: WModel.getGitSyncDeployModeQuery,
    response: { 200: WModel.getGitSyncDeployModeResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'Get how local changes deploy to this workspace via git sync',
      operationId: 'getGitSyncDeployMode',
    },
  })
  .post('/w/:workspace/workspaces/edit_git_sync_config', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.editWorkspaceGitSyncConfigParams,
    body: WModel.editWorkspaceGitSyncConfigBody,
    response: { 200: WModel.editWorkspaceGitSyncConfigResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'edit workspace git sync settings',
      operationId: 'editWorkspaceGitSyncConfig',
    },
  })
  .post('/w/:workspace/workspaces/edit_git_sync_repository', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.editGitSyncRepositoryParams,
    body: WModel.editGitSyncRepositoryBody,
    response: { 200: WModel.editGitSyncRepositoryResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'add or update individual git sync repository',
      operationId: 'editGitSyncRepository',
    },
  })
  .delete('/w/:workspace/workspaces/delete_git_sync_repository', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteGitSyncRepositoryParams,
    body: WModel.deleteGitSyncRepositoryBody,
    response: { 200: WModel.deleteGitSyncRepositoryResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'delete individual git sync repository',
      operationId: 'deleteGitSyncRepository',
    },
  })
  .post('/w/:workspace/workspaces/edit_deploy_ui_config', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.editWorkspaceDeployUISettingsParams,
    body: WModel.editWorkspaceDeployUISettingsBody,
    response: { 200: WModel.editWorkspaceDeployUISettingsResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'edit workspace deploy ui settings',
      operationId: 'editWorkspaceDeployUISettings',
    },
  })
  .post('/w/:workspace/workspaces/edit_default_app', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.editWorkspaceDefaultAppParams,
    body: WModel.editWorkspaceDefaultAppBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'edit default app for workspace',
      operationId: 'editWorkspaceDefaultApp',
    },
  })
  .post(
    '/w/:workspace/workspaces/edit_add_admins_and_developers_to_forks',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: WModel.editAddAdminsAndDevelopersToForksParams,
      body: WModel.editAddAdminsAndDevelopersToForksBody,
      response: { 200: t.Void() },
      detail: {
        tags: ['workspace'],
        summary: 'choose whether new forks of this workspace start with its admins and developers',
        description:
          "When on, every fork created from this workspace gets the workspace's admins and developers as members, with the role they hold here; operators, disabled users and service accounts are left out. The setting is copied into each fork, so forks of a fork follow it too. Off by default. Workspace-admin gated.",
        operationId: 'editAddAdminsAndDevelopersToForks',
      },
    },
  )
  .post('/w/:workspace/workspaces/edit_guest_jwt_key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.editGuestJwtKeyParams,
    body: WModel.editGuestJwtKeyBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'set the key guest JWTs are verified against for this workspace',
      description:
        "A guest JWT (`jwt_guest_`) is minted by the embedding customer's own backend and verified against this key: a PEM public key (RS/ES family, HS* refused) or a JWKS URL, at most one. Both empty clears the workspace key; off cloud, verification then falls back to the instance issuer (`JWT_EXT_JWKS_URL`) if one is set, else no guest JWT is accepted. Workspace-admin gated. The key is validated before it is stored. Setting a key is refused with a 400 where guests are unavailable (the shared cloud); clearing one always works.",
      operationId: 'editGuestJwtKey',
    },
  })
  .get('/w/:workspace/workspaces/guest_usage', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getGuestUsageParams,
    response: { 200: 'GuestUsage' },
    detail: {
      tags: ['workspace'],
      summary: "the instance's standing against the guest allowance",
      description:
        'Instance-wide, since a licence is per instance and one email is one guest however many workspaces it opens. Read by workspace admins and app publishers to see how close the cap (Community and Pro) or the meter (Enterprise) is.',
      operationId: 'getGuestUsage',
    },
  })
  .get('/w/:workspace/workspaces/default_scripts', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getDefaultScriptsParams,
    response: { 200: 'WorkspaceDefaultScripts' },
    detail: {
      tags: ['workspace'],
      summary: 'get default scripts for workspace',
      operationId: 'get default scripts',
    },
  })
  .post('/w/:workspace/workspaces/default_scripts', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.editDefaultScriptsParams,
    body: 'WorkspaceDefaultScripts',
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'edit default scripts for workspace',
      operationId: 'editDefaultScripts',
    },
  })
  .post('/w/:workspace/workspaces/set_environment_variable', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.setEnvironmentVariableParams,
    body: WModel.setEnvironmentVariableBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'set environment variable',
      operationId: 'setEnvironmentVariable',
    },
  })
  .get('/w/:workspace/workspaces/encryption_key', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getWorkspaceEncryptionKeyParams,
    response: { 200: WModel.getWorkspaceEncryptionKeyResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'retrieves the encryption key for this workspace',
      operationId: 'getWorkspaceEncryptionKey',
    },
  })
  .post('/w/:workspace/workspaces/encryption_key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.setWorkspaceEncryptionKeyParams,
    body: WModel.setWorkspaceEncryptionKeyBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'update the encryption key for this workspace',
      operationId: 'setWorkspaceEncryptionKey',
    },
  })
  .get('/w/:workspace/workspaces/default_app', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getWorkspaceDefaultAppParams,
    response: { 200: WModel.getWorkspaceDefaultAppResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'get default app for workspace',
      operationId: 'getWorkspaceDefaultApp',
    },
  })
  .get('/w/:workspace/workspaces/usage', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getWorkspaceUsageParams,
    response: { 200: t.Void() },
    detail: { tags: ['workspace'], summary: 'get usage', operationId: 'getWorkspaceUsage' },
  })
  .get('/w/:workspace/workspaces/used_triggers', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getUsedTriggersParams,
    response: { 200: WModel.getUsedTriggersResponse200 },
    detail: { tags: ['workspace'], summary: 'get used triggers', operationId: 'getUsedTriggers' },
  })
  .get('/w/:workspace/users/list', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listUsersParams,
    response: { 200: WModel.listUsersResponse200 },
    detail: { tags: ['user'], summary: 'list users', operationId: 'listUsers' },
  })
  .get('/w/:workspace/users/list_addable', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listAddableInstanceUsersParams,
    query: WModel.listAddableInstanceUsersQuery,
    response: { 200: WModel.listAddableInstanceUsersResponse200 },
    detail: {
      tags: ['user'],
      summary:
        'list instance users that can still be added to this workspace (require to be super admin)',
      operationId: 'listAddableInstanceUsers',
    },
  })
  .get('/w/:workspace/users/list_usage', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listUsersUsageParams,
    response: { 200: WModel.listUsersUsageResponse200 },
    detail: { tags: ['user'], summary: 'list users usage', operationId: 'listUsersUsage' },
  })
  .get('/w/:workspace/users/list_usernames', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listUsernamesParams,
    response: { 200: WModel.listUsernamesResponse200 },
    detail: { tags: ['user'], summary: 'list usernames', operationId: 'listUsernames' },
  })
  .get('/w/:workspace/users/username_to_email/:username', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.usernameToEmailParams,
    response: { 200: t.Void() },
    detail: { tags: ['user'], summary: 'get email from username', operationId: 'usernameToEmail' },
  })
  .post('/w/:workspace/oidc/token/:audience', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getOidcTokenParams,
    query: WModel.getOidcTokenQuery,
    response: { 200: t.Void() },
    detail: { tags: ['oidc'], summary: 'get OIDC token (ee only)', operationId: 'getOidcToken' },
  })
  .post('/w/:workspace/variables/create', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createVariableParams,
    query: WModel.createVariableQuery,
    body: 'CreateVariable',
    response: { 201: t.Void() },
    detail: { tags: ['variable'], summary: 'create variable', operationId: 'createVariable' },
  })
  .post('/w/:workspace/variables/encrypt', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.encryptValueParams,
    body: WModel.encryptValueBody,
    response: { 200: t.Void() },
    detail: { tags: ['variable'], summary: 'encrypt value', operationId: 'encryptValue' },
  })
  .get('/w/:workspace/variables/external_secret_prefixes', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listExternalSecretPrefixesParams,
    response: { 200: WModel.listExternalSecretPrefixesResponse200 },
    detail: {
      tags: ['variable'],
      summary: 'list the external secret prefixes allowed for this workspace (admin only)',
      operationId: 'listExternalSecretPrefixes',
    },
  })
  .delete('/w/:workspace/variables/delete/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteVariableParams,
    response: { 200: t.Void() },
    detail: { tags: ['variable'], summary: 'delete variable', operationId: 'deleteVariable' },
  })
  .delete('/w/:workspace/variables/delete_bulk', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteVariablesBulkParams,
    body: WModel.deleteVariablesBulkBody,
    response: { 200: WModel.deleteVariablesBulkResponse200 },
    detail: {
      tags: ['variable'],
      summary: 'delete variables in bulk',
      operationId: 'deleteVariablesBulk',
    },
  })
  .post('/w/:workspace/variables/update/:path', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.updateVariableParams,
    query: WModel.updateVariableQuery,
    body: 'EditVariable',
    response: { 200: t.Void() },
    detail: { tags: ['variable'], summary: 'update variable', operationId: 'updateVariable' },
  })
  .get('/w/:workspace/variables/get/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getVariableParams,
    query: WModel.getVariableQuery,
    response: { 200: WModel.getVariableResponse200 },
    detail: { tags: ['variable'], summary: 'get variable', operationId: 'getVariable' },
  })
  .get('/w/:workspace/variables/get_value/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getVariableValueParams,
    query: WModel.getVariableValueQuery,
    response: { 200: WModel.getVariableValueResponse200 },
    detail: { tags: ['variable'], summary: 'get variable value', operationId: 'getVariableValue' },
  })
  .get('/w/:workspace/variables/exists/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.existsVariableParams,
    response: { 200: WModel.existsVariableResponse200 },
    detail: {
      tags: ['variable'],
      summary: 'does variable exists at path',
      operationId: 'existsVariable',
    },
  })
  .get('/w/:workspace/variables/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listVariableParams,
    query: WModel.listVariableQuery,
    response: { 200: WModel.listVariableResponse200 },
    detail: { tags: ['variable'], summary: 'list variables', operationId: 'listVariable' },
  })
  .get('/w/:workspace/variables/list_contextual', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listContextualVariablesParams,
    response: { 200: WModel.listContextualVariablesResponse200 },
    detail: {
      tags: ['variable'],
      summary: 'list contextual variables',
      operationId: 'listContextualVariables',
    },
  })
  .get('/w/:workspace/workspaces/get_secondary_storage_names', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getSecondaryStorageNamesParams,
    query: WModel.getSecondaryStorageNamesQuery,
    response: { 200: WModel.getSecondaryStorageNamesResponse200 },
    detail: {
      tags: ['setting'],
      summary: 'get secondary storage names',
      operationId: 'getSecondaryStorageNames',
    },
  })
  .get('/w/:workspace/workspaces/critical_alerts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.workspaceGetCriticalAlertsParams,
    query: WModel.workspaceGetCriticalAlertsQuery,
    response: { 200: WModel.workspaceGetCriticalAlertsResponse200 },
    detail: {
      tags: ['setting'],
      summary: 'Get all critical alerts for this workspace',
      operationId: 'workspaceGetCriticalAlerts',
    },
  })
  .post('/w/:workspace/workspaces/critical_alerts/:id/acknowledge', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.workspaceAcknowledgeCriticalAlertParams,
    response: { 200: WModel.workspaceAcknowledgeCriticalAlertResponse200 },
    detail: {
      tags: ['setting'],
      summary: 'Acknowledge a critical alert for this workspace',
      operationId: 'workspaceAcknowledgeCriticalAlert',
    },
  })
  .post('/w/:workspace/workspaces/critical_alerts/acknowledge_all', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.workspaceAcknowledgeAllCriticalAlertsParams,
    response: { 200: WModel.workspaceAcknowledgeAllCriticalAlertsResponse200 },
    detail: {
      tags: ['setting'],
      summary: 'Acknowledge all unacknowledged critical alerts for this workspace',
      operationId: 'workspaceAcknowledgeAllCriticalAlerts',
    },
  })
  .post('/w/:workspace/workspaces/critical_alerts/mute', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.workspaceMuteCriticalAlertsUIParams,
    body: WModel.workspaceMuteCriticalAlertsUIBody,
    response: { 200: WModel.workspaceMuteCriticalAlertsUIResponse200 },
    detail: {
      tags: ['setting'],
      summary: 'Mute critical alert UI for this workspace',
      operationId: 'workspaceMuteCriticalAlertsUI',
    },
  })
  .get('/w/:workspace/workspaces/protection_rules', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listProtectionRulesParams,
    response: { 200: WModel.listProtectionRulesResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'list all protection rules for a workspace',
      operationId: 'listProtectionRules',
    },
  })
  .post('/w/:workspace/workspaces/protection_rules', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createProtectionRuleParams,
    body: WModel.createProtectionRuleBody,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'create a new protection rule',
      operationId: 'createProtectionRule',
    },
  })
  .get('/w/:workspace/workspaces/password_login_members', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listPasswordLoginMembersParams,
    response: { 200: WModel.listPasswordLoginMembersResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'list the members other than service accounts that sign in with a password',
      operationId: 'listPasswordLoginMembers',
    },
  })
  .post('/w/:workspace/workspaces/protection_rules/:rule_name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.updateProtectionRuleParams,
    body: WModel.updateProtectionRuleBody,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'update an existing protection rule',
      operationId: 'updateProtectionRule',
    },
  })
  .delete('/w/:workspace/workspaces/protection_rules/:rule_name', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteProtectionRuleParams,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'delete a protection rule',
      operationId: 'deleteProtectionRule',
    },
  })
  .get('/w/:workspace/deployment_request/eligible_deployers', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listDeploymentRequestEligibleDeployersParams,
    response: { 200: WModel.listDeploymentRequestEligibleDeployersResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'list users eligible to be deployment request assignees',
      description:
        'Returns admins and members of wm_deployers in the parent workspace of the fork at `{workspace}`.',
      operationId: 'listDeploymentRequestEligibleDeployers',
    },
  })
  .get('/w/:workspace/deployment_request/open', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getOpenDeploymentRequestParams,
    response: { 200: WModel.getOpenDeploymentRequestResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'get the currently open deployment request for this fork',
      operationId: 'getOpenDeploymentRequest',
    },
  })
  .post('/w/:workspace/deployment_request', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createDeploymentRequestParams,
    body: WModel.createDeploymentRequestBody,
    response: { 200: 'DeploymentRequest', 400: t.Void(), 409: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'create a new deployment request',
      operationId: 'createDeploymentRequest',
    },
  })
  .post('/w/:workspace/deployment_request/:id/cancel', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.cancelDeploymentRequestParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'cancel an open deployment request',
      operationId: 'cancelDeploymentRequest',
    },
  })
  .post('/w/:workspace/deployment_request/:id/close_merged', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.closeDeploymentRequestMergedParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'close a deployment request after a successful merge',
      description:
        'Called by the UI after the deploy loop completes. Closes the request and marks every comment obsolete. Idempotent.',
      operationId: 'closeDeploymentRequestMerged',
    },
  })
  .post('/w/:workspace/deployment_request/:id/comment', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createDeploymentRequestCommentParams,
    body: WModel.createDeploymentRequestCommentBody,
    response: { 200: 'DeploymentRequestComment', 400: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'append a comment to an open deployment request',
      operationId: 'createDeploymentRequestComment',
    },
  })
  .post('/w/:workspace/workspaces/log_feature_usage', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.logFeatureUsageParams,
    body: WModel.logFeatureUsageBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'log anonymous feature usage telemetry events',
      operationId: 'logFeatureUsage',
    },
  })
  .get('/w/:workspace/workspaces/cloud_quotas', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getCloudQuotasParams,
    response: { 200: WModel.getCloudQuotasResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'get cloud quota usage and limits for workspace',
      operationId: 'getCloudQuotas',
    },
  })
  .post('/w/:workspace/workspaces/prune_versions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.pruneVersionsParams,
    body: WModel.pruneVersionsBody,
    response: { 200: WModel.pruneVersionsResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'prune old versions of scripts, flows, apps, or resources',
      operationId: 'pruneVersions',
    },
  })
  .get('/w/:workspace/workspaces/list_ws_specific', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listWsSpecificParams,
    response: { 200: WModel.listWsSpecificResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'list all workspace-specific items',
      operationId: 'listWsSpecific',
    },
  })
  .get('/w/:workspace/workspaces/list_ws_specific_versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listWsSpecificVersionsParams,
    query: WModel.listWsSpecificVersionsQuery,
    response: { 200: WModel.listWsSpecificVersionsResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'list workspace ids that have a version of the given item',
      operationId: 'listWsSpecificVersions',
    },
  })
  .post('/w/:workspace/workspaces/set_ws_specific', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.setWsSpecificParams,
    body: WModel.setWsSpecificBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'mark or unmark an item as workspace-specific',
      operationId: 'setWsSpecific',
    },
  })
  .post('/w/:workspace/workspaces/public_app_rate_limit', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.setPublicAppRateLimitParams,
    body: WModel.setPublicAppRateLimitBody,
    response: { 200: WModel.setPublicAppRateLimitResponse200 },
    detail: {
      tags: ['setting'],
      summary: 'Set public app rate limit for this workspace',
      operationId: 'setPublicAppRateLimit',
    },
  })
  .post('/w/:workspace/oauth/connect_slack_callback', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.connectSlackCallbackParams,
    body: WModel.connectSlackCallbackBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['oauth'],
      summary: 'connect slack callback',
      operationId: 'connectSlackCallback',
    },
  })
  .post('/w/:workspace/oauth/create_account', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createAccountParams,
    body: WModel.createAccountBody,
    response: { 200: t.Void() },
    detail: { tags: ['oauth'], summary: 'create OAuth account', operationId: 'createAccount' },
  })
  .post('/w/:workspace/oauth/connect_client_credentials/:client', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.connectClientCredentialsParams,
    body: WModel.connectClientCredentialsBody,
    response: { 200: 'TokenResponse' },
    detail: {
      tags: ['oauth'],
      summary: 'connect OAuth using client credentials',
      operationId: 'connectClientCredentials',
    },
  })
  .post('/w/:workspace/oauth/refresh_token/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.refreshTokenParams,
    body: WModel.refreshTokenBody,
    response: { 200: t.Void() },
    detail: { tags: ['oauth'], summary: 'refresh token', operationId: 'refreshToken' },
  })
  .post('/w/:workspace/oauth/disconnect/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.disconnectAccountParams,
    response: { 200: t.Void() },
    detail: { tags: ['oauth'], summary: 'disconnect account', operationId: 'disconnectAccount' },
  })
  .post('/w/:workspace/oauth/disconnect_slack', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.disconnectSlackParams,
    response: { 200: t.Void() },
    detail: { tags: ['oauth'], summary: 'disconnect slack', operationId: 'disconnectSlack' },
  })
  .post('/w/:workspace/oauth/disconnect_teams', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.disconnectTeamsParams,
    response: { 200: t.Void() },
    detail: { tags: ['oauth'], summary: 'disconnect teams', operationId: 'disconnectTeams' },
  })
  .post('/w/:workspace/resources/create', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createResourceParams,
    query: WModel.createResourceQuery,
    body: 'CreateResource',
    response: { 201: t.Void() },
    detail: { tags: ['resource'], summary: 'create resource', operationId: 'createResource' },
  })
  .delete('/w/:workspace/resources/delete/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteResourceParams,
    response: { 200: t.Void() },
    detail: { tags: ['resource'], summary: 'delete resource', operationId: 'deleteResource' },
  })
  .delete('/w/:workspace/resources/delete_bulk', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteResourcesBulkParams,
    body: WModel.deleteResourcesBulkBody,
    response: { 200: WModel.deleteResourcesBulkResponse200 },
    detail: {
      tags: ['resource'],
      summary: 'delete resources in bulk',
      operationId: 'deleteResourcesBulk',
    },
  })
  .post('/w/:workspace/resources/update/:path', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.updateResourceParams,
    query: WModel.updateResourceQuery,
    body: 'EditResource',
    response: { 200: t.Void() },
    detail: { tags: ['resource'], summary: 'update resource', operationId: 'updateResource' },
  })
  .post('/w/:workspace/resources/update_value/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.updateResourceValueParams,
    body: WModel.updateResourceValueBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['resource'],
      summary: 'update resource value',
      operationId: 'updateResourceValue',
    },
  })
  .get('/w/:workspace/resources/history/p/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getResourceHistoryParams,
    response: { 200: WModel.getResourceHistoryResponse200 },
    detail: {
      tags: ['resource'],
      summary: 'get resource version history',
      operationId: 'getResourceHistory',
    },
  })
  .delete('/w/:workspace/resources/history/p/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.clearResourceHistoryParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['resource'],
      summary: "clear a resource's past versions, keeping only the current value",
      operationId: 'clearResourceHistory',
    },
  })
  .get('/w/:workspace/resources/history/v/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getResourceVersionParams,
    response: { 200: WModel.getResourceVersionResponse200 },
    detail: {
      tags: ['resource'],
      summary: 'get a single resource version, with its value',
      operationId: 'getResourceVersion',
    },
  })
  .post('/w/:workspace/resources/history/restore/v/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.restoreResourceVersionParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['resource'],
      summary: 'restore a resource to a previous version',
      operationId: 'restoreResourceVersion',
    },
  })
  .get('/w/:workspace/resources/get/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getResourceParams,
    query: WModel.getResourceQuery,
    response: { 200: WModel.getResourceResponse200 },
    detail: { tags: ['resource'], summary: 'get resource', operationId: 'getResource' },
  })
  .get('/w/:workspace/resources/get_value_interpolated/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getResourceValueInterpolatedParams,
    query: WModel.getResourceValueInterpolatedQuery,
    response: { 200: WModel.getResourceValueInterpolatedResponse200 },
    detail: {
      tags: ['resource'],
      summary: 'get resource interpolated (variables and resources are fully unrolled)',
      operationId: 'getResourceValueInterpolated',
    },
  })
  .get('/w/:workspace/resources/get_value/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getResourceValueParams,
    response: { 200: WModel.getResourceValueResponse200 },
    detail: { tags: ['resource'], summary: 'get resource value', operationId: 'getResourceValue' },
  })
  .get('/w/:workspace/resources/git_commit_hash/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getGitCommitHashParams,
    query: WModel.getGitCommitHashQuery,
    response: { 200: WModel.getGitCommitHashResponse200 },
    detail: {
      tags: ['resource'],
      summary: 'get git repository latest commit hash',
      operationId: 'getGitCommitHash',
    },
  })
  .get('/w/:workspace/resources/exists/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.existsResourceParams,
    response: { 200: WModel.existsResourceResponse200 },
    detail: { tags: ['resource'], summary: 'does resource exists', operationId: 'existsResource' },
  })
  .get('/w/:workspace/resources/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listResourceParams,
    query: WModel.listResourceQuery,
    response: { 200: WModel.listResourceResponse200 },
    detail: { tags: ['resource'], summary: 'list resources', operationId: 'listResource' },
  })
  .get('/w/:workspace/resources/list_search', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listSearchResourceParams,
    response: { 200: WModel.listSearchResourceResponse200 },
    detail: {
      tags: ['resource'],
      summary: 'list resources for search',
      operationId: 'listSearchResource',
    },
  })
  .post('/w/:workspace/resources/mcp_tools/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getMcpToolsParams,
    response: { 200: WModel.getMcpToolsResponse200 },
    detail: {
      tags: ['resource'],
      summary: 'get MCP tools from resource',
      operationId: 'getMcpTools',
    },
  })
  .post('/w/:workspace/resources/mcp_call_tool/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.callMcpToolParams,
    body: WModel.callMcpToolBody,
    response: { 200: WModel.callMcpToolResponse200 },
    detail: {
      tags: ['resource'],
      summary: 'call a tool on the MCP server described by the resource',
      operationId: 'callMcpTool',
    },
  })
  .get('/w/:workspace/resources/list_names/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listResourceNamesParams,
    response: { 200: WModel.listResourceNamesResponse200 },
    detail: {
      tags: ['resource'],
      summary: 'list resource names',
      operationId: 'listResourceNames',
    },
  })
  .post('/w/:workspace/resources/type/create', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createResourceTypeParams,
    body: 'ResourceType',
    response: { 201: t.Void() },
    detail: {
      tags: ['resource'],
      summary: 'create resource_type',
      operationId: 'createResourceType',
    },
  })
  .get('/w/:workspace/resources/file_resource_type_to_file_ext_map', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.fileResourceTypeToFileExtMapParams,
    response: { 200: WModel.fileResourceTypeToFileExtMapResponse200 },
    detail: {
      tags: ['resource'],
      summary: 'get map from resource type to format extension',
      operationId: 'fileResourceTypeToFileExtMap',
    },
  })
  .delete('/w/:workspace/resources/type/delete/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteResourceTypeParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['resource'],
      summary: 'delete resource_type',
      operationId: 'deleteResourceType',
    },
  })
  .post('/w/:workspace/resources/type/update/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.updateResourceTypeParams,
    body: 'EditResourceType',
    response: { 200: t.Void() },
    detail: {
      tags: ['resource'],
      summary: 'update resource_type',
      operationId: 'updateResourceType',
    },
  })
  .get('/w/:workspace/resources/type/get/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getResourceTypeParams,
    response: { 200: 'ResourceType' },
    detail: { tags: ['resource'], summary: 'get resource_type', operationId: 'getResourceType' },
  })
  .get('/w/:workspace/resources/type/exists/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.existsResourceTypeParams,
    response: { 200: WModel.existsResourceTypeResponse200 },
    detail: {
      tags: ['resource'],
      summary: 'does resource_type exists',
      operationId: 'existsResourceType',
    },
  })
  .get('/w/:workspace/resources/type/list', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listResourceTypeParams,
    response: { 200: WModel.listResourceTypeResponse200 },
    detail: { tags: ['resource'], summary: 'list resource_types', operationId: 'listResourceType' },
  })
  .get('/w/:workspace/resources/type/listnames', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listResourceTypeNamesParams,
    response: { 200: WModel.listResourceTypeNamesResponse200 },
    detail: {
      tags: ['resource'],
      summary: 'list resource_types names',
      operationId: 'listResourceTypeNames',
    },
  })
  .get('/w/:workspace/resources/type/resource_counts', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listResourceCountsByTypeParams,
    response: { 200: WModel.listResourceCountsByTypeResponse200 },
    detail: {
      tags: ['resource'],
      summary: "count the workspace's resources per resource type",
      operationId: 'listResourceCountsByType',
    },
  })
  .get('/w/:workspace/resources/type/hub/info', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listHubResourceTypeInfoParams,
    response: { 200: WModel.listHubResourceTypeInfoResponse200 },
    detail: {
      tags: ['resource'],
      summary: 'list what the hub knows about its resource types',
      operationId: 'listHubResourceTypeInfo',
    },
  })
  .post('/w/:workspace/resources/type/hub/pick/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.pickHubResourceTypeParams,
    response: { 200: WModel.pickHubResourceTypeResponse200 },
    detail: {
      tags: ['resource'],
      summary: 'record a hub resource type pick',
      operationId: 'pickHubResourceType',
    },
  })
  .get('/w/:workspace/npm_proxy/config', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getNpmProxyConfigParams,
    response: { 200: WModel.getNpmProxyConfigResponse200 },
    detail: {
      tags: ['npm_proxy'],
      summary: 'get npm proxy configuration',
      operationId: 'getNpmProxyConfig',
    },
  })
  .get('/w/:workspace/npm_proxy/metadata/:package', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getNpmPackageMetadataParams,
    response: { 200: WModel.getNpmPackageMetadataResponse200 },
    detail: {
      tags: ['npm_proxy'],
      summary: 'get npm package metadata from private registry',
      operationId: 'getNpmPackageMetadata',
    },
  })
  .get('/w/:workspace/npm_proxy/resolve/:package', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.resolveNpmPackageVersionParams,
    query: WModel.resolveNpmPackageVersionQuery,
    response: { 200: WModel.resolveNpmPackageVersionResponse200 },
    detail: {
      tags: ['npm_proxy'],
      summary: 'resolve npm package version from private registry',
      operationId: 'resolveNpmPackageVersion',
    },
  })
  .get('/w/:workspace/npm_proxy/filetree/:package/:version', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getNpmPackageFiletreeParams,
    response: { 200: WModel.getNpmPackageFiletreeResponse200 },
    detail: {
      tags: ['npm_proxy'],
      summary: 'get npm package file tree from private registry',
      operationId: 'getNpmPackageFiletree',
    },
  })
  .get('/w/:workspace/npm_proxy/file/:package/:version/:filepath', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getNpmPackageFileParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['npm_proxy'],
      summary: 'get specific file from npm package in private registry',
      operationId: 'getNpmPackageFile',
    },
  })
  .get('/w/:workspace/npm_proxy/tarball/:package/:version', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getNpmPackageTarballParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['npm_proxy'],
      summary: 'get npm package tarball from private registry',
      operationId: 'getNpmPackageTarball',
    },
  })
  .get('/w/:workspace/embeddings/query_resource_types', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.queryResourceTypesParams,
    query: WModel.queryResourceTypesQuery,
    response: { 200: WModel.queryResourceTypesResponse200 },
    detail: {
      tags: ['resource'],
      summary: 'query resource types by similarity',
      operationId: 'queryResourceTypes',
    },
  })
  .get('/w/:workspace/scripts/list_search', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listSearchScriptParams,
    response: { 200: WModel.listSearchScriptResponse200 },
    detail: {
      tags: ['script'],
      summary: 'list scripts for search',
      operationId: 'listSearchScript',
    },
  })
  .get('/w/:workspace/scripts/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listScriptsParams,
    query: WModel.listScriptsQuery,
    response: { 200: WModel.listScriptsResponse200 },
    detail: { tags: ['script'], summary: 'list all scripts', operationId: 'listScripts' },
  })
  .get('/w/:workspace/scripts/list_paths', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listScriptPathsParams,
    response: { 200: t.Void() },
    detail: { tags: ['script'], summary: 'list all scripts paths', operationId: 'listScriptPaths' },
  })
  .get('/w/:workspace/drafts/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listDraftsParams,
    query: WModel.listDraftsQuery,
    response: { 200: WModel.listDraftsResponse200 },
    detail: {
      tags: ['draft'],
      summary: 'list every draft the current user has in this workspace, across all kinds',
      operationId: 'listDrafts',
    },
  })
  .get('/w/:workspace/drafts/get/:kind/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getDraftForUserParams,
    query: WModel.getDraftForUserQuery,
    response: { 200: WModel.getDraftForUserResponse200, 404: t.Void() },
    detail: {
      tags: ['draft'],
      summary:
        "fetch a single draft's content by workspace username (or the legacy workspace-level row)",
      operationId: 'getDraftForUser',
    },
  })
  .get('/w/:workspace/drafts/get_own/:kind/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getOwnDraftParams,
    response: { 200: WModel.getOwnDraftResponse200 },
    detail: {
      tags: ['draft'],
      summary: "fetch the current user's own draft content at a path (any kind)",
      operationId: 'getOwnDraft',
    },
  })
  .post('/w/:workspace/drafts/update/:kind/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.updateDraftParams,
    body: WModel.updateDraftBody,
    response: { 200: WModel.updateDraftResponse200 },
    detail: {
      tags: ['draft'],
      summary: "upsert (or clear) the current user's draft at a path",
      operationId: 'updateDraft',
    },
  })
  .post('/w/:workspace/drafts/delete_for_user/:kind/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteDraftForUserParams,
    query: WModel.deleteDraftForUserQuery,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['draft'],
      summary: "delete another user's draft, or every draft at a path (admin only)",
      description:
        "Delete the draft a given user holds at a path, or, without `username`, every draft at that path (the legacy ownerless one and the caller's own included). Workspace admins / superadmins only, and only for script, flow, app and raw_app drafts. Unlike a discard of one's own draft through `drafts/update`, this returns 404 when nothing was deleted.",
      operationId: 'deleteDraftForUser',
    },
  })
  .post('/w/:workspace/drafts/move/:kind/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.moveDraftParams,
    body: WModel.moveDraftBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['draft'],
      summary: "move the current user's draft-only item to another path",
      description:
        "Relocates the authed user's own draft row, along with both path keys inside its value (the typed path and the mirror the editors keep beside it). Only for draft-only items — a deployed item must be moved through its own deploy endpoint, which carries every draft with it. Restricted to script, flow, app and raw_app; any other kind is rejected with 400, because only these keep their deploy target where this endpoint rewrites it.",
      operationId: 'moveDraft',
    },
  })
  .post('/w/:workspace/drafts/transfer', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.transferDraftsParams,
    body: WModel.transferDraftsBody,
    response: { 200: WModel.transferDraftsResponse200 },
    detail: {
      tags: ['draft'],
      summary:
        "copy the current user's drafts into another workspace of the family and/or remove them here",
      description:
        "In one transaction, copies the authed user's own drafts of `items` into `target_workspace` (another workspace of this one's family, with the same root through `parent_workspace_id`) and, with `remove_from_source`, deletes them here. Without `target_workspace` it only removes. If the user already has a draft of any item in the target, nothing is written and the items are returned in `conflicts`, unless `replace_existing` is set. A user who can only compose flows or apps in the target is held to the same rules as a direct draft save there.",
      operationId: 'transferDrafts',
    },
  })
  .post('/w/:workspace/drafts/migrate_legacy/:kind/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.migrateLegacyDraftParams,
    body: WModel.migrateLegacyDraftBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['draft'],
      summary: 'resolve a legacy (workspace-level) draft (admin only)',
      description:
        'Delete a legacy draft (email NULL) or assign it to the authed admin as a per-user draft. Workspace admins / superadmins only.',
      operationId: 'migrateLegacyDraft',
    },
  })
  .post('/w/:workspace/scripts/create', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createScriptParams,
    query: WModel.createScriptQuery,
    body: 'NewScript',
    response: { 201: t.Void() },
    detail: {
      tags: ['script'],
      summary: 'create script',
      description:
        "Creates a new script at a path that does not already hold one.\nSupplying `parent_hash` instead deploys a new version of the script that hash names, and a `path` differing from that version's moves the script there. `POST /w/{workspace}/scripts/update/{path}` does the same, naming the superseded version in its URL.\n",
      operationId: 'createScript',
    },
  })
  .post('/w/:workspace/scripts/update/:path', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.updateScriptParams,
    query: WModel.updateScriptQuery,
    body: 'NewScript',
    response: { 201: t.Void() },
    detail: {
      tags: ['script'],
      summary: 'update script',
      description:
        "Deploys a new version of the script at `path`, which must already hold one.\nThe body's `path` is the destination: the same path leaves the script where it\nis, a different one moves it there and archives the old path.\n",
      operationId: 'updateScript',
    },
  })
  .post('/w/:workspace/scripts/toggle_workspace_error_handler/p/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.toggleWorkspaceErrorHandlerForScriptParams,
    body: WModel.toggleWorkspaceErrorHandlerForScriptBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['script'],
      summary: 'Toggle ON and OFF the workspace error handler for a given script',
      operationId: 'toggleWorkspaceErrorHandlerForScript',
    },
  })
  .get('/w/:workspace/workers/custom_tags', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getCustomTagsForWorkspaceParams,
    response: { 200: WModel.getCustomTagsForWorkspaceResponse200 },
    detail: {
      tags: ['worker'],
      summary: 'get custom tags available for this workspace',
      operationId: 'getCustomTagsForWorkspace',
    },
  })
  .post('/w/:workspace/workspace_dependencies/create', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createWorkspaceDependenciesParams,
    body: 'NewWorkspaceDependencies',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['workspace_dependencies'],
      summary: 'create workspace dependencies',
      operationId: 'createWorkspaceDependencies',
    },
  })
  .post('/w/:workspace/workspace_dependencies/archive/:language', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.archiveWorkspaceDependenciesParams,
    query: WModel.archiveWorkspaceDependenciesQuery,
    response: { 200: WModel.archiveWorkspaceDependenciesResponse200 },
    detail: {
      tags: ['workspace_dependencies'],
      summary: 'archive workspace dependencies (require admin)',
      operationId: 'archiveWorkspaceDependencies',
    },
  })
  .post('/w/:workspace/workspace_dependencies/delete/:language', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteWorkspaceDependenciesParams,
    query: WModel.deleteWorkspaceDependenciesQuery,
    response: { 200: WModel.deleteWorkspaceDependenciesResponse200 },
    detail: {
      tags: ['workspace_dependencies'],
      summary: 'delete workspace dependencies (require admin)',
      operationId: 'deleteWorkspaceDependencies',
    },
  })
  .get('/w/:workspace/workspace_dependencies/list', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listWorkspaceDependenciesParams,
    response: { 200: WModel.listWorkspaceDependenciesResponse200 },
    detail: {
      tags: ['workspace_dependencies'],
      summary: 'list all workspace dependencies',
      operationId: 'listWorkspaceDependencies',
    },
  })
  .get('/w/:workspace/workspace_dependencies/get_latest/:language', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getLatestWorkspaceDependenciesParams,
    query: WModel.getLatestWorkspaceDependenciesQuery,
    response: { 200: 'WorkspaceDependencies' },
    detail: {
      tags: ['workspace_dependencies'],
      summary: 'get latest workspace dependencies by language and name',
      operationId: 'getLatestWorkspaceDependencies',
    },
  })
  .post('/w/:workspace/scripts/archive/p/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.archiveScriptByPathParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['script'],
      summary: 'archive script by path',
      operationId: 'archiveScriptByPath',
    },
  })
  .post('/w/:workspace/scripts/archive/h/:hash', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.archiveScriptByHashParams,
    response: { 200: 'Script' },
    detail: {
      tags: ['script'],
      summary: 'archive script by hash',
      operationId: 'archiveScriptByHash',
    },
  })
  .post('/w/:workspace/scripts/delete/h/:hash', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteScriptByHashParams,
    response: { 200: 'Script' },
    detail: {
      tags: ['script'],
      summary: 'delete script by hash (erase content but keep hash, require admin)',
      operationId: 'deleteScriptByHash',
    },
  })
  .post('/w/:workspace/scripts/delete/p/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteScriptByPathParams,
    query: WModel.deleteScriptByPathQuery,
    response: { 200: WModel.deleteScriptByPathResponse200 },
    detail: {
      tags: ['script'],
      summary: 'delete script at a given path (require admin)',
      operationId: 'deleteScriptByPath',
    },
  })
  .delete('/w/:workspace/scripts/delete_bulk', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteScriptsBulkParams,
    body: WModel.deleteScriptsBulkBody,
    response: { 200: WModel.deleteScriptsBulkResponse200 },
    detail: {
      tags: ['script'],
      summary: 'delete scripts in bulk',
      operationId: 'deleteScriptsBulk',
    },
  })
  .get('/w/:workspace/scripts/get/p/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getScriptByPathParams,
    query: WModel.getScriptByPathQuery,
    response: { 200: WModel.getScriptByPathResponse200 },
    detail: { tags: ['script'], summary: 'get script by path', operationId: 'getScriptByPath' },
  })
  .get('/w/:workspace/scripts/get_triggers_count/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getTriggersCountOfScriptParams,
    response: { 200: 'TriggersCount' },
    detail: {
      tags: ['script'],
      summary: 'get triggers count of script',
      operationId: 'getTriggersCountOfScript',
    },
  })
  .get('/w/:workspace/scripts/list_tokens/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listTokensOfScriptParams,
    response: { 200: WModel.listTokensOfScriptResponse200 },
    detail: {
      tags: ['script'],
      summary: 'get tokens with script scope',
      operationId: 'listTokensOfScript',
    },
  })
  .get('/w/:workspace/scripts/history/p/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getScriptHistoryByPathParams,
    query: WModel.getScriptHistoryByPathQuery,
    response: { 200: WModel.getScriptHistoryByPathResponse200 },
    detail: {
      tags: ['script'],
      summary: 'get history of a script by path',
      operationId: 'getScriptHistoryByPath',
    },
  })
  .get('/w/:workspace/scripts/list_paths_from_workspace_runnable/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listScriptPathsFromWorkspaceRunnableParams,
    response: { 200: WModel.listScriptPathsFromWorkspaceRunnableResponse200 },
    detail: {
      tags: ['script'],
      summary: 'list script paths using provided script as a relative import',
      operationId: 'listScriptPathsFromWorkspaceRunnable',
    },
  })
  .get('/w/:workspace/scripts/get_latest_version/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getScriptLatestVersionParams,
    response: { 200: 'ScriptHistory' },
    detail: {
      tags: ['script'],
      summary: "get scripts's latest version (hash)",
      operationId: 'getScriptLatestVersion',
    },
  })
  .post('/w/:workspace/scripts/history_update/h/:hash/p/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.updateScriptHistoryParams,
    body: WModel.updateScriptHistoryBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['script'],
      summary: 'update history of a script',
      operationId: 'updateScriptHistory',
    },
  })
  .get('/w/:workspace/scripts/list_dedicated_with_deps', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listDedicatedWithDepsParams,
    response: { 200: WModel.listDedicatedWithDepsResponse200 },
    detail: {
      tags: ['script'],
      summary: 'list dedicated worker scripts with workspace dependency annotations',
      operationId: 'listDedicatedWithDeps',
    },
  })
  .get('/w/:workspace/scripts/raw/p/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.rawScriptByPathParams,
    response: { 200: t.Void() },
    detail: { tags: ['script'], summary: 'raw script by path', operationId: 'rawScriptByPath' },
  })
  .get('/w/:workspace/scripts/exists/p/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.existsScriptByPathParams,
    response: { 200: WModel.existsScriptByPathResponse200 },
    detail: {
      tags: ['script'],
      summary: 'exists script by path',
      operationId: 'existsScriptByPath',
    },
  })
  .get('/w/:workspace/scripts/get/h/:hash', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getScriptByHashParams,
    query: WModel.getScriptByHashQuery,
    response: { 200: 'Script' },
    detail: { tags: ['script'], summary: 'get script by hash', operationId: 'getScriptByHash' },
  })
  .get('/w/:workspace/scripts/raw/h/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.rawScriptByHashParams,
    response: { 200: t.Void() },
    detail: { tags: ['script'], summary: 'raw script by hash', operationId: 'rawScriptByHash' },
  })
  .get('/w/:workspace/scripts/deployment_status/h/:hash', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getScriptDeploymentStatusParams,
    response: { 200: WModel.getScriptDeploymentStatusResponse200 },
    detail: {
      tags: ['script'],
      summary: 'get script deployment status',
      operationId: 'getScriptDeploymentStatus',
    },
  })
  .get('/w/:workspace/scripts/ci_test_results/:kind/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getCiTestResultsParams,
    response: { 200: WModel.getCiTestResultsResponse200 },
    detail: {
      tags: ['script'],
      summary: 'get CI test results for a script, flow, or resource',
      operationId: 'getCiTestResults',
    },
  })
  .post('/w/:workspace/scripts/ci_test_results_batch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.getCiTestResultsBatchParams,
    body: WModel.getCiTestResultsBatchBody,
    response: { 200: WModel.getCiTestResultsBatchResponse200 },
    detail: {
      tags: ['script'],
      summary: 'get CI test results for multiple items',
      operationId: 'getCiTestResultsBatch',
    },
  })
  .post('/w/:workspace/scripts/trigger_ci_tests_batch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.triggerCiTestsBatchParams,
    body: WModel.triggerCiTestsBatchBody,
    response: { 200: WModel.triggerCiTestsBatchResponse200 },
    detail: {
      tags: ['script'],
      summary: 'queue the CI tests of a batch of deploys',
      description:
        'Queues the CI tests of items deployed with `skip_ci_tests`, plus those of the scripts\nimporting them, once nothing those tests read (the tested items, the test scripts and\ntheir imports) still has a dependency job queued or running. While one does, nothing is\nqueued and `pending` lists those paths: call again later, or pass `ignore_pending` to\nqueue them anyway. The tests run as the caller, who must be able to deploy each item.\n',
      operationId: 'triggerCiTestsBatch',
    },
  })
  .post('/w/:workspace/scripts/check_schema_contracts', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.checkSchemaContractsParams,
    body: WModel.checkSchemaContractsBody,
    response: { 200: WModel.checkSchemaContractsResponse200 },
    detail: {
      tags: ['script'],
      summary: "check a script's asset references against captured producer schemas",
      description:
        "Save-time schema-contract check for data pipelines: validates the given\nscript content's asset references (body column reads, `// column` lineage,\n`// data_test relationships`) against the latest captured producer schemas\nand returns warnings. Warnings never block a save/deploy; an asset whose\nproducer declares `on_schema_change=ignore` is suppressed to a single\ninformational entry.\n",
      operationId: 'checkSchemaContracts',
    },
  })
  .post('/w/:workspace/scripts/raw_temp/store', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.storeRawScriptTempParams,
    body: WModel.storeRawScriptTempBody,
    response: { 200: WModel.storeRawScriptTempResponse200 },
    detail: {
      tags: ['script'],
      summary: 'store raw script content temporarily for CLI lock generation',
      operationId: 'storeRawScriptTemp',
    },
  })
  .post('/w/:workspace/scripts/raw_temp/diff', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.diffRawScriptsWithDeployedParams,
    body: WModel.diffRawScriptsWithDeployedBody,
    response: { 200: WModel.diffRawScriptsWithDeployedResponse200 },
    detail: {
      tags: ['script'],
      summary: 'diff local script hashes against deployed versions',
      operationId: 'diffRawScriptsWithDeployed',
    },
  })
  .post('/w/:workspace/jobs/list_selected_job_groups', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.listSelectedJobGroupsParams,
    body: WModel.listSelectedJobGroupsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'list selected jobs script/flow schemas grouped by (kind, path)',
      operationId: 'listSelectedJobGroups',
    },
  })
  .post('/w/:workspace/jobs/run/p/:path', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.runScriptByPathParams,
    query: WModel.runScriptByPathQuery,
    body: 'ScriptArgs',
    response: { 201: t.Void() },
    detail: { tags: ['job'], summary: 'run script by path', operationId: 'runScriptByPath' },
  })
  .get('/w/:workspace/jobs/run_wait_result/p/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.runWaitResultScriptByPathGetParams,
    query: WModel.runWaitResultScriptByPathGetQuery,
    response: { 200: WModel.runWaitResultScriptByPathGetResponse200 },
    detail: {
      tags: ['job'],
      summary: 'run script by path with get',
      operationId: 'runWaitResultScriptByPathGet',
    },
  })
  .post('/w/:workspace/jobs/run_wait_result/p/:path', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.runWaitResultScriptByPathParams,
    query: WModel.runWaitResultScriptByPathQuery,
    body: 'ScriptArgs',
    response: { 200: WModel.runWaitResultScriptByPathResponse200 },
    detail: {
      tags: ['job'],
      summary: 'run script by path',
      operationId: 'runWaitResultScriptByPath',
    },
  })
  .post('/w/:workspace/jobs/run_wait_result/f/:path', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.runWaitResultFlowByPathParams,
    query: WModel.runWaitResultFlowByPathQuery,
    body: 'ScriptArgs',
    response: { 200: WModel.runWaitResultFlowByPathResponse200, 409: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'run flow by path and wait until completion',
      operationId: 'runWaitResultFlowByPath',
    },
  })
  .get('/w/:workspace/jobs/run_wait_result/fv/:version', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.runWaitResultFlowByVersionGetParams,
    query: WModel.runWaitResultFlowByVersionGetQuery,
    response: { 200: WModel.runWaitResultFlowByVersionGetResponse200, 409: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'run flow by version with GET and wait until completion',
      operationId: 'runWaitResultFlowByVersionGet',
    },
  })
  .post('/w/:workspace/jobs/run_wait_result/fv/:version', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.runWaitResultFlowByVersionParams,
    query: WModel.runWaitResultFlowByVersionQuery,
    body: 'ScriptArgs',
    response: { 200: WModel.runWaitResultFlowByVersionResponse200, 409: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'run flow by version and wait until completion',
      operationId: 'runWaitResultFlowByVersion',
    },
  })
  .get('/w/:workspace/jobs/run_and_stream/f/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.runAndStreamFlowByPathGetParams,
    query: WModel.runAndStreamFlowByPathGetQuery,
    response: { 200: t.Void(), 409: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'run flow by path with GET and stream updates via SSE',
      operationId: 'runAndStreamFlowByPathGet',
    },
  })
  .post('/w/:workspace/jobs/run_and_stream/f/:path', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.runAndStreamFlowByPathParams,
    query: WModel.runAndStreamFlowByPathQuery,
    body: 'ScriptArgs',
    response: { 200: t.Void(), 409: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'run flow by path and stream updates via SSE',
      operationId: 'runAndStreamFlowByPath',
    },
  })
  .get('/w/:workspace/jobs/run_and_stream/fv/:version', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.runAndStreamFlowByVersionGetParams,
    query: WModel.runAndStreamFlowByVersionGetQuery,
    response: { 200: t.Void(), 409: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'run flow by version with GET and stream updates via SSE',
      operationId: 'runAndStreamFlowByVersionGet',
    },
  })
  .post('/w/:workspace/jobs/run_and_stream/fv/:version', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.runAndStreamFlowByVersionParams,
    query: WModel.runAndStreamFlowByVersionQuery,
    body: 'ScriptArgs',
    response: { 200: t.Void(), 409: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'run flow by version and stream updates via SSE',
      operationId: 'runAndStreamFlowByVersion',
    },
  })
  .get('/w/:workspace/jobs/run_and_stream/p/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.runAndStreamScriptByPathGetParams,
    query: WModel.runAndStreamScriptByPathGetQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'run script by path with GET and stream updates via SSE',
      operationId: 'runAndStreamScriptByPathGet',
    },
  })
  .post('/w/:workspace/jobs/run_and_stream/p/:path', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.runAndStreamScriptByPathParams,
    query: WModel.runAndStreamScriptByPathQuery,
    body: 'ScriptArgs',
    response: { 200: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'run script by path and stream updates via SSE',
      operationId: 'runAndStreamScriptByPath',
    },
  })
  .get('/w/:workspace/jobs/run_and_stream/h/:hash', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.runAndStreamScriptByHashGetParams,
    query: WModel.runAndStreamScriptByHashGetQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'run script by hash with GET and stream updates via SSE',
      operationId: 'runAndStreamScriptByHashGet',
    },
  })
  .post('/w/:workspace/jobs/run_and_stream/h/:hash', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.runAndStreamScriptByHashParams,
    query: WModel.runAndStreamScriptByHashQuery,
    body: 'ScriptArgs',
    response: { 200: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'run script by hash and stream updates via SSE',
      operationId: 'runAndStreamScriptByHash',
    },
  })
  .get('/w/:workspace/jobs/result_by_id/:flow_job_id/:node_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.resultByIdParams,
    response: { 200: WModel.resultByIdResponse200 },
    detail: { tags: ['job'], summary: 'get job result by id', operationId: 'resultById' },
  })
  .get('/w/:workspace/jobs/flow/nested_approvals/:job_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listNestedApprovalsParams,
    response: { 200: WModel.listNestedApprovalsResponse200 },
    detail: {
      tags: ['job'],
      summary: 'list the approvals given in runs nested under a flow run',
      description:
        "List the approval steps that runs nested under a flow run (subflows, branch and loop runs, at any depth) went past, with who approved or rejected each and when. The flow run's own approval steps are not listed: they are in its flow status. Only the runs started by a step that can hold an approval step are read: a subflow, or a loop or branch whose steps hold one.\n",
      operationId: 'listNestedApprovals',
    },
  })
  .get('/w/:workspace/jobs/flow/approval_step_detail/:job_id/:step_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getApprovalStepDetailParams,
    response: { 200: WModel.getApprovalStepDetailResponse200 },
    detail: {
      tags: ['job'],
      summary: 'get the approval detail of one step of a flow run',
      description:
        "Get the approval state of an approval (suspend) step of a flow run, by the flow run id and the step id, in a single query: where the step stands, its approval settings, the approvals received and, while it waits, whether the caller can approve. Only the run's own steps are searched: for a step inside a branch or loop, pass the id of the branch's or iteration's run.\n",
      operationId: 'getApprovalStepDetail',
    },
  })
  .get('/w/:workspace/jobs/approvals/waiting', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listWaitingApprovalsParams,
    response: { 200: WModel.listWaitingApprovalsResponse200 },
    detail: {
      tags: ['job'],
      summary: 'list the runs waiting for an approval the caller can give',
      description:
        'Runs suspended on an approval step the caller can approve, by the same check the approval itself runs, newest first, excluding steps the caller already approved. A step that does not require login is listed only to callers who can read its run.\n',
      operationId: 'listWaitingApprovals',
    },
  })
  .get('/w/:workspace/jobs/job_view_token/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getJobViewTokenParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'mint a read-only share token for a job',
      description:
        'Returns a stateless `{job_id}.{hmac}` token that grants an authenticated workspace member read access to this job (and its flow subtree) via a `view_token` query param or `X-View-Token` header. Only callable by a user who can already read the job.\n',
      operationId: 'getJobViewToken',
    },
  })
  .get('/w/:workspace/jobs/job_public_view_token/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getJobPublicViewTokenParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'mint a public read-only share token for a job',
      description:
        'Returns a stateless `{job_id}.{hmac}` token that grants anyone holding it — including logged-out visitors, who land on the minimal public run page — read access to this job (and its flow subtree) via a `view_token` query param or `X-View-Token` header. Only callable by a user who can already read the job.\n',
      operationId: 'getJobPublicViewToken',
    },
  })
  .get('/w/:workspace/flows/list_paths', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listFlowPathsParams,
    response: { 200: t.Void() },
    detail: { tags: ['flow'], summary: 'list all flow paths', operationId: 'listFlowPaths' },
  })
  .get('/w/:workspace/flows/list_search', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listSearchFlowParams,
    response: { 200: WModel.listSearchFlowResponse200 },
    detail: { tags: ['flow'], summary: 'list flows for search', operationId: 'listSearchFlow' },
  })
  .get('/w/:workspace/runnables/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listRunnablesParams,
    query: WModel.listRunnablesQuery,
    response: { 200: WModel.listRunnablesResponse200 },
    detail: {
      tags: ['script'],
      summary: 'list runnables (scripts, flows, apps, agents) merged, ordered and keyset-paginated',
      operationId: 'listRunnables',
    },
  })
  .get('/w/:workspace/runnables/counts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.countRunnablesByOwnerParams,
    query: WModel.countRunnablesByOwnerQuery,
    response: { 200: WModel.countRunnablesByOwnerResponse200 },
    detail: {
      tags: ['script'],
      summary: 'count runnables per owner (folder or user space)',
      operationId: 'countRunnablesByOwner',
    },
  })
  .get('/w/:workspace/flows/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listFlowsParams,
    query: WModel.listFlowsQuery,
    response: { 200: WModel.listFlowsResponse200 },
    detail: { tags: ['flow'], summary: 'list all flows', operationId: 'listFlows' },
  })
  .get('/w/:workspace/flows/history/p/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getFlowHistoryParams,
    query: WModel.getFlowHistoryQuery,
    response: { 200: WModel.getFlowHistoryResponse200 },
    detail: { tags: ['flow'], summary: 'get flow history by path', operationId: 'getFlowHistory' },
  })
  .get('/w/:workspace/flows/get_latest_version/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getFlowLatestVersionParams,
    response: { 200: 'FlowVersion' },
    detail: {
      tags: ['flow'],
      summary: "get flow's latest version",
      operationId: 'getFlowLatestVersion',
    },
  })
  .get(
    '/w/:workspace/flows/list_paths_from_workspace_runnable/:runnable_kind/:path',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: WModel.listFlowPathsFromWorkspaceRunnableParams,
      query: WModel.listFlowPathsFromWorkspaceRunnableQuery,
      response: { 200: WModel.listFlowPathsFromWorkspaceRunnableResponse200 },
      detail: {
        tags: ['flow'],
        summary: 'list flow paths from workspace runnable',
        operationId: 'listFlowPathsFromWorkspaceRunnable',
      },
    },
  )
  .get('/w/:workspace/flows/list_paths_linking_agent/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listFlowPathsLinkingAgentParams,
    response: { 200: WModel.listFlowPathsLinkingAgentResponse200 },
    detail: {
      tags: ['flow'],
      summary: 'list flow paths with a step linked to a saved agent',
      operationId: 'listFlowPathsLinkingAgent',
    },
  })
  .get('/w/:workspace/flows/get/v/:version', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getFlowVersionParams,
    response: { 200: 'Flow' },
    detail: { tags: ['flow'], summary: 'get flow version', operationId: 'getFlowVersion' },
  })
  .post('/w/:workspace/flows/history_update/v/:version', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.updateFlowHistoryParams,
    body: WModel.updateFlowHistoryBody,
    response: { 200: t.Void() },
    detail: { tags: ['flow'], summary: 'update flow history', operationId: 'updateFlowHistory' },
  })
  .get('/w/:workspace/flows/get/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getFlowByPathParams,
    query: WModel.getFlowByPathQuery,
    response: { 200: WModel.getFlowByPathResponse200 },
    detail: { tags: ['flow'], summary: 'get flow by path', operationId: 'getFlowByPath' },
  })
  .get('/w/:workspace/flows/deployment_status/p/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getFlowDeploymentStatusParams,
    response: { 200: WModel.getFlowDeploymentStatusResponse200 },
    detail: {
      tags: ['flow'],
      summary: 'get flow deployment status',
      operationId: 'getFlowDeploymentStatus',
    },
  })
  .get('/w/:workspace/flows/get_triggers_count/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getTriggersCountOfFlowParams,
    response: { 200: 'TriggersCount' },
    detail: {
      tags: ['flow'],
      summary: 'get triggers count of flow',
      operationId: 'getTriggersCountOfFlow',
    },
  })
  .get('/w/:workspace/flows/list_tokens/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listTokensOfFlowParams,
    response: { 200: WModel.listTokensOfFlowResponse200 },
    detail: {
      tags: ['flow'],
      summary: 'get tokens with flow scope',
      operationId: 'listTokensOfFlow',
    },
  })
  .post('/w/:workspace/flows/toggle_workspace_error_handler/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.toggleWorkspaceErrorHandlerForFlowParams,
    body: WModel.toggleWorkspaceErrorHandlerForFlowBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['flow'],
      summary: 'Toggle ON and OFF the workspace error handler for a given flow',
      operationId: 'toggleWorkspaceErrorHandlerForFlow',
    },
  })
  .get('/w/:workspace/flows/exists/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.existsFlowByPathParams,
    response: { 200: WModel.existsFlowByPathResponse200 },
    detail: { tags: ['flow'], summary: 'exists flow by path', operationId: 'existsFlowByPath' },
  })
  .post('/w/:workspace/flows/create', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createFlowParams,
    query: WModel.createFlowQuery,
    body: WModel.createFlowBody,
    response: { 201: t.Void() },
    detail: { tags: ['flow'], summary: 'create flow', operationId: 'createFlow' },
  })
  .post('/w/:workspace/flows/update/:path', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.updateFlowParams,
    query: WModel.updateFlowQuery,
    body: WModel.updateFlowBody,
    response: { 200: t.Void() },
    detail: { tags: ['flow'], summary: 'update flow', operationId: 'updateFlow' },
  })
  .post('/w/:workspace/flows/archive/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.archiveFlowByPathParams,
    body: WModel.archiveFlowByPathBody,
    response: { 200: t.Void() },
    detail: { tags: ['flow'], summary: 'archive flow by path', operationId: 'archiveFlowByPath' },
  })
  .delete('/w/:workspace/flows/delete/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteFlowByPathParams,
    query: WModel.deleteFlowByPathQuery,
    response: { 200: t.Void() },
    detail: { tags: ['flow'], summary: 'delete flow by path', operationId: 'deleteFlowByPath' },
  })
  .get('/w/:workspace/flow_conversations/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listFlowConversationsParams,
    query: WModel.listFlowConversationsQuery,
    response: { 200: WModel.listFlowConversationsResponse200 },
    detail: {
      tags: ['flow_conversations'],
      summary: 'list flow conversations',
      operationId: 'listFlowConversations',
    },
  })
  .get('/w/:workspace/slack_agents/channels', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listSlackAgentChannelsParams,
    response: { 200: WModel.listSlackAgentChannelsResponse200 },
    detail: {
      tags: ['slack_agents'],
      summary: "list the Slack channels this workspace's agents are shared in",
      operationId: 'listSlackAgentChannels',
    },
  })
  .get('/w/:workspace/slack_agents/available_channels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listAvailableSlackChannelsParams,
    query: WModel.listAvailableSlackChannelsQuery,
    response: { 200: WModel.listAvailableSlackChannelsResponse200 },
    detail: {
      tags: ['slack_agents'],
      summary: "list the connected Slack workspace's public channels",
      operationId: 'listAvailableSlackChannels',
    },
  })
  .get('/w/:workspace/slack_agents/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getSlackAgentsStatusParams,
    response: { 200: WModel.getSlackAgentsStatusResponse200 },
    detail: {
      tags: ['slack_agents'],
      summary: 'whether agents can answer in Slack on this instance',
      operationId: 'getSlackAgentsStatus',
    },
  })
  .get('/w/:workspace/slack_agents/agent_channels/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getAgentSlackChannelsParams,
    response: { 200: WModel.getAgentSlackChannelsResponse200 },
    detail: {
      tags: ['slack_agents'],
      summary: 'the Slack channels an agent is shared in, and whether the caller can share it',
      operationId: 'getAgentSlackChannels',
    },
  })
  .post('/w/:workspace/slack_agents/agent_channels/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.shareAgentInSlackChannelParams,
    body: WModel.shareAgentInSlackChannelBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['slack_agents'],
      summary: 'share an agent in a Slack channel, or change how it answers there',
      description:
        "the workspace members in the channel whose Slack email matches and who can read the agent can then ask it, or anyone there when its settings say so (slack_anyone, with run_on_behalf_of). Needs edit access to the agent; making it the channel's default takes an admin.",
      operationId: 'shareAgentInSlackChannel',
    },
  })
  .delete('/w/:workspace/slack_agents/agent_channels/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.unshareAgentFromSlackChannelParams,
    query: WModel.unshareAgentFromSlackChannelQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['slack_agents'],
      summary: 'stop sharing an agent in a Slack channel',
      operationId: 'unshareAgentFromSlackChannel',
    },
  })
  .post('/w/:workspace/flow_conversations/update/:conversation_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.updateFlowConversationParams,
    body: WModel.updateFlowConversationBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['flow_conversations'],
      summary: 'rename flow conversation',
      operationId: 'updateFlowConversation',
    },
  })
  .delete('/w/:workspace/flow_conversations/delete/:conversation_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteFlowConversationParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['flow_conversations'],
      summary: 'delete flow conversation',
      operationId: 'deleteFlowConversation',
    },
  })
  .get('/w/:workspace/flow_conversations/:conversation_id/messages', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listConversationMessagesParams,
    query: WModel.listConversationMessagesQuery,
    response: { 200: WModel.listConversationMessagesResponse200 },
    detail: {
      tags: ['flow_conversations'],
      summary: 'list conversation messages',
      operationId: 'listConversationMessages',
    },
  })
  .post('/w/:workspace/ai/complete', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.completeAiParams,
    body: WModel.completeAiBody,
    response: { 200: WModel.completeAiResponse200 },
    detail: {
      tags: ['ai'],
      summary: "one text completion with the workspace's AI config",
      description:
        "Sends a system and a user message to the configured provider and returns the text of the answer, with no tools and no streaming. For callers that do not speak a provider's own API through the proxy, such as the CLI and jobs.\n",
      operationId: 'completeAi',
    },
  })
  .post('/w/:workspace/ai/web_search', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.aiWebSearchParams,
    body: WModel.aiWebSearchBody,
    response: { 200: WModel.aiWebSearchResponse200 },
    detail: {
      tags: ['ai'],
      summary: "search the web through the workspace's web search API",
      description:
        "Runs a query against the search API (Exa, Tavily, Linkup or DeepSeek) set in the workspace's AI settings, with the key of its resource. The AI chat uses it when the model's provider has no built-in web search.\n",
      operationId: 'aiWebSearch',
    },
  })
  .post('/w/:workspace/ai/web_fetch', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.aiWebFetchParams,
    body: WModel.aiWebFetchBody,
    response: { 200: WModel.aiWebFetchResponse200 },
    detail: {
      tags: ['ai'],
      summary: "read a web page through the workspace's web search API",
      description:
        "Has the search API set in the workspace's AI settings fetch a page and returns its text as markdown. The page is fetched from the search API's servers, not Windmill's.\n",
      operationId: 'aiWebFetch',
    },
  })
  .get('/w/:workspace/ai_evals/datasets/list', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listEvalDatasetsParams,
    response: { 200: WModel.listEvalDatasetsResponse200 },
    detail: { tags: ['ai_evals'], summary: 'list eval datasets', operationId: 'listEvalDatasets' },
  })
  .post('/w/:workspace/ai_evals/datasets/create', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createEvalDatasetParams,
    body: WModel.createEvalDatasetBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['ai_evals'],
      summary: 'create an eval dataset',
      operationId: 'createEvalDataset',
    },
  })
  .get('/w/:workspace/ai_evals/datasets/get/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getEvalDatasetParams,
    response: { 200: 'EvalDataset' },
    detail: { tags: ['ai_evals'], summary: 'get an eval dataset', operationId: 'getEvalDataset' },
  })
  .post('/w/:workspace/ai_evals/datasets/update/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.updateEvalDatasetParams,
    body: WModel.updateEvalDatasetBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['ai_evals'],
      summary: 'update an eval dataset',
      operationId: 'updateEvalDataset',
    },
  })
  .post('/w/:workspace/ai_evals/datasets/delete/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteEvalDatasetParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['ai_evals'],
      summary: 'delete an eval dataset and all its cases',
      description:
        'The cases, the runs and their recorded case sets go with it through the foreign keys; the jobs those runs produced are left alone.\n',
      operationId: 'deleteEvalDataset',
    },
  })
  .get('/w/:workspace/ai_evals/cases/list/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listEvalCasesParams,
    query: WModel.listEvalCasesQuery,
    response: { 200: WModel.listEvalCasesResponse200 },
    detail: {
      tags: ['ai_evals'],
      summary: 'list the cases of an eval dataset',
      operationId: 'listEvalCases',
    },
  })
  .get('/w/:workspace/ai_evals/subject_state', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.evalSubjectStateParams,
    query: WModel.evalSubjectStateQuery,
    response: { 200: WModel.evalSubjectStateResponse200 },
    detail: {
      tags: ['ai_evals'],
      summary: 'what the agent under test is right now',
      description:
        'The version it is deployed at. Small on purpose: the results endpoint reports the same thing but harvests scores and reads every job to do it, so it is not something to ask for on its own.\n',
      operationId: 'evalSubjectState',
    },
  })
  .get('/w/:workspace/ai_evals/run_payload', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.evalRunPayloadParams,
    query: WModel.evalRunPayloadQuery,
    response: { 200: WModel.evalRunPayloadResponse200 },
    detail: {
      tags: ['ai_evals'],
      summary: 'the run one iteration of an eval run answered, as its scorers read it',
      description:
        "Called by the step a run's flow places between the agent and its scorers. Every tool call is enriched with the arguments, result, status and duration of the job that ran it, and with the schema of the script version it ran, none of which the flow itself can read.\n",
      operationId: 'evalRunPayload',
    },
  })
  .get('/w/:workspace/ai_evals/scorer_defaults', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.scorerDefaultsParams,
    response: { 200: WModel.scorerDefaultsResponse200 },
    detail: {
      tags: ['ai_evals'],
      summary: 'what a new judge agent and a new script scorer are created from',
      operationId: 'scorerDefaults',
    },
  })
  .get('/w/:workspace/ai_evals/scorers/recent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.recentScorersParams,
    query: WModel.recentScorersQuery,
    response: { 200: WModel.recentScorersResponse200 },
    detail: {
      tags: ['ai_evals'],
      summary: 'list the scorers already in use in this workspace, most recent first',
      description:
        'Filtered twice, both times by what the caller can read: the datasets they come from, and the runnables themselves. A scorer they could not run does not appear.\n',
      operationId: 'recentScorers',
    },
  })
  .post('/w/:workspace/ai_evals/experiments/run', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.runExperimentParams,
    body: WModel.runExperimentBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['ai_evals'],
      summary: 'run every case of a dataset as one immutable experiment',
      operationId: 'runExperiment',
    },
  })
  .post('/w/:workspace/ai_evals/experiments/collect', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.collectExperimentParams,
    query: WModel.collectExperimentQuery,
    response: { 200: WModel.collectExperimentResponse200 },
    detail: {
      tags: ['ai_evals'],
      summary: 'record what a run produced, so it outlives the jobs that produced it',
      description:
        "Called by a run's own flow as its last step. The answers and scores a run produced live in its jobs, which have their own retention; this copies them onto the run's rows. Reading a run does the same, so this is what covers a run nobody opened.\n",
      operationId: 'collectExperiment',
    },
  })
  .get('/w/:workspace/ai_evals/experiments/list_all', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listAllExperimentsParams,
    query: WModel.listAllExperimentsQuery,
    response: { 200: WModel.listAllExperimentsResponse200 },
    detail: {
      tags: ['ai_evals'],
      summary: 'list every experiment, across datasets',
      operationId: 'listAllExperiments',
    },
  })
  .get('/w/:workspace/ai_evals/experiments/results/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.experimentResultsParams,
    query: WModel.experimentResultsQuery,
    response: { 200: WModel.experimentResultsResponse200 },
    detail: {
      tags: ['ai_evals'],
      summary: "read an experiment's results, one row per case",
      operationId: 'experimentResults',
    },
  })
  .get('/w/:workspace/path_autocomplete/list_paths', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listPathAutocompletePathsParams,
    query: WModel.listPathAutocompletePathsQuery,
    response: { 200: WModel.listPathAutocompletePathsResponse200 },
    detail: {
      tags: ['path_autocomplete'],
      summary: 'list all paths in a workspace for client-side autocomplete',
      description:
        'Returns the flat list of all item paths visible to the caller across\nscripts, flows, apps, raw apps, variables, and resources. Intended to\nfeed an entirely client-side path autocomplete UI: the frontend fetches\nonce (server caches per caller for 60s) and performs all prefix/segment\ncomputation locally. Capped at 20,000 paths (5,000 per table).\n',
      operationId: 'listPathAutocompletePaths',
    },
  })
  .get('/w/:workspace/raw_apps/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listRawAppsParams,
    query: WModel.listRawAppsQuery,
    response: { 200: WModel.listRawAppsResponse200 },
    detail: { tags: ['raw_app'], summary: 'list all raw apps', operationId: 'listRawApps' },
  })
  .get('/w/:workspace/shared_ui/get', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getSharedUiParams,
    response: { 200: WModel.getSharedUiResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'get the workspace shared UI folder (full content)',
      operationId: 'getSharedUi',
    },
  })
  .get('/w/:workspace/shared_ui/list', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listSharedUiParams,
    response: { 200: WModel.listSharedUiResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'list paths/sizes of the workspace shared UI folder',
      operationId: 'listSharedUi',
    },
  })
  .get('/w/:workspace/shared_ui/version', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getSharedUiVersionParams,
    response: { 200: WModel.getSharedUiVersionResponse200 },
    detail: {
      tags: ['workspace'],
      summary: 'get the current version of the workspace shared UI folder',
      operationId: 'getSharedUiVersion',
    },
  })
  .put('/w/:workspace/shared_ui', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.updateSharedUiParams,
    body: WModel.updateSharedUiBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace'],
      summary: 'replace the workspace shared UI folder (admin only)',
      operationId: 'updateSharedUi',
    },
  })
  .get('/w/:workspace/ai/usage', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listAiUsageParams,
    query: WModel.listAiUsageQuery,
    response: { 200: WModel.listAiUsageResponse200 },
    detail: { tags: ['ai'], summary: 'list aggregated AI token usage', operationId: 'listAiUsage' },
  })
  .post('/w/:workspace/ai/usage', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.recordAiUsageParams,
    body: WModel.recordAiUsageBody,
    response: { 204: t.Void() },
    detail: {
      tags: ['ai'],
      summary: 'record AI token usage for the calling user',
      operationId: 'recordAiUsage',
    },
  })
  .post('/w/:workspace/ai_session_tools/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.callAiSessionToolParams,
    body: WModel.callAiSessionToolBody,
    response: { 200: WModel.callAiSessionToolResponse200 },
    detail: {
      tags: ['ai'],
      summary: "run one of the AI session's tools as the calling user",
      description:
        "The in-app chat's entry to the session toolset the MCP server also serves. Refused for job tokens and scoped tokens.",
      operationId: 'callAiSessionTool',
    },
  })
  .post('/w/:workspace/ai_session_tools/secret_request/open', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.openSecretRequestParams,
    body: WModel.openSecretRequestBody,
    response: { 200: WModel.openSecretRequestResponse200 },
    detail: {
      tags: ['ai'],
      summary: 'read the secret request a request_secret link carries',
      description:
        "The page an MCP client's request_secret link opens reads the card to draw from the link's signed token. Refused when the token is invalid, expired, or made for another user or workspace.",
      operationId: 'openSecretRequest',
    },
  })
  .get('/w/:workspace/ai/sessions/list', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listAiSessionBackupsParams,
    response: { 200: WModel.listAiSessionBackupsResponse200 },
    detail: {
      tags: ['ai'],
      summary: "list the calling user's AI session backups in the workspace object storage",
      operationId: 'listAiSessionBackups',
    },
  })
  .post('/w/:workspace/ai/sessions/pull', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.pullAiSessionBackupsParams,
    body: WModel.pullAiSessionBackupsBody,
    response: { 200: WModel.pullAiSessionBackupsResponse200 },
    detail: {
      tags: ['ai'],
      summary: 'fetch whole AI session backups',
      operationId: 'pullAiSessionBackups',
    },
  })
  .post('/w/:workspace/ai/sessions/push', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.pushAiSessionBackupsParams,
    body: WModel.pushAiSessionBackupsBody,
    response: { 200: WModel.pushAiSessionBackupsResponse200 },
    detail: {
      tags: ['ai'],
      summary: 'write changed pieces of AI sessions to their backups, and remove deleted ones',
      operationId: 'pushAiSessionBackups',
    },
  })
  .post('/w/:workspace/ai/shared_artifacts/share', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.shareAiArtifactParams,
    body: WModel.shareAiArtifactBody,
    response: { 200: 'SharedAiArtifactInfo' },
    detail: {
      tags: ['ai'],
      summary: 'share an AI session artifact with the workspace',
      description:
        'Stores a read-only copy that any member of the workspace can open by id. Sharing the same artifact again updates that copy, keeps its id, and restarts its retention window.\n',
      operationId: 'shareAiArtifact',
    },
  })
  .get('/w/:workspace/ai/shared_artifacts/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getAiArtifactShareStatusParams,
    query: WModel.getAiArtifactShareStatusQuery,
    response: { 200: WModel.getAiArtifactShareStatusResponse200 },
    detail: {
      tags: ['ai'],
      summary: "get the calling user's share of one of their AI session artifacts",
      operationId: 'getAiArtifactShareStatus',
    },
  })
  .get('/w/:workspace/ai/shared_artifacts/list', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listSharedAiArtifactsParams,
    response: { 200: WModel.listSharedAiArtifactsResponse200 },
    detail: {
      tags: ['ai'],
      summary: "list the workspace's live shared AI session artifacts",
      description:
        'Every share still inside its retention window, newest first, without its content. Capped at 500.\n',
      operationId: 'listSharedAiArtifacts',
    },
  })
  .get('/w/:workspace/ai/shared_artifacts/get/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getSharedAiArtifactParams,
    response: { 200: WModel.getSharedAiArtifactResponse200 },
    detail: {
      tags: ['ai'],
      summary: 'get a shared AI session artifact',
      operationId: 'getSharedAiArtifact',
    },
  })
  .delete('/w/:workspace/ai/shared_artifacts/delete/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.unshareAiArtifactParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['ai'],
      summary: 'stop sharing an AI session artifact',
      operationId: 'unshareAiArtifact',
    },
  })
  .post('/w/:workspace/ai/shared_sessions/share', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.shareAiSessionParams,
    body: WModel.shareAiSessionBody,
    response: { 200: 'SharedAiSessionInfo' },
    detail: {
      tags: ['ai'],
      summary: 'share an AI session transcript by link',
      description:
        'Stores a read-only snapshot of the session that members of the workspace can open by id, or anyone with the link once it is public. Sharing the same session again updates that snapshot and keeps its id.\n',
      operationId: 'shareAiSession',
    },
  })
  .get('/w/:workspace/ai/shared_sessions/status', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getAiSessionShareStatusParams,
    query: WModel.getAiSessionShareStatusQuery,
    response: { 200: WModel.getAiSessionShareStatusResponse200 },
    detail: {
      tags: ['ai'],
      summary: "get the calling user's share of one of their AI sessions",
      operationId: 'getAiSessionShareStatus',
    },
  })
  .get('/w/:workspace/ai/shared_sessions/list', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listSharedAiSessionsParams,
    response: { 200: WModel.listSharedAiSessionsResponse200 },
    detail: {
      tags: ['ai'],
      summary: "list the caller's shared AI sessions",
      description:
        "The caller's own shares and the ones they opened by link, most recently shared or opened first, without their snapshot. Capped at 500. `session_id` is set on the caller's own shares only, `opened_at` on the others.\n",
      operationId: 'listSharedAiSessions',
    },
  })
  .post('/w/:workspace/ai/shared_sessions/set_public/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.setAiSessionSharePublicParams,
    body: WModel.setAiSessionSharePublicBody,
    response: { 200: 'SharedAiSessionInfo' },
    detail: {
      tags: ['ai'],
      summary: 'make a shared AI session public, or reserve it to workspace members',
      operationId: 'setAiSessionSharePublic',
    },
  })
  .get('/w/:workspace/ai_u/shared_sessions/get/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getSharedAiSessionParams,
    response: { 200: WModel.getSharedAiSessionResponse200 },
    detail: {
      tags: ['ai'],
      summary: 'get a shared AI session',
      description:
        'A public share is served without authentication; any other one only to a member of the workspace.\n',
      operationId: 'getSharedAiSession',
    },
  })
  .delete('/w/:workspace/ai/shared_sessions/opened/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.forgetOpenedAiSessionParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['ai'],
      summary: "remove a shared AI session from the caller's list",
      description: 'The share stays readable by link; opening it again lists it again.\n',
      operationId: 'forgetOpenedAiSession',
    },
  })
  .delete('/w/:workspace/ai/shared_sessions/delete/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.unshareAiSessionParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['ai'],
      summary: 'stop sharing an AI session',
      operationId: 'unshareAiSession',
    },
  })
  .get('/w/:workspace/apps/get_data/v/:secretWithExtension', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getRawAppDataParams,
    response: { 200: t.Void() },
    detail: { tags: ['app'], summary: 'get raw app data by', operationId: 'getRawAppData' },
  })
  .get('/w/:workspace/apps/list_search', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listSearchAppParams,
    response: { 200: WModel.listSearchAppResponse200 },
    detail: { tags: ['app'], summary: 'list apps for search', operationId: 'listSearchApp' },
  })
  .get('/w/:workspace/apps/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listAppsParams,
    query: WModel.listAppsQuery,
    response: { 200: WModel.listAppsResponse200 },
    detail: { tags: ['app'], summary: 'list all apps', operationId: 'listApps' },
  })
  .post('/w/:workspace/apps/create', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createAppParams,
    body: WModel.createAppBody,
    response: { 201: t.Void() },
    detail: { tags: ['app'], summary: 'create app', operationId: 'createApp' },
  })
  .post('/w/:workspace/apps/create_raw', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createAppRawParams,
    body: WModel.createAppRawBody,
    response: { 201: t.Void() },
    detail: { tags: ['app'], summary: 'create app raw', operationId: 'createAppRaw' },
  })
  .get('/w/:workspace/apps/exists/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.existsAppParams,
    response: { 200: WModel.existsAppResponse200 },
    detail: { tags: ['app'], summary: 'does an app exisst at path', operationId: 'existsApp' },
  })
  .get('/w/:workspace/apps/get/p/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getAppByPathParams,
    query: WModel.getAppByPathQuery,
    response: { 200: WModel.getAppByPathResponse200 },
    detail: { tags: ['app'], summary: 'get app by path', operationId: 'getAppByPath' },
  })
  .post('/w/:workspace/apps/preview_sdk_token', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.mintPreviewSdkTokenParams,
    body: WModel.mintPreviewSdkTokenBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['app'],
      summary: "mint a frontend SDK token for the raw app editor's preview",
      operationId: 'mintPreviewSdkToken',
    },
  })
  .get('/w/:workspace/apps/embed_token/p/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getAppEmbedTokenByPathParams,
    query: WModel.getAppEmbedTokenByPathQuery,
    response: { 200: 'EmbedTokenResponse' },
    detail: {
      tags: ['app'],
      summary: 'get app embed token by path',
      operationId: 'getAppEmbedTokenByPath',
    },
  })
  .get('/w/:workspace/apps/get/lite/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getAppLiteByPathParams,
    response: { 200: 'AppWithLastVersion' },
    detail: { tags: ['app'], summary: 'get app lite by path', operationId: 'getAppLiteByPath' },
  })
  .get('/w/:workspace/apps/history/p/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getAppHistoryByPathParams,
    query: WModel.getAppHistoryByPathQuery,
    response: { 200: WModel.getAppHistoryByPathResponse200 },
    detail: {
      tags: ['app'],
      summary: 'get app history by path',
      operationId: 'getAppHistoryByPath',
    },
  })
  .get('/w/:workspace/apps/get_latest_version/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getAppLatestVersionParams,
    response: { 200: 'AppHistory' },
    detail: {
      tags: ['app'],
      summary: "get apps's latest version",
      operationId: 'getAppLatestVersion',
    },
  })
  .get(
    '/w/:workspace/apps/list_paths_from_workspace_runnable/:runnable_kind/:path',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: WModel.listAppPathsFromWorkspaceRunnableParams,
      response: { 200: WModel.listAppPathsFromWorkspaceRunnableResponse200 },
      detail: {
        tags: ['app'],
        summary: 'list app paths from workspace runnable',
        operationId: 'listAppPathsFromWorkspaceRunnable',
      },
    },
  )
  .post('/w/:workspace/apps/history_update/a/:id/v/:version', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.updateAppHistoryParams,
    body: WModel.updateAppHistoryBody,
    response: { 200: t.Void() },
    detail: { tags: ['app'], summary: 'update app history', operationId: 'updateAppHistory' },
  })
  .get('/w/:workspace/apps_u/guest_entry/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getGuestEntryParams,
    response: { 200: 'GuestEntry' },
    detail: {
      tags: ['app'],
      summary: 'whether the app behind a share secret admits guests',
      description:
        "Unauthenticated: what a signed-out visitor reads to learn that signing in would let them in. 404 unless the app's execution mode is `guest`, and never on a deployment where guests are unavailable (the shared cloud), so it says nothing about apps that are not open to guests. Discloses only the app path, to a caller already holding the share secret.",
      operationId: 'getGuestEntry',
    },
  })
  .get('/w/:workspace/apps_u/public_app/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getPublicAppBySecretParams,
    response: { 200: 'AppWithLastVersion' },
    detail: {
      tags: ['app'],
      summary: 'get public app by secret',
      operationId: 'getPublicAppBySecret',
    },
  })
  .get('/w/:workspace/apps_u/embed_token/:secret', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getAppEmbedTokenBySecretParams,
    query: WModel.getAppEmbedTokenBySecretQuery,
    response: { 200: 'EmbedTokenResponse' },
    detail: {
      tags: ['app'],
      summary: 'get app embed token by secret',
      operationId: 'getAppEmbedTokenBySecret',
    },
  })
  .get('/w/:workspace/apps_u/public_resource/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getPublicResourceParams,
    response: { 200: WModel.getPublicResourceResponse200 },
    detail: { tags: ['app'], summary: 'get public resource', operationId: 'get public resource' },
  })
  .get('/w/:workspace/apps/secret_of/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getPublicSecretOfAppParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['app'],
      summary: 'get public secret of app',
      operationId: 'getPublicSecretOfApp',
    },
  })
  .get('/w/:workspace/apps/secret_of_latest_version/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getPublicSecretOfLatestVersionOfAppParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['app'],
      summary: 'get public secret of latest version of an app bundle',
      operationId: 'getPublicSecretOfLatestVersionOfApp',
    },
  })
  .get('/w/:workspace/apps/get/v/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getAppByVersionParams,
    response: { 200: 'AppWithLastVersion' },
    detail: { tags: ['app'], summary: 'get app by version', operationId: 'getAppByVersion' },
  })
  .delete('/w/:workspace/apps/delete/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteAppParams,
    response: { 200: t.Void() },
    detail: { tags: ['app'], summary: 'delete app', operationId: 'deleteApp' },
  })
  .post('/w/:workspace/apps/update/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.updateAppParams,
    body: WModel.updateAppBody,
    response: { 200: 'AppDeployed' },
    detail: { tags: ['app'], summary: 'update app', operationId: 'updateApp' },
  })
  .post('/w/:workspace/apps/create_raw_source', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createAppRawSourceParams,
    body: WModel.createAppRawSourceBody,
    response: { 201: t.Void() },
    detail: {
      tags: ['app'],
      summary:
        "create a raw app from its sources, compiling them on a worker (which runs the app's own dependencies to do so)",
      operationId: 'createAppRawSource',
    },
  })
  .post('/w/:workspace/apps/update_raw_source/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.updateAppRawSourceParams,
    body: WModel.updateAppRawSourceBody,
    response: { 200: 'AppDeployed' },
    detail: {
      tags: ['app'],
      summary:
        "update a raw app from its sources, compiling them on a worker (which runs the app's own dependencies to do so)",
      operationId: 'updateAppRawSource',
    },
  })
  .post('/w/:workspace/apps/update_raw/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.updateAppRawParams,
    body: WModel.updateAppRawBody,
    response: { 200: 'AppDeployed' },
    detail: { tags: ['app'], summary: 'update app', operationId: 'updateAppRaw' },
  })
  .get('/w/:workspace/apps/custom_path_exists/:custom_path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.customPathExistsParams,
    response: { 200: WModel.customPathExistsResponse200 },
    detail: {
      tags: ['app'],
      summary: 'check if custom path exists',
      operationId: 'customPathExists',
    },
  })
  .post('/w/:workspace/apps/sign_s3_objects', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.signS3ObjectsParams,
    body: WModel.signS3ObjectsBody,
    response: { 200: WModel.signS3ObjectsResponse200 },
    detail: {
      tags: ['app'],
      summary:
        'sign s3 objects (caller must have S3 read permission on each key); the signed URLs can then be used by anonymous users in public apps',
      operationId: 'signS3Objects',
    },
  })
  .post('/w/:workspace/apps_u/execute_component/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.executeComponentParams,
    body: WModel.executeComponentBody,
    response: { 200: t.Void() },
    detail: { tags: ['app'], summary: 'executeComponent', operationId: 'executeComponent' },
  })
  .post('/w/:workspace/apps_u/upload_s3_file/:path', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.uploadS3FileFromAppParams,
    query: WModel.uploadS3FileFromAppQuery,
    body: WModel.uploadS3FileFromAppBody,
    response: { 200: WModel.uploadS3FileFromAppResponse200 },
    detail: {
      tags: ['app'],
      summary: 'upload s3 file from app',
      operationId: 'uploadS3FileFromApp',
    },
  })
  .delete('/w/:workspace/apps_u/delete_s3_file', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteS3FileFromAppParams,
    query: WModel.deleteS3FileFromAppQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['app'],
      summary: 'delete s3 file from app',
      operationId: 'deleteS3FileFromApp',
    },
  })
  .get('/w/:workspace/apps_u/load_file_metadata/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.appLoadFileMetadataParams,
    query: WModel.appLoadFileMetadataQuery,
    response: { 200: 'WindmillFileMetadata' },
    detail: {
      tags: ['app'],
      summary: 'Load metadata of an s3 file on-behalf of the app author (deployed app)',
      operationId: 'appLoadFileMetadata',
    },
  })
  .get('/w/:workspace/apps_u/load_file_preview/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.appLoadFilePreviewParams,
    query: WModel.appLoadFilePreviewQuery,
    response: { 200: 'WindmillFilePreview' },
    detail: {
      tags: ['app'],
      summary: 'Load a preview of an s3 file on-behalf of the app author (deployed app)',
      operationId: 'appLoadFilePreview',
    },
  })
  .get('/w/:workspace/apps_u/load_parquet_preview/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.appLoadParquetPreviewParams,
    query: WModel.appLoadParquetPreviewQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['app'],
      summary: 'Load a preview of a parquet file on-behalf of the app author (deployed app)',
      operationId: 'appLoadParquetPreview',
    },
  })
  .get('/w/:workspace/apps_u/load_csv_preview/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.appLoadCsvPreviewParams,
    query: WModel.appLoadCsvPreviewQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['app'],
      summary: 'Load a preview of a csv file on-behalf of the app author (deployed app)',
      operationId: 'appLoadCsvPreview',
    },
  })
  .get('/w/:workspace/apps_u/load_table_count/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.appLoadTableCountParams,
    query: WModel.appLoadTableCountQuery,
    response: { 200: WModel.appLoadTableCountResponse200 },
    detail: {
      tags: ['app'],
      summary: 'Load the table row count on-behalf of the app author (deployed app)',
      operationId: 'appLoadTableCount',
    },
  })
  .get('/w/:workspace/apps_u/download_s3_parquet_file_as_csv/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.appDownloadS3ParquetFileAsCsvParams,
    query: WModel.appDownloadS3ParquetFileAsCsvQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['app'],
      summary: 'Download a parquet s3 file as csv on-behalf of the app author (deployed app)',
      operationId: 'appDownloadS3ParquetFileAsCsv',
    },
  })
  .post('/w/:workspace/jobs/run/f/:path', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.runFlowByPathParams,
    query: WModel.runFlowByPathQuery,
    body: 'ScriptArgs',
    response: { 201: t.Void(), 409: t.Void() },
    detail: { tags: ['job'], summary: 'run flow by path', operationId: 'runFlowByPath' },
  })
  .post('/w/:workspace/jobs/run/fv/:version', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.runFlowByVersionParams,
    query: WModel.runFlowByVersionQuery,
    body: 'ScriptArgs',
    response: { 201: t.Void(), 409: t.Void() },
    detail: { tags: ['job'], summary: 'run flow by version', operationId: 'runFlowByVersion' },
  })
  .post('/w/:workspace/jobs/run/batch_rerun_jobs', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.batchReRunJobsParams,
    body: WModel.batchReRunJobsBody,
    response: { 201: t.Void() },
    detail: {
      tags: ['job'],
      summary: 're-run multiple jobs',
      description:
        "Re-runs each job and marks every failed or canceled original that was re-run as resolved, with the new job's id in its note. Operators re-run without resolving.",
      operationId: 'batchReRunJobs',
    },
  })
  .post('/w/:workspace/jobs/restart/f/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.restartFlowAtStepParams,
    query: WModel.restartFlowAtStepQuery,
    body: WModel.restartFlowAtStepBody,
    response: { 201: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'restart a completed flow at a given step',
      operationId: 'restartFlowAtStep',
    },
  })
  .post('/w/:workspace/jobs/run/h/:hash', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.runScriptByHashParams,
    query: WModel.runScriptByHashQuery,
    body: WModel.runScriptByHashBody,
    response: { 201: t.Void() },
    detail: { tags: ['job'], summary: 'run script by hash', operationId: 'runScriptByHash' },
  })
  .post('/w/:workspace/jobs/run/preview', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.runScriptPreviewParams,
    query: WModel.runScriptPreviewQuery,
    body: 'Preview',
    response: { 201: t.Void() },
    detail: { tags: ['job'], summary: 'run script preview', operationId: 'runScriptPreview' },
  })
  .post('/w/:workspace/jobs/run_inline/preview', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.runScriptPreviewInlineParams,
    body: 'PreviewInline',
    response: { 200: WModel.runScriptPreviewInlineResponse200 },
    detail: {
      tags: ['job'],
      summary: 'run script preview without starting a new job',
      operationId: 'runScriptPreviewInline',
    },
  })
  .post('/w/:workspace/jobs/run_inline/p/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.runScriptByPathInlineParams,
    body: 'InlineScriptArgs',
    response: { 200: WModel.runScriptByPathInlineResponse200 },
    detail: {
      tags: ['job'],
      summary: 'run script by path without starting a new job',
      operationId: 'runScriptByPathInline',
    },
  })
  .post('/w/:workspace/jobs/run_inline/h/:hash', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.runScriptByHashInlineParams,
    body: 'InlineScriptArgs',
    response: { 200: WModel.runScriptByHashInlineResponse200 },
    detail: {
      tags: ['job'],
      summary: 'run script by hash without starting a new job',
      operationId: 'runScriptByHashInline',
    },
  })
  .post('/w/:workspace/jobs/run_wait_result/preview', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.runScriptPreviewAndWaitResultParams,
    body: 'Preview',
    response: { 200: WModel.runScriptPreviewAndWaitResultResponse200 },
    detail: {
      tags: ['job'],
      summary: 'run script preview and wait for result',
      operationId: 'runScriptPreviewAndWaitResult',
    },
  })
  .post('/w/:workspace/jobs/workflow_as_code/:job_id/:entrypoint', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.runCodeWorkflowTaskParams,
    body: 'WorkflowTask',
    response: { 201: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'run code-workflow task',
      operationId: 'runCodeWorkflowTask',
    },
  })
  .post('/w/:workspace/jobs/run/dependencies', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.runRawScriptDependenciesParams,
    body: WModel.runRawScriptDependenciesBody,
    response: { 201: WModel.runRawScriptDependenciesResponse201 },
    detail: {
      tags: ['job'],
      summary: 'run a one-off dependencies job',
      operationId: 'runRawScriptDependencies',
    },
  })
  .post('/w/:workspace/jobs/run/dependencies_async', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.runRawScriptDependenciesAsyncParams,
    body: WModel.runRawScriptDependenciesAsyncBody,
    response: { 201: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'queue a one-off dependencies job and return the job uuid',
      operationId: 'runRawScriptDependenciesAsync',
    },
  })
  .post('/w/:workspace/jobs/run/flow_dependencies_async', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.runFlowDependenciesAsyncParams,
    body: WModel.runFlowDependenciesAsyncBody,
    response: { 201: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'queue a one-off flow dependencies job and return the job uuid',
      operationId: 'runFlowDependenciesAsync',
    },
  })
  .post('/w/:workspace/jobs/run/flow_test/:path', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.runFlowTestParams,
    query: WModel.runFlowTestQuery,
    body: WModel.runFlowTestBody,
    response: { 201: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'run a deployed flow with some steps overridden, for tests',
      description:
        'Runs the latest deployed version of the flow as a flow preview, with each step named in `steps` either mocked (`{"return_value": ...}`) or replaced by a function of the code of `caller_job_id` (`{"function": "<name>"}`), called with the step\'s inputs. Needs the same rights as a flow preview.',
      operationId: 'runFlowTest',
    },
  })
  .post('/w/:workspace/jobs/run/preview_flow', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.runFlowPreviewParams,
    query: WModel.runFlowPreviewQuery,
    body: 'FlowPreview',
    response: { 201: t.Void(), 409: t.Void() },
    detail: { tags: ['job'], summary: 'run flow preview', operationId: 'runFlowPreview' },
  })
  .post('/w/:workspace/jobs/run/agent/:path', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.runAgentParams,
    query: WModel.runAgentQuery,
    body: WModel.runAgentBody,
    response: { 201: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'run a saved AI agent',
      description:
        "Runs the `ai_agent` resource at `path` as stored, for any caller who can read it\n(operators included). The run is the caller's, or the agent's `on_behalf_of` when its\n`run_on_behalf_of` is set; the caller's inputs may then not reference variables or\nresources. With `memory_id`, the run is a turn\nof the caller's conversation with the agent; without, a single run.\n",
      operationId: 'runAgent',
    },
  })
  .post('/w/:workspace/jobs/run_wait_result/preview_flow', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.runFlowPreviewAndWaitResultParams,
    query: WModel.runFlowPreviewAndWaitResultQuery,
    body: 'FlowPreview',
    response: { 200: WModel.runFlowPreviewAndWaitResultResponse200, 409: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'run flow preview and wait for result',
      operationId: 'runFlowPreviewAndWaitResult',
    },
  })
  .post('/w/:workspace/jobs/run/dynamic_select', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.runDynamicSelectParams,
    body: 'DynamicInputData',
    response: { 201: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'run dynamic select helper function',
      operationId: 'runDynamicSelect',
    },
  })
  .get('/w/:workspace/jobs/queue/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listQueueParams,
    query: WModel.listQueueQuery,
    response: { 200: WModel.listQueueResponse200 },
    detail: { tags: ['job'], summary: 'list all queued jobs', operationId: 'listQueue' },
  })
  .get('/w/:workspace/jobs/queue/count', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getQueueCountParams,
    query: WModel.getQueueCountQuery,
    response: { 200: WModel.getQueueCountResponse200 },
    detail: { tags: ['job'], summary: 'get queue count', operationId: 'getQueueCount' },
  })
  .get('/w/:workspace/jobs/oldest', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getOldestJobParams,
    query: WModel.getOldestJobQuery,
    response: { 200: WModel.getOldestJobResponse200 },
    detail: {
      tags: ['job'],
      summary: 'get the creation date of the oldest job',
      operationId: 'getOldestJob',
    },
  })
  .get('/w/:workspace/jobs/completed/count', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getCompletedCountParams,
    response: { 200: WModel.getCompletedCountResponse200 },
    detail: { tags: ['job'], summary: 'get completed count', operationId: 'getCompletedCount' },
  })
  .get('/w/:workspace/jobs/completed/count_jobs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.countCompletedJobsParams,
    query: WModel.countCompletedJobsQuery,
    response: { 200: WModel.countCompletedJobsResponse200 },
    detail: {
      tags: ['job'],
      summary: 'count number of completed jobs with filter',
      operationId: 'countCompletedJobs',
    },
  })
  .get('/w/:workspace/jobs/list_filtered_uuids', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listFilteredJobsUuidsParams,
    query: WModel.listFilteredJobsUuidsQuery,
    response: { 200: WModel.listFilteredJobsUuidsResponse200 },
    detail: {
      tags: ['job'],
      summary: 'get the ids of all jobs matching the given filters',
      operationId: 'listFilteredJobsUuids',
    },
  })
  .get('/w/:workspace/jobs/queue/list_filtered_uuids', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listFilteredQueueUuidsParams,
    query: WModel.listFilteredQueueUuidsQuery,
    response: { 200: WModel.listFilteredQueueUuidsResponse200 },
    detail: {
      tags: ['job'],
      summary: 'get the ids of all queued jobs matching the given filters',
      operationId: 'listFilteredQueueUuids',
    },
  })
  .post('/w/:workspace/jobs/queue/run_now/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.runQueuedJobNowParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'start a queued job scheduled for later now',
      description:
        "Moves the start of a queued job that is waiting for a future time (scheduled, debounced,\nre-scheduled by a concurrency limit, or a flow step waiting on a sleep or a retry delay)\nto now, keeping the same job id. A job with a\nconcurrency limit is still checked against its limit when it is pulled. A schedule's\nupcoming tick is refused, since the schedule would queue that tick again.\n",
      operationId: 'runQueuedJobNow',
    },
  })
  .post('/w/:workspace/jobs/queue/cancel_selection', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.cancelSelectionParams,
    query: WModel.cancelSelectionQuery,
    body: WModel.cancelSelectionBody,
    response: { 200: WModel.cancelSelectionResponse200 },
    detail: {
      tags: ['job'],
      summary: 'cancel jobs based on the given uuids',
      operationId: 'cancelSelection',
    },
  })
  .get('/w/:workspace/jobs/get_otel_traces/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getJobOtelTracesParams,
    response: { 200: WModel.getJobOtelTracesResponse200 },
    detail: {
      tags: ['job'],
      summary: 'get OpenTelemetry traces for a job',
      operationId: 'getJobOtelTraces',
    },
  })
  .post(
    '/w/:workspace/trigger/:trigger_kind/resume_suspended_trigger_jobs/:trigger_path',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: WModel.resumeSuspendedTriggerJobsParams,
      body: WModel.resumeSuspendedTriggerJobsBody,
      response: { 200: WModel.resumeSuspendedTriggerJobsResponse200 },
      detail: {
        tags: ['trigger'],
        summary: 'resume all suspended jobs for a specific trigger',
        operationId: 'resumeSuspendedTriggerJobs',
      },
    },
  )
  .post(
    '/w/:workspace/trigger/:trigger_kind/cancel_suspended_trigger_jobs/:trigger_path',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: WModel.cancelSuspendedTriggerJobsParams,
      body: WModel.cancelSuspendedTriggerJobsBody,
      response: { 200: WModel.cancelSuspendedTriggerJobsResponse200 },
      detail: {
        tags: ['trigger'],
        summary: 'cancel all suspended jobs for a specific trigger',
        operationId: 'cancelSuspendedTriggerJobs',
      },
    },
  )
  .get('/w/:workspace/jobs/completed/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listCompletedJobsParams,
    query: WModel.listCompletedJobsQuery,
    response: { 200: WModel.listCompletedJobsResponse200 },
    detail: { tags: ['job'], summary: 'list all completed jobs', operationId: 'listCompletedJobs' },
  })
  .get('/w/:workspace/jobs/completed/export', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.exportCompletedJobsParams,
    query: WModel.exportCompletedJobsQuery,
    response: { 200: WModel.exportCompletedJobsResponse200 },
    detail: {
      tags: ['job'],
      summary: 'export all completed jobs for backup/migration',
      operationId: 'exportCompletedJobs',
    },
  })
  .post('/w/:workspace/jobs/completed/import', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.importCompletedJobsParams,
    body: WModel.importCompletedJobsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'import completed jobs from backup/migration',
      operationId: 'importCompletedJobs',
    },
  })
  .get('/w/:workspace/jobs/queue/export', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.exportQueuedJobsParams,
    query: WModel.exportQueuedJobsQuery,
    response: { 200: WModel.exportQueuedJobsResponse200 },
    detail: {
      tags: ['job'],
      summary: 'export all queued jobs for backup/migration',
      operationId: 'exportQueuedJobs',
    },
  })
  .post('/w/:workspace/jobs/queue/import', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.importQueuedJobsParams,
    body: WModel.importQueuedJobsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'import queued jobs from backup/migration',
      operationId: 'importQueuedJobs',
    },
  })
  .post('/w/:workspace/jobs/delete', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteJobsParams,
    body: WModel.deleteJobsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'delete jobs by IDs from all related tables',
      operationId: 'deleteJobs',
    },
  })
  .get('/w/:workspace/jobs/recent_runs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listRecentRunsParams,
    query: WModel.listRecentRunsQuery,
    response: { 200: WModel.listRecentRunsResponse200 },
    detail: {
      tags: ['job'],
      summary: 'list what ran recently, one entry per script, flow or agent',
      operationId: 'listRecentRuns',
    },
  })
  .post('/w/:workspace/jobs/recent_runs/hide', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.hideRecentRunItemsParams,
    body: 'RecentRunItemRefs',
    response: { 200: t.Void() },
    detail: {
      tags: ['job'],
      summary: "hide items from the caller's recently run list",
      operationId: 'hideRecentRunItems',
    },
  })
  .post('/w/:workspace/jobs/recent_runs/unhide', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.unhideRecentRunItemsParams,
    body: 'RecentRunItemRefs',
    response: { 200: t.Void() },
    detail: {
      tags: ['job'],
      summary: "bring items back to the caller's recently run list",
      operationId: 'unhideRecentRunItems',
    },
  })
  .get('/w/:workspace/jobs/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listJobsParams,
    query: WModel.listJobsQuery,
    response: { 200: WModel.listJobsResponse200 },
    detail: { tags: ['job'], summary: 'list all jobs', operationId: 'listJobs' },
  })
  .get('/w/:workspace/jobs_u/get/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getJobParams,
    query: WModel.getJobQuery,
    response: { 200: 'Job' },
    detail: { tags: ['job'], summary: 'get job', operationId: 'getJob' },
  })
  .get('/w/:workspace/jobs_u/get_root_job_id/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getRootJobIdParams,
    response: { 200: WModel.getRootJobIdResponse200 },
    detail: { tags: ['job'], summary: 'get root job id', operationId: 'getRootJobId' },
  })
  .get('/w/:workspace/jobs/worker_is_draining/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.workerIsDrainingParams,
    response: { 200: WModel.workerIsDrainingResponse200 },
    detail: {
      tags: ['job'],
      summary: 'whether the worker running this job is draining',
      description:
        'True once the worker running the job has received its shutdown signal. The worker\nstill waits for the job to finish, so a long-running job can poll this to exit early.\nFalse when the job is not currently running on a worker.\n',
      operationId: 'workerIsDraining',
    },
  })
  .get('/w/:workspace/jobs_u/get_logs/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getJobLogsParams,
    query: WModel.getJobLogsQuery,
    response: { 200: t.Void() },
    detail: { tags: ['job'], summary: 'get job logs', operationId: 'getJobLogs' },
  })
  .get('/w/:workspace/jobs_u/get_flow_all_logs/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getFlowAllLogsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'get all logs for a flow job',
      operationId: 'getFlowAllLogs',
    },
  })
  .get('/w/:workspace/jobs_u/get_flow_all_logs_structured/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getFlowAllLogsStructuredParams,
    response: { 200: WModel.getFlowAllLogsStructuredResponse200 },
    detail: {
      tags: ['job'],
      summary: 'get all logs for a flow job in a structured format',
      operationId: 'getFlowAllLogsStructured',
    },
  })
  .get('/w/:workspace/jobs_u/get_flow_all_results/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getFlowAllResultsParams,
    query: WModel.getFlowAllResultsQuery,
    response: { 200: WModel.getFlowAllResultsResponse200 },
    detail: {
      tags: ['job'],
      summary: "get statuses and truncated results for all jobs of a flow job's execution tree",
      operationId: 'getFlowAllResults',
    },
  })
  .get('/w/:workspace/jobs_u/get_completed_logs_tail/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getCompletedJobLogsTailParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'get completed job logs tail',
      operationId: 'getCompletedJobLogsTail',
    },
  })
  .get('/w/:workspace/jobs_u/get_args/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getJobArgsParams,
    response: { 200: WModel.getJobArgsResponse200 },
    detail: { tags: ['job'], summary: 'get job args', operationId: 'getJobArgs' },
  })
  .post('/w/:workspace/jobs_u/queue/get_started_at_by_ids', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.getStartedAtByIdsParams,
    body: WModel.getStartedAtByIdsBody,
    response: { 200: WModel.getStartedAtByIdsResponse200 },
    detail: { tags: ['job'], summary: 'get started at by ids', operationId: 'getStartedAtByIds' },
  })
  .get('/w/:workspace/jobs_u/getupdate/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getJobUpdatesParams,
    query: WModel.getJobUpdatesQuery,
    response: { 200: WModel.getJobUpdatesResponse200 },
    detail: { tags: ['job'], summary: 'get job updates', operationId: 'getJobUpdates' },
  })
  .get('/w/:workspace/jobs_u/getupdate_sse/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getJobUpdatesSSEParams,
    query: WModel.getJobUpdatesSSEQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'get job updates via server-sent events',
      operationId: 'getJobUpdatesSSE',
    },
  })
  .get('/w/:workspace/jobs_u/get_log_file/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getLogFileFromStoreParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'get log file from object store',
      operationId: 'getLogFileFromStore',
    },
  })
  .get('/w/:workspace/jobs_u/get_flow_debug_info/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getFlowDebugInfoParams,
    response: { 200: WModel.getFlowDebugInfoResponse200 },
    detail: { tags: ['job'], summary: 'get flow debug info', operationId: 'getFlowDebugInfo' },
  })
  .get('/w/:workspace/jobs_u/completed/get/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getCompletedJobParams,
    response: { 200: 'CompletedJob' },
    detail: { tags: ['job'], summary: 'get completed job', operationId: 'getCompletedJob' },
  })
  .get('/w/:workspace/jobs_u/completed/get_result/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getCompletedJobResultParams,
    query: WModel.getCompletedJobResultQuery,
    response: { 200: WModel.getCompletedJobResultResponse200 },
    detail: {
      tags: ['job'],
      summary: 'get completed job result',
      operationId: 'getCompletedJobResult',
    },
  })
  .get('/w/:workspace/jobs_u/completed/get_result_shape/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getCompletedJobResultShapeParams,
    query: WModel.getCompletedJobResultShapeQuery,
    response: { 200: WModel.getCompletedJobResultShapeResponse200 },
    detail: {
      tags: ['job'],
      summary: "get the outline of a completed job's result",
      description:
        "The JSON length and keys of a completed job's result, or of the value at `json_path`\nin it, and the same for each of the first 100 elements of a list. Lets a viewer offer\nthe parts of a result too large to send inline without reading all of it.\n",
      operationId: 'getCompletedJobResultShape',
    },
  })
  .get('/w/:workspace/jobs_u/completed/get_result_maybe/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getCompletedJobResultMaybeParams,
    query: WModel.getCompletedJobResultMaybeQuery,
    response: { 200: WModel.getCompletedJobResultMaybeResponse200 },
    detail: {
      tags: ['job'],
      summary: 'get completed job result if job is completed',
      operationId: 'getCompletedJobResultMaybe',
    },
  })
  .get('/w/:workspace/jobs_u/completed/get_timing/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getCompletedJobTimingParams,
    response: { 200: WModel.getCompletedJobTimingResponse200 },
    detail: {
      tags: ['job'],
      summary: 'get completed job timing',
      operationId: 'getCompletedJobTiming',
    },
  })
  .get('/w/:workspace/jobs_u/dispatch_events/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listDispatchEventsParams,
    response: { 200: WModel.listDispatchEventsResponse200 },
    detail: {
      tags: ['job'],
      summary: 'list asset-trigger dispatch events for a producer job',
      description:
        "Returns the chronological log of decisions the asset-trigger dispatcher made after this producer job completed. Each row is one (subscriber, asset write) decision: `dispatched` (with `child_job_id`), `join_pending` (with `received_inputs` / `required_inputs` / `partition`), or `skipped` (with `reason`). Rows are reaped automatically when the producer's `v2_job` row is deleted by the retention sweep.\n",
      operationId: 'listDispatchEvents',
    },
  })
  .get('/w/:workspace/jobs/asset_dispatch_edges', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listAssetDispatchEdgesParams,
    query: WModel.listAssetDispatchEdgesQuery,
    response: { 200: WModel.listAssetDispatchEdgesResponse200 },
    detail: {
      tags: ['job'],
      summary: 'list asset-cascade producer→child job edges for a folder',
      description:
        "Returns the `dispatched` asset-trigger edges (producer job → child job) whose subscriber lives under `path_start`. Lets a pipeline view reconstruct the cascade tree of a folder by job id and group connected runs. Visibility follows the producer job's RLS.\n",
      operationId: 'listAssetDispatchEdges',
    },
  })
  .post('/w/:workspace/jobs/completed/delete/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteCompletedJobParams,
    response: { 200: 'CompletedJob' },
    detail: {
      tags: ['job'],
      summary: 'delete completed job (erase content but keep run id)',
      operationId: 'deleteCompletedJob',
    },
  })
  .post('/w/:workspace/jobs/completed/resolve', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.resolveCompletedJobsParams,
    body: WModel.resolveCompletedJobsBody,
    response: { 200: WModel.resolveCompletedJobsResponse200 },
    detail: {
      tags: ['job'],
      summary: 'mark failed or canceled jobs as resolved',
      description:
        'Marks failed or canceled jobs as handled so triage surfaces stop showing them as unhandled. The job status itself is unchanged. Returns the ids actually resolved: ids that are not visible to the caller or neither failed nor were canceled are silently skipped.',
      operationId: 'resolveCompletedJobs',
    },
  })
  .post('/w/:workspace/jobs/completed/unresolve', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.unresolveCompletedJobsParams,
    body: WModel.unresolveCompletedJobsBody,
    response: { 200: WModel.unresolveCompletedJobsResponse200 },
    detail: {
      tags: ['job'],
      summary: 'remove the resolution of failed jobs',
      operationId: 'unresolveCompletedJobs',
    },
  })
  .post('/w/:workspace/jobs_u/queue/cancel/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.cancelQueuedJobParams,
    body: WModel.cancelQueuedJobBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'cancel queued or running job',
      operationId: 'cancelQueuedJob',
    },
  })
  .post('/w/:workspace/jobs_u/queue/cancel_persistent/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.cancelPersistentQueuedJobsParams,
    body: WModel.cancelPersistentQueuedJobsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'cancel all queued jobs for persistent script',
      operationId: 'cancelPersistentQueuedJobs',
    },
  })
  .post('/w/:workspace/jobs_u/queue/force_cancel/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.forceCancelQueuedJobParams,
    body: WModel.forceCancelQueuedJobBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'force cancel queued job',
      operationId: 'forceCancelQueuedJob',
    },
  })
  .get('/w/:workspace/jobs/queue/position/:scheduled_for', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getQueuePositionParams,
    response: { 200: WModel.getQueuePositionResponse200 },
    detail: {
      tags: ['job'],
      summary: 'get queue position for a job',
      operationId: 'getQueuePosition',
    },
  })
  .get('/w/:workspace/jobs/queue/scheduled_for/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getScheduledForParams,
    response: { 200: WModel.getScheduledForResponse200 },
    detail: {
      tags: ['job'],
      summary: 'get scheduled for timestamp for a job',
      operationId: 'getScheduledFor',
    },
  })
  .get('/w/:workspace/jobs/job_signature/:id/:resume_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.createJobSignatureParams,
    query: WModel.createJobSignatureQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'create an HMac signature given a job id and a resume id',
      operationId: 'createJobSignature',
    },
  })
  .get('/w/:workspace/jobs/resume_urls/:id/:resume_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getResumeUrlsParams,
    query: WModel.getResumeUrlsQuery,
    response: { 200: WModel.getResumeUrlsResponse200 },
    detail: {
      tags: ['job'],
      summary: 'get resume urls given a job_id, resume_id and a nonce to resume a flow',
      operationId: 'getResumeUrls',
    },
  })
  .get('/w/:workspace/jobs/wac_approval_urls/:id/:step_key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getWacApprovalUrlsParams,
    query: WModel.getWacApprovalUrlsQuery,
    response: { 200: WModel.getWacApprovalUrlsResponse200 },
    detail: {
      tags: ['job'],
      summary:
        'get the resume urls bound to a specific wait_for_approval step of a workflow-as-code job',
      operationId: 'getWacApprovalUrls',
    },
  })
  .get('/w/:workspace/jobs/slack_approval/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getSlackApprovalPayloadParams,
    query: WModel.getSlackApprovalPayloadQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'generate interactive slack approval for suspended job',
      operationId: 'getSlackApprovalPayload',
    },
  })
  .get('/w/:workspace/jobs/teams_approval/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getTeamsApprovalPayloadParams,
    query: WModel.getTeamsApprovalPayloadQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'generate interactive teams approval for suspended job',
      operationId: 'getTeamsApprovalPayload',
    },
  })
  .post('/w/:workspace/jobs_u/flow/resume_suspended/:job_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.resumeSuspendedParams,
    body: WModel.resumeSuspendedBody,
    response: { 201: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'resume or cancel a suspended flow/WAC job',
      description:
        'Resume or cancel a suspended flow/WAC job. Uses approval rules to determine authorization. Either a valid approval_token or an authenticated session is required.\n',
      operationId: 'resumeSuspended',
    },
  })
  .get('/w/:workspace/jobs_u/flow/approval_info/:job_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getApprovalInfoParams,
    query: WModel.getApprovalInfoQuery,
    response: { 200: WModel.getApprovalInfoResponse200 },
    detail: {
      tags: ['job'],
      summary: 'get approval info for a suspended flow/WAC job',
      description:
        'Get approval info for a suspended flow/WAC job. Returns form schema, approval rules, and whether the current user can approve. Either a valid token query parameter or an authenticated session is required.\n',
      operationId: 'getApprovalInfo',
    },
  })
  .get('/w/:workspace/jobs_u/resume/:id/:resume_id/:signature', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.resumeSuspendedJobGetParams,
    query: WModel.resumeSuspendedJobGetQuery,
    response: { 201: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'resume a job for a suspended flow',
      operationId: 'resumeSuspendedJobGet',
    },
  })
  .post('/w/:workspace/jobs_u/resume/:id/:resume_id/:signature', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.resumeSuspendedJobPostParams,
    query: WModel.resumeSuspendedJobPostQuery,
    body: WModel.resumeSuspendedJobPostBody,
    response: { 201: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'resume a job for a suspended flow',
      operationId: 'resumeSuspendedJobPost',
    },
  })
  .get('/w/:workspace/jobs/flow/user_states/:id/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getFlowUserStateParams,
    response: { 200: WModel.getFlowUserStateResponse200 },
    detail: {
      tags: ['job'],
      summary: 'get flow user state at a given key',
      operationId: 'getFlowUserState',
    },
  })
  .post('/w/:workspace/jobs/flow/user_states/:id/:key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.setFlowUserStateParams,
    body: WModel.setFlowUserStateBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'set flow user state at a given key',
      operationId: 'setFlowUserState',
    },
  })
  .post('/w/:workspace/jobs/flow/resume/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.resumeSuspendedFlowAsOwnerParams,
    body: WModel.resumeSuspendedFlowAsOwnerBody,
    response: { 201: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'resume a job for a suspended flow as an owner',
      operationId: 'resumeSuspendedFlowAsOwner',
    },
  })
  .get('/w/:workspace/jobs_u/cancel/:id/:resume_id/:signature', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.cancelSuspendedJobGetParams,
    query: WModel.cancelSuspendedJobGetQuery,
    response: { 201: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'cancel a job for a suspended flow',
      operationId: 'cancelSuspendedJobGet',
    },
  })
  .post('/w/:workspace/jobs_u/cancel/:id/:resume_id/:signature', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.cancelSuspendedJobPostParams,
    query: WModel.cancelSuspendedJobPostQuery,
    body: WModel.cancelSuspendedJobPostBody,
    response: { 201: t.Void() },
    detail: {
      tags: ['job'],
      summary: 'cancel a job for a suspended flow',
      operationId: 'cancelSuspendedJobPost',
    },
  })
  .get('/w/:workspace/jobs_u/get_flow/:id/:resume_id/:signature', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getSuspendedJobFlowParams,
    query: WModel.getSuspendedJobFlowQuery,
    response: { 200: WModel.getSuspendedJobFlowResponse200 },
    detail: {
      tags: ['job'],
      summary: 'get parent flow job of suspended job',
      operationId: 'getSuspendedJobFlow',
    },
  })
  .post('/w/:workspace/schedules/create', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createScheduleParams,
    body: 'NewSchedule',
    response: { 201: t.Void() },
    detail: { tags: ['schedule'], summary: 'create schedule', operationId: 'createSchedule' },
  })
  .post('/w/:workspace/schedules/update/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.updateScheduleParams,
    body: 'EditSchedule',
    response: { 200: t.Void() },
    detail: { tags: ['schedule'], summary: 'update schedule', operationId: 'updateSchedule' },
  })
  .post('/w/:workspace/schedules/setenabled/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.setScheduleEnabledParams,
    body: WModel.setScheduleEnabledBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['schedule'],
      summary: 'set enabled schedule',
      operationId: 'setScheduleEnabled',
    },
  })
  .delete('/w/:workspace/schedules/delete/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteScheduleParams,
    response: { 200: t.Void() },
    detail: { tags: ['schedule'], summary: 'delete schedule', operationId: 'deleteSchedule' },
  })
  .get('/w/:workspace/schedules/get/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getScheduleParams,
    query: WModel.getScheduleQuery,
    response: { 200: WModel.getScheduleResponse200 },
    detail: { tags: ['schedule'], summary: 'get schedule', operationId: 'getSchedule' },
  })
  .get('/w/:workspace/schedules/exists/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.existsScheduleParams,
    response: { 200: WModel.existsScheduleResponse200 },
    detail: { tags: ['schedule'], summary: 'does schedule exists', operationId: 'existsSchedule' },
  })
  .get('/w/:workspace/schedules/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listSchedulesParams,
    query: WModel.listSchedulesQuery,
    response: { 200: WModel.listSchedulesResponse200 },
    detail: { tags: ['schedule'], summary: 'list schedules', operationId: 'listSchedules' },
  })
  .get('/w/:workspace/schedules/list_with_jobs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listSchedulesWithJobsParams,
    query: WModel.listSchedulesWithJobsQuery,
    response: { 200: WModel.listSchedulesWithJobsResponse200 },
    detail: {
      tags: ['schedule'],
      summary: 'list schedules with last 20 jobs',
      operationId: 'listSchedulesWithJobs',
    },
  })
  .post('/w/:workspace/schedules/setdefaulthandler', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.setDefaultErrorOrRecoveryHandlerParams,
    body: WModel.setDefaultErrorOrRecoveryHandlerBody,
    response: { 201: t.Void() },
    detail: {
      tags: ['schedule'],
      summary: 'Set default error or recoevery handler',
      operationId: 'setDefaultErrorOrRecoveryHandler',
    },
  })
  .post('/w/:workspace/openapi/generate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.generateOpenapiSpecParams,
    body: 'GenerateOpenapiSpec',
    response: { 200: t.Void() },
    detail: {
      tags: ['openapi'],
      summary: 'generate openapi spec from http routes/webhook',
      operationId: 'generateOpenapiSpec',
    },
  })
  .post('/w/:workspace/openapi/download', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.DownloadOpenapiSpecParams,
    body: 'GenerateOpenapiSpec',
    response: { 200: t.Void() },
    detail: {
      tags: ['openapi'],
      summary: 'Download the OpenAPI v3.1 spec as a file',
      operationId: 'DownloadOpenapiSpec',
    },
  })
  .post('/w/:workspace/http_triggers/create_many', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createHttpTriggersParams,
    body: WModel.createHttpTriggersBody,
    response: { 201: t.Void() },
    detail: {
      tags: ['http_trigger'],
      summary: 'create many HTTP triggers',
      operationId: 'createHttpTriggers',
    },
  })
  .post('/w/:workspace/http_triggers/create', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createHttpTriggerParams,
    body: 'NewHttpTrigger',
    response: { 201: t.Void() },
    detail: {
      tags: ['http_trigger'],
      summary: 'create http trigger',
      operationId: 'createHttpTrigger',
    },
  })
  .post('/w/:workspace/http_triggers/update/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.updateHttpTriggerParams,
    body: 'EditHttpTrigger',
    response: { 200: t.Void() },
    detail: {
      tags: ['http_trigger'],
      summary: 'update http trigger',
      operationId: 'updateHttpTrigger',
    },
  })
  .delete('/w/:workspace/http_triggers/delete/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteHttpTriggerParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['http_trigger'],
      summary: 'delete http trigger',
      operationId: 'deleteHttpTrigger',
    },
  })
  .get('/w/:workspace/http_triggers/get/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getHttpTriggerParams,
    query: WModel.getHttpTriggerQuery,
    response: { 200: WModel.getHttpTriggerResponse200 },
    detail: { tags: ['http_trigger'], summary: 'get http trigger', operationId: 'getHttpTrigger' },
  })
  .get('/w/:workspace/http_triggers/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listHttpTriggersParams,
    query: WModel.listHttpTriggersQuery,
    response: { 200: WModel.listHttpTriggersResponse200 },
    detail: {
      tags: ['http_trigger'],
      summary: 'list http triggers',
      operationId: 'listHttpTriggers',
    },
  })
  .get('/w/:workspace/http_triggers/exists/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.existsHttpTriggerParams,
    response: { 200: WModel.existsHttpTriggerResponse200 },
    detail: {
      tags: ['http_trigger'],
      summary: 'does http trigger exists',
      operationId: 'existsHttpTrigger',
    },
  })
  .post('/w/:workspace/http_triggers/route_exists', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.existsRouteParams,
    body: WModel.existsRouteBody,
    response: { 200: WModel.existsRouteResponse200 },
    detail: { tags: ['http_trigger'], summary: 'does route exists', operationId: 'existsRoute' },
  })
  .post('/w/:workspace/http_triggers/setmode/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.setHttpTriggerModeParams,
    body: WModel.setHttpTriggerModeBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['http_trigger'],
      summary: 'enable/disable http trigger',
      operationId: 'setHttpTriggerMode',
    },
  })
  .post('/w/:workspace/websocket_triggers/create', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createWebsocketTriggerParams,
    body: 'NewWebsocketTrigger',
    response: { 201: t.Void() },
    detail: {
      tags: ['websocket_trigger'],
      summary: 'create websocket trigger',
      operationId: 'createWebsocketTrigger',
    },
  })
  .post('/w/:workspace/websocket_triggers/update/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.updateWebsocketTriggerParams,
    body: 'EditWebsocketTrigger',
    response: { 200: t.Void() },
    detail: {
      tags: ['websocket_trigger'],
      summary: 'update websocket trigger',
      operationId: 'updateWebsocketTrigger',
    },
  })
  .delete('/w/:workspace/websocket_triggers/delete/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteWebsocketTriggerParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['websocket_trigger'],
      summary: 'delete websocket trigger',
      operationId: 'deleteWebsocketTrigger',
    },
  })
  .get('/w/:workspace/websocket_triggers/get/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getWebsocketTriggerParams,
    query: WModel.getWebsocketTriggerQuery,
    response: { 200: WModel.getWebsocketTriggerResponse200 },
    detail: {
      tags: ['websocket_trigger'],
      summary: 'get websocket trigger',
      operationId: 'getWebsocketTrigger',
    },
  })
  .get('/w/:workspace/websocket_triggers/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listWebsocketTriggersParams,
    query: WModel.listWebsocketTriggersQuery,
    response: { 200: WModel.listWebsocketTriggersResponse200 },
    detail: {
      tags: ['websocket_trigger'],
      summary: 'list websocket triggers',
      operationId: 'listWebsocketTriggers',
    },
  })
  .get('/w/:workspace/websocket_triggers/exists/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.existsWebsocketTriggerParams,
    response: { 200: WModel.existsWebsocketTriggerResponse200 },
    detail: {
      tags: ['websocket_trigger'],
      summary: 'does websocket trigger exists',
      operationId: 'existsWebsocketTrigger',
    },
  })
  .post('/w/:workspace/websocket_triggers/setmode/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.setWebsocketTriggerModeParams,
    body: WModel.setWebsocketTriggerModeBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['websocket_trigger'],
      summary: 'set enabled websocket trigger',
      operationId: 'setWebsocketTriggerMode',
    },
  })
  .post('/w/:workspace/websocket_triggers/test', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.testWebsocketConnectionParams,
    body: WModel.testWebsocketConnectionBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['websocket_trigger'],
      summary: 'test websocket connection',
      operationId: 'testWebsocketConnection',
    },
  })
  .post('/w/:workspace/kafka_triggers/create', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createKafkaTriggerParams,
    body: 'NewKafkaTrigger',
    response: { 201: t.Void() },
    detail: {
      tags: ['kafka_trigger'],
      summary: 'create kafka trigger',
      operationId: 'createKafkaTrigger',
    },
  })
  .post('/w/:workspace/kafka_triggers/update/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.updateKafkaTriggerParams,
    body: 'EditKafkaTrigger',
    response: { 200: t.Void() },
    detail: {
      tags: ['kafka_trigger'],
      summary: 'update kafka trigger',
      operationId: 'updateKafkaTrigger',
    },
  })
  .delete('/w/:workspace/kafka_triggers/delete/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteKafkaTriggerParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['kafka_trigger'],
      summary: 'delete kafka trigger',
      operationId: 'deleteKafkaTrigger',
    },
  })
  .get('/w/:workspace/kafka_triggers/get/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getKafkaTriggerParams,
    query: WModel.getKafkaTriggerQuery,
    response: { 200: WModel.getKafkaTriggerResponse200 },
    detail: {
      tags: ['kafka_trigger'],
      summary: 'get kafka trigger',
      operationId: 'getKafkaTrigger',
    },
  })
  .get('/w/:workspace/kafka_triggers/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listKafkaTriggersParams,
    query: WModel.listKafkaTriggersQuery,
    response: { 200: WModel.listKafkaTriggersResponse200 },
    detail: {
      tags: ['kafka_trigger'],
      summary: 'list kafka triggers',
      operationId: 'listKafkaTriggers',
    },
  })
  .get('/w/:workspace/kafka_triggers/exists/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.existsKafkaTriggerParams,
    response: { 200: WModel.existsKafkaTriggerResponse200 },
    detail: {
      tags: ['kafka_trigger'],
      summary: 'does kafka trigger exists',
      operationId: 'existsKafkaTrigger',
    },
  })
  .post('/w/:workspace/kafka_triggers/setmode/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.setKafkaTriggerModeParams,
    body: WModel.setKafkaTriggerModeBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['kafka_trigger'],
      summary: 'set enabled kafka trigger',
      operationId: 'setKafkaTriggerMode',
    },
  })
  .post('/w/:workspace/kafka_triggers/test', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.testKafkaConnectionParams,
    body: WModel.testKafkaConnectionBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['kafka_trigger'],
      summary: 'test kafka connection',
      operationId: 'testKafkaConnection',
    },
  })
  .post('/w/:workspace/kafka_triggers/reset_offsets/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.resetKafkaOffsetsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['kafka_trigger'],
      summary: 'reset kafka trigger offsets to earliest',
      operationId: 'resetKafkaOffsets',
    },
  })
  .post('/w/:workspace/kafka_triggers/commit_offsets/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.commitKafkaOffsetsParams,
    body: WModel.commitKafkaOffsetsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['kafka_trigger'],
      summary: 'commit kafka offsets for a specific trigger',
      operationId: 'commitKafkaOffsets',
    },
  })
  .post('/w/:workspace/nats_triggers/create', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createNatsTriggerParams,
    body: 'NewNatsTrigger',
    response: { 201: t.Void() },
    detail: {
      tags: ['nats_trigger'],
      summary: 'create nats trigger',
      operationId: 'createNatsTrigger',
    },
  })
  .post('/w/:workspace/nats_triggers/update/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.updateNatsTriggerParams,
    body: 'EditNatsTrigger',
    response: { 200: t.Void() },
    detail: {
      tags: ['nats_trigger'],
      summary: 'update nats trigger',
      operationId: 'updateNatsTrigger',
    },
  })
  .delete('/w/:workspace/nats_triggers/delete/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteNatsTriggerParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['nats_trigger'],
      summary: 'delete nats trigger',
      operationId: 'deleteNatsTrigger',
    },
  })
  .get('/w/:workspace/nats_triggers/get/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getNatsTriggerParams,
    query: WModel.getNatsTriggerQuery,
    response: { 200: WModel.getNatsTriggerResponse200 },
    detail: { tags: ['nats_trigger'], summary: 'get nats trigger', operationId: 'getNatsTrigger' },
  })
  .get('/w/:workspace/nats_triggers/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listNatsTriggersParams,
    query: WModel.listNatsTriggersQuery,
    response: { 200: WModel.listNatsTriggersResponse200 },
    detail: {
      tags: ['nats_trigger'],
      summary: 'list nats triggers',
      operationId: 'listNatsTriggers',
    },
  })
  .get('/w/:workspace/nats_triggers/exists/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.existsNatsTriggerParams,
    response: { 200: WModel.existsNatsTriggerResponse200 },
    detail: {
      tags: ['nats_trigger'],
      summary: 'does nats trigger exists',
      operationId: 'existsNatsTrigger',
    },
  })
  .post('/w/:workspace/nats_triggers/setmode/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.setNatsTriggerModeParams,
    body: WModel.setNatsTriggerModeBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['nats_trigger'],
      summary: 'set enabled nats trigger',
      operationId: 'setNatsTriggerMode',
    },
  })
  .post('/w/:workspace/nats_triggers/test', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.testNatsConnectionParams,
    body: WModel.testNatsConnectionBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['nats_trigger'],
      summary: 'test NATS connection',
      operationId: 'testNatsConnection',
    },
  })
  .post('/w/:workspace/sqs_triggers/create', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createSqsTriggerParams,
    body: 'NewSqsTrigger',
    response: { 201: t.Void() },
    detail: {
      tags: ['sqs_trigger'],
      summary: 'create sqs trigger',
      operationId: 'createSqsTrigger',
    },
  })
  .post('/w/:workspace/sqs_triggers/update/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.updateSqsTriggerParams,
    body: 'EditSqsTrigger',
    response: { 200: t.Void() },
    detail: {
      tags: ['sqs_trigger'],
      summary: 'update sqs trigger',
      operationId: 'updateSqsTrigger',
    },
  })
  .delete('/w/:workspace/sqs_triggers/delete/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteSqsTriggerParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['sqs_trigger'],
      summary: 'delete sqs trigger',
      operationId: 'deleteSqsTrigger',
    },
  })
  .get('/w/:workspace/sqs_triggers/get/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getSqsTriggerParams,
    query: WModel.getSqsTriggerQuery,
    response: { 200: WModel.getSqsTriggerResponse200 },
    detail: { tags: ['sqs_trigger'], summary: 'get sqs trigger', operationId: 'getSqsTrigger' },
  })
  .get('/w/:workspace/sqs_triggers/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listSqsTriggersParams,
    query: WModel.listSqsTriggersQuery,
    response: { 200: WModel.listSqsTriggersResponse200 },
    detail: { tags: ['sqs_trigger'], summary: 'list sqs triggers', operationId: 'listSqsTriggers' },
  })
  .get('/w/:workspace/sqs_triggers/exists/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.existsSqsTriggerParams,
    response: { 200: WModel.existsSqsTriggerResponse200 },
    detail: {
      tags: ['sqs_trigger'],
      summary: 'does sqs trigger exists',
      operationId: 'existsSqsTrigger',
    },
  })
  .post('/w/:workspace/sqs_triggers/setmode/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.setSqsTriggerModeParams,
    body: WModel.setSqsTriggerModeBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['sqs_trigger'],
      summary: 'set enabled sqs trigger',
      operationId: 'setSqsTriggerMode',
    },
  })
  .post('/w/:workspace/sqs_triggers/test', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.testSqsConnectionParams,
    body: WModel.testSqsConnectionBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['sqs_trigger'],
      summary: 'test sqs connection',
      operationId: 'testSqsConnection',
    },
  })
  .get('/w/:workspace/native_triggers/integrations/list', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listNativeTriggerServicesParams,
    response: { 200: WModel.listNativeTriggerServicesResponse200 },
    detail: {
      tags: ['workspace_integration'],
      summary: 'list available native trigger services',
      operationId: 'listNativeTriggerServices',
    },
  })
  .get('/w/:workspace/native_triggers/integrations/workspace_apps', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listNativeTriggerWorkspaceAppsParams,
    response: { 200: WModel.listNativeTriggerWorkspaceAppsResponse200 },
    detail: {
      tags: ['workspace_integration'],
      summary: 'list the services this workspace has its own OAuth app for',
      operationId: 'listNativeTriggerWorkspaceApps',
    },
  })
  .get(
    '/w/:workspace/native_triggers/integrations/:service_name/required_scopes',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: WModel.getNativeTriggerRequiredScopesParams,
      response: { 200: WModel.getNativeTriggerRequiredScopesResponse200 },
      detail: {
        tags: ['workspace_integration'],
        summary: "list the scopes the service's triggers need",
        operationId: 'getNativeTriggerRequiredScopes',
      },
    },
  )
  .get('/w/:workspace/native_triggers/integrations/:service_name/exists', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.checkIfNativeTriggersServiceExistsParams,
    response: { 200: WModel.checkIfNativeTriggersServiceExistsResponse200 },
    detail: {
      tags: ['workspace_integration'],
      summary: 'check if integrations for a particular service exists',
      operationId: 'checkIfNativeTriggersServiceExists',
    },
  })
  .post(
    '/w/:workspace/native_triggers/integrations/:service_name/create',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: WModel.createNativeTriggerServiceParams,
      body: 'WorkspaceOAuthConfig',
      response: { 201: t.Void() },
      detail: {
        tags: ['workspace_integration'],
        summary: 'create native trigger service',
        operationId: 'createNativeTriggerService',
      },
    },
  )
  .post(
    '/w/:workspace/native_triggers/integrations/:service_name/generate_connect_url',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: WModel.generateNativeTriggerServiceConnectUrlParams,
      body: WModel.generateNativeTriggerServiceConnectUrlBody,
      response: { 200: WModel.generateNativeTriggerServiceConnectUrlResponse200 },
      detail: {
        tags: ['workspace_integration'],
        summary: 'generate the authorize url of a connect made with the workspace OAuth app',
        operationId: 'generateNativeTriggerServiceConnectUrl',
      },
    },
  )
  .get(
    '/w/:workspace/native_triggers/integrations/:service_name/instance_sharing_available',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: WModel.checkInstanceSharingAvailableParams,
      response: { 200: WModel.checkInstanceSharingAvailableResponse200 },
      detail: {
        tags: ['workspace_integration'],
        summary: 'check if instance-level credential sharing is available for a service',
        operationId: 'checkInstanceSharingAvailable',
      },
    },
  )
  .get('/w/:workspace/native_triggers/integrations/:service_name/connections', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listNativeTriggerConnectionsParams,
    response: { 200: WModel.listNativeTriggerConnectionsResponse200 },
    detail: {
      tags: ['workspace_integration'],
      summary: 'list the native trigger connections of a service the caller can use',
      operationId: 'listNativeTriggerConnections',
    },
  })
  .delete(
    '/w/:workspace/native_triggers/integrations/:service_name/connections/delete',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: WModel.deleteNativeTriggerConnectionParams,
      query: WModel.deleteNativeTriggerConnectionQuery,
      response: { 200: WModel.deleteNativeTriggerConnectionResponse200 },
      detail: {
        tags: ['workspace_integration'],
        summary: 'disconnect a native trigger connection and delete the triggers using it',
        operationId: 'deleteNativeTriggerConnection',
      },
    },
  )
  .post(
    '/w/:workspace/native_triggers/integrations/:service_name/workspace_connection',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: WModel.setNativeTriggerWorkspaceConnectionParams,
      body: WModel.setNativeTriggerWorkspaceConnectionBody,
      response: { 200: WModel.setNativeTriggerWorkspaceConnectionResponse200 },
      detail: {
        tags: ['workspace_integration'],
        summary:
          'share a connection of this service with every member of the workspace (admin only), or stop sharing',
        operationId: 'setNativeTriggerWorkspaceConnection',
      },
    },
  )
  .delete('/w/:workspace/native_triggers/integrations/:service_name/delete', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteNativeTriggerServiceParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['workspace_integration'],
      summary: 'delete native trigger service',
      operationId: 'deleteNativeTriggerService',
    },
  })
  .post(
    '/w/:workspace/native_triggers/integrations/:service_name/callback',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: WModel.nativeTriggerServiceCallbackParams,
      body: WModel.nativeTriggerServiceCallbackBody,
      response: { 200: 'TokenResponse' },
      detail: {
        tags: ['workspace_integration'],
        summary: 'exchange the code of a connect made with the workspace OAuth app',
        operationId: 'nativeTriggerServiceCallback',
      },
    },
  )
  .post('/w/:workspace/native_triggers/:service_name/create', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createNativeTriggerParams,
    body: 'NativeTriggerData',
    response: { 201: 'CreateTriggerResponse' },
    detail: {
      tags: ['native_trigger'],
      summary: 'create native trigger',
      description:
        'Creates a new native trigger for the specified service.\nRequires write access to the script or flow that the trigger will be associated with.\n',
      operationId: 'createNativeTrigger',
    },
  })
  .post(
    '/w/:workspace/native_triggers/:service_name/update/:external_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: WModel.updateNativeTriggerParams,
      body: 'NativeTriggerData',
      response: { 200: t.Void() },
      detail: {
        tags: ['native_trigger'],
        summary: 'update native trigger',
        description:
          'Updates an existing native trigger.\nRequires write access to the script or flow that the trigger is associated with.\n',
        operationId: 'updateNativeTrigger',
      },
    },
  )
  .get('/w/:workspace/native_triggers/:service_name/get/:external_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getNativeTriggerParams,
    response: { 200: 'NativeTriggerWithExternal' },
    detail: {
      tags: ['native_trigger'],
      summary: 'get native trigger',
      description:
        'Retrieves a native trigger by its external ID.\nRequires write access to the script or flow that the trigger is associated with.\n',
      operationId: 'getNativeTrigger',
    },
  })
  .delete('/w/:workspace/native_triggers/:service_name/delete/:external_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteNativeTriggerParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['native_trigger'],
      summary: 'delete native trigger',
      description:
        'Deletes a native trigger by its external ID.\nRequires write access to the script or flow that the trigger is associated with.\n',
      operationId: 'deleteNativeTrigger',
    },
  })
  .post(
    '/w/:workspace/native_triggers/:service_name/setenabled/:external_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: WModel.setNativeTriggerEnabledParams,
      body: WModel.setNativeTriggerEnabledBody,
      response: { 200: t.Void() },
      detail: {
        tags: ['native_trigger'],
        summary: 'set enabled state of native trigger',
        description:
          'Enables or disables a native trigger. A disabled trigger stays registered on the\nexternal service but starts no job when it fires.\nRequires write access to the script or flow that the trigger is associated with.\n',
        operationId: 'setNativeTriggerEnabled',
      },
    },
  )
  .get('/w/:workspace/native_triggers/:service_name/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listNativeTriggersParams,
    query: WModel.listNativeTriggersQuery,
    response: { 200: WModel.listNativeTriggersResponse200 },
    detail: {
      tags: ['native_trigger'],
      summary: 'list native triggers',
      description: 'Lists all native triggers for the specified service in the workspace.',
      operationId: 'listNativeTriggers',
    },
  })
  .get('/w/:workspace/native_triggers/:service_name/exists/:external_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.existsNativeTriggerParams,
    response: { 200: WModel.existsNativeTriggerResponse200 },
    detail: {
      tags: ['native_trigger'],
      summary: 'check if native trigger exists',
      description: 'Checks if a native trigger with the given external ID exists.',
      operationId: 'existsNativeTrigger',
    },
  })
  .post('/w/:workspace/native_triggers/:service_name/sync', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.syncNativeTriggersParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['native_trigger'],
      summary: 'sync native triggers with external service',
      operationId: 'syncNativeTriggers',
    },
  })
  .get('/w/:workspace/native_triggers/nextcloud/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listNextCloudEventsParams,
    query: WModel.listNextCloudEventsQuery,
    response: { 200: WModel.listNextCloudEventsResponse200 },
    detail: {
      tags: ['native_trigger'],
      summary: 'list available NextCloud events',
      operationId: 'listNextCloudEvents',
    },
  })
  .get('/w/:workspace/native_triggers/google/calendars', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listGoogleCalendarsParams,
    query: WModel.listGoogleCalendarsQuery,
    response: { 200: WModel.listGoogleCalendarsResponse200 },
    detail: {
      tags: ['native_trigger'],
      summary: 'list Google Calendars for the authenticated user',
      operationId: 'listGoogleCalendars',
    },
  })
  .get('/w/:workspace/native_triggers/google/drive/files', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listGoogleDriveFilesParams,
    query: WModel.listGoogleDriveFilesQuery,
    response: { 200: 'GoogleDriveFilesResponse' },
    detail: {
      tags: ['native_trigger'],
      summary: 'list or search Google Drive files',
      operationId: 'listGoogleDriveFiles',
    },
  })
  .get('/w/:workspace/native_triggers/google/drive/shared_drives', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listGoogleSharedDrivesParams,
    query: WModel.listGoogleSharedDrivesQuery,
    response: { 200: WModel.listGoogleSharedDrivesResponse200 },
    detail: {
      tags: ['native_trigger'],
      summary: 'list shared drives accessible to the user',
      operationId: 'listGoogleSharedDrives',
    },
  })
  .get('/w/:workspace/native_triggers/github/repos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listGithubReposParams,
    query: WModel.listGithubReposQuery,
    response: { 200: WModel.listGithubReposResponse200 },
    detail: {
      tags: ['native_trigger'],
      summary: 'list GitHub repositories accessible to the user',
      operationId: 'listGithubRepos',
    },
  })
  .post('/w/:workspace/mqtt_triggers/create', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createMqttTriggerParams,
    body: 'NewMqttTrigger',
    response: { 201: t.Void() },
    detail: {
      tags: ['mqtt_trigger'],
      summary: 'create mqtt trigger',
      operationId: 'createMqttTrigger',
    },
  })
  .post('/w/:workspace/mqtt_triggers/update/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.updateMqttTriggerParams,
    body: 'EditMqttTrigger',
    response: { 200: t.Void() },
    detail: {
      tags: ['mqtt_trigger'],
      summary: 'update mqtt trigger',
      operationId: 'updateMqttTrigger',
    },
  })
  .delete('/w/:workspace/mqtt_triggers/delete/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteMqttTriggerParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['mqtt_trigger'],
      summary: 'delete mqtt trigger',
      operationId: 'deleteMqttTrigger',
    },
  })
  .get('/w/:workspace/mqtt_triggers/get/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getMqttTriggerParams,
    query: WModel.getMqttTriggerQuery,
    response: { 200: WModel.getMqttTriggerResponse200 },
    detail: { tags: ['mqtt_trigger'], summary: 'get mqtt trigger', operationId: 'getMqttTrigger' },
  })
  .get('/w/:workspace/mqtt_triggers/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listMqttTriggersParams,
    query: WModel.listMqttTriggersQuery,
    response: { 200: WModel.listMqttTriggersResponse200 },
    detail: {
      tags: ['mqtt_trigger'],
      summary: 'list mqtt triggers',
      operationId: 'listMqttTriggers',
    },
  })
  .get('/w/:workspace/mqtt_triggers/exists/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.existsMqttTriggerParams,
    response: { 200: WModel.existsMqttTriggerResponse200 },
    detail: {
      tags: ['mqtt_trigger'],
      summary: 'does mqtt trigger exists',
      operationId: 'existsMqttTrigger',
    },
  })
  .post('/w/:workspace/mqtt_triggers/setmode/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.setMqttTriggerModeParams,
    body: WModel.setMqttTriggerModeBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['mqtt_trigger'],
      summary: 'set enabled mqtt trigger',
      operationId: 'setMqttTriggerMode',
    },
  })
  .post('/w/:workspace/mqtt_triggers/test', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.testMqttConnectionParams,
    body: WModel.testMqttConnectionBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['mqtt_trigger'],
      summary: 'test mqtt connection',
      operationId: 'testMqttConnection',
    },
  })
  .post('/w/:workspace/amqp_triggers/create', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createAmqpTriggerParams,
    body: 'NewAmqpTrigger',
    response: { 201: t.Void() },
    detail: {
      tags: ['amqp_trigger'],
      summary: 'create amqp trigger',
      operationId: 'createAmqpTrigger',
    },
  })
  .post('/w/:workspace/amqp_triggers/update/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.updateAmqpTriggerParams,
    body: 'EditAmqpTrigger',
    response: { 200: t.Void() },
    detail: {
      tags: ['amqp_trigger'],
      summary: 'update amqp trigger',
      operationId: 'updateAmqpTrigger',
    },
  })
  .delete('/w/:workspace/amqp_triggers/delete/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteAmqpTriggerParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['amqp_trigger'],
      summary: 'delete amqp trigger',
      operationId: 'deleteAmqpTrigger',
    },
  })
  .get('/w/:workspace/amqp_triggers/get/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getAmqpTriggerParams,
    query: WModel.getAmqpTriggerQuery,
    response: { 200: WModel.getAmqpTriggerResponse200 },
    detail: { tags: ['amqp_trigger'], summary: 'get amqp trigger', operationId: 'getAmqpTrigger' },
  })
  .get('/w/:workspace/amqp_triggers/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listAmqpTriggersParams,
    query: WModel.listAmqpTriggersQuery,
    response: { 200: WModel.listAmqpTriggersResponse200 },
    detail: {
      tags: ['amqp_trigger'],
      summary: 'list amqp triggers',
      operationId: 'listAmqpTriggers',
    },
  })
  .get('/w/:workspace/amqp_triggers/exists/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.existsAmqpTriggerParams,
    response: { 200: WModel.existsAmqpTriggerResponse200 },
    detail: {
      tags: ['amqp_trigger'],
      summary: 'does amqp trigger exists',
      operationId: 'existsAmqpTrigger',
    },
  })
  .post('/w/:workspace/amqp_triggers/setmode/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.setAmqpTriggerModeParams,
    body: WModel.setAmqpTriggerModeBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['amqp_trigger'],
      summary: 'set enabled amqp trigger',
      operationId: 'setAmqpTriggerMode',
    },
  })
  .post('/w/:workspace/amqp_triggers/test', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.testAmqpConnectionParams,
    body: WModel.testAmqpConnectionBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['amqp_trigger'],
      summary: 'test amqp connection',
      operationId: 'testAmqpConnection',
    },
  })
  .post('/w/:workspace/gcp_triggers/create', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createGcpTriggerParams,
    body: 'GcpTriggerData',
    response: { 201: t.Void() },
    detail: {
      tags: ['gcp_trigger'],
      summary: 'create gcp trigger',
      operationId: 'createGcpTrigger',
    },
  })
  .post('/w/:workspace/gcp_triggers/update/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.updateGcpTriggerParams,
    body: 'GcpTriggerData',
    response: { 200: t.Void() },
    detail: {
      tags: ['gcp_trigger'],
      summary: 'update gcp trigger',
      operationId: 'updateGcpTrigger',
    },
  })
  .delete('/w/:workspace/gcp_triggers/delete/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteGcpTriggerParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['gcp_trigger'],
      summary: 'delete gcp trigger',
      operationId: 'deleteGcpTrigger',
    },
  })
  .get('/w/:workspace/gcp_triggers/get/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getGcpTriggerParams,
    query: WModel.getGcpTriggerQuery,
    response: { 200: WModel.getGcpTriggerResponse200 },
    detail: { tags: ['gcp_trigger'], summary: 'get gcp trigger', operationId: 'getGcpTrigger' },
  })
  .get('/w/:workspace/gcp_triggers/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listGcpTriggersParams,
    query: WModel.listGcpTriggersQuery,
    response: { 200: WModel.listGcpTriggersResponse200 },
    detail: { tags: ['gcp_trigger'], summary: 'list gcp triggers', operationId: 'listGcpTriggers' },
  })
  .get('/w/:workspace/gcp_triggers/exists/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.existsGcpTriggerParams,
    response: { 200: WModel.existsGcpTriggerResponse200 },
    detail: {
      tags: ['gcp_trigger'],
      summary: 'does gcp trigger exists',
      operationId: 'existsGcpTrigger',
    },
  })
  .post('/w/:workspace/gcp_triggers/setmode/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.setGcpTriggerModeParams,
    body: WModel.setGcpTriggerModeBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['gcp_trigger'],
      summary: 'set enabled gcp trigger',
      operationId: 'setGcpTriggerMode',
    },
  })
  .post('/w/:workspace/gcp_triggers/test', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.testGcpConnectionParams,
    body: WModel.testGcpConnectionBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['gcp_trigger'],
      summary: 'test gcp connection',
      operationId: 'testGcpConnection',
    },
  })
  .delete('/w/:workspace/gcp_triggers/subscriptions/delete/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteGcpSubscriptionParams,
    body: 'DeleteGcpSubscription',
    response: { 200: t.Void() },
    detail: {
      tags: ['gcp_trigger'],
      summary: 'delete gcp trigger',
      operationId: 'deleteGcpSubscription',
    },
  })
  .delete('/w/:workspace/gcp_triggers/subscriptions/delete', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteGcpSubscriptionWithDefaultCredentialsParams,
    body: 'DeleteGcpSubscription',
    response: { 200: t.Void() },
    detail: {
      tags: ['gcp_trigger'],
      summary:
        "delete a subscription reachable with the instance's application default credentials",
      operationId: 'deleteGcpSubscriptionWithDefaultCredentials',
    },
  })
  .get('/w/:workspace/gcp_triggers/topics/list/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listGoogleTopicsParams,
    query: WModel.listGoogleTopicsQuery,
    response: { 200: WModel.listGoogleTopicsResponse200 },
    detail: {
      tags: ['gcp_trigger'],
      summary: 'list all topics of google cloud service',
      operationId: 'listGoogleTopics',
    },
  })
  .get('/w/:workspace/gcp_triggers/topics/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listGoogleTopicsWithDefaultCredentialsParams,
    query: WModel.listGoogleTopicsWithDefaultCredentialsQuery,
    response: { 200: WModel.listGoogleTopicsWithDefaultCredentialsResponse200 },
    detail: {
      tags: ['gcp_trigger'],
      summary: "list all topics reachable with the instance's application default credentials",
      operationId: 'listGoogleTopicsWithDefaultCredentials',
    },
  })
  .post('/w/:workspace/gcp_triggers/subscriptions/list/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.listAllTGoogleTopicSubscriptionsParams,
    body: 'GetAllTopicSubscription',
    response: { 200: WModel.listAllTGoogleTopicSubscriptionsResponse200 },
    detail: {
      tags: ['gcp_trigger'],
      summary: 'list all subscription of a give topic from google cloud service',
      operationId: 'listAllTGoogleTopicSubscriptions',
    },
  })
  .post('/w/:workspace/gcp_triggers/subscriptions/list', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.listAllTGoogleTopicSubscriptionsWithDefaultCredentialsParams,
    body: 'GetAllTopicSubscription',
    response: { 200: WModel.listAllTGoogleTopicSubscriptionsWithDefaultCredentialsResponse200 },
    detail: {
      tags: ['gcp_trigger'],
      summary:
        "list all subscriptions of a topic reachable with the instance's application default credentials",
      operationId: 'listAllTGoogleTopicSubscriptionsWithDefaultCredentials',
    },
  })
  .post('/w/:workspace/azure_triggers/create', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createAzureTriggerParams,
    body: 'AzureTriggerData',
    response: { 201: t.Void() },
    detail: {
      tags: ['azure_trigger'],
      summary: 'create an Azure Event Grid trigger',
      operationId: 'createAzureTrigger',
    },
  })
  .post('/w/:workspace/azure_triggers/update/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.updateAzureTriggerParams,
    body: 'AzureTriggerData',
    response: { 200: t.Void() },
    detail: {
      tags: ['azure_trigger'],
      summary: 'update an Azure Event Grid trigger',
      operationId: 'updateAzureTrigger',
    },
  })
  .delete('/w/:workspace/azure_triggers/delete/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteAzureTriggerParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['azure_trigger'],
      summary: 'delete an Azure Event Grid trigger',
      operationId: 'deleteAzureTrigger',
    },
  })
  .get('/w/:workspace/azure_triggers/get/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getAzureTriggerParams,
    query: WModel.getAzureTriggerQuery,
    response: { 200: WModel.getAzureTriggerResponse200 },
    detail: {
      tags: ['azure_trigger'],
      summary: 'get an Azure Event Grid trigger',
      operationId: 'getAzureTrigger',
    },
  })
  .get('/w/:workspace/azure_triggers/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listAzureTriggersParams,
    query: WModel.listAzureTriggersQuery,
    response: { 200: WModel.listAzureTriggersResponse200 },
    detail: {
      tags: ['azure_trigger'],
      summary: 'list azure triggers',
      operationId: 'listAzureTriggers',
    },
  })
  .get('/w/:workspace/azure_triggers/exists/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.existsAzureTriggerParams,
    response: { 200: WModel.existsAzureTriggerResponse200 },
    detail: {
      tags: ['azure_trigger'],
      summary: 'check whether an azure trigger exists',
      operationId: 'existsAzureTrigger',
    },
  })
  .post('/w/:workspace/azure_triggers/setmode/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.setAzureTriggerModeParams,
    body: WModel.setAzureTriggerModeBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['azure_trigger'],
      summary: 'set azure trigger mode',
      operationId: 'setAzureTriggerMode',
    },
  })
  .post('/w/:workspace/azure_triggers/test', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.testAzureConnectionParams,
    body: 'TestAzureConnection',
    response: { 200: t.Void() },
    detail: {
      tags: ['azure_trigger'],
      summary: 'test Azure service principal connection',
      operationId: 'testAzureConnection',
    },
  })
  .post('/w/:workspace/azure_triggers/namespaces/topics/list/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.listAzureNamespaceTopicsParams,
    body: 'AzureListTopics',
    response: { 200: WModel.listAzureNamespaceTopicsResponse200 },
    detail: {
      tags: ['azure_trigger'],
      summary: 'list topics under an Event Grid Namespace',
      operationId: 'listAzureNamespaceTopics',
    },
  })
  .post(
    '/w/:workspace/azure_triggers/namespaces/subscriptions/list/:path',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: WModel.listAzureNamespaceSubscriptionsParams,
      body: 'AzureListSubscriptions',
      response: { 200: WModel.listAzureNamespaceSubscriptionsResponse200 },
      detail: {
        tags: ['azure_trigger'],
        summary: 'list subscriptions under a Namespace topic',
        operationId: 'listAzureNamespaceSubscriptions',
      },
    },
  )
  .delete('/w/:workspace/azure_triggers/subscriptions/delete/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteAzureSubscriptionParams,
    body: 'AzureDeleteSubscription',
    response: { 200: t.Void() },
    detail: {
      tags: ['azure_trigger'],
      summary: 'delete an Event Grid subscription on Azure',
      operationId: 'deleteAzureSubscription',
    },
  })
  .post('/w/:workspace/azure_triggers/namespaces/list/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listAzureNamespacesParams,
    response: { 200: WModel.listAzureNamespacesResponse200 },
    detail: {
      tags: ['azure_trigger'],
      summary: 'list Event Grid Namespaces the service principal can access',
      operationId: 'listAzureNamespaces',
    },
  })
  .post('/w/:workspace/azure_triggers/basic/topics/list/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listAzureBasicTopicsParams,
    response: { 200: WModel.listAzureBasicTopicsResponse200 },
    detail: {
      tags: ['azure_trigger'],
      summary: 'list Basic Event Grid topics + system topics the service principal can access',
      operationId: 'listAzureBasicTopics',
    },
  })
  .get('/w/:workspace/postgres_triggers/postgres/version/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getPostgresVersionParams,
    response: { 200: WModel.getPostgresVersionResponse200 },
    detail: {
      tags: ['postgres_trigger'],
      summary: 'get postgres version',
      operationId: 'getPostgresVersion',
    },
  })
  .get(
    '/w/:workspace/postgres_triggers/is_valid_postgres_configuration/:path',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: WModel.isValidPostgresConfigurationParams,
      response: { 200: WModel.isValidPostgresConfigurationResponse200 },
      detail: {
        tags: ['postgres_trigger'],
        summary: 'check if postgres configuration is set to logical',
        operationId: 'isValidPostgresConfiguration',
      },
    },
  )
  .post('/w/:workspace/postgres_triggers/create_template_script', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createTemplateScriptParams,
    body: 'TemplateScript',
    response: { 200: t.Void() },
    detail: {
      tags: ['postgres_trigger'],
      summary: 'create template script',
      operationId: 'createTemplateScript',
    },
  })
  .get('/w/:workspace/postgres_triggers/get_template_script/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getTemplateScriptParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['postgres_trigger'],
      summary: 'get template script',
      operationId: 'getTemplateScript',
    },
  })
  .get('/w/:workspace/postgres_triggers/slot/list/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listPostgresReplicationSlotParams,
    response: { 200: WModel.listPostgresReplicationSlotResponse200 },
    detail: {
      tags: ['postgres_trigger'],
      summary: 'list postgres replication slot',
      operationId: 'listPostgresReplicationSlot',
    },
  })
  .post('/w/:workspace/postgres_triggers/slot/create/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createPostgresReplicationSlotParams,
    body: 'Slot',
    response: { 201: t.Void() },
    detail: {
      tags: ['postgres_trigger'],
      summary: 'create replication slot for postgres',
      operationId: 'createPostgresReplicationSlot',
    },
  })
  .delete('/w/:workspace/postgres_triggers/slot/delete/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.deletePostgresReplicationSlotParams,
    body: 'Slot',
    response: { 200: t.Void() },
    detail: {
      tags: ['postgres_trigger'],
      summary: 'delete postgres replication slot',
      operationId: 'deletePostgresReplicationSlot',
    },
  })
  .get('/w/:workspace/postgres_triggers/publication/list/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listPostgresPublicationParams,
    response: { 200: WModel.listPostgresPublicationResponse200 },
    detail: {
      tags: ['postgres_trigger'],
      summary: 'list postgres publication',
      operationId: 'listPostgresPublication',
    },
  })
  .get('/w/:workspace/postgres_triggers/publication/get/:publication/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getPostgresPublicationParams,
    response: { 200: 'PublicationData' },
    detail: {
      tags: ['postgres_trigger'],
      summary: 'get postgres publication',
      operationId: 'getPostgresPublication',
    },
  })
  .post(
    '/w/:workspace/postgres_triggers/publication/create/:publication/:path',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: WModel.createPostgresPublicationParams,
      body: 'PublicationData',
      response: { 201: t.Void() },
      detail: {
        tags: ['postgres_trigger'],
        summary: 'create publication for postgres',
        operationId: 'createPostgresPublication',
      },
    },
  )
  .post(
    '/w/:workspace/postgres_triggers/publication/update/:publication/:path',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: WModel.updatePostgresPublicationParams,
      body: 'PublicationData',
      response: { 201: t.Void() },
      detail: {
        tags: ['postgres_trigger'],
        summary: 'update publication for postgres',
        operationId: 'updatePostgresPublication',
      },
    },
  )
  .delete(
    '/w/:workspace/postgres_triggers/publication/delete/:publication/:path',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: WModel.deletePostgresPublicationParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['postgres_trigger'],
        summary: 'delete postgres publication',
        operationId: 'deletePostgresPublication',
      },
    },
  )
  .post('/w/:workspace/postgres_triggers/create', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createPostgresTriggerParams,
    body: 'NewPostgresTrigger',
    response: { 201: t.Void() },
    detail: {
      tags: ['postgres_trigger'],
      summary: 'create postgres trigger',
      operationId: 'createPostgresTrigger',
    },
  })
  .post('/w/:workspace/postgres_triggers/update/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.updatePostgresTriggerParams,
    body: 'EditPostgresTrigger',
    response: { 200: t.Void() },
    detail: {
      tags: ['postgres_trigger'],
      summary: 'update postgres trigger',
      operationId: 'updatePostgresTrigger',
    },
  })
  .delete('/w/:workspace/postgres_triggers/delete/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.deletePostgresTriggerParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['postgres_trigger'],
      summary: 'delete postgres trigger',
      operationId: 'deletePostgresTrigger',
    },
  })
  .get('/w/:workspace/postgres_triggers/get/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getPostgresTriggerParams,
    query: WModel.getPostgresTriggerQuery,
    response: { 200: WModel.getPostgresTriggerResponse200 },
    detail: {
      tags: ['postgres_trigger'],
      summary: 'get postgres trigger',
      operationId: 'getPostgresTrigger',
    },
  })
  .get('/w/:workspace/postgres_triggers/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listPostgresTriggersParams,
    query: WModel.listPostgresTriggersQuery,
    response: { 200: WModel.listPostgresTriggersResponse200 },
    detail: {
      tags: ['postgres_trigger'],
      summary: 'list postgres triggers',
      operationId: 'listPostgresTriggers',
    },
  })
  .get('/w/:workspace/postgres_triggers/exists/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.existsPostgresTriggerParams,
    response: { 200: WModel.existsPostgresTriggerResponse200 },
    detail: {
      tags: ['postgres_trigger'],
      summary: 'does postgres trigger exists',
      operationId: 'existsPostgresTrigger',
    },
  })
  .post('/w/:workspace/postgres_triggers/setmode/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.setPostgresTriggerModeParams,
    body: WModel.setPostgresTriggerModeBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['postgres_trigger'],
      summary: 'set enabled postgres trigger',
      operationId: 'setPostgresTriggerMode',
    },
  })
  .post('/w/:workspace/postgres_triggers/test', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.testPostgresConnectionParams,
    body: WModel.testPostgresConnectionBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['postgres_trigger'],
      summary: 'test postgres connection',
      operationId: 'testPostgresConnection',
    },
  })
  .post('/w/:workspace/email_triggers/create', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createEmailTriggerParams,
    body: 'NewEmailTrigger',
    response: { 201: t.Void() },
    detail: {
      tags: ['email_trigger'],
      summary: 'create email trigger',
      operationId: 'createEmailTrigger',
    },
  })
  .post('/w/:workspace/email_triggers/update/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.updateEmailTriggerParams,
    body: 'EditEmailTrigger',
    response: { 200: t.Void() },
    detail: {
      tags: ['email_trigger'],
      summary: 'update email trigger',
      operationId: 'updateEmailTrigger',
    },
  })
  .delete('/w/:workspace/email_triggers/delete/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteEmailTriggerParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['email_trigger'],
      summary: 'delete email trigger',
      operationId: 'deleteEmailTrigger',
    },
  })
  .get('/w/:workspace/email_triggers/get/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getEmailTriggerParams,
    query: WModel.getEmailTriggerQuery,
    response: { 200: WModel.getEmailTriggerResponse200 },
    detail: {
      tags: ['email_trigger'],
      summary: 'get email trigger',
      operationId: 'getEmailTrigger',
    },
  })
  .get('/w/:workspace/email_triggers/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listEmailTriggersParams,
    query: WModel.listEmailTriggersQuery,
    response: { 200: WModel.listEmailTriggersResponse200 },
    detail: {
      tags: ['email_trigger'],
      summary: 'list email triggers',
      operationId: 'listEmailTriggers',
    },
  })
  .get('/w/:workspace/email_triggers/exists/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.existsEmailTriggerParams,
    response: { 200: WModel.existsEmailTriggerResponse200 },
    detail: {
      tags: ['email_trigger'],
      summary: 'does email trigger exists',
      operationId: 'existsEmailTrigger',
    },
  })
  .post('/w/:workspace/email_triggers/local_part_exists', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.existsEmailLocalPartParams,
    body: WModel.existsEmailLocalPartBody,
    response: { 200: WModel.existsEmailLocalPartResponse200 },
    detail: {
      tags: ['email_trigger'],
      summary: 'does email local part exists',
      operationId: 'existsEmailLocalPart',
    },
  })
  .post('/w/:workspace/email_triggers/setmode/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.setEmailTriggerModeParams,
    body: WModel.setEmailTriggerModeBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['email_trigger'],
      summary: 'enable/disable email trigger',
      operationId: 'setEmailTriggerMode',
    },
  })
  .get('/w/:workspace/groups/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listGroupsParams,
    query: WModel.listGroupsQuery,
    response: { 200: WModel.listGroupsResponse200 },
    detail: { tags: ['group'], summary: 'list groups', operationId: 'listGroups' },
  })
  .get('/w/:workspace/groups/listnames', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listGroupNamesParams,
    query: WModel.listGroupNamesQuery,
    response: { 200: WModel.listGroupNamesResponse200 },
    detail: { tags: ['group'], summary: 'list group names', operationId: 'listGroupNames' },
  })
  .post('/w/:workspace/groups/create', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createGroupParams,
    body: WModel.createGroupBody,
    response: { 200: t.Void() },
    detail: { tags: ['group'], summary: 'create group', operationId: 'createGroup' },
  })
  .post('/w/:workspace/groups/update/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.updateGroupParams,
    body: WModel.updateGroupBody,
    response: { 200: t.Void() },
    detail: { tags: ['group'], summary: 'update group', operationId: 'updateGroup' },
  })
  .delete('/w/:workspace/groups/delete/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteGroupParams,
    response: { 200: t.Void() },
    detail: { tags: ['group'], summary: 'delete group', operationId: 'deleteGroup' },
  })
  .get('/w/:workspace/groups/get/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getGroupParams,
    response: { 200: 'Group' },
    detail: { tags: ['group'], summary: 'get group', operationId: 'getGroup' },
  })
  .post('/w/:workspace/groups/adduser/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.addUserToGroupParams,
    body: WModel.addUserToGroupBody,
    response: { 200: t.Void() },
    detail: { tags: ['group'], summary: 'add user to group', operationId: 'addUserToGroup' },
  })
  .post('/w/:workspace/groups/removeuser/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.removeUserToGroupParams,
    body: WModel.removeUserToGroupBody,
    response: { 200: t.Void() },
    detail: { tags: ['group'], summary: 'remove user to group', operationId: 'removeUserToGroup' },
  })
  .get('/w/:workspace/groups_history/get/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getGroupPermissionHistoryParams,
    query: WModel.getGroupPermissionHistoryQuery,
    response: { 200: WModel.getGroupPermissionHistoryResponse200 },
    detail: {
      tags: ['group'],
      summary: 'get group permission history',
      operationId: 'getGroupPermissionHistory',
    },
  })
  .get('/w/:workspace/triggers_history/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listTriggerHistoryParams,
    query: WModel.listTriggerHistoryQuery,
    response: { 200: WModel.listTriggerHistoryResponse200 },
    detail: {
      tags: ['trigger'],
      summary: 'list the history of schedule and trigger modifications',
      operationId: 'listTriggerHistory',
    },
  })
  .get('/w/:workspace/folders/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listFoldersParams,
    query: WModel.listFoldersQuery,
    response: { 200: WModel.listFoldersResponse200 },
    detail: { tags: ['folder'], summary: 'list folders', operationId: 'listFolders' },
  })
  .get('/w/:workspace/folders/listnames', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listFolderNamesParams,
    query: WModel.listFolderNamesQuery,
    response: { 200: WModel.listFolderNamesResponse200 },
    detail: { tags: ['folder'], summary: 'list folder names', operationId: 'listFolderNames' },
  })
  .post('/w/:workspace/folders/create', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createFolderParams,
    body: WModel.createFolderBody,
    response: { 200: t.Void() },
    detail: { tags: ['folder'], summary: 'create folder', operationId: 'createFolder' },
  })
  .post('/w/:workspace/folders/update/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.updateFolderParams,
    body: WModel.updateFolderBody,
    response: { 200: t.Void() },
    detail: { tags: ['folder'], summary: 'update folder', operationId: 'updateFolder' },
  })
  .delete('/w/:workspace/folders/delete/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteFolderParams,
    response: { 200: t.Void() },
    detail: { tags: ['folder'], summary: 'delete folder', operationId: 'deleteFolder' },
  })
  .get('/w/:workspace/folders/get/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getFolderParams,
    response: { 200: 'Folder' },
    detail: { tags: ['folder'], summary: 'get folder', operationId: 'getFolder' },
  })
  .get('/w/:workspace/folders/exists/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.existsFolderParams,
    response: { 200: WModel.existsFolderResponse200 },
    detail: { tags: ['folder'], summary: 'exists folder', operationId: 'existsFolder' },
  })
  .get('/w/:workspace/folders/getusage/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getFolderUsageParams,
    response: { 200: WModel.getFolderUsageResponse200 },
    detail: { tags: ['folder'], summary: 'get folder usage', operationId: 'getFolderUsage' },
  })
  .post('/w/:workspace/folders/addowner/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.addOwnerToFolderParams,
    body: WModel.addOwnerToFolderBody,
    response: { 200: t.Void() },
    detail: { tags: ['folder'], summary: 'add owner to folder', operationId: 'addOwnerToFolder' },
  })
  .post('/w/:workspace/folders/removeowner/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.removeOwnerToFolderParams,
    body: WModel.removeOwnerToFolderBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['folder'],
      summary: 'remove owner to folder',
      operationId: 'removeOwnerToFolder',
    },
  })
  .get('/w/:workspace/folders_history/get/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getFolderPermissionHistoryParams,
    query: WModel.getFolderPermissionHistoryQuery,
    response: { 200: WModel.getFolderPermissionHistoryResponse200 },
    detail: {
      tags: ['folder'],
      summary: 'get folder permission history',
      operationId: 'getFolderPermissionHistory',
    },
  })
  .get('/w/:workspace/access/get', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getPrincipalAccessParams,
    query: WModel.getPrincipalAccessQuery,
    response: { 200: 'PrincipalAccess' },
    detail: {
      tags: ['granular_acl'],
      summary: 'list what a workspace member or group can reach, and why',
      description:
        'Workspace admins can query any principal; other members only themselves and the groups\nthey belong to. An admin principal reaches everything, so `items` is empty.\n',
      operationId: 'getPrincipalAccess',
    },
  })
  .get('/w/:workspace/acls/get/:kind/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getGranularAclsParams,
    response: { 200: WModel.getGranularAclsResponse200 },
    detail: {
      tags: ['granular_acl'],
      summary: 'get granular acls',
      operationId: 'getGranularAcls',
    },
  })
  .post('/w/:workspace/acls/add/:kind/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.addGranularAclsParams,
    body: WModel.addGranularAclsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['granular_acl'],
      summary: 'add granular acls',
      operationId: 'addGranularAcls',
    },
  })
  .post('/w/:workspace/acls/remove/:kind/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.removeGranularAclsParams,
    body: WModel.removeGranularAclsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['granular_acl'],
      summary: 'remove granular acls',
      operationId: 'removeGranularAcls',
    },
  })
  .post('/w/:workspace/capture/set_config', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.setCaptureConfigParams,
    body: WModel.setCaptureConfigBody,
    response: { 200: WModel.setCaptureConfigResponse200 },
    detail: { tags: ['capture'], summary: 'set capture config', operationId: 'setCaptureConfig' },
  })
  .post(
    '/w/:workspace/capture/ping_config/:trigger_kind/:runnable_kind/:path',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: WModel.pingCaptureConfigParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['capture'],
        summary: 'ping capture config',
        operationId: 'pingCaptureConfig',
      },
    },
  )
  .get('/w/:workspace/capture/get_configs/:runnable_kind/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getCaptureConfigsParams,
    response: { 200: WModel.getCaptureConfigsResponse200 },
    detail: {
      tags: ['capture'],
      summary: 'get capture configs for a script or flow',
      operationId: 'getCaptureConfigs',
    },
  })
  .get('/w/:workspace/capture/list/:runnable_kind/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listCapturesParams,
    query: WModel.listCapturesQuery,
    response: { 200: WModel.listCapturesResponse200 },
    detail: {
      tags: ['capture'],
      summary: 'list captures for a script or flow',
      operationId: 'listCaptures',
    },
  })
  .post('/w/:workspace/capture/move/:runnable_kind/:path', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.moveCapturesAndConfigsParams,
    body: WModel.moveCapturesAndConfigsBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['capture'],
      summary: 'move captures and configs for a script or flow',
      operationId: 'moveCapturesAndConfigs',
    },
  })
  .get('/w/:workspace/capture/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getCaptureParams,
    response: { 200: 'Capture' },
    detail: { tags: ['capture'], summary: 'get a capture', operationId: 'getCapture' },
  })
  .delete('/w/:workspace/capture/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteCaptureParams,
    response: { 200: t.Void() },
    detail: { tags: ['capture'], summary: 'delete a capture', operationId: 'deleteCapture' },
  })
  .post('/w/:workspace/favorites/star', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.starParams,
    body: WModel.starBody,
    response: { 200: t.Void() },
    detail: { tags: ['favorite'], summary: 'star item', operationId: 'star' },
  })
  .post('/w/:workspace/favorites/unstar', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.unstarParams,
    body: WModel.unstarBody,
    response: { 200: t.Void() },
    detail: { tags: ['favorite'], summary: 'unstar item', operationId: 'unstar' },
  })
  .get('/w/:workspace/inputs/history', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getInputHistoryParams,
    query: WModel.getInputHistoryQuery,
    response: { 200: WModel.getInputHistoryResponse200 },
    detail: {
      tags: ['input'],
      summary: 'List Inputs used in previously completed jobs',
      operationId: 'getInputHistory',
    },
  })
  .get('/w/:workspace/inputs/:jobOrInputId/args', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getArgsFromHistoryOrSavedInputParams,
    query: WModel.getArgsFromHistoryOrSavedInputQuery,
    response: { 200: WModel.getArgsFromHistoryOrSavedInputResponse200 },
    detail: {
      tags: ['input'],
      summary: 'Get args from history or saved input',
      operationId: 'getArgsFromHistoryOrSavedInput',
    },
  })
  .get('/w/:workspace/inputs/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listInputsParams,
    query: WModel.listInputsQuery,
    response: { 200: WModel.listInputsResponse200 },
    detail: {
      tags: ['input'],
      summary: 'List saved Inputs for a Runnable',
      operationId: 'listInputs',
    },
  })
  .post('/w/:workspace/inputs/create', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createInputParams,
    query: WModel.createInputQuery,
    body: 'CreateInput',
    response: { 201: t.Void() },
    detail: {
      tags: ['input'],
      summary: 'Create an Input for future use in a script or flow',
      operationId: 'createInput',
    },
  })
  .post('/w/:workspace/inputs/update', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.updateInputParams,
    body: 'UpdateInput',
    response: { 201: t.Void() },
    detail: { tags: ['input'], summary: 'Update an Input', operationId: 'updateInput' },
  })
  .post('/w/:workspace/inputs/delete/:input', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteInputParams,
    response: { 200: t.Void() },
    detail: { tags: ['input'], summary: 'Delete a Saved Input', operationId: 'deleteInput' },
  })
  .post('/w/:workspace/job_helpers/duckdb_connection_settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.duckdbConnectionSettingsParams,
    body: WModel.duckdbConnectionSettingsBody,
    response: { 200: WModel.duckdbConnectionSettingsResponse200 },
    detail: {
      tags: ['helpers'],
      summary:
        'Converts an S3 resource to the set of instructions necessary to connect DuckDB to an S3 bucket',
      operationId: 'duckdbConnectionSettings',
    },
  })
  .post('/w/:workspace/job_helpers/v2/duckdb_connection_settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.duckdbConnectionSettingsV2Params,
    body: WModel.duckdbConnectionSettingsV2Body,
    response: { 200: WModel.duckdbConnectionSettingsV2Response200 },
    detail: {
      tags: ['helpers'],
      summary:
        'Converts an S3 resource to the set of instructions necessary to connect DuckDB to an S3 bucket',
      operationId: 'duckdbConnectionSettingsV2',
    },
  })
  .post('/w/:workspace/job_helpers/polars_connection_settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.polarsConnectionSettingsParams,
    body: WModel.polarsConnectionSettingsBody,
    response: { 200: WModel.polarsConnectionSettingsResponse200 },
    detail: {
      tags: ['helpers'],
      summary:
        'Converts an S3 resource to the set of arguments necessary to connect Polars to an S3 bucket',
      operationId: 'polarsConnectionSettings',
    },
  })
  .post('/w/:workspace/job_helpers/v2/polars_connection_settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.polarsConnectionSettingsV2Params,
    body: WModel.polarsConnectionSettingsV2Body,
    response: { 200: WModel.polarsConnectionSettingsV2Response200 },
    detail: {
      tags: ['helpers'],
      summary:
        'Converts an S3 resource to the set of arguments necessary to connect Polars to an S3 bucket',
      operationId: 'polarsConnectionSettingsV2',
    },
  })
  .post('/w/:workspace/job_helpers/v2/s3_resource_info', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.s3ResourceInfoParams,
    body: WModel.s3ResourceInfoBody,
    response: { 200: 'S3Resource' },
    detail: {
      tags: ['helpers'],
      summary:
        'Returns the s3 resource associated to the provided path, or the workspace default S3 resource',
      operationId: 's3ResourceInfo',
    },
  })
  .get('/w/:workspace/job_helpers/v2/s3_proxy_bucket', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.s3ProxyBucketParams,
    query: WModel.s3ProxyBucketQuery,
    response: { 200: WModel.s3ProxyBucketResponse200 },
    detail: {
      tags: ['helpers'],
      summary:
        'Returns the bucket S3 clients name to reach a workspace storage through the S3 proxy, or null when that storage is not S3',
      operationId: 's3ProxyBucket',
    },
  })
  .get('/w/:workspace/job_helpers/test_connection', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.datasetStorageTestConnectionParams,
    query: WModel.datasetStorageTestConnectionQuery,
    response: { 200: WModel.datasetStorageTestConnectionResponse200 },
    detail: {
      tags: ['helpers'],
      summary: 'Test connection to the workspace object storage',
      operationId: 'datasetStorageTestConnection',
    },
  })
  .get('/w/:workspace/job_helpers/storage_usage', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getStorageUsageParams,
    query: WModel.getStorageUsageQuery,
    response: { 200: WModel.getStorageUsageResponse200 },
    detail: {
      tags: ['helpers'],
      summary:
        'Get the storage usage of the workspace object storage, per configured storage. On Community Edition, also returns the workspace storage quota.',
      operationId: 'getStorageUsage',
    },
  })
  .get('/w/:workspace/job_helpers/list_stored_files', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listStoredFilesParams,
    query: WModel.listStoredFilesQuery,
    response: { 200: WModel.listStoredFilesResponse200 },
    detail: {
      tags: ['helpers'],
      summary: 'List the file keys available in a workspace object storage',
      operationId: 'listStoredFiles',
    },
  })
  .get('/w/:workspace/job_helpers/list_stored_files_paged', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listStoredFilesPagedParams,
    query: WModel.listStoredFilesPagedQuery,
    response: { 200: WModel.listStoredFilesPagedResponse200 },
    detail: {
      tags: ['helpers'],
      summary: 'List one page of a single folder level in a workspace object storage',
      operationId: 'listStoredFilesPaged',
    },
  })
  .get('/w/:workspace/job_helpers/load_file_metadata', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.loadFileMetadataParams,
    query: WModel.loadFileMetadataQuery,
    response: { 200: 'WindmillFileMetadata' },
    detail: {
      tags: ['helpers'],
      summary: 'Load metadata of the file',
      operationId: 'loadFileMetadata',
    },
  })
  .get('/w/:workspace/job_helpers/load_file_preview', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.loadFilePreviewParams,
    query: WModel.loadFilePreviewQuery,
    response: { 200: 'WindmillFilePreview' },
    detail: {
      tags: ['helpers'],
      summary: 'Load a preview of the file',
      operationId: 'loadFilePreview',
    },
  })
  .get('/w/:workspace/job_helpers/list_git_repo_files', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listGitRepoFilesParams,
    query: WModel.listGitRepoFilesQuery,
    response: { 200: WModel.listGitRepoFilesResponse200 },
    detail: {
      tags: ['helpers'],
      summary:
        'List the file keys available in instance object storage with resource-based access control',
      operationId: 'listGitRepoFiles',
    },
  })
  .get('/w/:workspace/job_helpers/load_git_repo_file_preview', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.loadGitRepoFilePreviewParams,
    query: WModel.loadGitRepoFilePreviewQuery,
    response: { 200: 'WindmillFilePreview' },
    detail: {
      tags: ['helpers'],
      summary: 'Load a preview of a file from instance storage with resource-based access control',
      operationId: 'loadGitRepoFilePreview',
    },
  })
  .get('/w/:workspace/job_helpers/load_git_repo_file_metadata', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.loadGitRepoFileMetadataParams,
    query: WModel.loadGitRepoFileMetadataQuery,
    response: { 200: 'WindmillFileMetadata' },
    detail: {
      tags: ['helpers'],
      summary: 'Load file metadata from instance storage with resource-based access control',
      operationId: 'loadGitRepoFileMetadata',
    },
  })
  .get('/w/:workspace/job_helpers/check_s3_folder_exists', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.checkS3FolderExistsParams,
    query: WModel.checkS3FolderExistsQuery,
    response: { 200: WModel.checkS3FolderExistsResponse200 },
    detail: {
      tags: ['helpers'],
      summary: 'Check if S3 path exists and is a folder',
      operationId: 'checkS3FolderExists',
    },
  })
  .get('/w/:workspace/job_helpers/load_parquet_preview/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.loadParquetPreviewParams,
    query: WModel.loadParquetPreviewQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['helpers'],
      summary: 'Load a preview of a parquet file',
      operationId: 'loadParquetPreview',
    },
  })
  .get('/w/:workspace/job_helpers/load_table_count/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.loadTableRowCountParams,
    query: WModel.loadTableRowCountQuery,
    response: { 200: WModel.loadTableRowCountResponse200 },
    detail: {
      tags: ['helpers'],
      summary: 'Load the table row count',
      operationId: 'loadTableRowCount',
    },
  })
  .get('/w/:workspace/job_helpers/load_csv_preview/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.loadCsvPreviewParams,
    query: WModel.loadCsvPreviewQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['helpers'],
      summary: 'Load a preview of a csv file',
      operationId: 'loadCsvPreview',
    },
  })
  .delete('/w/:workspace/job_helpers/delete_s3_file', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteS3FileParams,
    query: WModel.deleteS3FileQuery,
    response: { 200: WModel.deleteS3FileResponse200 },
    detail: {
      tags: ['helpers'],
      summary: 'Permanently delete file from S3',
      operationId: 'deleteS3File',
    },
  })
  .get('/w/:workspace/job_helpers/move_s3_file', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.moveS3FileParams,
    query: WModel.moveS3FileQuery,
    response: { 200: WModel.moveS3FileResponse200 },
    detail: {
      tags: ['helpers'],
      summary: 'Move a S3 file from one path to the other within the same bucket',
      operationId: 'moveS3File',
    },
  })
  .post('/w/:workspace/job_helpers/upload_s3_file', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.fileUploadParams,
    query: WModel.fileUploadQuery,
    body: WModel.fileUploadBody,
    response: { 200: WModel.fileUploadResponse200 },
    detail: { tags: ['helpers'], summary: 'Upload file to S3 bucket', operationId: 'fileUpload' },
  })
  .post(
    '/w/:workspace/job_helpers/upload_git_repo_file_to_instance_storage',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: WModel.gitRepoViewerFileUploadParams,
      query: WModel.gitRepoViewerFileUploadQuery,
      body: WModel.gitRepoViewerFileUploadBody,
      response: { 200: WModel.gitRepoViewerFileUploadResponse200 },
      detail: {
        tags: ['helpers'],
        summary: 'Upload a file to the instance storage gitrepos section for viewing',
        operationId: 'gitRepoViewerFileUpload',
      },
    },
  )
  .get('/w/:workspace/job_helpers/download_s3_file', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.fileDownloadParams,
    query: WModel.fileDownloadQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['helpers'],
      summary: 'Download file from S3 bucket',
      operationId: 'fileDownload',
    },
  })
  .get('/w/:workspace/job_helpers/download_s3_parquet_file_as_csv', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.fileDownloadParquetAsCsvParams,
    query: WModel.fileDownloadParquetAsCsvQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['helpers'],
      summary: 'Download file to S3 bucket',
      operationId: 'fileDownloadParquetAsCsv',
    },
  })
  .post('/w/:workspace/job_metrics/get/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.getJobMetricsParams,
    body: WModel.getJobMetricsBody,
    response: { 200: WModel.getJobMetricsResponse200 },
    detail: { tags: ['metrics'], summary: 'get job metrics', operationId: 'getJobMetrics' },
  })
  .post('/w/:workspace/job_metrics/set_progress/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.setJobProgressParams,
    body: WModel.setJobProgressBody,
    response: { 200: WModel.setJobProgressResponse200 },
    detail: { tags: ['metrics'], summary: 'set job metrics', operationId: 'setJobProgress' },
  })
  .get('/w/:workspace/job_metrics/get_progress/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getJobProgressParams,
    response: { 200: WModel.getJobProgressResponse200 },
    detail: { tags: ['metrics'], summary: 'get job progress', operationId: 'getJobProgress' },
  })
  .get('/w/:workspace/concurrency_groups/list_jobs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listExtendedJobsParams,
    query: WModel.listExtendedJobsQuery,
    response: { 200: 'ExtendedJobs' },
    detail: {
      tags: ['concurrencyGroups', 'job'],
      summary: 'Get intervals of job runtime concurrency',
      operationId: 'listExtendedJobs',
    },
  })
  .get('/w/:workspace/assets/list', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listAssetsParams,
    query: WModel.listAssetsQuery,
    response: { 200: WModel.listAssetsResponse200 },
    detail: {
      tags: ['asset'],
      summary: 'List all assets in the workspace with cursor pagination',
      operationId: 'listAssets',
    },
  })
  .post('/w/:workspace/assets/list_by_usages', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.listAssetsByUsageParams,
    body: WModel.listAssetsByUsageBody,
    response: { 200: WModel.listAssetsByUsageResponse200 },
    detail: {
      tags: ['asset'],
      summary: 'List all assets used by given usages paths',
      operationId: 'listAssetsByUsage',
    },
  })
  .get('/w/:workspace/assets/list_favorites', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listFavoriteAssetsParams,
    response: { 200: WModel.listFavoriteAssetsResponse200 },
    detail: {
      tags: ['asset'],
      summary: 'List all favorite assets for the authenticated user',
      operationId: 'listFavoriteAssets',
    },
  })
  .get('/w/:workspace/assets/graph', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getAssetsGraphParams,
    query: WModel.getAssetsGraphQuery,
    response: { 200: 'AssetGraph' },
    detail: {
      tags: ['asset'],
      summary: 'Get the workspace-wide asset <-> runnable graph',
      operationId: 'getAssetsGraph',
    },
  })
  .get('/w/:workspace/assets/column_lineage', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getDbtColumnLineageParams,
    query: WModel.getDbtColumnLineageQuery,
    response: { 200: 'DbtColumnLineage' },
    detail: {
      tags: ['asset'],
      summary: 'Column-level lineage of a set of dbt relations',
      description:
        "The direct (`copy` / `mod`) column-to-column lineage the given relations' columns sit in — the connected component around them, from the engine's static analysis. Not their own edges, which would stop one hop out since a column trace walks transitively, and not a whole project's, which carries model families the selection cannot reach.\nSeveral relations, answered as one union, because one selection reaches several: a script's output column can derive from columns of several dbt models. Unpinned, the component crosses projects — a relation one project produces is another's source — and the caller's access is decided again for every project it reaches, so a trace ends where their grants do. A pinned answer, by version here or by job on the run route, is one project's.\nIts own endpoint rather than a field on the asset graph: the graph is folder-wide and polled by a run page, while this is rendered for one selection at a time. Empty for projects that did not opt into the analysis pass (`column_lineage: true`), which is the ordinary case. The indirect `scan` kind is stored but never served: it reaches every output column of its model.\n",
      operationId: 'getDbtColumnLineage',
    },
  })
  .get('/w/:workspace/assets/macros', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listWorkspaceMacrosParams,
    response: { 200: WModel.listWorkspaceMacrosResponse200 },
    detail: {
      tags: ['asset'],
      summary: 'List every workspace DuckDB macro (deployed `// macros` libraries)',
      operationId: 'listWorkspaceMacros',
    },
  })
  .get('/w/:workspace/assets/pipelines', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listPipelineFoldersParams,
    response: { 200: WModel.listPipelineFoldersResponse200 },
    detail: {
      tags: ['asset'],
      summary: 'List folders that contain at least one pipeline-member script',
      operationId: 'listPipelineFolders',
    },
  })
  .get('/w/:workspace/assets/partitions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listAssetPartitionsParams,
    query: WModel.listAssetPartitionsQuery,
    response: { 200: WModel.listAssetPartitionsResponse200 },
    detail: {
      tags: ['asset'],
      summary: 'List materialized partitions for a ducklake asset',
      operationId: 'listAssetPartitions',
    },
  })
  .get('/w/:workspace/jobs/dbt_resumable/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getDbtResumableParams,
    response: { 200: WModel.getDbtResumableResponse200 },
    detail: {
      tags: ['job'],
      summary: 'Whether a dbt retry by this caller would resume this run',
      description:
        "One failed run is saved per script per execution principal, so a `retry` resumes that one — not necessarily the run being looked at. Answers about THIS run alone: its own id when a retry submitted by this caller would resume it, null otherwise (a later run holds the state, the run left nothing to rebuild, or the caller's runs execute as another principal). Authorized through the job, like `run_progress`.\n",
      operationId: 'getDbtResumable',
    },
  })
  .get('/w/:workspace/jobs/dbt_resumable_script/p/:path', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getDbtResumableForScriptParams,
    response: { 200: WModel.getDbtResumableForScriptResponse200 },
    detail: {
      tags: ['job'],
      summary: 'Which run a dbt retry of this script would resume for the caller',
      description:
        "A `retry` requires `dbt_retry_job`, and the run form has no job id to hand. Returns the one the caller's own retry would land on — the saved failure for the principal the run would execute as, which is the script's author for an `on_behalf_of` script and the caller otherwise — and only when that run is one the caller may read. Null when there is nothing to resume, or nothing this caller may be told about.\n",
      operationId: 'getDbtResumableForScript',
    },
  })
  .get('/w/:workspace/jobs/dbt_graph/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getDbtRunGraphParams,
    query: WModel.getDbtRunGraphQuery,
    response: { 200: 'AssetGraph' },
    detail: {
      tags: ['job'],
      summary: 'Get the asset graph as one run saw it',
      description:
        "The workspace asset graph with its dbt half pinned to what a single run built. Only a dynamic descriptor (a `{{ }}` placeholder in `vars`) leaves a per-run snapshot; without one for this job the pinned version's own graph answers, so a run page may use this route unconditionally. Authorized through the job, the same gate as `run_progress` — pinning to a run is job-scoped, which is why `assets/graph` cannot do it.\n",
      operationId: 'getDbtRunGraph',
    },
  })
  .get('/w/:workspace/jobs/dbt_column_lineage/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getDbtRunColumnLineageParams,
    query: WModel.getDbtRunColumnLineageQuery,
    response: { 200: 'DbtColumnLineage' },
    detail: {
      tags: ['job'],
      summary: "Get relations' project column lineage as one run saw it",
      description:
        "The same answer as `assets/column_lineage`, for the project version a single job ran — including the dbt editor's parse of its own buffer, whose graph belongs to that job and is reachable no other way. One project answers here, the one the run is of, since the graph this annotates is that project's too. Authorized through the job, the same gate as `dbt_graph`. Reaching the run is not on its own enough to read the project: a caller with no access to the script gets its relations and `ref()` edges from `dbt_graph` and an empty answer here, exactly as that endpoint redacts the model's SQL.\n",
      operationId: 'getDbtRunColumnLineage',
    },
  })
  .get('/w/:workspace/jobs/run_progress/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getRunProgressParams,
    response: { 200: WModel.getRunProgressResponse200 },
    detail: {
      tags: ['job'],
      summary: 'List the per-relation progress one job has recorded so far',
      description:
        'Live materialization state for the relations a single job writes, keyed by relation. Polled while a run is in flight so a graph can move a node as its model completes. Authorized through the job, so a caller who may not read it is refused rather than told the run has no progress. An empty list means the job exists and has recorded nothing yet, or is unknown to this workspace.\n',
      operationId: 'getRunProgress',
    },
  })
  .get('/w/:workspace/jobs/run_assets/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listRunAssetsParams,
    response: { 200: WModel.listRunAssetsResponse200 },
    detail: {
      tags: ['job'],
      summary: 'List the assets a run touched at runtime',
      description:
        'Assets detected while the run executed (SDK S3 calls, resources passed as arguments), aggregated over the job and all of its child jobs so a flow or workflow-as-code run reports what its steps and tasks touched. Authorized through the job, the same gate as `run_progress`. Recording is asynchronous, so an asset can take a few minutes after the run to appear, and only the most recent runs that touched an asset keep that record. A run that fans out can touch more assets than one response should carry, so the list is capped and `truncated` says when it was cut.\n',
      operationId: 'listRunAssets',
    },
  })
  .get('/w/:workspace/assets/partitions_in_range', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listAssetPartitionsInRangeParams,
    query: WModel.listAssetPartitionsInRangeQuery,
    response: { 200: 'PartitionsInRange' },
    detail: {
      tags: ['asset'],
      summary:
        'List expected partitions of a ducklake asset in a date range with their materialization status (enterprise)',
      operationId: 'listAssetPartitionsInRange',
    },
  })
  .get('/w/:workspace/assets/asset_schemas', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.listAssetSchemasParams,
    query: WModel.listAssetSchemasQuery,
    response: { 200: WModel.listAssetSchemasResponse200 },
    detail: {
      tags: ['asset'],
      summary: 'List captured output-schema versions for a ducklake asset',
      operationId: 'listAssetSchemas',
    },
  })
  .get('/w/:workspace/volumes/list', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listVolumesParams,
    response: { 200: WModel.listVolumesResponse200 },
    detail: {
      tags: ['volume'],
      summary: 'List all volumes in the workspace',
      operationId: 'listVolumes',
    },
  })
  .get('/w/:workspace/volumes/storage', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.getVolumeStorageParams,
    response: { 200: WModel.getVolumeStorageResponse200 },
    detail: {
      tags: ['volume'],
      summary: 'Get the volume storage name (secondary storage) or null for primary',
      operationId: 'getVolumeStorage',
    },
  })
  .post('/w/:workspace/volumes/create', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WModel.createVolumeParams,
    body: WModel.createVolumeBody,
    response: { 200: t.Void() },
    detail: { tags: ['volume'], summary: 'Create a new volume', operationId: 'createVolume' },
  })
  .delete('/w/:workspace/volumes/delete/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.deleteVolumeParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['volume'],
      summary: 'Delete a volume (admin only)',
      operationId: 'deleteVolume',
    },
  })
  .post('/w/:workspace/hub/publish_draft', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.publishHubDraftParams,
    query: WModel.publishHubDraftQuery,
    body: 'PublishDraftBody',
    response: { 200: t.Void() },
    detail: {
      tags: ['hubPublish'],
      summary: 'create or update a hub project draft',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      operationId: 'publishHubDraft',
    },
  })
  .post('/w/:workspace/hub/scripts', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.publishHubScriptParams,
    query: WModel.publishHubScriptQuery,
    body: 'PublishScriptBody',
    response: { 200: t.Void() },
    detail: {
      tags: ['hubPublish'],
      summary: 'publish a script to a hub project',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      operationId: 'publishHubScript',
    },
  })
  .post('/w/:workspace/hub/flows', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.publishHubFlowParams,
    query: WModel.publishHubFlowQuery,
    body: 'PublishFlowBody',
    response: { 200: t.Void() },
    detail: {
      tags: ['hubPublish'],
      summary: 'publish a flow to a hub project',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      operationId: 'publishHubFlow',
    },
  })
  .post('/w/:workspace/hub/apps', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.publishHubAppParams,
    query: WModel.publishHubAppQuery,
    body: 'PublishAppBody',
    response: { 200: t.Void() },
    detail: {
      tags: ['hubPublish'],
      summary: 'publish an app to a hub project',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      operationId: 'publishHubApp',
    },
  })
  .post('/w/:workspace/hub/raw_apps', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.publishHubRawAppParams,
    query: WModel.publishHubRawAppQuery,
    body: 'PublishRawAppBody',
    response: { 200: t.Void() },
    detail: {
      tags: ['hubPublish'],
      summary: 'publish a raw app to a hub project',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      operationId: 'publishHubRawApp',
    },
  })
  .post('/w/:workspace/hub/raw_apps/:id/recording', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.publishHubRawAppRecordingParams,
    query: WModel.publishHubRawAppRecordingQuery,
    body: 'RecordingBody',
    response: { 200: t.Void() },
    detail: {
      tags: ['hubPublish'],
      summary: 'attach a recorded session to a hub raw app',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      operationId: 'publishHubRawAppRecording',
    },
  })
  .post('/w/:workspace/hub/scripts/:ask_id/recording', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.publishHubScriptRecordingParams,
    query: WModel.publishHubScriptRecordingQuery,
    body: 'RecordingBody',
    response: { 200: t.Void() },
    detail: {
      tags: ['hubPublish'],
      summary: 'attach a recording to a hub script',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      operationId: 'publishHubScriptRecording',
    },
  })
  .post('/w/:workspace/hub/flows/:flow_id/recording', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.publishHubFlowRecordingParams,
    query: WModel.publishHubFlowRecordingQuery,
    body: 'RecordingBody',
    response: { 200: t.Void() },
    detail: {
      tags: ['hubPublish'],
      summary: 'attach a recording to a hub flow',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      operationId: 'publishHubFlowRecording',
    },
  })
  .post('/w/:workspace/hub/projects/:slug/pipeline_recording', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.publishHubPipelineRecordingParams,
    query: WModel.publishHubPipelineRecordingQuery,
    body: 'PipelineRecordingBody',
    response: { 200: t.Void() },
    detail: {
      tags: ['hubPublish'],
      summary: 'attach a data-pipeline recording to a hub project',
      description:
        "Requires the caller to be a workspace admin. A data-pipeline recording is\nscoped to the whole project (a folder cascade), not a single item. Forwards\nthe request to the configured Hub scoped to the `{workspace}:{folder}`\nsource and returns the Hub's status code and raw response body.\n",
      operationId: 'publishHubPipelineRecording',
    },
  })
  .post('/w/:workspace/hub/resource_types', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.publishHubResourceTypeParams,
    query: WModel.publishHubResourceTypeQuery,
    body: 'PublishResourceTypeBody',
    response: { 200: t.Void() },
    detail: {
      tags: ['hubPublish'],
      summary: 'publish a resource type to a hub project',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      operationId: 'publishHubResourceType',
    },
  })
  .post('/w/:workspace/hub/resources', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.publishHubResourcesParams,
    query: WModel.publishHubResourcesQuery,
    body: 'PublishResourcesBody',
    response: { 200: t.Void() },
    detail: {
      tags: ['hubPublish'],
      summary: 'publish resource placeholders to a hub project',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      operationId: 'publishHubResources',
    },
  })
  .post('/w/:workspace/hub/triggers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.publishHubTriggersParams,
    query: WModel.publishHubTriggersQuery,
    body: 'PublishTriggersBody',
    response: { 200: t.Void() },
    detail: {
      tags: ['hubPublish'],
      summary: 'publish triggers to a hub project',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      operationId: 'publishHubTriggers',
    },
  })
  .post('/w/:workspace/hub/migrations', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.publishHubMigrationsParams,
    query: WModel.publishHubMigrationsQuery,
    body: 'PublishMigrationsBody',
    response: { 200: t.Void() },
    detail: {
      tags: ['hubPublish'],
      summary: 'publish data table migrations to a hub project',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      operationId: 'publishHubMigrations',
    },
  })
  .get('/w/:workspace/hub/projects/:slug/export', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getHubProjectExportParams,
    query: WModel.getHubProjectExportQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['hubPublish'],
      summary: 'export a hub project',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub and returns the Hub's status code and raw response body.\nThe folder scope is only needed to re-export the caller's own draft;\napproved projects are public, so it is optional here.\n",
      operationId: 'getHubProjectExport',
    },
  })
  .post('/w/:workspace/hub/projects/:slug/logo', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: WModel.publishHubProjectLogoParams,
    query: WModel.publishHubProjectLogoQuery,
    body: 'ProjectLogoBody',
    response: { 200: t.Void() },
    detail: {
      tags: ['hubPublish'],
      summary: "set or clear a hub project's custom logo",
      description:
        "Requires the caller to be a workspace admin. Sets the project's custom\nlogo (base64 png/svg, decoded size max 512KB) or clears it when `logo`\nis null; the `logo` field itself is required so an empty body cannot\nclear the logo by accident. Forwards the request to the configured Hub\nscoped to the `{workspace}:{folder}` source and returns the Hub's\nstatus code and raw response body.\n",
      operationId: 'publishHubProjectLogo',
    },
  })
  .post('/w/:workspace/hub/projects/:slug/submit', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.submitHubProjectParams,
    query: WModel.submitHubProjectQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['hubPublish'],
      summary: 'submit a hub project draft for review',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      operationId: 'submitHubProject',
    },
  })
  .post('/w/:workspace/hub/projects/:slug/withdraw', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.withdrawHubProjectParams,
    query: WModel.withdrawHubProjectQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['hubPublish'],
      summary: 'take a hub project submission back out of review',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body. Everything pushed for the\nsubmission is kept, so it can be fixed and submitted again.\n",
      operationId: 'withdrawHubProject',
    },
  })
  .post('/w/:workspace/hub/projects/:slug/discard_update', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.discardHubProjectUpdateParams,
    query: WModel.discardHubProjectUpdateQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['hubPublish'],
      summary: 'discard the pending update to a published hub project',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body. The published project is\nleft untouched.\n",
      operationId: 'discardHubProjectUpdate',
    },
  })
  .get('/w/:workspace/hub/projects', ({ params }) => { throw new Error('Not implemented') }, {
    params: WModel.listHubProjectsParams,
    response: { 200: t.Void(), 400: t.Void() },
    detail: {
      tags: ['hubPublish'],
      summary: "list the hub's published projects",
      description:
        "Forwards to the configured Hub's public project catalogue and returns its\nstatus code and raw response body. Readable by any workspace member: the\nlisting is not workspace-scoped, and it is proxied only because the Hub's\nlisting endpoint sends no CORS header. Refused with 400 when the instance\nhas the Hub disabled, in which case no outbound request is made.\n",
      operationId: 'listHubProjects',
    },
  })
  .get('/w/:workspace/hub/project', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WModel.getHubProjectBySourceParams,
    query: WModel.getHubProjectBySourceQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['hubPublish'],
      summary: 'get the hub project linked to a workspace folder',
      description:
        "Requires the caller to be a workspace admin. Forwards the request to the\nconfigured Hub scoped to the `{workspace}:{folder}` source and returns\nthe Hub's status code and raw response body.\n",
      operationId: 'getHubProjectBySource',
    },
  })
