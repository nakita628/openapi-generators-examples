import { Elysia, t } from 'elysia'
import {
  AddonCreateUpdateSchemaSchema,
  AddonParameterSchemaSchema,
  AddonSchemaSchema,
  AddonTypeSchemaSchema,
  AddonsSchemaSchema,
  AdminCountSchemaSchema,
  AdminPermissionSchemaSchema,
  AdminPermissionsSchemaSchema,
  AdminSegmentSchemaSchema,
  AdvancedPlaygroundEnvironmentFeatureSchemaSchema,
  AdvancedPlaygroundFeatureSchemaSchema,
  AdvancedPlaygroundRequestSchemaSchema,
  AdvancedPlaygroundResponseSchemaSchema,
  ApiTokenSchemaSchema,
  ApiTokensSchemaSchema,
  ApplicationEnvironmentInstancesSchemaSchema,
  ApplicationEnvironmentIssuesSchemaSchema,
  ApplicationOverviewEnvironmentSchemaSchema,
  ApplicationOverviewIssuesSchemaSchema,
  ApplicationOverviewSchemaSchema,
  ApplicationSchemaSchema,
  ApplicationUsageSchemaSchema,
  ApplicationsSchemaSchema,
  BatchFeaturesSchemaSchema,
  BatchStaleSchemaSchema,
  BulkMetricsSchemaSchema,
  BulkRegistrationSchemaSchema,
  BulkToggleFeaturesSchemaSchema,
  ChangeProjectSchemaSchema,
  ClientApplicationSchemaSchema,
  ClientFeatureSchemaSchema,
  ClientFeaturesQuerySchemaSchema,
  ClientFeaturesSchemaSchema,
  ClientMetricsEnvSchemaSchema,
  ClientMetricsSchemaSchema,
  ClientSegmentSchemaSchema,
  CloneFeatureSchemaSchema,
  ConnectionConsumptionSchemaSchema,
  ConstraintSchemaSchema,
  ConsumptionDataPointSchemaSchema,
  ContextFieldSchemaSchema,
  ContextFieldStrategiesSchemaSchema,
  ContextFieldsSchemaSchema,
  CreateApiTokenSchemaSchema,
  CreateApplicationSchemaSchema,
  CreateContextFieldSchemaSchema,
  CreateDependentFeatureSchemaSchema,
  CreateFeatureNamingPatternSchemaSchema,
  CreateFeatureSchemaSchema,
  CreateFeatureStrategySchemaSchema,
  CreatePatSchemaSchema,
  CreateProjectApiTokenSchemaSchema,
  CreateProjectSchemaSchema,
  CreateStrategySchemaSchema,
  CreateStrategyVariantSchemaSchema,
  CreateTagSchemaSchema,
  CreateUserResponseSchemaSchema,
  CreateUserSchemaSchema,
  DateSchemaSchema,
  DependenciesExistSchemaSchema,
  DependentFeatureSchemaSchema,
  DoraFeaturesSchemaSchema,
  EdgeApiKeyRevisionIdSchemaSchema,
  EdgeEndpointTrafficSchemaSchema,
  EdgeInstanceDataSchemaSchema,
  EdgeInstanceTrafficSchemaSchema,
  EdgeLatencyMetricsSchemaSchema,
  EdgeLicenseStateSchemaSchema,
  EdgeProcessMetricsSchemaSchema,
  EdgeRequestStatsSchemaSchema,
  EdgeUpstreamLatencySchemaSchema,
  EnvironmentProjectSchemaSchema,
  EnvironmentSchemaSchema,
  EnvironmentsProjectSchemaSchema,
  EnvironmentsSchemaSchema,
  EventCreatorsSchemaSchema,
  EventSchemaSchema,
  EventSearchResponseSchemaSchema,
  EventsSchemaSchema,
  ExportQuerySchemaSchema,
  ExportResultSchemaSchema,
  FeatureDependenciesSchemaSchema,
  FeatureEnvironmentMetricsSchemaSchema,
  FeatureEnvironmentSafeguardSchemaSchema,
  FeatureEnvironmentSchemaSchema,
  FeatureEnvironmentTotalUsageSchemaSchema,
  FeatureEventsSchemaSchema,
  FeatureLifecycleCompletedSchemaSchema,
  FeatureLifecycleCountSchemaSchema,
  FeatureLifecycleSchemaSchema,
  FeatureLinksSchemaSchema,
  FeatureMetricsSchemaSchema,
  FeatureSchemaSchema,
  FeatureSearchEnvironmentSchemaSchema,
  FeatureSearchResponseSchemaSchema,
  FeatureStrategySchemaSchema,
  FeatureTagSchemaSchema,
  FeatureTypeCountSchemaSchema,
  FeatureTypeSchemaSchema,
  FeatureTypesSchemaSchema,
  FeatureUsageSchemaSchema,
  FeatureVariantsSchemaSchema,
  FeedbackCreateSchemaSchema,
  FeedbackResponseSchemaSchema,
  FeedbackUpdateSchemaSchema,
  FlagCreatorsSchemaSchema,
  FrontendApiClientSchemaSchema,
  FrontendApiFeatureSchemaSchema,
  FrontendApiFeaturesPostSchemaSchema,
  FrontendApiFeaturesSchemaSchema,
  GroupItemSchemaSchema,
  GroupSchemaSchema,
  GroupUserModelSchemaSchema,
  GroupWithProjectRoleSchemaSchema,
  HealthReportSchemaSchema,
  IdSchemaSchema,
  IdsSchemaSchema,
  ImpactMetricsSchemaSchema,
  ImportTogglesSchemaSchema,
  ImportTogglesValidateItemSchemaSchema,
  ImportTogglesValidateSchemaSchema,
  InactiveUserSchemaSchema,
  InactiveUsersSchemaSchema,
  InstanceAdminStatsSchemaSchema,
  InstanceInsightsSchemaSchema,
  IntegrationEventSchemaSchema,
  IntegrationEventsSchemaSchema,
  LegalValueSchemaSchema,
  LicensedUserSchemaSchema,
  LicensedUsersSchemaSchema,
  LifecycleTrendsSchemaSchema,
  LinkSchemaSchema,
  MaintenanceSchemaSchema,
  MarkNotificationsAsReadSchemaSchema,
  MeSchemaSchema,
  MeteredConnectionsSchemaSchema,
  MeteredGroupConsumptionSchemaSchema,
  MeteredRequestsSchemaSchema,
  NameSchemaSchema,
  NotificationsSchemaSchema,
  OnboardingStatusSchemaSchema,
  OutdatedSdksSchemaSchema,
  OverrideSchemaSchema,
  ParametersSchemaSchema,
  ParentFeatureOptionsSchemaSchema,
  ParentVariantOptionsSchemaSchema,
  PasswordSchemaSchema,
  PatSchemaSchema,
  PatchSchemaSchema,
  PatchesSchemaSchema,
  PatsSchemaSchema,
  PermissionSchemaSchema,
  PersonalDashboardProjectDetailsSchemaSchema,
  PersonalDashboardSchemaSchema,
  PlaygroundConstraintSchemaSchema,
  PlaygroundFeatureRequestSchemaSchema,
  PlaygroundFeatureResponseSchemaSchema,
  PlaygroundFeatureSchemaSchema,
  PlaygroundRequestSchemaSchema,
  PlaygroundResponseSchemaSchema,
  PlaygroundSegmentSchemaSchema,
  PlaygroundStrategySchemaSchema,
  ProfileSchemaSchema,
  ProjectAccessConfigurationSchemaSchema,
  ProjectAccessSchemaSchema,
  ProjectActivitySchemaSchema,
  ProjectAddAccessSchemaSchema,
  ProjectApplicationSchemaSchema,
  ProjectApplicationSdkSchemaSchema,
  ProjectApplicationsSchemaSchema,
  ProjectCreatedSchemaSchema,
  ProjectDoraMetricsSchemaSchema,
  ProjectEnvironmentSchemaSchema,
  ProjectFeatureEnvironmentSchemaSchema,
  ProjectFeatureSchemaSchema,
  ProjectFeaturesSchemaSchema,
  ProjectFlagCreatorsSchemaSchema,
  ProjectInsightsSchemaSchema,
  ProjectLinkTemplateSchemaSchema,
  ProjectOverviewSchemaSchema,
  ProjectRoleSchemaSchema,
  ProjectRoleUsageSchemaSchema,
  ProjectSchemaSchema,
  ProjectStatsSchemaSchema,
  ProjectStatusSchemaSchema,
  ProjectsSchemaSchema,
  PublicSignupTokenCreateSchemaSchema,
  PublicSignupTokenSchemaSchema,
  PublicSignupTokenUpdateSchemaSchema,
  PublicSignupTokensSchemaSchema,
  PushVariantsSchemaSchema,
  RecordUiErrorSchemaSchema,
  ReleasePlanMilestoneSchemaSchema,
  ReleasePlanMilestoneStrategySchemaSchema,
  ReleasePlanSafeguardSchemaSchema,
  ReleasePlanSchemaSchema,
  RenameTagSchemaSchema,
  RequestConsumptionSchemaSchema,
  RequestsPerSecondSchemaSchema,
  RequestsPerSecondSegmentedSchemaSchema,
  ResetPasswordSchemaSchema,
  ResourceLimitsSchemaSchema,
  RoleSchemaSchema,
  RolesSchemaSchema,
  SafeguardTriggerConditionSchemaSchema,
  SdkContextSchemaSchema,
  SdkFlatContextSchemaSchema,
  SearchFeaturesSchemaSchema,
  SegmentStrategiesSchemaSchema,
  SegmentsSchemaSchema,
  SetCorsSchemaSchema,
  SetStrategySortOrderSchemaSchema,
  SortOrderSchemaSchema,
  SplashResponseSchemaSchema,
  StrategiesSchemaSchema,
  StrategySchemaSchema,
  StrategyVariantSchemaSchema,
  TagSchemaSchema,
  TagTypeSchemaSchema,
  TagTypeWithUsageSchemaSchema,
  TagTypesSchemaSchema,
  TagValuesUsageSchemaSchema,
  TagWithVersionSchemaSchema,
  TagsBulkAddSchemaSchema,
  TagsSchemaSchema,
  TelemetrySettingsSchemaSchema,
  ToggleMaintenanceSchemaSchema,
  TrafficUsageDataSegmentedCombinedSchemaSchema,
  UiConfigSchemaSchema,
  UnknownFlagSchemaSchema,
  UnknownFlagsResponseSchemaSchema,
  UpdateApiTokenSchemaSchema,
  UpdateContextFieldSchemaSchema,
  UpdateFeatureSchemaSchema,
  UpdateFeatureStrategySchemaSchema,
  UpdateFeatureStrategySegmentsSchemaSchema,
  UpdateFeatureTypeLifetimeSchemaSchema,
  UpdateProjectEnterpriseSettingsSchemaSchema,
  UpdateProjectSchemaSchema,
  UpdateStrategySchemaSchema,
  UpdateTagTypeSchemaSchema,
  UpdateTagsSchemaSchema,
  UpdateUserSchemaSchema,
  UpsertSegmentSchemaSchema,
  UserSchemaSchema,
  UserWithProjectRoleSchemaSchema,
  UsersGroupsBaseSchemaSchema,
  UsersSchemaSchema,
  UsersSearchSchemaSchema,
  ValidateArchiveFeaturesSchemaSchema,
  ValidateFeatureSchemaSchema,
  ValidateProjectSchemaSchema,
  ValidateTagTypeSchemaSchema,
  VariantFlagSchemaSchema,
  VariantSchemaSchema,
  VariantsSchemaSchema,
  VersionSchemaSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    AddonCreateUpdateSchema: AddonCreateUpdateSchemaSchema,
    AddonParameterSchema: AddonParameterSchemaSchema,
    AddonSchema: AddonSchemaSchema,
    AddonTypeSchema: AddonTypeSchemaSchema,
    AddonsSchema: AddonsSchemaSchema,
    AdminCountSchema: AdminCountSchemaSchema,
    AdminPermissionSchema: AdminPermissionSchemaSchema,
    AdminPermissionsSchema: AdminPermissionsSchemaSchema,
    AdminSegmentSchema: AdminSegmentSchemaSchema,
    AdvancedPlaygroundEnvironmentFeatureSchema: AdvancedPlaygroundEnvironmentFeatureSchemaSchema,
    AdvancedPlaygroundFeatureSchema: AdvancedPlaygroundFeatureSchemaSchema,
    AdvancedPlaygroundRequestSchema: AdvancedPlaygroundRequestSchemaSchema,
    AdvancedPlaygroundResponseSchema: AdvancedPlaygroundResponseSchemaSchema,
    ApiTokenSchema: ApiTokenSchemaSchema,
    ApiTokensSchema: ApiTokensSchemaSchema,
    ApplicationEnvironmentInstancesSchema: ApplicationEnvironmentInstancesSchemaSchema,
    ApplicationEnvironmentIssuesSchema: ApplicationEnvironmentIssuesSchemaSchema,
    ApplicationOverviewEnvironmentSchema: ApplicationOverviewEnvironmentSchemaSchema,
    ApplicationOverviewIssuesSchema: ApplicationOverviewIssuesSchemaSchema,
    ApplicationOverviewSchema: ApplicationOverviewSchemaSchema,
    ApplicationSchema: ApplicationSchemaSchema,
    ApplicationUsageSchema: ApplicationUsageSchemaSchema,
    ApplicationsSchema: ApplicationsSchemaSchema,
    BatchFeaturesSchema: BatchFeaturesSchemaSchema,
    BatchStaleSchema: BatchStaleSchemaSchema,
    BulkMetricsSchema: BulkMetricsSchemaSchema,
    BulkRegistrationSchema: BulkRegistrationSchemaSchema,
    BulkToggleFeaturesSchema: BulkToggleFeaturesSchemaSchema,
    ChangeProjectSchema: ChangeProjectSchemaSchema,
    ClientApplicationSchema: ClientApplicationSchemaSchema,
    ClientFeatureSchema: ClientFeatureSchemaSchema,
    ClientFeaturesQuerySchema: ClientFeaturesQuerySchemaSchema,
    ClientFeaturesSchema: ClientFeaturesSchemaSchema,
    ClientMetricsEnvSchema: ClientMetricsEnvSchemaSchema,
    ClientMetricsSchema: ClientMetricsSchemaSchema,
    ClientSegmentSchema: ClientSegmentSchemaSchema,
    CloneFeatureSchema: CloneFeatureSchemaSchema,
    ConnectionConsumptionSchema: ConnectionConsumptionSchemaSchema,
    ConstraintSchema: ConstraintSchemaSchema,
    ConsumptionDataPointSchema: ConsumptionDataPointSchemaSchema,
    ContextFieldSchema: ContextFieldSchemaSchema,
    ContextFieldStrategiesSchema: ContextFieldStrategiesSchemaSchema,
    ContextFieldsSchema: ContextFieldsSchemaSchema,
    CreateApiTokenSchema: CreateApiTokenSchemaSchema,
    CreateApplicationSchema: CreateApplicationSchemaSchema,
    CreateContextFieldSchema: CreateContextFieldSchemaSchema,
    CreateDependentFeatureSchema: CreateDependentFeatureSchemaSchema,
    CreateFeatureNamingPatternSchema: CreateFeatureNamingPatternSchemaSchema,
    CreateFeatureSchema: CreateFeatureSchemaSchema,
    CreateFeatureStrategySchema: CreateFeatureStrategySchemaSchema,
    CreatePatSchema: CreatePatSchemaSchema,
    CreateProjectApiTokenSchema: CreateProjectApiTokenSchemaSchema,
    CreateProjectSchema: CreateProjectSchemaSchema,
    CreateStrategySchema: CreateStrategySchemaSchema,
    CreateStrategyVariantSchema: CreateStrategyVariantSchemaSchema,
    CreateTagSchema: CreateTagSchemaSchema,
    CreateUserResponseSchema: CreateUserResponseSchemaSchema,
    CreateUserSchema: CreateUserSchemaSchema,
    DateSchema: DateSchemaSchema,
    DependenciesExistSchema: DependenciesExistSchemaSchema,
    DependentFeatureSchema: DependentFeatureSchemaSchema,
    DoraFeaturesSchema: DoraFeaturesSchemaSchema,
    EdgeApiKeyRevisionIdSchema: EdgeApiKeyRevisionIdSchemaSchema,
    EdgeEndpointTrafficSchema: EdgeEndpointTrafficSchemaSchema,
    EdgeInstanceDataSchema: EdgeInstanceDataSchemaSchema,
    EdgeInstanceTrafficSchema: EdgeInstanceTrafficSchemaSchema,
    EdgeLatencyMetricsSchema: EdgeLatencyMetricsSchemaSchema,
    EdgeLicenseStateSchema: EdgeLicenseStateSchemaSchema,
    EdgeProcessMetricsSchema: EdgeProcessMetricsSchemaSchema,
    EdgeRequestStatsSchema: EdgeRequestStatsSchemaSchema,
    EdgeUpstreamLatencySchema: EdgeUpstreamLatencySchemaSchema,
    EnvironmentProjectSchema: EnvironmentProjectSchemaSchema,
    EnvironmentSchema: EnvironmentSchemaSchema,
    EnvironmentsProjectSchema: EnvironmentsProjectSchemaSchema,
    EnvironmentsSchema: EnvironmentsSchemaSchema,
    EventCreatorsSchema: EventCreatorsSchemaSchema,
    EventSchema: EventSchemaSchema,
    EventSearchResponseSchema: EventSearchResponseSchemaSchema,
    EventsSchema: EventsSchemaSchema,
    ExportQuerySchema: ExportQuerySchemaSchema,
    ExportResultSchema: ExportResultSchemaSchema,
    FeatureDependenciesSchema: FeatureDependenciesSchemaSchema,
    FeatureEnvironmentMetricsSchema: FeatureEnvironmentMetricsSchemaSchema,
    FeatureEnvironmentSafeguardSchema: FeatureEnvironmentSafeguardSchemaSchema,
    FeatureEnvironmentSchema: FeatureEnvironmentSchemaSchema,
    FeatureEnvironmentTotalUsageSchema: FeatureEnvironmentTotalUsageSchemaSchema,
    FeatureEventsSchema: FeatureEventsSchemaSchema,
    FeatureLifecycleCompletedSchema: FeatureLifecycleCompletedSchemaSchema,
    FeatureLifecycleCountSchema: FeatureLifecycleCountSchemaSchema,
    FeatureLifecycleSchema: FeatureLifecycleSchemaSchema,
    FeatureLinksSchema: FeatureLinksSchemaSchema,
    FeatureMetricsSchema: FeatureMetricsSchemaSchema,
    FeatureSchema: FeatureSchemaSchema,
    FeatureSearchEnvironmentSchema: FeatureSearchEnvironmentSchemaSchema,
    FeatureSearchResponseSchema: FeatureSearchResponseSchemaSchema,
    FeatureStrategySchema: FeatureStrategySchemaSchema,
    FeatureTagSchema: FeatureTagSchemaSchema,
    FeatureTypeCountSchema: FeatureTypeCountSchemaSchema,
    FeatureTypeSchema: FeatureTypeSchemaSchema,
    FeatureTypesSchema: FeatureTypesSchemaSchema,
    FeatureUsageSchema: FeatureUsageSchemaSchema,
    FeatureVariantsSchema: FeatureVariantsSchemaSchema,
    FeedbackCreateSchema: FeedbackCreateSchemaSchema,
    FeedbackResponseSchema: FeedbackResponseSchemaSchema,
    FeedbackUpdateSchema: FeedbackUpdateSchemaSchema,
    FlagCreatorsSchema: FlagCreatorsSchemaSchema,
    FrontendApiClientSchema: FrontendApiClientSchemaSchema,
    FrontendApiFeatureSchema: FrontendApiFeatureSchemaSchema,
    FrontendApiFeaturesPostSchema: FrontendApiFeaturesPostSchemaSchema,
    FrontendApiFeaturesSchema: FrontendApiFeaturesSchemaSchema,
    GroupItemSchema: GroupItemSchemaSchema,
    GroupSchema: GroupSchemaSchema,
    GroupUserModelSchema: GroupUserModelSchemaSchema,
    GroupWithProjectRoleSchema: GroupWithProjectRoleSchemaSchema,
    HealthReportSchema: HealthReportSchemaSchema,
    IdSchema: IdSchemaSchema,
    IdsSchema: IdsSchemaSchema,
    ImpactMetricsSchema: ImpactMetricsSchemaSchema,
    ImportTogglesSchema: ImportTogglesSchemaSchema,
    ImportTogglesValidateItemSchema: ImportTogglesValidateItemSchemaSchema,
    ImportTogglesValidateSchema: ImportTogglesValidateSchemaSchema,
    InactiveUserSchema: InactiveUserSchemaSchema,
    InactiveUsersSchema: InactiveUsersSchemaSchema,
    InstanceAdminStatsSchema: InstanceAdminStatsSchemaSchema,
    InstanceInsightsSchema: InstanceInsightsSchemaSchema,
    IntegrationEventSchema: IntegrationEventSchemaSchema,
    IntegrationEventsSchema: IntegrationEventsSchemaSchema,
    LegalValueSchema: LegalValueSchemaSchema,
    LicensedUserSchema: LicensedUserSchemaSchema,
    LicensedUsersSchema: LicensedUsersSchemaSchema,
    LifecycleTrendsSchema: LifecycleTrendsSchemaSchema,
    LinkSchema: LinkSchemaSchema,
    MaintenanceSchema: MaintenanceSchemaSchema,
    MarkNotificationsAsReadSchema: MarkNotificationsAsReadSchemaSchema,
    MeSchema: MeSchemaSchema,
    MeteredConnectionsSchema: MeteredConnectionsSchemaSchema,
    MeteredGroupConsumptionSchema: MeteredGroupConsumptionSchemaSchema,
    MeteredRequestsSchema: MeteredRequestsSchemaSchema,
    NameSchema: NameSchemaSchema,
    NotificationsSchema: NotificationsSchemaSchema,
    OnboardingStatusSchema: OnboardingStatusSchemaSchema,
    OutdatedSdksSchema: OutdatedSdksSchemaSchema,
    OverrideSchema: OverrideSchemaSchema,
    ParametersSchema: ParametersSchemaSchema,
    ParentFeatureOptionsSchema: ParentFeatureOptionsSchemaSchema,
    ParentVariantOptionsSchema: ParentVariantOptionsSchemaSchema,
    PasswordSchema: PasswordSchemaSchema,
    PatSchema: PatSchemaSchema,
    PatchSchema: PatchSchemaSchema,
    PatchesSchema: PatchesSchemaSchema,
    PatsSchema: PatsSchemaSchema,
    PermissionSchema: PermissionSchemaSchema,
    PersonalDashboardProjectDetailsSchema: PersonalDashboardProjectDetailsSchemaSchema,
    PersonalDashboardSchema: PersonalDashboardSchemaSchema,
    PlaygroundConstraintSchema: PlaygroundConstraintSchemaSchema,
    PlaygroundFeatureRequestSchema: PlaygroundFeatureRequestSchemaSchema,
    PlaygroundFeatureResponseSchema: PlaygroundFeatureResponseSchemaSchema,
    PlaygroundFeatureSchema: PlaygroundFeatureSchemaSchema,
    PlaygroundRequestSchema: PlaygroundRequestSchemaSchema,
    PlaygroundResponseSchema: PlaygroundResponseSchemaSchema,
    PlaygroundSegmentSchema: PlaygroundSegmentSchemaSchema,
    PlaygroundStrategySchema: PlaygroundStrategySchemaSchema,
    ProfileSchema: ProfileSchemaSchema,
    ProjectAccessConfigurationSchema: ProjectAccessConfigurationSchemaSchema,
    ProjectAccessSchema: ProjectAccessSchemaSchema,
    ProjectActivitySchema: ProjectActivitySchemaSchema,
    ProjectAddAccessSchema: ProjectAddAccessSchemaSchema,
    ProjectApplicationSchema: ProjectApplicationSchemaSchema,
    ProjectApplicationSdkSchema: ProjectApplicationSdkSchemaSchema,
    ProjectApplicationsSchema: ProjectApplicationsSchemaSchema,
    ProjectCreatedSchema: ProjectCreatedSchemaSchema,
    ProjectDoraMetricsSchema: ProjectDoraMetricsSchemaSchema,
    ProjectEnvironmentSchema: ProjectEnvironmentSchemaSchema,
    ProjectFeatureEnvironmentSchema: ProjectFeatureEnvironmentSchemaSchema,
    ProjectFeatureSchema: ProjectFeatureSchemaSchema,
    ProjectFeaturesSchema: ProjectFeaturesSchemaSchema,
    ProjectFlagCreatorsSchema: ProjectFlagCreatorsSchemaSchema,
    ProjectInsightsSchema: ProjectInsightsSchemaSchema,
    ProjectLinkTemplateSchema: ProjectLinkTemplateSchemaSchema,
    ProjectOverviewSchema: ProjectOverviewSchemaSchema,
    ProjectRoleSchema: ProjectRoleSchemaSchema,
    ProjectRoleUsageSchema: ProjectRoleUsageSchemaSchema,
    ProjectSchema: ProjectSchemaSchema,
    ProjectStatsSchema: ProjectStatsSchemaSchema,
    ProjectStatusSchema: ProjectStatusSchemaSchema,
    ProjectsSchema: ProjectsSchemaSchema,
    PublicSignupTokenCreateSchema: PublicSignupTokenCreateSchemaSchema,
    PublicSignupTokenSchema: PublicSignupTokenSchemaSchema,
    PublicSignupTokenUpdateSchema: PublicSignupTokenUpdateSchemaSchema,
    PublicSignupTokensSchema: PublicSignupTokensSchemaSchema,
    PushVariantsSchema: PushVariantsSchemaSchema,
    RecordUiErrorSchema: RecordUiErrorSchemaSchema,
    ReleasePlanMilestoneSchema: ReleasePlanMilestoneSchemaSchema,
    ReleasePlanMilestoneStrategySchema: ReleasePlanMilestoneStrategySchemaSchema,
    ReleasePlanSafeguardSchema: ReleasePlanSafeguardSchemaSchema,
    ReleasePlanSchema: ReleasePlanSchemaSchema,
    RenameTagSchema: RenameTagSchemaSchema,
    RequestConsumptionSchema: RequestConsumptionSchemaSchema,
    RequestsPerSecondSchema: RequestsPerSecondSchemaSchema,
    RequestsPerSecondSegmentedSchema: RequestsPerSecondSegmentedSchemaSchema,
    ResetPasswordSchema: ResetPasswordSchemaSchema,
    ResourceLimitsSchema: ResourceLimitsSchemaSchema,
    RoleSchema: RoleSchemaSchema,
    RolesSchema: RolesSchemaSchema,
    SafeguardTriggerConditionSchema: SafeguardTriggerConditionSchemaSchema,
    SdkContextSchema: SdkContextSchemaSchema,
    SdkFlatContextSchema: SdkFlatContextSchemaSchema,
    SearchFeaturesSchema: SearchFeaturesSchemaSchema,
    SegmentStrategiesSchema: SegmentStrategiesSchemaSchema,
    SegmentsSchema: SegmentsSchemaSchema,
    SetCorsSchema: SetCorsSchemaSchema,
    SetStrategySortOrderSchema: SetStrategySortOrderSchemaSchema,
    SortOrderSchema: SortOrderSchemaSchema,
    SplashResponseSchema: SplashResponseSchemaSchema,
    StrategiesSchema: StrategiesSchemaSchema,
    StrategySchema: StrategySchemaSchema,
    StrategyVariantSchema: StrategyVariantSchemaSchema,
    TagSchema: TagSchemaSchema,
    TagTypeSchema: TagTypeSchemaSchema,
    TagTypeWithUsageSchema: TagTypeWithUsageSchemaSchema,
    TagTypesSchema: TagTypesSchemaSchema,
    TagValuesUsageSchema: TagValuesUsageSchemaSchema,
    TagWithVersionSchema: TagWithVersionSchemaSchema,
    TagsBulkAddSchema: TagsBulkAddSchemaSchema,
    TagsSchema: TagsSchemaSchema,
    TelemetrySettingsSchema: TelemetrySettingsSchemaSchema,
    ToggleMaintenanceSchema: ToggleMaintenanceSchemaSchema,
    TrafficUsageDataSegmentedCombinedSchema: TrafficUsageDataSegmentedCombinedSchemaSchema,
    UiConfigSchema: UiConfigSchemaSchema,
    UnknownFlagSchema: UnknownFlagSchemaSchema,
    UnknownFlagsResponseSchema: UnknownFlagsResponseSchemaSchema,
    UpdateApiTokenSchema: UpdateApiTokenSchemaSchema,
    UpdateContextFieldSchema: UpdateContextFieldSchemaSchema,
    UpdateFeatureSchema: UpdateFeatureSchemaSchema,
    UpdateFeatureStrategySchema: UpdateFeatureStrategySchemaSchema,
    UpdateFeatureStrategySegmentsSchema: UpdateFeatureStrategySegmentsSchemaSchema,
    UpdateFeatureTypeLifetimeSchema: UpdateFeatureTypeLifetimeSchemaSchema,
    UpdateProjectEnterpriseSettingsSchema: UpdateProjectEnterpriseSettingsSchemaSchema,
    UpdateProjectSchema: UpdateProjectSchemaSchema,
    UpdateStrategySchema: UpdateStrategySchemaSchema,
    UpdateTagTypeSchema: UpdateTagTypeSchemaSchema,
    UpdateTagsSchema: UpdateTagsSchemaSchema,
    UpdateUserSchema: UpdateUserSchemaSchema,
    UpsertSegmentSchema: UpsertSegmentSchemaSchema,
    UserSchema: UserSchemaSchema,
    UserWithProjectRoleSchema: UserWithProjectRoleSchemaSchema,
    UsersGroupsBaseSchema: UsersGroupsBaseSchemaSchema,
    UsersSchema: UsersSchemaSchema,
    UsersSearchSchema: UsersSearchSchemaSchema,
    ValidateArchiveFeaturesSchema: ValidateArchiveFeaturesSchemaSchema,
    ValidateFeatureSchema: ValidateFeatureSchemaSchema,
    ValidateProjectSchema: ValidateProjectSchemaSchema,
    ValidateTagTypeSchema: ValidateTagTypeSchemaSchema,
    VariantFlagSchema: VariantFlagSchemaSchema,
    VariantSchema: VariantSchemaSchema,
    VariantsSchema: VariantsSchemaSchema,
    VersionSchema: VersionSchemaSchema,
  })
  .get('/api/admin/projects', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getProjectsQuery,
    response: {
      200: 'ProjectsSchema',
      401: ApiModel.getProjectsResponse401,
      403: ApiModel.getProjectsResponse403,
    },
    detail: {
      tags: ['Projects'],
      summary: 'Get a list of all projects.',
      description: 'This endpoint returns an list of all the projects in the Unleash instance.',
      operationId: 'getProjects',
    },
  })
  .post('/api/admin/projects', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateProjectSchema',
    response: {
      201: 'ProjectCreatedSchema',
      400: ApiModel.createProjectResponse400,
      401: ApiModel.createProjectResponse401,
      403: ApiModel.createProjectResponse403,
      415: ApiModel.createProjectResponse415,
    },
    detail: {
      tags: ['Projects'],
      summary: 'Create project',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nCreate a new [Unleash project](https://docs.getunleash.io/concepts/projects).',
      operationId: 'createProject',
    },
  })
  .post('/api/admin/projects/validate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ValidateProjectSchema',
    response: {
      200: t.Void(),
      400: ApiModel.validateProjectResponse400,
      401: ApiModel.validateProjectResponse401,
      403: ApiModel.validateProjectResponse403,
      415: ApiModel.validateProjectResponse415,
    },
    detail: {
      tags: ['Projects'],
      summary: 'Validate project ID',
      description:
        "![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nValidate a project ID against Unleash's rules",
      operationId: 'validateProject',
    },
  })
  .put('/api/admin/projects/:projectId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateProjectParams,
    body: 'UpdateProjectSchema',
    response: {
      200: t.Void(),
      400: ApiModel.updateProjectResponse400,
      401: ApiModel.updateProjectResponse401,
      403: ApiModel.updateProjectResponse403,
      404: ApiModel.updateProjectResponse404,
      415: ApiModel.updateProjectResponse415,
    },
    detail: {
      tags: ['Projects'],
      summary: 'Update project',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nUpdate a project with new configuration. Any fields not provided are ignored.',
      operationId: 'updateProject',
    },
  })
  .delete('/api/admin/projects/:projectId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteProjectParams,
    response: {
      200: t.Void(),
      400: ApiModel.deleteProjectResponse400,
      401: ApiModel.deleteProjectResponse401,
      403: ApiModel.deleteProjectResponse403,
    },
    detail: {
      tags: ['Projects'],
      summary: 'Delete project',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nPermanently delete the provided project. All feature flags in the project must be archived before you can delete it. This permanently deletes the project and its archived flags. It can not be undone.',
      operationId: 'deleteProject',
    },
  })
  .put('/api/admin/projects/:projectId/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateProjectEnterpriseSettingsParams,
    body: 'UpdateProjectEnterpriseSettingsSchema',
    response: {
      200: t.Void(),
      400: ApiModel.updateProjectEnterpriseSettingsResponse400,
      401: ApiModel.updateProjectEnterpriseSettingsResponse401,
      403: ApiModel.updateProjectEnterpriseSettingsResponse403,
      404: ApiModel.updateProjectEnterpriseSettingsResponse404,
      415: ApiModel.updateProjectEnterpriseSettingsResponse415,
    },
    detail: {
      tags: ['Projects'],
      summary: 'Update project enterprise settings',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nUpdate project enterprise settings with new values. Any fields not provided are ignored.',
      operationId: 'updateProjectEnterpriseSettings',
    },
  })
  .post('/api/admin/projects/archive/:projectId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.archiveProjectParams,
    response: {
      200: t.Void(),
      400: ApiModel.archiveProjectResponse400,
      401: ApiModel.archiveProjectResponse401,
      403: ApiModel.archiveProjectResponse403,
    },
    detail: {
      tags: ['Projects'],
      summary: 'Archive project',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nArchive the provided project. All feature flags in the project must be archived before you can archive the project.',
      operationId: 'archiveProject',
    },
  })
  .post('/api/admin/projects/revive/:projectId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.reviveProjectParams,
    response: {
      200: t.Void(),
      400: ApiModel.reviveProjectResponse400,
      401: ApiModel.reviveProjectResponse401,
      403: ApiModel.reviveProjectResponse403,
    },
    detail: {
      tags: ['Projects'],
      summary: 'Revive project',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nRevive the specified project from the archive.',
      operationId: 'reviveProject',
    },
  })
  .get('/api/admin/projects/:projectId/access', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getProjectAccessParams,
    response: {
      200: 'ProjectAccessSchema',
      401: ApiModel.getProjectAccessResponse401,
      403: ApiModel.getProjectAccessResponse403,
    },
    detail: {
      tags: ['Projects'],
      summary: 'Get users and groups in project',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nGet all groups, users and their roles, and available roles for the given project.',
      operationId: 'getProjectAccess',
    },
  })
  .put('/api/admin/projects/:projectId/access', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.setProjectAccessParams,
    body: 'ProjectAccessConfigurationSchema',
    response: {
      200: t.Void(),
      401: ApiModel.setProjectAccessResponse401,
      403: ApiModel.setProjectAccessResponse403,
    },
    detail: {
      tags: ['Projects'],
      summary: 'Set users and groups to roles in the current project',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nSets all groups, users and their roles for the given project, overriding any existing configuration.',
      operationId: 'setProjectAccess',
    },
  })
  .post('/api/admin/projects/:projectId/access', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addAccessToProjectParams,
    body: 'ProjectAddAccessSchema',
    response: {
      200: t.Void(),
      400: ApiModel.addAccessToProjectResponse400,
      401: ApiModel.addAccessToProjectResponse401,
      403: ApiModel.addAccessToProjectResponse403,
      404: ApiModel.addAccessToProjectResponse404,
      415: ApiModel.addAccessToProjectResponse415,
    },
    detail: {
      tags: ['Projects'],
      summary: 'Configure project access',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nConfigure project access for groups and single users. The provided users and groups will be given the roles specified in the payload.',
      operationId: 'addAccessToProject',
    },
  })
  .get('/api/admin/projects/roles/:roleId/access', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getRoleProjectAccessParams,
    response: {
      200: 'ProjectRoleUsageSchema',
      401: ApiModel.getRoleProjectAccessResponse401,
      403: ApiModel.getRoleProjectAccessResponse403,
    },
    detail: {
      tags: ['Projects'],
      summary: 'Get project-role mappings',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nFor the provided role, retrieves a list of projects that use this role. For each project it also contains information about how the role used in that project, such as how many users, groups, or service accounts that use the role.',
      operationId: 'getRoleProjectAccess',
    },
  })
  .put('/api/admin/projects/:projectId/users/:userId/roles', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.setRolesForUserParams,
    response: {
      200: t.Void(),
      401: ApiModel.setRolesForUserResponse401,
      403: ApiModel.setRolesForUserResponse403,
      404: ApiModel.setRolesForUserResponse404,
    },
    detail: {
      tags: ['Projects'],
      summary: 'Sets roles for user',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nSets the roles a user has in the project.',
      operationId: 'setRolesForUser',
    },
  })
  .delete('/api/admin/projects/:projectId/users/:userId/roles', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.removeUserAccessParams,
    response: {
      200: t.Void(),
      401: ApiModel.removeUserAccessResponse401,
      403: ApiModel.removeUserAccessResponse403,
      404: ApiModel.removeUserAccessResponse404,
    },
    detail: {
      tags: ['Projects'],
      summary: 'Remove project access for a user',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nRemoves project access for a user by removing all of its roles for the project.',
      operationId: 'removeUserAccess',
    },
  })
  .put('/api/admin/projects/:projectId/groups/:groupId/roles', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.setRolesForGroupParams,
    response: {
      200: t.Void(),
      401: ApiModel.setRolesForGroupResponse401,
      403: ApiModel.setRolesForGroupResponse403,
      404: ApiModel.setRolesForGroupResponse404,
    },
    detail: {
      tags: ['Projects'],
      summary: 'Sets roles for group',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nSets the roles a group has in the project.',
      operationId: 'setRolesForGroup',
    },
  })
  .delete('/api/admin/projects/:projectId/groups/:groupId/roles', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.removeGroupAccessParams,
    response: {
      200: t.Void(),
      401: ApiModel.removeGroupAccessResponse401,
      403: ApiModel.removeGroupAccessResponse403,
      404: ApiModel.removeGroupAccessResponse404,
    },
    detail: {
      tags: ['Projects'],
      summary: 'Remove project access for a group',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nRemoves project access for a group by removing all of its roles for the project.',
      operationId: 'removeGroupAccess',
    },
  })
  .post(
    '/api/admin/projects/:projectId/features/:featureName/changeProject',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.changeProjectParams,
      body: 'ChangeProjectSchema',
      response: {
        200: t.Void(),
        400: ApiModel.changeProjectResponse400,
        401: ApiModel.changeProjectResponse401,
        403: ApiModel.changeProjectResponse403,
        404: ApiModel.changeProjectResponse404,
        415: ApiModel.changeProjectResponse415,
      },
      detail: {
        tags: ['Features'],
        summary: 'Move feature to project',
        description:
          '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nMoves the specified feature to the new project in the request schema. Requires you to have permissions to move the feature flag in both projects. Features that are included in any active change requests can not be moved.',
        operationId: 'changeProject',
      },
    },
  )
  .get('/api/admin/permissions', () => { throw new Error('Not implemented') }, {
    response: { 200: 'AdminPermissionsSchema' },
    detail: {
      tags: ['Auth'],
      summary: 'Gets available permissions',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nReturns a list of available permissions',
      operationId: 'getPermissions',
    },
  })
  .get('/api/admin/metrics/rps', () => { throw new Error('Not implemented') }, {
    response: { 200: 'RequestsPerSecondSegmentedSchema' },
    detail: {
      tags: ['Metrics'],
      summary: 'Gets usage data',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nGets usage data per app/endpoint from a prometheus compatible metrics endpoint',
      operationId: 'getRequestsPerSecond',
    },
  })
  .get('/api/admin/metrics/traffic', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getTrafficDataUsageForPeriodQuery,
    response: { 200: 'TrafficUsageDataSegmentedCombinedSchema' },
    detail: {
      tags: ['Metrics'],
      summary: 'Get aggregated traffic data for a given time period.',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nGets traffic usage data for the selected period, either aggregated by day or by month.',
      operationId: 'getTrafficDataUsageForPeriod',
    },
  })
  .get('/api/admin/metrics/connection', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getConnectionsForPeriodQuery,
    response: { 200: 'MeteredConnectionsSchema' },
    detail: {
      tags: ['Metrics'],
      summary: '[BETA] Get aggregated metered connections for a given time period.',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\n**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nGets metered connections count for the selected period, either aggregated by day or by month.',
      operationId: 'getConnectionsForPeriod',
    },
  })
  .get('/api/admin/metrics/request', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getRequestsForPeriodQuery,
    response: { 200: 'MeteredRequestsSchema' },
    detail: {
      tags: ['Metrics'],
      summary: '[BETA] Get aggregated metered requests for a given time period.',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\n**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nGets metered requests count for the selected period, either aggregated by day or by month.',
      operationId: 'getRequestsForPeriod',
    },
  })
  .get('/api/admin/notifications', () => { throw new Error('Not implemented') }, {
    response: { 200: 'NotificationsSchema' },
    detail: {
      tags: ['Notifications'],
      summary: 'Retrieves a list of notifications',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nA user may get relevant notifications from the projects they are a member of',
      operationId: 'getNotifications',
    },
  })
  .post('/api/admin/notifications/read', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MarkNotificationsAsReadSchema',
    response: { 200: t.Void() },
    detail: {
      tags: ['Notifications'],
      summary: 'Mark notifications as read',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nAllow to select which notifications were read and saving a read date',
      operationId: 'markNotificationsAsRead',
    },
  })
  .get('/api/admin/insights/lifecycle', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getLifecycleTrendsQuery,
    response: { 200: 'LifecycleTrendsSchema' },
    detail: {
      tags: ['Admin UI'],
      summary: 'Get lifecycle trends',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nGets lifecycle trends information showing feature flag progression across development, production, and cleanup stages.',
      operationId: 'getLifecycleTrends',
    },
  })
  .get('/api/admin/insights', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getInstanceInsightsQuery,
    response: { 200: 'InstanceInsightsSchema' },
    detail: {
      tags: ['Admin UI'],
      summary: 'Get instance information',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nGets high level information about the usage of this Unleash instance, including user, project, and flag information.',
      operationId: 'getInstanceInsights',
    },
  })
  .put('/api/admin/email-subscription/:subscription', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.subscribeEmailSubscriptionParams,
    response: {
      202: t.Void(),
      401: ApiModel.subscribeEmailSubscriptionResponse401,
      404: ApiModel.subscribeEmailSubscriptionResponse404,
    },
    detail: {
      tags: ['Notifications'],
      summary: '[BETA] Subscribe to email subscription',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\n**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nSubscribe to email subscription e.g. monthly productivity report. By default everyone is subscribed. This API is mostly used by hosted Unleash.',
      operationId: 'subscribeEmailSubscription',
    },
  })
  .delete('/api/admin/email-subscription/:subscription', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.unsubscribeEmailSubscriptionParams,
    response: {
      202: t.Void(),
      401: ApiModel.unsubscribeEmailSubscriptionResponse401,
      404: ApiModel.unsubscribeEmailSubscriptionResponse404,
    },
    detail: {
      tags: ['Notifications'],
      summary: '[BETA] Unsubscribe from email subscription',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\n**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nUnsubscribe from email subscription e.g. monthly productivity report. This API is mostly used by hosted Unleash.',
      operationId: 'unsubscribeEmailSubscription',
    },
  })
  .get('/api/admin/licensed-users', () => { throw new Error('Not implemented') }, {
    response: { 200: 'LicensedUsersSchema' },
    detail: {
      tags: ['Users'],
      summary: 'Retrieves all licensed users data.',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nFetches an array of licensed users with date and count.',
      operationId: 'getAllLicensedUsers',
    },
  })
  .post('/api/client/metrics/edge', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EdgeInstanceDataSchema',
    response: { 202: t.Void() },
    detail: {
      tags: ['Unleash Edge'],
      summary: 'Register Edge observability metrics.',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nRegisters Edge observability metrics from downstream Edge instances to aggregate a comprehensive status view of connected Edges.',
      operationId: 'registerEdgeObservabilityMetrics',
    },
  })
  .post('/api/client/edge-licensing/heartbeat', () => { throw new Error('Not implemented') }, {
    response: { 202: 'EdgeLicenseStateSchema', 400: ApiModel.edgeInstanceHeartbeatResponse400 },
    detail: {
      tags: ['Unleash Edge'],
      summary: 'Heartbeat for Enterprise Edge instances.',
      description:
        '![Unleash Enterprise](/demo/openapi-static/Enterprise.svg) **Enterprise feature**\n\nReports that an Enterprise Edge instance is alive and in use. This is related to billing and usage tracking.',
      operationId: 'edgeInstanceHeartbeat',
    },
  })
  .post('/api/admin/features/validate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ValidateFeatureSchema',
    response: {
      200: t.Void(),
      400: ApiModel.validateFeatureResponse400,
      401: ApiModel.validateFeatureResponse401,
      409: ApiModel.validateFeatureResponse409,
      415: ApiModel.validateFeatureResponse415,
    },
    detail: {
      tags: ['Features'],
      summary: 'Validate a feature flag name.',
      description:
        'Validates a feature flag name: checks whether the name is URL-friendly and whether a feature with the given name already exists. Returns 200 if the feature name is compliant and unused.',
      operationId: 'validateFeature',
    },
  })
  .get('/api/admin/features/:featureName/tags', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listTagsParams,
    response: {
      200: 'TagsSchema',
      401: ApiModel.listTagsResponse401,
      403: ApiModel.listTagsResponse403,
      404: ApiModel.listTagsResponse404,
    },
    detail: {
      tags: ['Features'],
      summary: 'Get all tags for a feature.',
      description:
        'Retrieves all the tags for a feature name. If the feature does not exist it returns an empty list.',
      operationId: 'listTags',
    },
  })
  .put('/api/admin/features/:featureName/tags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateTagsParams,
    body: 'UpdateTagsSchema',
    response: {
      200: 'TagsSchema',
      400: ApiModel.updateTagsResponse400,
      401: ApiModel.updateTagsResponse401,
      403: ApiModel.updateTagsResponse403,
      404: ApiModel.updateTagsResponse404,
    },
    detail: {
      tags: ['Features'],
      summary: 'Updates multiple tags for a feature.',
      description:
        'Receives a list of tags to add and a list of tags to remove that are mandatory but can be empty. All tags under addedTags are first added to the feature and then all tags under removedTags are removed from the feature.',
      operationId: 'updateTags',
    },
  })
  .post('/api/admin/features/:featureName/tags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addTagParams,
    body: 'TagSchema',
    response: {
      201: 'TagSchema',
      400: ApiModel.addTagResponse400,
      401: ApiModel.addTagResponse401,
      403: ApiModel.addTagResponse403,
      404: ApiModel.addTagResponse404,
    },
    detail: {
      tags: ['Features'],
      summary: 'Adds a tag to a feature.',
      description:
        'Adds a tag to a feature if the feature and tag type exist in the system. The operation is idempotent, so adding an existing tag will result in a successful response.',
      operationId: 'addTag',
    },
  })
  .delete('/api/admin/features/:featureName/tags/:type/:value', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.removeTagParams,
    response: {
      200: t.Void(),
      401: ApiModel.removeTagResponse401,
      403: ApiModel.removeTagResponse403,
      404: ApiModel.removeTagResponse404,
    },
    detail: {
      tags: ['Features'],
      summary: 'Removes a tag from a feature.',
      description:
        'Removes a tag from a feature. If the feature exists but the tag does not, it returns a successful response.',
      operationId: 'removeTag',
    },
  })
  .get('/api/admin/feature-types', () => { throw new Error('Not implemented') }, {
    response: { 200: 'FeatureTypesSchema', 401: ApiModel.getAllFeatureTypesResponse401 },
    detail: {
      tags: ['Feature Types'],
      summary: 'Get all feature types',
      description:
        'Retrieves all feature types that exist in this Unleash instance, along with their descriptions and lifetimes.',
      operationId: 'getAllFeatureTypes',
    },
  })
  .put('/api/admin/feature-types/:id/lifetime', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateFeatureTypeLifetimeParams,
    body: 'UpdateFeatureTypeLifetimeSchema',
    response: {
      200: 'FeatureTypeSchema',
      400: ApiModel.updateFeatureTypeLifetimeResponse400,
      401: ApiModel.updateFeatureTypeLifetimeResponse401,
      403: ApiModel.updateFeatureTypeLifetimeResponse403,
      404: ApiModel.updateFeatureTypeLifetimeResponse404,
      409: ApiModel.updateFeatureTypeLifetimeResponse409,
      415: ApiModel.updateFeatureTypeLifetimeResponse415,
    },
    detail: {
      tags: ['Feature Types'],
      summary: 'Update feature type lifetime',
      description:
        "Updates the lifetime configuration for the specified [feature flag type](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types). The expected lifetime is an integer representing the number of days before Unleash marks a feature flag of that type as potentially stale. If set to `null` or `0`, then feature flags of that particular type will never be marked as potentially stale.\n\nWhen a feature flag type's expected lifetime is changed, this will also cause any feature flags of this type to be reevaluated for potential staleness.",
      operationId: 'updateFeatureTypeLifetime',
    },
  })
  .delete('/api/admin/archive/:featureName', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteFeatureParams,
    response: {
      200: t.Void(),
      401: ApiModel.deleteFeatureResponse401,
      403: ApiModel.deleteFeatureResponse403,
    },
    detail: {
      tags: ['Archive'],
      summary: 'Deletes an archived feature',
      description:
        'This endpoint deletes the specified feature if it is archived. If the feature is not archived, it is left unchanged.',
      operationId: 'deleteFeature',
    },
  })
  .post('/api/admin/archive/revive/:featureName', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.reviveFeatureParams,
    response: {
      200: t.Void(),
      400: ApiModel.reviveFeatureResponse400,
      401: ApiModel.reviveFeatureResponse401,
      403: ApiModel.reviveFeatureResponse403,
    },
    detail: {
      tags: ['Archive'],
      summary: 'Revives a feature',
      description: 'This endpoint revives the specified feature from archive.',
      operationId: 'reviveFeature',
    },
  })
  .get('/api/admin/strategies', () => { throw new Error('Not implemented') }, {
    response: { 200: 'StrategiesSchema', 401: ApiModel.getAllStrategiesResponse401 },
    detail: {
      tags: ['Strategies'],
      summary: 'Get all strategies',
      description:
        'Retrieves all strategy types ([predefined](https://docs.getunleash.io/concepts/activation-strategies "predefined strategies") and [custom strategies](https://docs.getunleash.io/concepts/activation-strategies#custom-strategies)) that are defined on this Unleash instance.',
      operationId: 'getAllStrategies',
    },
  })
  .post('/api/admin/strategies', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateStrategySchema',
    response: {
      201: 'StrategySchema',
      401: ApiModel.createStrategyResponse401,
      403: ApiModel.createStrategyResponse403,
      409: ApiModel.createStrategyResponse409,
      415: ApiModel.createStrategyResponse415,
    },
    detail: {
      tags: ['Strategies'],
      summary: 'Create a strategy',
      description: 'Creates a custom strategy type based on the supplied data.',
      operationId: 'createStrategy',
    },
  })
  .get('/api/admin/strategies/:strategyName', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getStrategyParams,
    response: {
      200: 'StrategySchema',
      401: ApiModel.getStrategyResponse401,
      404: ApiModel.getStrategyResponse404,
    },
    detail: {
      tags: ['Strategies'],
      summary: 'Get a strategy definition',
      description: 'Retrieves the definition of the strategy specified in the URL',
      operationId: 'getStrategy',
    },
  })
  .put('/api/admin/strategies/:strategyName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateStrategyParams,
    body: 'UpdateStrategySchema',
    response: {
      200: t.Void(),
      401: ApiModel.updateStrategyResponse401,
      403: ApiModel.updateStrategyResponse403,
      404: ApiModel.updateStrategyResponse404,
      415: ApiModel.updateStrategyResponse415,
    },
    detail: {
      tags: ['Strategies'],
      summary: 'Update a strategy type',
      description:
        'Updates the specified strategy type. Any properties not specified in the request body are left untouched.',
      operationId: 'updateStrategy',
    },
  })
  .delete('/api/admin/strategies/:strategyName', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.removeStrategyParams,
    response: {
      200: t.Void(),
      401: ApiModel.removeStrategyResponse401,
      403: ApiModel.removeStrategyResponse403,
      404: ApiModel.removeStrategyResponse404,
    },
    detail: {
      tags: ['Strategies'],
      summary: 'Delete a strategy',
      description: 'Deletes the specified strategy definition',
      operationId: 'removeStrategy',
    },
  })
  .post('/api/admin/strategies/:strategyName/deprecate', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deprecateStrategyParams,
    response: {
      200: t.Void(),
      401: ApiModel.deprecateStrategyResponse401,
      403: ApiModel.deprecateStrategyResponse403,
      404: ApiModel.deprecateStrategyResponse404,
    },
    detail: {
      tags: ['Strategies'],
      summary: 'Deprecate a strategy',
      description: 'Marks the specified strategy as deprecated.',
      operationId: 'deprecateStrategy',
    },
  })
  .post('/api/admin/strategies/:strategyName/reactivate', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.reactivateStrategyParams,
    response: {
      200: t.Void(),
      401: ApiModel.reactivateStrategyResponse401,
      403: ApiModel.reactivateStrategyResponse403,
      404: ApiModel.reactivateStrategyResponse404,
    },
    detail: {
      tags: ['Strategies'],
      summary: 'Reactivate a strategy',
      description:
        "Marks the specified strategy as not deprecated. If the strategy wasn't already deprecated, nothing changes.",
      operationId: 'reactivateStrategy',
    },
  })
  .get('/api/admin/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getEventsQuery,
    response: { 200: 'EventsSchema', 401: ApiModel.getEventsResponse401 },
    detail: {
      tags: ['Events'],
      summary:
        'Get the most recent events from the Unleash instance or all events related to a project.',
      description:
        'Returns **the last 100** events from the Unleash instance when called without a query parameter. When called with a `project` parameter, returns **all events** for the specified project.\n\nIf the provided project does not exist, the list of events will be empty.',
      operationId: 'getEvents',
    },
  })
  .get('/api/admin/events/:featureName', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getEventsForToggleParams,
    response: { 200: 'FeatureEventsSchema', 401: ApiModel.getEventsForToggleResponse401 },
    detail: {
      tags: ['Events'],
      summary: 'Get all events related to a specific feature flag.',
      description:
        'Returns all events related to the specified feature flag. If the feature flag does not exist, the list of events will be empty.',
      operationId: 'getEventsForToggle',
    },
  })
  .get('/api/admin/event-creators', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'EventCreatorsSchema',
      401: ApiModel.getEventCreatorsResponse401,
      403: ApiModel.getEventCreatorsResponse403,
      404: ApiModel.getEventCreatorsResponse404,
    },
    detail: {
      tags: ['Events'],
      summary: 'Get a list of all users that have created events',
      description: 'Returns a list of all users that have created events in the system.',
      operationId: 'getEventCreators',
    },
  })
  .post('/api/admin/playground', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PlaygroundRequestSchema',
    response: {
      200: 'PlaygroundResponseSchema',
      400: ApiModel.getPlaygroundResponse400,
      401: ApiModel.getPlaygroundResponse401,
    },
    detail: {
      tags: ['Playground'],
      summary: 'Evaluate an Unleash context against a set of environments and projects.',
      description:
        'Deprecated. Will be removed in the next Unleash major update. Use the provided `context`, `environment`, and `projects` to evaluate toggles on this Unleash instance. Returns a list of all toggles that match the parameters and what they evaluate to. The response also contains the input parameters that were provided.',
      operationId: 'getPlayground',
    },
  })
  .post('/api/admin/playground/advanced', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AdvancedPlaygroundRequestSchema',
    response: {
      200: 'AdvancedPlaygroundResponseSchema',
      400: ApiModel.getAdvancedPlaygroundResponse400,
      401: ApiModel.getAdvancedPlaygroundResponse401,
    },
    detail: {
      tags: ['Playground'],
      summary: 'Batch evaluate an Unleash context against a set of environments and projects.',
      description:
        'Use the provided `context`, `environments`, and `projects` to evaluate toggles on this Unleash instance. You can use comma-separated values to provide multiple values to each context field. Returns a combinatorial list of all toggles that match the parameters and what they evaluate to. The response also contains the input parameters that were provided.',
      operationId: 'getAdvancedPlayground',
    },
  })
  .post('/api/admin/playground/features/:featureName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.evaluateFeatureParams,
    body: 'PlaygroundFeatureRequestSchema',
    response: {
      200: 'PlaygroundFeatureResponseSchema',
      400: ApiModel.evaluateFeatureResponse400,
      401: ApiModel.evaluateFeatureResponse401,
      404: ApiModel.evaluateFeatureResponse404,
    },
    detail: {
      tags: ['Playground'],
      summary:
        '[BETA] Evaluate a single feature flag against an Unleash context in an environment.',
      description:
        '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nUse the provided `context` and `environment` to evaluate a single feature flag on this Unleash instance. The project is resolved from the flag name. Returns what the flag evaluates to, together with the input parameters that were provided.',
      operationId: 'evaluateFeature',
    },
  })
  .get('/api/admin/metrics/unknown-flags', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UnknownFlagsResponseSchema' },
    detail: {
      tags: ['Unknown Flags'],
      summary: 'Get unknown flags',
      description:
        'Returns a list of unknown flag reports from the last 24 hours, if any. Maximum of 1000.',
      operationId: 'getUnknownFlags',
    },
  })
  .get('/api/admin/metrics/applications/:appName', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApplicationParams,
    response: { 200: 'ApplicationSchema', 404: ApiModel.getApplicationResponse404 },
    detail: {
      tags: ['Metrics'],
      summary: 'Get application data',
      description:
        'Returns data about the specified application (`appName`). The data contains information on the name of the application, sdkVersion (which sdk reported these metrics, typically `unleash-client-node:3.4.1` or `unleash-client-java:7.1.0`), as well as data about how to display this application in a list.',
      operationId: 'getApplication',
    },
  })
  .post('/api/admin/metrics/applications/:appName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createApplicationParams,
    body: 'CreateApplicationSchema',
    response: {
      202: t.Void(),
      400: ApiModel.createApplicationResponse400,
      401: ApiModel.createApplicationResponse401,
      403: ApiModel.createApplicationResponse403,
    },
    detail: {
      tags: ['Metrics'],
      summary: 'Create an application to connect reported metrics',
      description: 'Is used to report usage as well which sdk the application uses',
      operationId: 'createApplication',
    },
  })
  .delete('/api/admin/metrics/applications/:appName', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApplicationParams,
    response: {
      200: t.Void(),
      400: ApiModel.deleteApplicationResponse400,
      401: ApiModel.deleteApplicationResponse401,
      403: ApiModel.deleteApplicationResponse403,
    },
    detail: {
      tags: ['Metrics'],
      summary: 'Delete an application',
      description:
        "Delete the application specified in the request URL. Returns 200 OK if the application was successfully deleted or if it didn't exist. Returns 400 Bad Request if an API token is linked to the application.",
      operationId: 'deleteApplication',
    },
  })
  .get('/api/admin/metrics/applications', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApplicationsQuery,
    response: { 200: 'ApplicationsSchema' },
    detail: {
      tags: ['Metrics'],
      summary: 'Get all applications',
      description:
        'Returns all applications registered with Unleash. Applications can be created via metrics reporting or manual creation',
      operationId: 'getApplications',
    },
  })
  .get('/api/admin/metrics/applications/:appName/overview', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApplicationOverviewParams,
    response: { 200: 'ApplicationOverviewSchema', 404: ApiModel.getApplicationOverviewResponse404 },
    detail: {
      tags: ['Metrics'],
      summary: 'Get application overview',
      description: 'Returns an overview of the specified application (`appName`).',
      operationId: 'getApplicationOverview',
    },
  })
  .get('/api/admin/metrics/instances/:appName/environment/:environment', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApplicationEnvironmentInstancesParams,
    response: {
      200: 'ApplicationEnvironmentInstancesSchema',
      404: ApiModel.getApplicationEnvironmentInstancesResponse404,
    },
    detail: {
      tags: ['Metrics'],
      summary: 'Get application environment instances (Last 24h)',
      description:
        'Returns an overview of the instances for the given `appName` and `environment` that have received traffic in the last 24 hours.',
      operationId: 'getApplicationEnvironmentInstances',
    },
  })
  .get('/api/admin/metrics/sdks/outdated', () => { throw new Error('Not implemented') }, {
    response: { 200: 'OutdatedSdksSchema', 404: ApiModel.getOutdatedSdksResponse404 },
    detail: {
      tags: ['Metrics'],
      summary: 'Get outdated SDKs',
      description: 'Returns a list of the outdated SDKS with the applications using them.',
      operationId: 'getOutdatedSdks',
    },
  })
  .get('/api/admin/client-metrics/features/:name/raw', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getRawFeatureMetricsParams,
    response: {
      200: 'FeatureMetricsSchema',
      401: ApiModel.getRawFeatureMetricsResponse401,
      403: ApiModel.getRawFeatureMetricsResponse403,
      404: ApiModel.getRawFeatureMetricsResponse404,
    },
    detail: {
      tags: ['Metrics'],
      summary: 'Get feature metrics',
      description:
        'Get usage metrics for a specific feature for the last 48 hours, grouped by hour',
      operationId: 'getRawFeatureMetrics',
    },
  })
  .get('/api/admin/client-metrics/features/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getFeatureUsageSummaryParams,
    response: {
      200: 'FeatureUsageSchema',
      401: ApiModel.getFeatureUsageSummaryResponse401,
      403: ApiModel.getFeatureUsageSummaryResponse403,
      404: ApiModel.getFeatureUsageSummaryResponse404,
    },
    detail: {
      tags: ['Metrics'],
      summary:
        'Last hour of usage and a list of applications that have reported seeing this feature flag',
      description:
        'Separate counts for yes (enabled), no (disabled), as well as how many times each variant was selected during the last hour',
      operationId: 'getFeatureUsageSummary',
    },
  })
  .get('/api/admin/user', () => { throw new Error('Not implemented') }, {
    response: { 200: 'MeSchema', 401: ApiModel.getMeResponse401 },
    detail: {
      tags: ['Users'],
      summary: 'Get your own user details',
      description:
        'Detailed information about the current user, user permissions and user feedback',
      operationId: 'getMe',
    },
  })
  .get('/api/admin/user/profile', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'ProfileSchema',
      400: ApiModel.getProfileResponse400,
      401: ApiModel.getProfileResponse401,
    },
    detail: {
      tags: ['Users'],
      summary: 'Get your own user profile',
      description: 'Detailed information about the current user root role and project membership',
      operationId: 'getProfile',
    },
  })
  .post('/api/admin/user/change-password', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PasswordSchema',
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['Users'],
      summary: 'Change your own password',
      description: 'Requires specifying old password and confirming new password',
      operationId: 'changeMyPassword',
    },
  })
  .get('/api/admin/user/roles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getUserRolesQuery,
    response: {
      200: 'RolesSchema',
      401: ApiModel.getUserRolesResponse401,
      403: ApiModel.getUserRolesResponse403,
    },
    detail: {
      tags: ['Users'],
      summary: 'Get roles for currently logged in user',
      description:
        'Gets roles assigned to currently logged in user. Both explicitly and transitively through group memberships',
      operationId: 'getUserRoles',
    },
  })
  .get('/api/admin/user/tokens', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'PatsSchema',
      401: ApiModel.getPatsResponse401,
      403: ApiModel.getPatsResponse403,
      404: ApiModel.getPatsResponse404,
    },
    detail: {
      tags: ['Personal access tokens'],
      summary: 'Get all personal access tokens (PATs) for the current user.',
      description:
        'Returns all of the [personal access tokens](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#personal-access-tokens) (PATs) belonging to the current user.',
      operationId: 'getPats',
    },
  })
  .post('/api/admin/user/tokens', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreatePatSchema',
    response: {
      201: 'PatSchema',
      401: ApiModel.createPatResponse401,
      403: ApiModel.createPatResponse403,
      404: ApiModel.createPatResponse404,
    },
    detail: {
      tags: ['Personal access tokens'],
      summary: 'Create a new personal access token (PAT) for the current user.',
      description:
        'Creates a new [personal access token](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#personal-access-tokens (PAT) belonging to the current user.',
      operationId: 'createPat',
    },
  })
  .delete('/api/admin/user/tokens/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deletePatParams,
    response: {
      200: t.Void(),
      401: ApiModel.deletePatResponse401,
      403: ApiModel.deletePatResponse403,
      404: ApiModel.deletePatResponse404,
    },
    detail: {
      tags: ['Personal access tokens'],
      summary: 'Delete a personal access token (PAT) for the current user.',
      description:
        'Deletes a [personal access token](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#personal-access-tokens) (PAT) belonging to the current user.',
      operationId: 'deletePat',
    },
  })
  .get('/api/admin/ui-config', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UiConfigSchema' },
    detail: {
      tags: ['Admin UI'],
      summary: 'Get UI configuration',
      description: 'Retrieves the full configuration used to set up the Unleash Admin UI.',
      operationId: 'getUiConfig',
    },
  })
  .post('/api/admin/ui-config/cors', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SetCorsSchema',
    response: { 204: t.Void() },
    detail: {
      tags: ['Admin UI'],
      summary: 'Sets allowed CORS origins',
      description: 'Sets Cross-Origin Resource Sharing headers for Frontend SDK API.',
      operationId: 'setCors',
    },
  })
  .get('/api/admin/context', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getContextFieldsQuery,
    response: { 200: 'ContextFieldsSchema' },
    detail: {
      tags: ['Context'],
      summary: 'Gets configured context fields',
      description:
        'Returns all configured [Context fields](https://docs.getunleash.io/concepts/unleash-context) that have been created.',
      operationId: 'getContextFields',
    },
  })
  .post('/api/admin/context', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateContextFieldSchema',
    response: { 201: 'ContextFieldSchema' },
    detail: {
      tags: ['Context'],
      summary: 'Create a context field',
      description:
        'Endpoint that allows creation of [custom context fields](https://docs.getunleash.io/concepts/unleash-context#custom-context-fields)',
      operationId: 'createContextField',
    },
  })
  .get('/api/admin/context/:contextField', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getContextFieldParams,
    response: { 200: 'ContextFieldSchema' },
    detail: {
      tags: ['Context'],
      summary: 'Gets context field',
      description:
        'Returns specific [context field](https://docs.getunleash.io/concepts/unleash-context) identified by the name in the path',
      operationId: 'getContextField',
    },
  })
  .put('/api/admin/context/:contextField', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateContextFieldParams,
    body: 'UpdateContextFieldSchema',
    response: { 200: t.Void() },
    detail: {
      tags: ['Context'],
      summary: 'Update an existing context field',
      description:
        'Endpoint that allows updating a custom context field. Used to toggle stickiness and add/remove legal values for this context field',
      operationId: 'updateContextField',
    },
  })
  .delete('/api/admin/context/:contextField', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteContextFieldParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Context'],
      summary: 'Delete an existing context field',
      description:
        'Endpoint that allows deletion of a custom context field. Does not validate that context field is not in use, but since context field configuration is stored in a json blob for the strategy, existing strategies are safe.',
      operationId: 'deleteContextField',
    },
  })
  .get('/api/admin/context/:contextField/strategies', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getStrategiesByContextFieldParams,
    response: {
      200: 'ContextFieldStrategiesSchema',
      401: ApiModel.getStrategiesByContextFieldResponse401,
    },
    detail: {
      tags: ['Strategies'],
      summary: 'Get strategies that use a context field',
      description:
        "Retrieves a list of all strategies that use the specified context field. If the context field doesn't exist, returns an empty list of strategies",
      operationId: 'getStrategiesByContextField',
    },
  })
  .post('/api/admin/context/:contextField/legal-values', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateContextFieldLegalValueParams,
    body: 'LegalValueSchema',
    response: { 200: t.Void() },
    detail: {
      tags: ['Context'],
      summary: 'Add or update legal value for the context field',
      description:
        'Endpoint that allows adding or updating a single custom context field legal value. If the legal value already exists, it will be updated with the new description',
      operationId: 'updateContextFieldLegalValue',
    },
  })
  .delete('/api/admin/context/:contextField/legal-values/:legalValue', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteContextFieldLegalValueParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Context'],
      summary: 'Delete legal value for the context field',
      description:
        'Removes the specified custom context field legal value. Does not validate that the legal value is not in use and does not remove usage from constraints that use it.',
      operationId: 'deleteContextFieldLegalValue',
    },
  })
  .post('/api/admin/context/validate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NameSchema',
    response: { 200: t.Void() },
    detail: {
      tags: ['Context'],
      summary: 'Validate a context field',
      description:
        'Check whether the provided data can be used to create a context field. If the data is not valid, returns a 400 status code with the reason why it is not valid.',
      operationId: 'validateContextFieldName',
    },
  })
  .post('/api/admin/features-batch/export', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ExportQuerySchema',
    response: { 200: 'ExportResultSchema', 404: ApiModel.exportFeaturesResponse404 },
    detail: {
      tags: ['Import/Export'],
      summary: 'Export feature flags from an environment',
      description:
        "Exports all features listed in the `features` property from the environment specified in the request body. If set to `true`, the `downloadFile` property will let you download a file with the exported data. Otherwise, the export data is returned directly as JSON. Refer to the documentation for more information about [Unleash's export functionality](https://docs.getunleash.io/concepts/import-export#export-feature-flags).",
      operationId: 'exportFeatures',
    },
  })
  .post('/api/admin/features-batch/validate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ImportTogglesSchema',
    response: { 200: 'ImportTogglesValidateSchema', 404: ApiModel.validateImportResponse404 },
    detail: {
      tags: ['Import/Export'],
      summary: 'Validate feature import data',
      description:
        'Validates a feature flag data set. Checks whether the data can be imported into the specified project and environment. The returned value is an object that contains errors, warnings, and permissions required to perform the import, as described in the [import documentation](https://docs.getunleash.io/concepts/import-export#import-feature-flags).',
      operationId: 'validateImport',
    },
  })
  .post('/api/admin/features-batch/import', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ImportTogglesSchema',
    response: { 200: t.Void(), 404: ApiModel.importTogglesResponse404 },
    detail: {
      tags: ['Import/Export'],
      summary: 'Import feature flags',
      description:
        '[Import feature flags](https://docs.getunleash.io/concepts/import-export#import-feature-flags) into a specific project and environment.',
      operationId: 'importToggles',
    },
  })
  .get('/api/admin/tags', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'TagsSchema',
      401: ApiModel.getTagsResponse401,
      403: ApiModel.getTagsResponse403,
    },
    detail: {
      tags: ['Tags'],
      summary: 'List all tags.',
      description: 'List all tags available in Unleash.',
      operationId: 'getTags',
    },
  })
  .post('/api/admin/tags', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateTagSchema',
    response: {
      201: 'TagWithVersionSchema',
      400: ApiModel.createTagResponse400,
      401: ApiModel.createTagResponse401,
      403: ApiModel.createTagResponse403,
      409: ApiModel.createTagResponse409,
      415: ApiModel.createTagResponse415,
    },
    detail: {
      tags: ['Tags'],
      summary: 'Create a new tag.',
      description: 'Create a new tag with the specified data.',
      operationId: 'createTag',
    },
  })
  .get('/api/admin/tags/:type', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getTagsByTypeParams,
    response: {
      200: 'TagsSchema',
      401: ApiModel.getTagsByTypeResponse401,
      403: ApiModel.getTagsByTypeResponse403,
    },
    detail: {
      tags: ['Tags'],
      summary: 'List all tags of a given type.',
      description:
        'List all tags of a given type. If the tag type does not exist it returns an empty list.',
      operationId: 'getTagsByType',
    },
  })
  .get('/api/admin/tags/:type/:value', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getTagParams,
    response: {
      200: 'TagWithVersionSchema',
      401: ApiModel.getTagResponse401,
      403: ApiModel.getTagResponse403,
      404: ApiModel.getTagResponse404,
    },
    detail: {
      tags: ['Tags'],
      summary: 'Get a tag by type and value.',
      description:
        'Get a tag by type and value. Can be used to check whether a given tag already exists in Unleash or not.',
      operationId: 'getTag',
    },
  })
  .delete('/api/admin/tags/:type/:value', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteTagParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Tags'],
      summary: 'Delete a tag.',
      description:
        'Delete a tag by type and value. When a tag is deleted all references to the tag are removed.',
      operationId: 'deleteTag',
    },
  })
  .post('/api/admin/tags/:type/:value/rename', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.renameTagParams,
    body: 'RenameTagSchema',
    response: {
      200: 'TagWithVersionSchema',
      400: ApiModel.renameTagResponse400,
      401: ApiModel.renameTagResponse401,
      403: ApiModel.renameTagResponse403,
      404: ApiModel.renameTagResponse404,
      415: ApiModel.renameTagResponse415,
    },
    detail: {
      tags: ['Tags'],
      summary: 'Rename a tag.',
      description:
        'Change the value of a tag. Every feature flag that has the tag gets the new value. If a tag with the new value already exists, the two are merged.',
      operationId: 'renameTag',
    },
  })
  .get('/api/admin/tag-types', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'TagTypesSchema',
      401: ApiModel.getTagTypesResponse401,
      403: ApiModel.getTagTypesResponse403,
    },
    detail: {
      tags: ['Tags'],
      summary: 'Get all tag types',
      description: 'Get a list of all available tag types.',
      operationId: 'getTagTypes',
    },
  })
  .post('/api/admin/tag-types', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TagTypeSchema',
    response: {
      201: 'TagTypeSchema',
      400: ApiModel.createTagTypeResponse400,
      401: ApiModel.createTagTypeResponse401,
      403: ApiModel.createTagTypeResponse403,
      409: ApiModel.createTagTypeResponse409,
      415: ApiModel.createTagTypeResponse415,
    },
    detail: {
      tags: ['Tags'],
      summary: 'Create a tag type',
      description: 'Create a new tag type.',
      operationId: 'createTagType',
    },
  })
  .post('/api/admin/tag-types/validate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TagTypeSchema',
    response: {
      200: 'ValidateTagTypeSchema',
      400: ApiModel.validateTagTypeResponse400,
      401: ApiModel.validateTagTypeResponse401,
      403: ApiModel.validateTagTypeResponse403,
      409: ApiModel.validateTagTypeResponse409,
      415: ApiModel.validateTagTypeResponse415,
    },
    detail: {
      tags: ['Tags'],
      summary: 'Validate a tag type',
      description:
        'Validates whether if the body of the request is a valid tag and whether the a tag type with that name already exists or not. If a tag type with the same name exists, this operation will return a 409 status code.',
      operationId: 'validateTagType',
    },
  })
  .get('/api/admin/tag-types/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getTagTypeParams,
    response: {
      200: 'TagTypeSchema',
      401: ApiModel.getTagTypeResponse401,
      403: ApiModel.getTagTypeResponse403,
    },
    detail: {
      tags: ['Tags'],
      summary: 'Get a tag type',
      description: 'Get a tag type by name.',
      operationId: 'getTagType',
    },
  })
  .put('/api/admin/tag-types/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateTagTypeParams,
    body: 'UpdateTagTypeSchema',
    response: {
      200: t.Void(),
      400: ApiModel.updateTagTypeResponse400,
      401: ApiModel.updateTagTypeResponse401,
      403: ApiModel.updateTagTypeResponse403,
      404: ApiModel.updateTagTypeResponse404,
      415: ApiModel.updateTagTypeResponse415,
    },
    detail: {
      tags: ['Tags'],
      summary: 'Update a tag type',
      description: 'Update the configuration for the specified tag type.',
      operationId: 'updateTagType',
    },
  })
  .delete('/api/admin/tag-types/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteTagTypeParams,
    response: {
      200: t.Void(),
      401: ApiModel.deleteTagTypeResponse401,
      403: ApiModel.deleteTagTypeResponse403,
    },
    detail: {
      tags: ['Tags'],
      summary: 'Delete a tag type',
      description:
        'Deletes a tag type. If any features have tags of this type, those tags will be deleted.',
      operationId: 'deleteTagType',
    },
  })
  .get('/api/admin/tag-types/:name/values', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getTagValuesWithUsageParams,
    query: ApiModel.getTagValuesWithUsageQuery,
    response: {
      200: 'TagValuesUsageSchema',
      401: ApiModel.getTagValuesWithUsageResponse401,
      403: ApiModel.getTagValuesWithUsageResponse403,
      404: ApiModel.getTagValuesWithUsageResponse404,
    },
    detail: {
      tags: ['Tags'],
      summary: 'Get the values of a tag type with their usage',
      description:
        'Get a page of the values of a tag type, sorted by value, with how many active and archived flags use each value. Flags in projects the user cannot access are not counted.',
      operationId: 'getTagValuesWithUsage',
    },
  })
  .get('/api/admin/addons', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getAddonsQuery,
    response: { 200: 'AddonsSchema', 401: ApiModel.getAddonsResponse401 },
    detail: {
      tags: ['Addons'],
      summary: 'Get all addons and providers',
      description: 'Retrieve all addons and providers that are defined on this Unleash instance.',
      operationId: 'getAddons',
    },
  })
  .post('/api/admin/addons', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AddonCreateUpdateSchema',
    response: {
      200: 'AddonSchema',
      400: ApiModel.createAddonResponse400,
      401: ApiModel.createAddonResponse401,
      403: ApiModel.createAddonResponse403,
      413: ApiModel.createAddonResponse413,
      415: ApiModel.createAddonResponse415,
    },
    detail: {
      tags: ['Addons'],
      summary: 'Create a new addon',
      description:
        'Create an addon instance. The addon must use one of the providers available on this Unleash instance.',
      operationId: 'createAddon',
    },
  })
  .get('/api/admin/addons/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAddonParams,
    response: { 200: 'AddonSchema', 401: ApiModel.getAddonResponse401 },
    detail: {
      tags: ['Addons'],
      summary: 'Get a specific addon',
      description:
        'Retrieve information about the addon whose ID matches the ID in the request URL.',
      operationId: 'getAddon',
    },
  })
  .put('/api/admin/addons/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateAddonParams,
    body: 'AddonCreateUpdateSchema',
    response: {
      200: 'AddonSchema',
      400: ApiModel.updateAddonResponse400,
      401: ApiModel.updateAddonResponse401,
      403: ApiModel.updateAddonResponse403,
      404: ApiModel.updateAddonResponse404,
      413: ApiModel.updateAddonResponse413,
      415: ApiModel.updateAddonResponse415,
    },
    detail: {
      tags: ['Addons'],
      summary: 'Update an addon',
      description:
        "Update the addon with a specific ID. Any fields in the update object will be updated. Properties that are not included in the update object will not be affected. To empty a property, pass `null` as that property's value.\n\nNote: passing `null` as a value for the description property will set it to an empty string.",
      operationId: 'updateAddon',
    },
  })
  .delete('/api/admin/addons/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteAddonParams,
    response: {
      200: t.Void(),
      401: ApiModel.deleteAddonResponse401,
      403: ApiModel.deleteAddonResponse403,
      404: ApiModel.deleteAddonResponse404,
    },
    detail: {
      tags: ['Addons'],
      summary: 'Delete an addon',
      description: 'Delete the addon specified by the ID in the request path.',
      operationId: 'deleteAddon',
    },
  })
  .get('/api/admin/addons/:id/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getIntegrationEventsParams,
    query: ApiModel.getIntegrationEventsQuery,
    response: {
      200: 'IntegrationEventsSchema',
      401: ApiModel.getIntegrationEventsResponse401,
      403: ApiModel.getIntegrationEventsResponse403,
      404: ApiModel.getIntegrationEventsResponse404,
    },
    detail: {
      tags: ['Addons'],
      summary: 'Get integration events for a specific integration configuration.',
      description:
        'Returns a list of integration events belonging to a specific integration configuration, identified by its id.',
      operationId: 'getIntegrationEvents',
    },
  })
  .get('/api/admin/api-tokens', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getAllApiTokensQuery,
    response: {
      200: 'ApiTokensSchema',
      400: ApiModel.getAllApiTokensResponse400,
      401: ApiModel.getAllApiTokensResponse401,
      403: ApiModel.getAllApiTokensResponse403,
    },
    detail: {
      tags: ['API tokens'],
      summary: 'Get API tokens',
      description:
        'Retrieves all API tokens that exist in the Unleash instance. Use `appName` to get only the tokens linked to an application.',
      operationId: 'getAllApiTokens',
    },
  })
  .post('/api/admin/api-tokens', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateApiTokenSchema',
    response: {
      201: 'ApiTokenSchema',
      401: ApiModel.createApiTokenResponse401,
      403: ApiModel.createApiTokenResponse403,
      415: ApiModel.createApiTokenResponse415,
    },
    detail: {
      tags: ['API tokens'],
      summary: 'Create API token',
      description:
        'Create an API token of a specific type: one of client, admin, frontend, backend.',
      operationId: 'createApiToken',
    },
  })
  .get('/api/admin/api-tokens/:token', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiTokensByNameParams,
    response: {
      200: 'ApiTokensSchema',
      401: ApiModel.getApiTokensByNameResponse401,
      403: ApiModel.getApiTokensByNameResponse403,
    },
    detail: {
      tags: ['API tokens'],
      summary: 'Get API tokens by name',
      description:
        'Retrieves all API tokens that match a given token name. Because token names are not unique, this endpoint will always return a list. If no tokens with the provided name exist, the list will be empty. Otherwise, it will contain all the tokens with the given name.',
      operationId: 'getApiTokensByName',
    },
  })
  .put('/api/admin/api-tokens/:token', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateApiTokenParams,
    body: 'UpdateApiTokenSchema',
    response: {
      200: t.Void(),
      401: ApiModel.updateApiTokenResponse401,
      403: ApiModel.updateApiTokenResponse403,
      415: ApiModel.updateApiTokenResponse415,
    },
    detail: {
      tags: ['API tokens'],
      summary: 'Update API token',
      description:
        "Updates an existing API token with a new expiry date. The `token` path parameter is the token's `secret`. If the token does not exist, this endpoint returns a 200 OK, but does nothing.",
      operationId: 'updateApiToken',
    },
  })
  .delete('/api/admin/api-tokens/:token', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiTokenParams,
    response: {
      200: t.Void(),
      401: ApiModel.deleteApiTokenResponse401,
      403: ApiModel.deleteApiTokenResponse403,
    },
    detail: {
      tags: ['API tokens'],
      summary: 'Delete API token',
      description:
        "Deletes an existing API token. The `token` path parameter is the token's `secret`. If the token does not exist, this endpoint returns a 200 OK, but does nothing.",
      operationId: 'deleteApiToken',
    },
  })
  .get('/api/admin/user-admin/inactive', () => { throw new Error('Not implemented') }, {
    response: { 200: 'InactiveUsersSchema' },
    detail: {
      tags: ['Users'],
      summary: 'Gets inactive users',
      description:
        'Gets all inactive users. An inactive user is a user that has not logged in in the last 180 days',
      operationId: 'getInactiveUsers',
    },
  })
  .post('/api/admin/user-admin/inactive/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IdsSchema',
    response: {
      200: t.Void(),
      400: ApiModel.deleteInactiveUsersResponse400,
      401: ApiModel.deleteInactiveUsersResponse401,
      403: ApiModel.deleteInactiveUsersResponse403,
    },
    detail: {
      tags: ['Users'],
      summary: 'Deletes inactive users',
      description: 'Deletes users present in the id list passed in',
      operationId: 'deleteInactiveUsers',
    },
  })
  .delete('/api/admin/user-admin/inactive/delete', () => { throw new Error('Not implemented') }, {
    response: {
      200: t.Void(),
      400: ApiModel.bulkDeleteInactiveUsersResponse400,
      401: ApiModel.bulkDeleteInactiveUsersResponse401,
      403: ApiModel.bulkDeleteInactiveUsersResponse403,
    },
    detail: {
      tags: ['Users'],
      summary: '[BETA] Deletes inactive users',
      description:
        '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nDeletes all inactive users. An inactive user is a user that has not logged in in the last 180 days',
      operationId: 'bulkDeleteInactiveUsers',
    },
  })
  .post('/api/admin/user-admin/validate-password', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PasswordSchema',
    response: {
      200: t.Void(),
      400: ApiModel.validateUserPasswordResponse400,
      401: ApiModel.validateUserPasswordResponse401,
      415: ApiModel.validateUserPasswordResponse415,
    },
    detail: {
      tags: ['Users'],
      summary: 'Validate password for a user',
      description:
        'Validate the password strength. Minimum 10 characters, uppercase letter, number, special character.',
      operationId: 'validateUserPassword',
    },
  })
  .post('/api/admin/user-admin/:id/change-password', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.changeUserPasswordParams,
    body: 'PasswordSchema',
    response: {
      200: t.Void(),
      400: ApiModel.changeUserPasswordResponse400,
      401: ApiModel.changeUserPasswordResponse401,
      403: ApiModel.changeUserPasswordResponse403,
    },
    detail: {
      tags: ['Users'],
      summary: 'Change password for a user',
      description: 'Change password for a user as an admin',
      operationId: 'changeUserPassword',
    },
  })
  .post('/api/admin/user-admin/reset-password', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IdSchema',
    response: {
      200: 'ResetPasswordSchema',
      400: ApiModel.resetUserPasswordResponse400,
      401: ApiModel.resetUserPasswordResponse401,
      403: ApiModel.resetUserPasswordResponse403,
      404: ApiModel.resetUserPasswordResponse404,
    },
    detail: {
      tags: ['Users'],
      summary: 'Reset user password',
      description: 'Reset user password as an admin',
      operationId: 'resetUserPassword',
    },
  })
  .get('/api/admin/user-admin', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'UsersSchema',
      401: ApiModel.getUsersResponse401,
      403: ApiModel.getUsersResponse403,
    },
    detail: {
      tags: ['Users'],
      summary:
        'Get all users and [root roles](https://docs.getunleash.io/concepts/rbac#predefined-roles)',
      description: 'Will return all users and all available root roles for the Unleash instance.',
      operationId: 'getUsers',
    },
  })
  .post('/api/admin/user-admin', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateUserSchema',
    response: {
      201: 'CreateUserResponseSchema',
      400: ApiModel.createUserResponse400,
      401: ApiModel.createUserResponse401,
      403: ApiModel.createUserResponse403,
    },
    detail: {
      tags: ['Users'],
      summary: 'Create a new user',
      description: 'Creates a new user with the given root role.',
      operationId: 'createUser',
    },
  })
  .get('/api/admin/user-admin/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.searchUsersQuery,
    response: { 200: 'UsersSearchSchema', 401: ApiModel.searchUsersResponse401 },
    detail: {
      tags: ['Users'],
      summary: 'Search users',
      description:
        ' It will preform a simple search based on name and email matching the given query. Requires minimum 2 characters',
      operationId: 'searchUsers',
    },
  })
  .get('/api/admin/user-admin/access', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UsersGroupsBaseSchema', 401: ApiModel.getBaseUsersAndGroupsResponse401 },
    detail: {
      tags: ['Users'],
      summary: 'Get basic user and group information',
      description: 'Get a subset of user and group information eligible even for non-admin users',
      operationId: 'getBaseUsersAndGroups',
    },
  })
  .get('/api/admin/user-admin/admin-count', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'AdminCountSchema',
      401: ApiModel.getAdminCountResponse401,
      403: ApiModel.getAdminCountResponse403,
    },
    detail: {
      tags: ['Users'],
      summary: 'Get total count of admin accounts',
      description:
        'Get a total count of admins with password, without password and admin service accounts',
      operationId: 'getAdminCount',
    },
  })
  .get('/api/admin/user-admin/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getUserParams,
    response: {
      200: 'UserSchema',
      400: ApiModel.getUserResponse400,
      401: ApiModel.getUserResponse401,
      404: ApiModel.getUserResponse404,
    },
    detail: {
      tags: ['Users'],
      summary: 'Get user',
      description: 'Will return a single user by id',
      operationId: 'getUser',
    },
  })
  .put('/api/admin/user-admin/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateUserParams,
    body: 'UpdateUserSchema',
    response: {
      200: 'CreateUserResponseSchema',
      400: ApiModel.updateUserResponse400,
      401: ApiModel.updateUserResponse401,
      403: ApiModel.updateUserResponse403,
      404: ApiModel.updateUserResponse404,
    },
    detail: {
      tags: ['Users'],
      summary: 'Update a user',
      description: 'Only the explicitly specified fields get updated.',
      operationId: 'updateUser',
    },
  })
  .delete('/api/admin/user-admin/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteUserParams,
    response: {
      200: t.Void(),
      401: ApiModel.deleteUserResponse401,
      403: ApiModel.deleteUserResponse403,
      404: ApiModel.deleteUserResponse404,
    },
    detail: {
      tags: ['Users'],
      summary: 'Delete a user',
      description: 'Deletes the user with the given userId',
      operationId: 'deleteUser',
    },
  })
  .delete('/api/admin/user-admin/scim-users', () => { throw new Error('Not implemented') }, {
    response: {
      200: t.Void(),
      401: ApiModel.deleteScimUsersResponse401,
      403: ApiModel.deleteScimUsersResponse403,
    },
    detail: {
      tags: ['Users'],
      summary: 'Delete all SCIM users',
      description: 'Deletes all users managed by SCIM',
      operationId: 'deleteScimUsers',
    },
  })
  .post('/api/admin/feedback', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FeedbackCreateSchema',
    response: {
      200: 'FeedbackResponseSchema',
      400: ApiModel.createFeedbackResponse400,
      401: ApiModel.createFeedbackResponse401,
      415: ApiModel.createFeedbackResponse415,
    },
    detail: {
      tags: ['Admin UI'],
      summary: 'Send Unleash feedback',
      description:
        'Sends feedback gathered from the Unleash UI to the Unleash server. Must be called with a token with an identifiable user (either from being sent from the UI or from using a [PAT](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#personal-access-tokens)).',
      operationId: 'createFeedback',
    },
  })
  .put('/api/admin/feedback/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateFeedbackParams,
    body: 'FeedbackUpdateSchema',
    response: {
      200: 'FeedbackResponseSchema',
      400: ApiModel.updateFeedbackResponse400,
      401: ApiModel.updateFeedbackResponse401,
      415: ApiModel.updateFeedbackResponse415,
    },
    detail: {
      tags: ['Admin UI'],
      summary: 'Update Unleash feedback',
      description:
        'Updates the feedback with the provided ID. Only provided fields are updated. Fields left out are left untouched. Must be called with a token with an identifiable user (either from being sent from the UI or from using a [PAT](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#personal-access-tokens)).',
      operationId: 'updateFeedback',
    },
  })
  .get('/api/admin/projects/:projectId/overview', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getProjectOverviewParams,
    response: {
      200: 'ProjectOverviewSchema',
      401: ApiModel.getProjectOverviewResponse401,
      403: ApiModel.getProjectOverviewResponse403,
      404: ApiModel.getProjectOverviewResponse404,
    },
    detail: {
      tags: ['Projects'],
      summary: 'Get an overview of a project.',
      description:
        'This endpoint returns an overview of the specified projects stats, project health, number of members, which environments are configured, and the features types in the project.',
      operationId: 'getProjectOverview',
    },
  })
  .get('/api/admin/projects/:projectId/dora', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getProjectDoraParams,
    response: {
      200: 'ProjectDoraMetricsSchema',
      401: ApiModel.getProjectDoraResponse401,
      403: ApiModel.getProjectDoraResponse403,
      404: ApiModel.getProjectDoraResponse404,
    },
    detail: {
      tags: ['Projects'],
      summary: 'Get an overview project dora metrics.',
      description: 'This endpoint returns an overview of the specified dora metrics',
      operationId: 'getProjectDora',
    },
  })
  .get('/api/admin/projects/:projectId/applications', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getProjectApplicationsParams,
    query: ApiModel.getProjectApplicationsQuery,
    response: {
      200: 'ProjectApplicationsSchema',
      401: ApiModel.getProjectApplicationsResponse401,
      403: ApiModel.getProjectApplicationsResponse403,
      404: ApiModel.getProjectApplicationsResponse404,
    },
    detail: {
      tags: ['Projects'],
      summary: 'Get a list of all applications for a project.',
      description: 'This endpoint returns an list of all the applications for a project.',
      operationId: 'getProjectApplications',
    },
  })
  .get('/api/admin/projects/:projectId/flag-creators', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getProjectFlagCreatorsParams,
    response: {
      200: 'ProjectFlagCreatorsSchema',
      401: ApiModel.getProjectFlagCreatorsResponse401,
      403: ApiModel.getProjectFlagCreatorsResponse403,
      404: ApiModel.getProjectFlagCreatorsResponse404,
    },
    detail: {
      tags: ['Projects'],
      summary: 'Get a list of all flag creators for a project.',
      description: 'This endpoint returns every user who created a flag in the project.',
      operationId: 'getProjectFlagCreators',
    },
  })
  .get('/api/admin/projects/:projectId/sdks/outdated', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getOutdatedProjectSdksParams,
    response: { 200: 'OutdatedSdksSchema', 404: ApiModel.getOutdatedProjectSdksResponse404 },
    detail: {
      tags: ['Projects'],
      summary: 'Get outdated project SDKs',
      description: 'Returns a list of the outdated SDKS with the applications using them.',
      operationId: 'getOutdatedProjectSdks',
    },
  })
  .get(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getFeatureEnvironmentParams,
      response: {
        200: 'FeatureEnvironmentSchema',
        401: ApiModel.getFeatureEnvironmentResponse401,
        403: ApiModel.getFeatureEnvironmentResponse403,
        404: ApiModel.getFeatureEnvironmentResponse404,
      },
      detail: {
        tags: ['Features'],
        summary: 'Get a feature environment',
        description:
          'Information about the enablement status and strategies for a feature flag in specified environment.',
        operationId: 'getFeatureEnvironment',
      },
    },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/off',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.toggleFeatureEnvironmentOffParams,
      response: {
        200: t.Void(),
        400: ApiModel.toggleFeatureEnvironmentOffResponse400,
        401: ApiModel.toggleFeatureEnvironmentOffResponse401,
        403: ApiModel.toggleFeatureEnvironmentOffResponse403,
        404: ApiModel.toggleFeatureEnvironmentOffResponse404,
      },
      detail: {
        tags: ['Features'],
        summary: 'Disable a feature flag',
        description: 'Disable a feature flag in the specified environment.',
        operationId: 'toggleFeatureEnvironmentOff',
      },
    },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/on',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.toggleFeatureEnvironmentOnParams,
      response: {
        200: t.Void(),
        400: ApiModel.toggleFeatureEnvironmentOnResponse400,
        401: ApiModel.toggleFeatureEnvironmentOnResponse401,
        403: ApiModel.toggleFeatureEnvironmentOnResponse403,
        404: ApiModel.toggleFeatureEnvironmentOnResponse404,
      },
      detail: {
        tags: ['Features'],
        summary: 'Enable a feature flag',
        description: 'Enable a feature flag in the specified environment.',
        operationId: 'toggleFeatureEnvironmentOn',
      },
    },
  )
  .post(
    '/api/admin/projects/:projectId/bulk_features/environments/:environment/on',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.bulkToggleFeaturesEnvironmentOnParams,
      body: 'BulkToggleFeaturesSchema',
      response: {
        200: t.Void(),
        400: ApiModel.bulkToggleFeaturesEnvironmentOnResponse400,
        401: ApiModel.bulkToggleFeaturesEnvironmentOnResponse401,
        403: ApiModel.bulkToggleFeaturesEnvironmentOnResponse403,
        404: ApiModel.bulkToggleFeaturesEnvironmentOnResponse404,
        413: ApiModel.bulkToggleFeaturesEnvironmentOnResponse413,
        415: ApiModel.bulkToggleFeaturesEnvironmentOnResponse415,
      },
      detail: {
        tags: ['Features'],
        summary: 'Bulk enable a list of features',
        description: 'This endpoint enables multiple feature flags.',
        operationId: 'bulkToggleFeaturesEnvironmentOn',
      },
    },
  )
  .post(
    '/api/admin/projects/:projectId/bulk_features/environments/:environment/off',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.bulkToggleFeaturesEnvironmentOffParams,
      body: 'BulkToggleFeaturesSchema',
      response: {
        200: t.Void(),
        400: ApiModel.bulkToggleFeaturesEnvironmentOffResponse400,
        401: ApiModel.bulkToggleFeaturesEnvironmentOffResponse401,
        403: ApiModel.bulkToggleFeaturesEnvironmentOffResponse403,
        404: ApiModel.bulkToggleFeaturesEnvironmentOffResponse404,
        413: ApiModel.bulkToggleFeaturesEnvironmentOffResponse413,
        415: ApiModel.bulkToggleFeaturesEnvironmentOffResponse415,
      },
      detail: {
        tags: ['Features'],
        summary: 'Bulk disable a list of features',
        description: 'This endpoint disables multiple feature flags.',
        operationId: 'bulkToggleFeaturesEnvironmentOff',
      },
    },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getFeatureStrategiesParams,
      response: {
        200: 'FeatureStrategySchema',
        401: ApiModel.getFeatureStrategiesResponse401,
        403: ApiModel.getFeatureStrategiesResponse403,
        404: ApiModel.getFeatureStrategiesResponse404,
      },
      detail: {
        tags: ['Features'],
        summary: 'Get feature flag strategies',
        description: 'Get strategies defined for a feature flag in the specified environment.',
        operationId: 'getFeatureStrategies',
      },
    },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.addFeatureStrategyParams,
      body: 'CreateFeatureStrategySchema',
      response: {
        200: 'FeatureStrategySchema',
        401: ApiModel.addFeatureStrategyResponse401,
        403: ApiModel.addFeatureStrategyResponse403,
        404: ApiModel.addFeatureStrategyResponse404,
      },
      detail: {
        tags: ['Features'],
        summary: 'Add a strategy to a feature flag',
        description: 'Add a strategy to a feature flag in the specified environment.',
        operationId: 'addFeatureStrategy',
      },
    },
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/:strategyId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getFeatureStrategyParams,
      response: {
        200: 'FeatureStrategySchema',
        401: ApiModel.getFeatureStrategyResponse401,
        403: ApiModel.getFeatureStrategyResponse403,
        404: ApiModel.getFeatureStrategyResponse404,
      },
      detail: {
        tags: ['Features'],
        summary: 'Get a strategy configuration',
        description: 'Get a strategy configuration for an environment in a feature flag.',
        operationId: 'getFeatureStrategy',
      },
    },
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/:strategyId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateFeatureStrategyParams,
      body: 'UpdateFeatureStrategySchema',
      response: {
        200: 'FeatureStrategySchema',
        400: ApiModel.updateFeatureStrategyResponse400,
        401: ApiModel.updateFeatureStrategyResponse401,
        403: ApiModel.updateFeatureStrategyResponse403,
        404: ApiModel.updateFeatureStrategyResponse404,
        415: ApiModel.updateFeatureStrategyResponse415,
      },
      detail: {
        tags: ['Features'],
        summary: 'Update a strategy',
        description:
          'Replace strategy configuration for a feature flag in the specified environment.',
        operationId: 'updateFeatureStrategy',
      },
    },
  )
  .delete(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/:strategyId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteFeatureStrategyParams,
      response: {
        200: t.Void(),
        401: ApiModel.deleteFeatureStrategyResponse401,
        403: ApiModel.deleteFeatureStrategyResponse403,
        404: ApiModel.deleteFeatureStrategyResponse404,
      },
      detail: {
        tags: ['Features'],
        summary: 'Delete a strategy from a feature flag',
        description:
          'Delete a strategy configuration from a feature flag in the specified environment.',
        operationId: 'deleteFeatureStrategy',
      },
    },
  )
  .patch(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/:strategyId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.patchFeatureStrategyParams,
      body: 'PatchesSchema',
      response: {
        200: 'FeatureStrategySchema',
        400: ApiModel.patchFeatureStrategyResponse400,
        401: ApiModel.patchFeatureStrategyResponse401,
        403: ApiModel.patchFeatureStrategyResponse403,
        404: ApiModel.patchFeatureStrategyResponse404,
        415: ApiModel.patchFeatureStrategyResponse415,
      },
      detail: {
        tags: ['Features'],
        summary: 'Change specific properties of a strategy',
        description: 'Change specific properties of a strategy configuration in a feature flag.',
        operationId: 'patchFeatureStrategy',
      },
    },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/set-sort-order',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.setStrategySortOrderParams,
      body: 'SetStrategySortOrderSchema',
      response: {
        200: t.Void(),
        400: ApiModel.setStrategySortOrderResponse400,
        401: ApiModel.setStrategySortOrderResponse401,
        403: ApiModel.setStrategySortOrderResponse403,
      },
      detail: {
        tags: ['Features'],
        summary: 'Set strategy sort order',
        description: 'Set the sort order of the provided list of strategies.',
        operationId: 'setStrategySortOrder',
      },
    },
  )
  .get('/api/admin/projects/:projectId/features', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getFeaturesParams,
    query: ApiModel.getFeaturesQuery,
    response: {
      200: 'ProjectFeaturesSchema',
      400: ApiModel.getFeaturesResponse400,
      401: ApiModel.getFeaturesResponse401,
      403: ApiModel.getFeaturesResponse403,
    },
    detail: {
      tags: ['Features'],
      summary: 'Get all features in a project',
      description: 'A list of all features for the specified project.',
      operationId: 'getFeatures',
    },
  })
  .post('/api/admin/projects/:projectId/features', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createFeatureParams,
    body: 'CreateFeatureSchema',
    response: {
      200: 'FeatureSchema',
      401: ApiModel.createFeatureResponse401,
      403: ApiModel.createFeatureResponse403,
      404: ApiModel.createFeatureResponse404,
      415: ApiModel.createFeatureResponse415,
    },
    detail: {
      tags: ['Features'],
      summary: 'Add a new feature flag',
      description: 'Create a new feature flag in a specified project.',
      operationId: 'createFeature',
    },
  })
  .post('/api/admin/projects/:projectId/features/:featureName/clone', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.cloneFeatureParams,
    body: 'CloneFeatureSchema',
    response: {
      200: 'FeatureSchema',
      401: ApiModel.cloneFeatureResponse401,
      403: ApiModel.cloneFeatureResponse403,
      404: ApiModel.cloneFeatureResponse404,
      415: ApiModel.cloneFeatureResponse415,
    },
    detail: {
      tags: ['Features'],
      summary: 'Clone a feature flag',
      description:
        'Creates a copy of the specified feature flag. The copy can be created in any project.',
      operationId: 'cloneFeature',
    },
  })
  .get('/api/admin/projects/:projectId/features/:featureName', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getFeatureParams,
    response: {
      200: 'FeatureSchema',
      401: ApiModel.getFeatureResponse401,
      403: ApiModel.getFeatureResponse403,
      404: ApiModel.getFeatureResponse404,
    },
    detail: {
      tags: ['Features'],
      summary: 'Get a feature',
      description:
        'This endpoint returns the information about the requested feature if the feature belongs to the specified project.',
      operationId: 'getFeature',
    },
  })
  .put('/api/admin/projects/:projectId/features/:featureName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateFeatureParams,
    body: 'UpdateFeatureSchema',
    response: {
      200: 'FeatureSchema',
      401: ApiModel.updateFeatureResponse401,
      403: ApiModel.updateFeatureResponse403,
      404: ApiModel.updateFeatureResponse404,
      415: ApiModel.updateFeatureResponse415,
    },
    detail: {
      tags: ['Features'],
      summary: 'Update a feature flag',
      description:
        'Updates the specified feature if the feature belongs to the specified project. Only the provided properties are updated; any feature properties left out of the request body are left untouched.',
      operationId: 'updateFeature',
    },
  })
  .delete('/api/admin/projects/:projectId/features/:featureName', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.archiveFeatureParams,
    response: {
      202: t.Void(),
      401: ApiModel.archiveFeatureResponse401,
      403: ApiModel.archiveFeatureResponse403,
      404: ApiModel.archiveFeatureResponse404,
    },
    detail: {
      tags: ['Features'],
      summary: 'Archive a feature flag',
      description:
        'This endpoint archives the specified feature if the feature belongs to the specified project.',
      operationId: 'archiveFeature',
    },
  })
  .patch('/api/admin/projects/:projectId/features/:featureName', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.patchFeatureParams,
    body: 'PatchesSchema',
    response: {
      200: 'FeatureSchema',
      401: ApiModel.patchFeatureResponse401,
      403: ApiModel.patchFeatureResponse403,
      404: ApiModel.patchFeatureResponse404,
      415: ApiModel.patchFeatureResponse415,
    },
    detail: {
      tags: ['Features'],
      summary: 'Modify a feature flag',
      description: 'Change specific properties of a feature flag.',
      operationId: 'patchFeature',
    },
  })
  .post('/api/admin/projects/:projectId/stale', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.staleFeaturesParams,
    body: 'BatchStaleSchema',
    response: {
      202: t.Void(),
      401: ApiModel.staleFeaturesResponse401,
      403: ApiModel.staleFeaturesResponse403,
      415: ApiModel.staleFeaturesResponse415,
    },
    detail: {
      tags: ['Features'],
      summary: 'Mark features as stale / not stale',
      description:
        "This endpoint marks the provided list of features as either [stale](https://docs.getunleash.io/concepts/technical-debt#stale-and-potentially-stale-flags) or not stale depending on the request body you send. Any provided features that don't exist are ignored.",
      operationId: 'staleFeatures',
    },
  })
  .put('/api/admin/projects/:projectId/tags', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addTagToFeaturesParams,
    body: 'TagsBulkAddSchema',
    response: {
      200: t.Void(),
      401: ApiModel.addTagToFeaturesResponse401,
      403: ApiModel.addTagToFeaturesResponse403,
      404: ApiModel.addTagToFeaturesResponse404,
      415: ApiModel.addTagToFeaturesResponse415,
    },
    detail: {
      tags: ['Tags'],
      summary: 'Adds a tag to the specified features',
      description: 'Add a tag to a list of features. Create tags if needed.',
      operationId: 'addTagToFeatures',
    },
  })
  .post(
    '/api/admin/projects/:projectId/features/:featureName/dependencies',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.addFeatureDependencyParams,
      body: 'CreateDependentFeatureSchema',
      response: {
        200: t.Void(),
        401: ApiModel.addFeatureDependencyResponse401,
        403: ApiModel.addFeatureDependencyResponse403,
        404: ApiModel.addFeatureDependencyResponse404,
      },
      detail: {
        tags: ['Dependencies'],
        summary: 'Add a feature dependency.',
        description:
          'Add a dependency to a parent feature. Each environment will resolve corresponding dependency independently.',
        operationId: 'addFeatureDependency',
      },
    },
  )
  .delete('/api/admin/projects/:projectId/features/:featureName/dependencies', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteFeatureDependenciesParams,
    response: {
      200: t.Void(),
      401: ApiModel.deleteFeatureDependenciesResponse401,
      403: ApiModel.deleteFeatureDependenciesResponse403,
      404: ApiModel.deleteFeatureDependenciesResponse404,
    },
    detail: {
      tags: ['Dependencies'],
      summary: 'Deletes feature dependencies.',
      description: 'Remove dependencies to all parent features.',
      operationId: 'deleteFeatureDependencies',
    },
  })
  .delete(
    '/api/admin/projects/:projectId/features/:featureName/dependencies/:parent',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteFeatureDependencyParams,
      response: {
        200: t.Void(),
        401: ApiModel.deleteFeatureDependencyResponse401,
        403: ApiModel.deleteFeatureDependencyResponse403,
        404: ApiModel.deleteFeatureDependencyResponse404,
      },
      detail: {
        tags: ['Dependencies'],
        summary: 'Deletes a feature dependency.',
        description: 'Remove a dependency to a parent feature.',
        operationId: 'deleteFeatureDependency',
      },
    },
  )
  .get('/api/admin/projects/:projectId/features/:featureName/parents', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listParentOptionsParams,
    response: {
      200: 'ParentFeatureOptionsSchema',
      401: ApiModel.listParentOptionsResponse401,
      403: ApiModel.listParentOptionsResponse403,
      404: ApiModel.listParentOptionsResponse404,
    },
    detail: {
      tags: ['Dependencies'],
      summary: 'List parent options.',
      description: 'List available parents who have no transitive dependencies.',
      operationId: 'listParentOptions',
    },
  })
  .get('/api/admin/projects/:projectId/features/:featureName/parent-variants', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.listParentVariantOptionsParams,
    response: {
      200: 'ParentVariantOptionsSchema',
      401: ApiModel.listParentVariantOptionsResponse401,
      403: ApiModel.listParentVariantOptionsResponse403,
      404: ApiModel.listParentVariantOptionsResponse404,
    },
    detail: {
      tags: ['Dependencies'],
      summary: 'List parent feature variants.',
      description:
        'List available parent variants across all strategy variants and feature environment variants.',
      operationId: 'listParentVariantOptions',
    },
  })
  .get('/api/admin/projects/:projectId/dependencies', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.checkDependenciesExistParams,
    response: {
      200: 'DependenciesExistSchema',
      401: ApiModel.checkDependenciesExistResponse401,
      403: ApiModel.checkDependenciesExistResponse403,
    },
    detail: {
      tags: ['Dependencies'],
      summary: 'Check dependencies exist.',
      description: 'Check if any dependencies exist in this Unleash instance',
      operationId: 'checkDependenciesExist',
    },
  })
  .post('/api/admin/projects/:projectId/environments', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addEnvironmentToProjectParams,
    body: 'ProjectEnvironmentSchema',
    response: {
      200: t.Void(),
      401: ApiModel.addEnvironmentToProjectResponse401,
      403: ApiModel.addEnvironmentToProjectResponse403,
      409: ApiModel.addEnvironmentToProjectResponse409,
    },
    detail: {
      tags: ['Projects'],
      summary: 'Add an environment to a project.',
      description:
        'This endpoint adds the provided environment to the specified project, with optional support for enabling and disabling change requests for the environment and project.',
      operationId: 'addEnvironmentToProject',
    },
  })
  .delete('/api/admin/projects/:projectId/environments/:environment', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.removeEnvironmentFromProjectParams,
    response: {
      200: t.Void(),
      400: ApiModel.removeEnvironmentFromProjectResponse400,
      401: ApiModel.removeEnvironmentFromProjectResponse401,
      403: ApiModel.removeEnvironmentFromProjectResponse403,
    },
    detail: {
      tags: ['Projects'],
      summary: 'Remove an environment from a project.',
      description: 'This endpoint removes the specified environment from the project.',
      operationId: 'removeEnvironmentFromProject',
    },
  })
  .post(
    '/api/admin/projects/:projectId/environments/:environment/default-strategy',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.addDefaultStrategyToProjectEnvironmentParams,
      body: 'CreateFeatureStrategySchema',
      response: {
        200: 'CreateFeatureStrategySchema',
        400: ApiModel.addDefaultStrategyToProjectEnvironmentResponse400,
      },
      detail: {
        tags: ['Projects'],
        summary: 'Set environment-default strategy',
        description:
          'Sets a default strategy for this environment. Unleash will use this strategy by default when enabling a feature flag. Use the wild card "*" for `:environment` to add to all environments. ',
        operationId: 'addDefaultStrategyToProjectEnvironment',
      },
    },
  )
  .get('/api/admin/projects/:projectId/health-report', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getProjectHealthReportParams,
    response: {
      200: 'HealthReportSchema',
      401: ApiModel.getProjectHealthReportResponse401,
      403: ApiModel.getProjectHealthReportResponse403,
      404: ApiModel.getProjectHealthReportResponse404,
    },
    detail: {
      tags: ['Projects'],
      summary: 'Get a health report for a project.',
      description:
        'This endpoint returns a health report for the specified project. This data is used for [the technical debt insights](https://docs.getunleash.io/concepts/technical-debt)',
      operationId: 'getProjectHealthReport',
    },
  })
  .get(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/variants',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.getEnvironmentFeatureVariantsParams,
      response: {
        200: 'FeatureVariantsSchema',
        401: ApiModel.getEnvironmentFeatureVariantsResponse401,
        403: ApiModel.getEnvironmentFeatureVariantsResponse403,
        404: ApiModel.getEnvironmentFeatureVariantsResponse404,
      },
      detail: {
        tags: ['Features'],
        summary: 'Get variants for a feature in an environment',
        description:
          'Returns the variants for a feature in a specific environment. If the feature has no variants it will return an empty array of variants',
        operationId: 'getEnvironmentFeatureVariants',
      },
    },
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/variants',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.overwriteEnvironmentFeatureVariantsParams,
      body: 'VariantsSchema',
      response: {
        200: 'FeatureVariantsSchema',
        400: ApiModel.overwriteEnvironmentFeatureVariantsResponse400,
        401: ApiModel.overwriteEnvironmentFeatureVariantsResponse401,
        403: ApiModel.overwriteEnvironmentFeatureVariantsResponse403,
      },
      detail: {
        tags: ['Features'],
        summary: 'Create (overwrite) variants for a feature in an environment',
        description:
          'This overwrites the current variants for the feature flag in the :featureName parameter for the :environment parameter.\n\nThe backend will validate the input for the following invariants:\n\n* If there are variants, there needs to be at least one variant with `weightType: variable`\n\n* The sum of the weights of variants with `weightType: fix` must be strictly less than 1000 (< 1000)\n\nThe backend will also distribute remaining weight up to 1000 after adding the variants with `weightType: fix` together amongst the variants of `weightType: variable`',
        operationId: 'overwriteEnvironmentFeatureVariants',
      },
    },
  )
  .patch(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/variants',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.patchEnvironmentsFeatureVariantsParams,
      body: 'PatchesSchema',
      response: {
        200: 'FeatureVariantsSchema',
        400: ApiModel.patchEnvironmentsFeatureVariantsResponse400,
        401: ApiModel.patchEnvironmentsFeatureVariantsResponse401,
        403: ApiModel.patchEnvironmentsFeatureVariantsResponse403,
        404: ApiModel.patchEnvironmentsFeatureVariantsResponse404,
      },
      detail: {
        tags: ['Features'],
        summary: "Patch a feature's variants in an environment",
        description:
          'Apply a list of patches to the features environments in the specified environment. The patch objects should conform to the [JSON-patch format (RFC 6902)](https://www.rfc-editor.org/rfc/rfc6902).',
        operationId: 'patchEnvironmentsFeatureVariants',
      },
    },
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName/variants-batch',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.overwriteFeatureVariantsOnEnvironmentsParams,
      body: 'PushVariantsSchema',
      response: {
        200: 'FeatureVariantsSchema',
        400: ApiModel.overwriteFeatureVariantsOnEnvironmentsResponse400,
        401: ApiModel.overwriteFeatureVariantsOnEnvironmentsResponse401,
        403: ApiModel.overwriteFeatureVariantsOnEnvironmentsResponse403,
      },
      detail: {
        tags: ['Features'],
        summary: 'Create (overwrite) variants for a feature flag in multiple environments',
        description:
          'This overwrites the current variants for the feature flag in the :featureName parameter for the :environment parameter.',
        operationId: 'overwriteFeatureVariantsOnEnvironments',
      },
    },
  )
  .get('/api/admin/projects/:projectId/api-tokens', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getProjectApiTokensParams,
    response: {
      200: 'ApiTokensSchema',
      401: ApiModel.getProjectApiTokensResponse401,
      403: ApiModel.getProjectApiTokensResponse403,
      404: ApiModel.getProjectApiTokensResponse404,
    },
    detail: {
      tags: ['Projects'],
      summary: 'Get api tokens for project.',
      description:
        'Returns the project-specific [API tokens](https://docs.getunleash.io/concepts/api-tokens-and-client-keys) that have been created for this project.',
      operationId: 'getProjectApiTokens',
    },
  })
  .post('/api/admin/projects/:projectId/api-tokens', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createProjectApiTokenParams,
    body: 'CreateProjectApiTokenSchema',
    response: {
      201: 'ApiTokenSchema',
      400: ApiModel.createProjectApiTokenResponse400,
      401: ApiModel.createProjectApiTokenResponse401,
      403: ApiModel.createProjectApiTokenResponse403,
      404: ApiModel.createProjectApiTokenResponse404,
    },
    detail: {
      tags: ['Projects'],
      summary: 'Create a project API token.',
      description:
        'Endpoint that allows creation of [project API tokens](https://docs.getunleash.io/concepts/api-tokens-and-client-keys#api-token-visibility) for the specified project.',
      operationId: 'createProjectApiToken',
    },
  })
  .delete('/api/admin/projects/:projectId/api-tokens/:token', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteProjectApiTokenParams,
    response: {
      200: t.Void(),
      400: ApiModel.deleteProjectApiTokenResponse400,
      401: ApiModel.deleteProjectApiTokenResponse401,
      403: ApiModel.deleteProjectApiTokenResponse403,
      404: ApiModel.deleteProjectApiTokenResponse404,
    },
    detail: {
      tags: ['Projects'],
      summary: 'Delete a project API token.',
      description:
        "This operation deletes the API token specified in the request URL. If the token doesn't exist, returns an OK response (status code 200).",
      operationId: 'deleteProjectApiToken',
    },
  })
  .post('/api/admin/projects/:projectId/delete', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteFeaturesParams,
    body: 'BatchFeaturesSchema',
    response: {
      200: t.Void(),
      400: ApiModel.deleteFeaturesResponse400,
      401: ApiModel.deleteFeaturesResponse401,
      403: ApiModel.deleteFeaturesResponse403,
    },
    detail: {
      tags: ['Archive'],
      summary: 'Deletes a list of features',
      description: 'This endpoint deletes the specified features, that are in archive.',
      operationId: 'deleteFeatures',
    },
  })
  .post('/api/admin/projects/:projectId/revive', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.reviveFeaturesParams,
    body: 'BatchFeaturesSchema',
    response: {
      200: t.Void(),
      400: ApiModel.reviveFeaturesResponse400,
      401: ApiModel.reviveFeaturesResponse401,
      403: ApiModel.reviveFeaturesResponse403,
    },
    detail: {
      tags: ['Archive'],
      summary: 'Revives a list of features',
      description: 'This endpoint revives the specified features.',
      operationId: 'reviveFeatures',
    },
  })
  .post('/api/admin/projects/:projectId/archive/validate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.validateArchiveFeaturesParams,
    body: 'BatchFeaturesSchema',
    response: {
      200: 'ValidateArchiveFeaturesSchema',
      400: ApiModel.validateArchiveFeaturesResponse400,
      401: ApiModel.validateArchiveFeaturesResponse401,
      403: ApiModel.validateArchiveFeaturesResponse403,
      415: ApiModel.validateArchiveFeaturesResponse415,
    },
    detail: {
      tags: ['Features'],
      summary: 'Validates archive features',
      description: 'This endpoint return info about the archive features impact.',
      operationId: 'validateArchiveFeatures',
    },
  })
  .post('/api/admin/projects/:projectId/archive', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.archiveFeaturesParams,
    body: 'BatchFeaturesSchema',
    response: {
      202: t.Void(),
      400: ApiModel.archiveFeaturesResponse400,
      401: ApiModel.archiveFeaturesResponse401,
      403: ApiModel.archiveFeaturesResponse403,
      415: ApiModel.archiveFeaturesResponse415,
    },
    detail: {
      tags: ['Features'],
      summary: 'Archives a list of features',
      description:
        "This endpoint archives the specified features. Any features that are already archived or that don't exist are ignored. All existing features (whether already archived or not) that are provided must belong to the specified project.",
      operationId: 'archiveFeatures',
    },
  })
  .get('/api/admin/projects/:projectId/insights', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getProjectInsightsParams,
    response: {
      200: 'ProjectInsightsSchema',
      401: ApiModel.getProjectInsightsResponse401,
      403: ApiModel.getProjectInsightsResponse403,
      404: ApiModel.getProjectInsightsResponse404,
    },
    detail: {
      tags: ['Projects'],
      summary: 'Get an overview of a project insights.',
      description:
        'This endpoint returns insights into the specified projects stats, health, lead time for changes, feature types used, members and change requests.',
      operationId: 'getProjectInsights',
    },
  })
  .get('/api/admin/projects/:projectId/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getProjectStatusParams,
    response: {
      200: 'ProjectStatusSchema',
      401: ApiModel.getProjectStatusResponse401,
      403: ApiModel.getProjectStatusResponse403,
      404: ApiModel.getProjectStatusResponse404,
    },
    detail: {
      tags: ['Projects'],
      summary: 'Get project status',
      description:
        'This endpoint returns information on the status the project, including activities, health, resources, and aggregated flag lifecycle data.',
      operationId: 'getProjectStatus',
    },
  })
  .get('/api/admin/projects/:projectId/features/:featureName/lifecycle', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getFeatureLifecycleParams,
    response: {
      200: 'FeatureLifecycleSchema',
      401: ApiModel.getFeatureLifecycleResponse401,
      403: ApiModel.getFeatureLifecycleResponse403,
      404: ApiModel.getFeatureLifecycleResponse404,
    },
    detail: {
      tags: ['Features'],
      summary: 'Get feature lifecycle',
      description: 'Information about the lifecycle stages of the feature.',
      operationId: 'getFeatureLifecycle',
    },
  })
  .post(
    '/api/admin/projects/:projectId/features/:featureName/lifecycle/complete',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.completeParams,
      body: 'FeatureLifecycleCompletedSchema',
      response: {
        200: t.Void(),
        401: ApiModel.completeResponse401,
        403: ApiModel.completeResponse403,
        404: ApiModel.completeResponse404,
      },
      detail: {
        tags: ['Features'],
        summary: 'Set feature completed',
        description: 'This will set the feature as completed.',
        operationId: 'complete',
      },
    },
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/lifecycle/uncomplete',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.uncompleteParams,
      response: {
        200: t.Void(),
        401: ApiModel.uncompleteResponse401,
        403: ApiModel.uncompleteResponse403,
        404: ApiModel.uncompleteResponse404,
      },
      detail: {
        tags: ['Features'],
        summary: 'Set feature uncompleted',
        description: 'This will set the feature as uncompleted.',
        operationId: 'uncomplete',
      },
    },
  )
  .post('/api/admin/projects/:projectId/features/:featureName/link', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createFeatureLinkParams,
    body: 'LinkSchema',
    response: {
      204: t.Void(),
      400: ApiModel.createFeatureLinkResponse400,
      401: ApiModel.createFeatureLinkResponse401,
      403: ApiModel.createFeatureLinkResponse403,
      415: ApiModel.createFeatureLinkResponse415,
    },
    detail: {
      tags: ['Features'],
      summary: 'Create a feature link',
      description: 'Create a new link for a feature.',
      operationId: 'createFeatureLink',
    },
  })
  .put(
    '/api/admin/projects/:projectId/features/:featureName/link/:linkId',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateFeatureLinkParams,
      body: 'LinkSchema',
      response: {
        204: t.Void(),
        400: ApiModel.updateFeatureLinkResponse400,
        401: ApiModel.updateFeatureLinkResponse401,
        403: ApiModel.updateFeatureLinkResponse403,
        404: ApiModel.updateFeatureLinkResponse404,
        415: ApiModel.updateFeatureLinkResponse415,
      },
      detail: {
        tags: ['Features'],
        summary: 'Update a feature link',
        description: 'Update an existing feature link.',
        operationId: 'updateFeatureLink',
      },
    },
  )
  .delete('/api/admin/projects/:projectId/features/:featureName/link/:linkId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteFeatureLinkParams,
    response: {
      204: t.Void(),
      401: ApiModel.deleteFeatureLinkResponse401,
      403: ApiModel.deleteFeatureLinkResponse403,
      404: ApiModel.deleteFeatureLinkResponse404,
    },
    detail: {
      tags: ['Features'],
      summary: 'Delete a feature link',
      description: 'Delete a feature link by id.',
      operationId: 'deleteFeatureLink',
    },
  })
  .get('/api/admin/projects/:projectId/context', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getContextFieldsForProjectParams,
    query: ApiModel.getContextFieldsForProjectQuery,
    response: { 200: 'ContextFieldsSchema' },
    detail: {
      tags: ['Context'],
      summary: '[BETA] Gets configured context fields',
      description:
        '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nReturns all configured [Context fields](https://docs.getunleash.io/concepts/unleash-context) that have been created.',
      operationId: 'getContextFieldsForProject',
    },
  })
  .post('/api/admin/projects/:projectId/context', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createContextFieldForProjectParams,
    body: 'CreateContextFieldSchema',
    response: { 201: 'ContextFieldSchema' },
    detail: {
      tags: ['Context'],
      summary: '[BETA] Create a context field',
      description:
        '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nEndpoint that allows creation of [custom context fields](https://docs.getunleash.io/concepts/unleash-context#custom-context-fields)',
      operationId: 'createContextFieldForProject',
    },
  })
  .get('/api/admin/projects/:projectId/context/:contextField', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getContextFieldForProjectParams,
    response: { 200: 'ContextFieldSchema' },
    detail: {
      tags: ['Context'],
      summary: '[BETA] Gets context field',
      description:
        '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nReturns specific [context field](https://docs.getunleash.io/concepts/unleash-context) identified by the name in the path',
      operationId: 'getContextFieldForProject',
    },
  })
  .put('/api/admin/projects/:projectId/context/:contextField', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateContextFieldForProjectParams,
    body: 'UpdateContextFieldSchema',
    response: { 200: t.Void() },
    detail: {
      tags: ['Context'],
      summary: '[BETA] Update an existing context field',
      description:
        '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nEndpoint that allows updating a custom context field. Used to toggle stickiness and add/remove legal values for this context field',
      operationId: 'updateContextFieldForProject',
    },
  })
  .delete('/api/admin/projects/:projectId/context/:contextField', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteContextFieldForProjectParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Context'],
      summary: '[BETA] Delete an existing context field',
      description:
        '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nEndpoint that allows deletion of a custom context field. Does not validate that context field is not in use, but since context field configuration is stored in a json blob for the strategy, existing strategies are safe.',
      operationId: 'deleteContextFieldForProject',
    },
  })
  .get('/api/admin/projects/:projectId/context/:contextField/strategies', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getStrategiesByContextFieldForProjectParams,
    response: {
      200: 'ContextFieldStrategiesSchema',
      401: ApiModel.getStrategiesByContextFieldForProjectResponse401,
    },
    detail: {
      tags: ['Strategies'],
      summary: '[BETA] Get strategies that use a context field',
      description:
        "**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nRetrieves a list of all strategies that use the specified context field. If the context field doesn't exist, returns an empty list of strategies",
      operationId: 'getStrategiesByContextFieldForProject',
    },
  })
  .post(
    '/api/admin/projects/:projectId/context/:contextField/legal-values',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.updateContextFieldLegalValueForProjectParams,
      body: 'LegalValueSchema',
      response: { 200: t.Void() },
      detail: {
        tags: ['Context'],
        summary: '[BETA] Add or update legal value for the context field',
        description:
          '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nEndpoint that allows adding or updating a single custom context field legal value. If the legal value already exists, it will be updated with the new description',
        operationId: 'updateContextFieldLegalValueForProject',
      },
    },
  )
  .delete(
    '/api/admin/projects/:projectId/context/:contextField/legal-values/:legalValue',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.deleteContextFieldLegalValueForProjectParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['Context'],
        summary: '[BETA] Delete legal value for the context field',
        description:
          '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nRemoves the specified custom context field legal value. Does not validate that the legal value is not in use and does not remove usage from constraints that use it.',
        operationId: 'deleteContextFieldLegalValueForProject',
      },
    },
  )
  .post('/api/admin/projects/:projectId/context/validate', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.validateContextFieldNameForProjectParams,
    body: 'NameSchema',
    response: { 200: t.Void() },
    detail: {
      tags: ['Context'],
      summary: '[BETA] Validate a context field',
      description:
        '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nCheck whether the provided data can be used to create a context field. If the data is not valid, returns a 400 status code with the reason why it is not valid.',
      operationId: 'validateContextFieldNameForProject',
    },
  })
  .get('/api/admin/projects/:projectId/addons', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getAddonsForProjectParams,
    response: {
      200: 'AddonsSchema',
      401: ApiModel.getAddonsForProjectResponse401,
      403: ApiModel.getAddonsForProjectResponse403,
      404: ApiModel.getAddonsForProjectResponse404,
    },
    detail: {
      tags: ['Addons'],
      summary: '[BETA] Get all addons for a project',
      description:
        '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nRetrieve the addons that belong to this project, along with the providers that are available on this Unleash instance.',
      operationId: 'getAddonsForProject',
    },
  })
  .post('/api/admin/projects/:projectId/addons', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.createAddonForProjectParams,
    body: 'AddonCreateUpdateSchema',
    response: {
      200: 'AddonSchema',
      400: ApiModel.createAddonForProjectResponse400,
      401: ApiModel.createAddonForProjectResponse401,
      403: ApiModel.createAddonForProjectResponse403,
      413: ApiModel.createAddonForProjectResponse413,
      415: ApiModel.createAddonForProjectResponse415,
    },
    detail: {
      tags: ['Addons'],
      summary: '[BETA] Create a new addon for a project',
      description:
        '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nCreate an addon instance belonging to this project. The addon must use one of the providers available on this Unleash instance.',
      operationId: 'createAddonForProject',
    },
  })
  .put('/api/admin/projects/:projectId/addons/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateAddonForProjectParams,
    body: 'AddonCreateUpdateSchema',
    response: {
      200: 'AddonSchema',
      400: ApiModel.updateAddonForProjectResponse400,
      401: ApiModel.updateAddonForProjectResponse401,
      403: ApiModel.updateAddonForProjectResponse403,
      404: ApiModel.updateAddonForProjectResponse404,
      413: ApiModel.updateAddonForProjectResponse413,
      415: ApiModel.updateAddonForProjectResponse415,
    },
    detail: {
      tags: ['Addons'],
      summary: "[BETA] Update one of a project's addons",
      description:
        "**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nUpdate the addon with a specific ID. Any fields in the update object will be updated. Properties that are not included in the update object will not be affected. To empty a property, pass `null` as that property's value.\n\nNote: passing `null` as a value for the description property will set it to an empty string.",
      operationId: 'updateAddonForProject',
    },
  })
  .get('/api/admin/lifecycle/count', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'FeatureLifecycleCountSchema',
      401: ApiModel.getFeatureLifecycleStageCountResponse401,
      403: ApiModel.getFeatureLifecycleStageCountResponse403,
      404: ApiModel.getFeatureLifecycleStageCountResponse404,
    },
    detail: {
      tags: ['Features'],
      summary: 'Get all features lifecycle stage count',
      description: 'Information about the number of features in each lifecycle stage.',
      operationId: 'getFeatureLifecycleStageCount',
    },
  })
  .get('/api/admin/personal-dashboard', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'PersonalDashboardSchema',
      401: ApiModel.getPersonalDashboardResponse401,
      403: ApiModel.getPersonalDashboardResponse403,
      404: ApiModel.getPersonalDashboardResponse404,
    },
    detail: {
      tags: ['Projects'],
      summary: 'Get personal dashboard',
      description: 'Return all projects and flags that are relevant to the user.',
      operationId: 'getPersonalDashboard',
    },
  })
  .get('/api/admin/personal-dashboard/:projectId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getPersonalDashboardProjectDetailsParams,
    response: {
      200: 'PersonalDashboardProjectDetailsSchema',
      401: ApiModel.getPersonalDashboardProjectDetailsResponse401,
      403: ApiModel.getPersonalDashboardProjectDetailsResponse403,
      404: ApiModel.getPersonalDashboardProjectDetailsResponse404,
    },
    detail: {
      tags: ['Projects'],
      summary: 'Get personal project details',
      description:
        'Return personal dashboard project events, owners, user roles and onboarding status',
      operationId: 'getPersonalDashboardProjectDetails',
    },
  })
  .get('/api/admin/environments', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'EnvironmentsSchema',
      401: ApiModel.getAllEnvironmentsResponse401,
      403: ApiModel.getAllEnvironmentsResponse403,
    },
    detail: {
      tags: ['Environments'],
      summary: 'Get all environments',
      description: 'Retrieves all environments that exist in this Unleash instance.',
      operationId: 'getAllEnvironments',
    },
  })
  .get('/api/admin/environments/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getEnvironmentParams,
    response: {
      200: 'EnvironmentSchema',
      401: ApiModel.getEnvironmentResponse401,
      403: ApiModel.getEnvironmentResponse403,
      404: ApiModel.getEnvironmentResponse404,
    },
    detail: {
      tags: ['Environments'],
      summary: 'Get the environment with `name`',
      description: 'Retrieves the environment with `name` if it exists in this Unleash instance',
      operationId: 'getEnvironment',
    },
  })
  .get('/api/admin/environments/project/:projectId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getProjectEnvironmentsParams,
    response: {
      200: 'EnvironmentsProjectSchema',
      401: ApiModel.getProjectEnvironmentsResponse401,
      403: ApiModel.getProjectEnvironmentsResponse403,
      404: ApiModel.getProjectEnvironmentsResponse404,
    },
    detail: {
      tags: ['Environments'],
      summary: 'Get the environments available to a project',
      description:
        'Gets the environments that are available for this project. An environment is available for a project if enabled in the [project configuration](https://docs.getunleash.io/concepts/environments#enable-an-environment)',
      operationId: 'getProjectEnvironments',
    },
  })
  .put('/api/admin/environments/sort-order', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SortOrderSchema',
    response: {
      200: t.Void(),
      401: ApiModel.updateSortOrderResponse401,
      403: ApiModel.updateSortOrderResponse403,
      404: ApiModel.updateSortOrderResponse404,
    },
    detail: {
      tags: ['Environments'],
      summary: 'Update environment sort orders',
      description:
        'Updates sort orders for the named environments. Environments not specified are unaffected.',
      operationId: 'updateSortOrder',
    },
  })
  .post('/api/admin/environments/:name/on', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.toggleEnvironmentOnParams,
    response: {
      204: t.Void(),
      401: ApiModel.toggleEnvironmentOnResponse401,
      403: ApiModel.toggleEnvironmentOnResponse403,
      404: ApiModel.toggleEnvironmentOnResponse404,
    },
    detail: {
      tags: ['Environments'],
      summary: 'Toggle the environment with `name` on',
      description:
        'Makes it possible to enable this environment for a project. An environment must first be globally enabled using this endpoint before it can be enabled for a project',
      operationId: 'toggleEnvironmentOn',
    },
  })
  .post('/api/admin/environments/:name/off', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.toggleEnvironmentOffParams,
    response: {
      204: t.Void(),
      401: ApiModel.toggleEnvironmentOffResponse401,
      403: ApiModel.toggleEnvironmentOffResponse403,
      404: ApiModel.toggleEnvironmentOffResponse404,
    },
    detail: {
      tags: ['Environments'],
      summary: 'Toggle the environment with `name` off',
      description:
        'Removes this environment from the list of available environments for projects to use',
      operationId: 'toggleEnvironmentOff',
    },
  })
  .post('/api/admin/splash/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateSplashSettingsParams,
    response: {
      200: 'SplashResponseSchema',
      400: ApiModel.updateSplashSettingsResponse400,
      401: ApiModel.updateSplashSettingsResponse401,
      403: ApiModel.updateSplashSettingsResponse403,
      415: ApiModel.updateSplashSettingsResponse415,
    },
    detail: {
      tags: ['Admin UI'],
      summary: 'Update splash settings',
      description:
        'This operation updates splash settings for a user, indicating that they have seen a particualar splash screen.',
      operationId: 'updateSplashSettings',
    },
  })
  .post('/api/admin/constraints/validate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConstraintSchema',
    response: {
      204: t.Void(),
      400: ApiModel.validateConstraintResponse400,
      401: ApiModel.validateConstraintResponse401,
      403: ApiModel.validateConstraintResponse403,
      415: ApiModel.validateConstraintResponse415,
    },
    detail: {
      tags: ['Features'],
      summary: 'Validate constraint',
      description:
        'Validates a constraint definition. Checks whether the context field exists and whether the applied configuration is valid. Additional properties are not allowed on data objects that you send to this endpoint.',
      operationId: 'validateConstraint',
    },
  })
  .get('/api/admin/invite-link/tokens', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PublicSignupTokensSchema' },
    detail: {
      tags: ['Public signup tokens'],
      summary: 'Get public signup tokens',
      description: 'Retrieves all existing public signup tokens.',
      operationId: 'getAllPublicSignupTokens',
    },
  })
  .post('/api/admin/invite-link/tokens', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PublicSignupTokenCreateSchema',
    response: {
      201: 'PublicSignupTokenSchema',
      400: ApiModel.createPublicSignupTokenResponse400,
      401: ApiModel.createPublicSignupTokenResponse401,
      403: ApiModel.createPublicSignupTokenResponse403,
    },
    detail: {
      tags: ['Public signup tokens'],
      summary: 'Create a public signup token',
      description:
        'Lets administrators create a invite link to share with colleagues.  People that join using the public invite are assigned the `Viewer` role',
      operationId: 'createPublicSignupToken',
    },
  })
  .get('/api/admin/invite-link/tokens/:token', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getPublicSignupTokenParams,
    response: {
      200: 'PublicSignupTokenSchema',
      401: ApiModel.getPublicSignupTokenResponse401,
      403: ApiModel.getPublicSignupTokenResponse403,
    },
    detail: {
      tags: ['Public signup tokens'],
      summary: 'Retrieve a token',
      description:
        "Get information about a specific token. The `:token` part of the URL should be the token's secret.",
      operationId: 'getPublicSignupToken',
    },
  })
  .put('/api/admin/invite-link/tokens/:token', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updatePublicSignupTokenParams,
    body: 'PublicSignupTokenUpdateSchema',
    response: {
      200: 'PublicSignupTokenSchema',
      400: ApiModel.updatePublicSignupTokenResponse400,
      401: ApiModel.updatePublicSignupTokenResponse401,
      403: ApiModel.updatePublicSignupTokenResponse403,
    },
    detail: {
      tags: ['Public signup tokens'],
      summary: 'Update a public signup token',
      description:
        "Update information about a specific token. The `:token` part of the URL should be the token's secret.",
      operationId: 'updatePublicSignupToken',
    },
  })
  .get('/api/admin/instance-admin/statistics/csv', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Instance Admin'],
      summary: 'Instance usage statistics',
      description:
        'Provides statistics about various features of Unleash to allow for reporting of usage for self-hosted customers. The response contains data such as the number of users, groups, features, strategies, versions, etc.',
      operationId: 'getInstanceAdminStatsCsv',
    },
  })
  .get('/api/admin/instance-admin/statistics', () => { throw new Error('Not implemented') }, {
    response: { 200: 'InstanceAdminStatsSchema' },
    detail: {
      tags: ['Instance Admin'],
      summary: 'Instance usage statistics',
      description:
        'Provides statistics about various features of Unleash to allow for reporting of usage for self-hosted customers. The response contains data such as the number of users, groups, features, strategies, versions, etc.',
      operationId: 'getInstanceAdminStats',
    },
  })
  .post('/api/admin/projects/:projectId/features/:featureName/favorites', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addFavoriteFeatureParams,
    response: {
      200: t.Void(),
      401: ApiModel.addFavoriteFeatureResponse401,
      404: ApiModel.addFavoriteFeatureResponse404,
    },
    detail: {
      tags: ['Features'],
      summary: 'Add feature to favorites',
      description: 'This endpoint marks the feature in the url as favorite',
      operationId: 'addFavoriteFeature',
    },
  })
  .delete('/api/admin/projects/:projectId/features/:featureName/favorites', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.removeFavoriteFeatureParams,
    response: {
      200: t.Void(),
      401: ApiModel.removeFavoriteFeatureResponse401,
      404: ApiModel.removeFavoriteFeatureResponse404,
    },
    detail: {
      tags: ['Features'],
      summary: 'Remove feature from favorites',
      description: 'This endpoint removes the feature in the url from favorites',
      operationId: 'removeFavoriteFeature',
    },
  })
  .post('/api/admin/projects/:projectId/favorites', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.addFavoriteProjectParams,
    response: {
      200: t.Void(),
      401: ApiModel.addFavoriteProjectResponse401,
      404: ApiModel.addFavoriteProjectResponse404,
    },
    detail: {
      tags: ['Features'],
      summary: 'Add project to favorites',
      description: 'This endpoint marks the project in the url as favorite',
      operationId: 'addFavoriteProject',
    },
  })
  .delete('/api/admin/projects/:projectId/favorites', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.removeFavoriteProjectParams,
    response: {
      200: t.Void(),
      401: ApiModel.removeFavoriteProjectResponse401,
      404: ApiModel.removeFavoriteProjectResponse404,
    },
    detail: {
      tags: ['Features'],
      summary: 'Remove project from favorites',
      description: 'This endpoint removes the project in the url from favorites',
      operationId: 'removeFavoriteProject',
    },
  })
  .post('/api/admin/segments/validate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NameSchema',
    response: {
      204: t.Void(),
      400: ApiModel.validateSegmentResponse400,
      401: ApiModel.validateSegmentResponse401,
      409: ApiModel.validateSegmentResponse409,
      415: ApiModel.validateSegmentResponse415,
    },
    detail: {
      tags: ['Segments'],
      summary: 'Validates if a segment name exists',
      description:
        'Uses the name provided in the body of the request to validate if the given name exists or not',
      operationId: 'validateSegment',
    },
  })
  .get('/api/admin/segments/strategies/:strategyId', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSegmentsByStrategyIdParams,
    response: { 200: 'SegmentsSchema' },
    detail: {
      tags: ['Segments'],
      summary: 'Get strategy segments',
      description:
        "Retrieve all segments that are referenced by the specified strategy. Returns an empty list of segments if the strategy ID doesn't exist.",
      operationId: 'getSegmentsByStrategyId',
    },
  })
  .post('/api/admin/segments/strategies', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpdateFeatureStrategySegmentsSchema',
    response: {
      201: 'UpdateFeatureStrategySegmentsSchema',
      400: ApiModel.updateFeatureStrategySegmentsResponse400,
      401: ApiModel.updateFeatureStrategySegmentsResponse401,
      403: ApiModel.updateFeatureStrategySegmentsResponse403,
      415: ApiModel.updateFeatureStrategySegmentsResponse415,
    },
    detail: {
      tags: ['Strategies'],
      summary: 'Update strategy segments',
      description:
        'Sets the segments of the strategy specified to be exactly the ones passed in the payload. Any segments that were used by the strategy before will be removed if they are not in the provided list of segments.',
      operationId: 'updateFeatureStrategySegments',
    },
  })
  .get('/api/admin/segments/:id/strategies', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getStrategiesBySegmentIdParams,
    response: { 200: 'SegmentStrategiesSchema' },
    detail: {
      tags: ['Segments'],
      summary: 'Get strategies that reference segment',
      description: 'Retrieve all strategies that reference the specified segment.',
      operationId: 'getStrategiesBySegmentId',
    },
  })
  .get('/api/admin/segments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getSegmentParams,
    response: { 200: 'AdminSegmentSchema', 404: ApiModel.getSegmentResponse404 },
    detail: {
      tags: ['Segments'],
      summary: 'Get a segment',
      description: 'Retrieves a segment based on its ID.',
      operationId: 'getSegment',
    },
  })
  .put('/api/admin/segments/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.updateSegmentParams,
    body: 'UpsertSegmentSchema',
    response: {
      204: t.Void(),
      400: ApiModel.updateSegmentResponse400,
      401: ApiModel.updateSegmentResponse401,
      403: ApiModel.updateSegmentResponse403,
      409: ApiModel.updateSegmentResponse409,
      415: ApiModel.updateSegmentResponse415,
    },
    detail: {
      tags: ['Segments'],
      summary: 'Update segment by id',
      description:
        'Updates the content of the segment with the provided payload. Requires `name` and `constraints` to be present. If `project` is not present, it will be set to `null`. Any other fields not specified will be left untouched.',
      operationId: 'updateSegment',
    },
  })
  .delete('/api/admin/segments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.removeSegmentParams,
    response: {
      204: t.Void(),
      401: ApiModel.removeSegmentResponse401,
      403: ApiModel.removeSegmentResponse403,
      409: ApiModel.removeSegmentResponse409,
    },
    detail: {
      tags: ['Segments'],
      summary: 'Deletes a segment by id',
      description: 'Deletes a segment by its id, if not found returns a 409 error',
      operationId: 'removeSegment',
    },
  })
  .get('/api/admin/segments', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SegmentsSchema' },
    detail: {
      tags: ['Segments'],
      summary: 'Get all segments',
      description: 'Retrieves all segments that exist in this Unleash instance.',
      operationId: 'getSegments',
    },
  })
  .post('/api/admin/segments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UpsertSegmentSchema',
    response: {
      201: 'AdminSegmentSchema',
      400: ApiModel.createSegmentResponse400,
      401: ApiModel.createSegmentResponse401,
      403: ApiModel.createSegmentResponse403,
      409: ApiModel.createSegmentResponse409,
      415: ApiModel.createSegmentResponse415,
    },
    detail: {
      tags: ['Segments'],
      summary: 'Create a new segment',
      description: 'Creates a new segment using the payload provided',
      operationId: 'createSegment',
    },
  })
  .get('/api/admin/maintenance', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'MaintenanceSchema',
      401: ApiModel.getMaintenanceResponse401,
      403: ApiModel.getMaintenanceResponse403,
    },
    detail: {
      tags: ['Maintenance'],
      summary: 'Get maintenance mode status',
      description: 'Tells you whether maintenance mode is enabled or disabled',
      operationId: 'getMaintenance',
    },
  })
  .post('/api/admin/maintenance', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ToggleMaintenanceSchema',
    response: {
      204: t.Void(),
      400: ApiModel.toggleMaintenanceResponse400,
      401: ApiModel.toggleMaintenanceResponse401,
      403: ApiModel.toggleMaintenanceResponse403,
    },
    detail: {
      tags: ['Maintenance'],
      summary: 'Enabled/disabled maintenance mode',
      description:
        'Lets administrators put Unleash into a mostly read-only mode. While Unleash is in maintenance mode, users can not change any configuration settings',
      operationId: 'toggleMaintenance',
    },
  })
  .get('/api/admin/telemetry/settings', () => { throw new Error('Not implemented') }, {
    response: { 200: 'TelemetrySettingsSchema' },
    detail: {
      tags: ['Telemetry'],
      summary: 'Get telemetry settings',
      description:
        'Provides the configured settings for [telemetry information collection](https://docs.getunleash.io/privacy-and-compliance/data-privacy)',
      operationId: 'getTelemetrySettings',
    },
  })
  .get('/api/admin/search/features', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.searchFeaturesQuery,
    response: {
      200: 'SearchFeaturesSchema',
      401: ApiModel.searchFeaturesResponse401,
      403: ApiModel.searchFeaturesResponse403,
      404: ApiModel.searchFeaturesResponse404,
    },
    detail: {
      tags: ['Search'],
      summary: 'Search and filter features',
      description: 'Search and filter by selected fields.',
      operationId: 'searchFeatures',
    },
  })
  .get('/api/admin/search/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.searchEventsQuery,
    response: { 200: 'EventSearchResponseSchema' },
    detail: {
      tags: ['Events'],
      summary: 'Search for events',
      description: 'Allows searching for events that match the query parameter criteria.',
      operationId: 'searchEvents',
    },
  })
  .get('/api/admin/flag-creators', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getFlagCreatorsQuery,
    response: {
      200: 'FlagCreatorsSchema',
      401: ApiModel.getFlagCreatorsResponse401,
      403: ApiModel.getFlagCreatorsResponse403,
    },
    detail: {
      tags: ['Users'],
      summary: '[BETA] List users who have created flags in accessible projects.',
      description:
        '**[BETA]** This API is in beta state, which means it may change or be removed in the future.\n\nReturns a paginated list of distinct users who have created flags in projects the caller can access. Supports search via `query` against user name, username, or email.',
      operationId: 'getFlagCreators',
    },
  })
  .post('/api/admin/record-ui-error', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RecordUiErrorSchema',
    response: {
      204: t.Void(),
      401: ApiModel.uiObservabilityResponse401,
      403: ApiModel.uiObservabilityResponse403,
    },
    detail: {
      tags: ['Admin UI'],
      summary: 'Accepts errors from the UI client',
      description:
        'This endpoint accepts error reports from the UI client, so that we can add observability on UI errors.',
      operationId: 'uiObservability',
    },
  })
  .get('/api/client/features/:featureName', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getClientFeatureParams,
    response: { 200: 'ClientFeatureSchema' },
    detail: {
      tags: ['Client'],
      summary: 'Get a single feature flag',
      description:
        'Gets all the client data for a single flag. Contains the exact same information about a flag as the `/api/client/features` endpoint does, but only contains data about the specified flag. All SDKs should use `/api/client/features`',
      operationId: 'getClientFeature',
    },
  })
  .get('/api/client/features', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ClientFeaturesSchema' },
    detail: {
      tags: ['Client'],
      summary: 'Get all flags (SDK)',
      description:
        'Returns the SDK configuration for all feature flags that are available to the provided API key. Used by SDKs to configure local evaluation',
      operationId: 'getAllClientFeatures',
    },
  })
  .post('/api/client/metrics', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ClientMetricsSchema',
    response: { 202: t.Void(), 204: t.Void(), 400: ApiModel.registerClientMetricsResponse400 },
    detail: {
      tags: ['Client'],
      summary: 'Register client usage metrics',
      description:
        "Registers usage metrics. Stores information about how many times each flag was evaluated to enabled and disabled within a time frame. If provided, this operation will also store data on how many times each feature flag's variants were displayed to the end user.",
      operationId: 'registerClientMetrics',
    },
  })
  .post('/api/client/metrics/bulk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BulkMetricsSchema',
    response: {
      202: t.Void(),
      400: ApiModel.clientBulkMetricsResponse400,
      413: ApiModel.clientBulkMetricsResponse413,
      415: ApiModel.clientBulkMetricsResponse415,
    },
    detail: {
      tags: ['Unleash Edge'],
      summary: 'Send metrics in bulk',
      description:
        "This operation accepts batched metrics from any client. Metrics will be inserted into Unleash's metrics storage",
      operationId: 'clientBulkMetrics',
    },
  })
  .post('/api/client/register', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ClientApplicationSchema',
    response: { 202: t.Void() },
    detail: {
      tags: ['Client'],
      summary: 'Register a client SDK',
      description:
        'Register a client SDK with Unleash. SDKs call this endpoint on startup to tell Unleash about their existence. Used to track custom strategies in use as well as SDK versions.',
      operationId: 'registerClientApplication',
    },
  })
  .get('/api/frontend', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'FrontendApiFeaturesSchema',
      401: ApiModel.getFrontendFeaturesResponse401,
      404: ApiModel.getFrontendFeaturesResponse404,
    },
    detail: {
      tags: ['Frontend API'],
      summary: 'Retrieve enabled feature flags for the provided context.',
      description:
        'This endpoint returns the list of feature flags that the frontend API evaluates to enabled for the given context. Context values are provided as query parameters. If the Frontend API is disabled 404 is returned.',
      operationId: 'getFrontendFeatures',
    },
  })
  .post('/api/frontend', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FrontendApiFeaturesPostSchema',
    response: {
      200: 'FrontendApiFeaturesSchema',
      401: ApiModel.getFrontendApiFeaturesWithPostResponse401,
      404: ApiModel.getFrontendApiFeaturesWithPostResponse404,
    },
    detail: {
      tags: ['Frontend API'],
      summary: 'Retrieve enabled feature flags for the provided context, using POST.',
      description:
        'This endpoint returns the list of feature flags that the frontend API evaluates to enabled for the given context, using POST. Context values are provided as a `context` property in the request body. If the Frontend API is disabled 404 is returned.',
      operationId: 'getFrontendApiFeaturesWithPost',
    },
  })
  .post('/api/frontend/client/metrics', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ClientMetricsSchema',
    response: {
      200: t.Void(),
      204: t.Void(),
      400: ApiModel.registerFrontendMetricsResponse400,
      401: ApiModel.registerFrontendMetricsResponse401,
      404: ApiModel.registerFrontendMetricsResponse404,
    },
    detail: {
      tags: ['Frontend API'],
      summary: 'Register client usage metrics',
      description:
        "Registers usage metrics. Stores information about how many times each flag was evaluated to enabled and disabled within a time frame. If provided, this operation will also store data on how many times each feature flag's variants were displayed to the end user. If the Frontend API is disabled 404 is returned.",
      operationId: 'registerFrontendMetrics',
    },
  })
  .post('/api/frontend/client/register', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'FrontendApiClientSchema',
    response: {
      200: t.Void(),
      400: ApiModel.registerFrontendClientResponse400,
      401: ApiModel.registerFrontendClientResponse401,
      404: ApiModel.registerFrontendClientResponse404,
    },
    detail: {
      tags: ['Frontend API'],
      summary: 'Register a client SDK',
      description:
        'This is for future use. Currently Frontend client registration is not supported. Returning 200 for clients that expect this status code. If the Frontend API is disabled 404 is returned.',
      operationId: 'registerFrontendClient',
    },
  })
