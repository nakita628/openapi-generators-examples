import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddonCreateUpdateSchemaSchema,
  AddonSchemaSchema,
  AddonsSchemaSchema,
  AdminCountSchemaSchema,
  AdminPermissionsSchemaSchema,
  AdminSegmentSchemaSchema,
  AdvancedPlaygroundRequestSchemaSchema,
  AdvancedPlaygroundResponseSchemaSchema,
  ApiTokenSchemaSchema,
  ApiTokensSchemaSchema,
  ApplicationEnvironmentInstancesSchemaSchema,
  ApplicationOverviewSchemaSchema,
  ApplicationSchemaSchema,
  ApplicationsSchemaSchema,
  BulkMetricsSchemaSchema,
  ClientApplicationSchemaSchema,
  ClientFeatureSchemaSchema,
  ClientFeaturesSchemaSchema,
  ClientMetricsSchemaSchema,
  ConstraintSchemaSchema,
  ContextFieldSchemaSchema,
  ContextFieldStrategiesSchemaSchema,
  ContextFieldsSchemaSchema,
  CreateApiTokenSchemaSchema,
  CreateContextFieldSchemaSchema,
  CreateFeatureNamingPatternSchemaSchema,
  CreateFeatureStrategySchemaSchema,
  CreatePatSchemaSchema,
  CreateProjectSchemaSchema,
  CreateStrategySchemaSchema,
  CreateStrategyVariantSchemaSchema,
  CreateTagSchemaSchema,
  CreateUserResponseSchemaSchema,
  CreateUserSchemaSchema,
  DependenciesExistSchemaSchema,
  EdgeInstanceDataSchemaSchema,
  EdgeLicenseStateSchemaSchema,
  EnvironmentSchemaSchema,
  EnvironmentsProjectSchemaSchema,
  EnvironmentsSchemaSchema,
  EventCreatorsSchemaSchema,
  EventSearchResponseSchemaSchema,
  EventsSchemaSchema,
  ExportQuerySchemaSchema,
  ExportResultSchemaSchema,
  FeatureEnvironmentSchemaSchema,
  FeatureEventsSchemaSchema,
  FeatureLifecycleCountSchemaSchema,
  FeatureLifecycleSchemaSchema,
  FeatureMetricsSchemaSchema,
  FeatureSchemaSchema,
  FeatureStrategySchemaSchema,
  FeatureTypeSchemaSchema,
  FeatureTypesSchemaSchema,
  FeatureUsageSchemaSchema,
  FeatureVariantsSchemaSchema,
  FeedbackCreateSchemaSchema,
  FeedbackResponseSchemaSchema,
  FlagCreatorsSchemaSchema,
  FrontendApiClientSchemaSchema,
  FrontendApiFeaturesPostSchemaSchema,
  FrontendApiFeaturesSchemaSchema,
  HealthReportSchemaSchema,
  IdSchemaSchema,
  IdsSchemaSchema,
  ImportTogglesSchemaSchema,
  ImportTogglesValidateSchemaSchema,
  InactiveUsersSchemaSchema,
  InstanceAdminStatsSchemaSchema,
  InstanceInsightsSchemaSchema,
  IntegrationEventsSchemaSchema,
  LegalValueSchemaSchema,
  LicensedUsersSchemaSchema,
  LifecycleTrendsSchemaSchema,
  MaintenanceSchemaSchema,
  MarkNotificationsAsReadSchemaSchema,
  MeSchemaSchema,
  MeteredConnectionsSchemaSchema,
  MeteredRequestsSchemaSchema,
  NameSchemaSchema,
  NotificationsSchemaSchema,
  OutdatedSdksSchemaSchema,
  ParametersSchemaSchema,
  ParentFeatureOptionsSchemaSchema,
  ParentVariantOptionsSchemaSchema,
  PasswordSchemaSchema,
  PatSchemaSchema,
  PatchesSchemaSchema,
  PatsSchemaSchema,
  PersonalDashboardProjectDetailsSchemaSchema,
  PersonalDashboardSchemaSchema,
  PlaygroundFeatureResponseSchemaSchema,
  PlaygroundRequestSchemaSchema,
  PlaygroundResponseSchemaSchema,
  ProfileSchemaSchema,
  ProjectAccessSchemaSchema,
  ProjectApplicationsSchemaSchema,
  ProjectCreatedSchemaSchema,
  ProjectDoraMetricsSchemaSchema,
  ProjectFeaturesSchemaSchema,
  ProjectFlagCreatorsSchemaSchema,
  ProjectInsightsSchemaSchema,
  ProjectLinkTemplateSchemaSchema,
  ProjectOverviewSchemaSchema,
  ProjectRoleUsageSchemaSchema,
  ProjectStatusSchemaSchema,
  ProjectsSchemaSchema,
  PublicSignupTokenCreateSchemaSchema,
  PublicSignupTokenSchemaSchema,
  PublicSignupTokensSchemaSchema,
  RecordUiErrorSchemaSchema,
  RequestsPerSecondSegmentedSchemaSchema,
  ResetPasswordSchemaSchema,
  RolesSchemaSchema,
  SdkContextSchemaSchema,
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
  TagTypesSchemaSchema,
  TagValuesUsageSchemaSchema,
  TagWithVersionSchemaSchema,
  TagsSchemaSchema,
  TelemetrySettingsSchemaSchema,
  ToggleMaintenanceSchemaSchema,
  TrafficUsageDataSegmentedCombinedSchemaSchema,
  UiConfigSchemaSchema,
  UnknownFlagsResponseSchemaSchema,
  UpdateFeatureStrategySegmentsSchemaSchema,
  UpdateTagsSchemaSchema,
  UpsertSegmentSchemaSchema,
  UserSchemaSchema,
  UsersGroupsBaseSchemaSchema,
  UsersSchemaSchema,
  UsersSearchSchemaSchema,
  ValidateArchiveFeaturesSchemaSchema,
  ValidateFeatureSchemaSchema,
  ValidateProjectSchemaSchema,
  ValidateTagTypeSchemaSchema,
  VariantSchemaSchema,
  VariantsSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiAdminProjects: t.procedure
    .input(type({ 'archived?': 'boolean', 'view?': "'core'" }))
    .output(ProjectsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjects: t.procedure
    .input(CreateProjectSchemaSchema)
    .output(ProjectCreatedSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsValidate: t.procedure.input(ValidateProjectSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiAdminProjectsProjectId: t.procedure
    .input(
      type({
        projectId: 'string',
        name: type('string')
          .and(/^(?!\s*$).+/)
          .describe(
            'The new name of the project. The name must contain at least one non-whitespace character.',
          ),
        'description?': type('string').describe('A new description for the project'),
        'mode?': type("'open' | 'protected' | 'private'").describe(
          'A mode of the project affecting what actions are possible in this project',
        ),
        'defaultStickiness?': type('string').describe(
          'A default stickiness for the project affecting the default stickiness value for variants and Gradual Rollout strategy',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectId: t.procedure.input(type({ projectId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiAdminProjectsProjectIdSettings: t.procedure
    .input(
      type({
        projectId: 'string',
        'mode?': type("'open' | 'protected' | 'private'").describe(
          'A mode of the project affecting what actions are possible in this project',
        ),
        'featureNaming?': CreateFeatureNamingPatternSchemaSchema,
        'linkTemplates?': type(ProjectLinkTemplateSchemaSchema)
          .array()
          .describe(
            'A list of link templates that can be automatically added to new feature flags.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsArchiveProjectId: t.procedure
    .input(type({ projectId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsReviveProjectId: t.procedure
    .input(type({ projectId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdAccess: t.procedure
    .input(type({ projectId: 'string' }))
    .output(ProjectAccessSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdAccess: t.procedure
    .input(
      type({
        projectId: 'string',
        roles: type(
          type({
            'id?': type('number.integer >= 1').describe('The id of the role.'),
            'groups?': type('number.integer[]').describe(
              'A list of group ids that will be assigned this role',
            ),
            'users?': type('number.integer[]').describe(
              'A list of user ids that will be assigned this role',
            ),
          }),
        )
          .array()
          .describe('A list of roles that are available within this project.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdAccess: t.procedure
    .input(
      type({
        projectId: 'string',
        roles: type(type('number.integer >= 0').describe('A role ID'))
          .array()
          .describe('A list of role IDs'),
        groups: type(type('number.integer >= 0').describe('A group ID'))
          .array()
          .describe('A list of group IDs'),
        users: type(type('number.integer >= 0').describe('A user ID'))
          .array()
          .describe('A list of user IDs'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsRolesRoleIdAccess: t.procedure
    .input(type({ roleId: 'string' }))
    .output(ProjectRoleUsageSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdUsersUserIdRoles: t.procedure
    .input(type({ projectId: 'string', userId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdUsersUserIdRoles: t.procedure
    .input(type({ projectId: 'string', userId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdGroupsGroupIdRoles: t.procedure
    .input(type({ projectId: 'string', groupId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdGroupsGroupIdRoles: t.procedure
    .input(type({ projectId: 'string', groupId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameChangeProject: t.procedure
    .input(
      type({
        projectId: 'string',
        featureName: 'string',
        newProjectId: type('string').describe('The project to move the feature flag to.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminPermissions: t.procedure.output(AdminPermissionsSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminMetricsRps: t.procedure.output(RequestsPerSecondSegmentedSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminMetricsTraffic: t.procedure
    .input(
      type({
        grouping: "'daily' | 'monthly'",
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(TrafficUsageDataSegmentedCombinedSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminMetricsConnection: t.procedure
    .input(
      type({
        grouping: "'daily' | 'monthly'",
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(MeteredConnectionsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminMetricsRequest: t.procedure
    .input(
      type({
        grouping: "'daily' | 'monthly'",
        from: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        to: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .output(MeteredRequestsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminNotifications: t.procedure.output(NotificationsSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminNotificationsRead: t.procedure
    .input(MarkNotificationsAsReadSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminInsightsLifecycle: t.procedure
    .input(type({ 'projects?': 'string' }))
    .output(LifecycleTrendsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminInsights: t.procedure
    .input(type({ 'from?': 'string', 'to?': 'string' }))
    .output(InstanceInsightsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminEmailSubscriptionSubscription: t.procedure
    .input(type({ subscription: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminEmailSubscriptionSubscription: t.procedure
    .input(type({ subscription: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminLicensedUsers: t.procedure.output(LicensedUsersSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiClientMetricsEdge: t.procedure.input(EdgeInstanceDataSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiClientEdgeLicensingHeartbeat: t.procedure
    .output(EdgeLicenseStateSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminFeaturesValidate: t.procedure.input(ValidateFeatureSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminFeaturesFeatureNameTags: t.procedure
    .input(type({ featureName: 'string' }))
    .output(TagsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminFeaturesFeatureNameTags: t.procedure
    .input(
      type({
        featureName: 'string',
        addedTags: type(TagSchemaSchema).array().describe('Tags to add to the feature.'),
        removedTags: type(TagSchemaSchema).array().describe('Tags to remove from the feature.'),
      }),
    )
    .output(TagsSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminFeaturesFeatureNameTags: t.procedure
    .input(
      type({
        featureName: 'string',
        value: type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('The value of the tag.'),
        type: type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'The [type](https://docs.getunleash.io/concepts/feature-flags#tags) of the tag',
          ),
        'color?': type(type('string').and(/^#[0-9A-Fa-f]{6}$/))
          .or('null')
          .describe('The hexadecimal color code for the tag type.'),
      }),
    )
    .output(TagSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminFeaturesFeatureNameTagsTypeValue: t.procedure
    .input(type({ featureName: 'string', type: 'string', value: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminFeatureTypes: t.procedure.output(FeatureTypesSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiAdminFeatureTypesIdLifetime: t.procedure
    .input(
      type({
        id: 'string',
        lifetimeDays: type('number.integer >= 0 & number.integer <= 2147483647 | null').describe(
          'The new lifetime (in days) that you want to assign to the feature flag type. If the value is `null` or `0`, then the feature flags of that type will never be marked as potentially stale. Otherwise, they will be considered potentially stale after the number of days indicated by this property.',
        ),
      }),
    )
    .output(FeatureTypeSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminArchiveFeatureName: t.procedure
    .input(type({ featureName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminArchiveReviveFeatureName: t.procedure
    .input(type({ featureName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminStrategies: t.procedure.output(StrategiesSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminStrategies: t.procedure
    .input(CreateStrategySchemaSchema)
    .output(StrategySchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminStrategiesName: t.procedure
    .input(type({ name: 'string' }))
    .output(StrategySchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminStrategiesName: t.procedure
    .input(
      type({
        name: 'string',
        'description?': type('string').describe('A description of the strategy type.'),
        parameters: type(
          type({
            name: type('string').describe('The name of the parameter'),
            type: type("'string' | 'percentage' | 'list' | 'number' | 'boolean'").describe(
              'The [type of the parameter](https://docs.getunleash.io/concepts/activation-strategies#parameters)',
            ),
            'description?': type('string').describe(
              'A description of this strategy parameter. Use this to indicate to the users what the parameter does.',
            ),
            'required?': type('boolean').describe(
              'Whether this parameter must be configured when using the strategy. Defaults to `false`',
            ),
          }),
        )
          .array()
          .describe(
            'The parameter list lets you pass arguments to your custom activation strategy. These will be made available to your custom strategy implementation.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminStrategiesName: t.procedure.input(type({ name: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminStrategiesStrategyNameDeprecate: t.procedure
    .input(type({ strategyName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminStrategiesStrategyNameReactivate: t.procedure
    .input(type({ strategyName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminEvents: t.procedure
    .input(type({ 'project?': 'string' }))
    .output(EventsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminEventsFeatureName: t.procedure
    .input(type({ featureName: 'string' }))
    .output(FeatureEventsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminEventCreators: t.procedure.output(EventCreatorsSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminPlayground: t.procedure
    .input(PlaygroundRequestSchemaSchema)
    .output(PlaygroundResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminPlaygroundAdvanced: t.procedure
    .input(AdvancedPlaygroundRequestSchemaSchema)
    .output(AdvancedPlaygroundResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminPlaygroundFeaturesFeatureName: t.procedure
    .input(
      type({
        featureName: 'string',
        environment: type('string').describe('The environment to evaluate the feature flag in.'),
        context: SdkContextSchemaSchema,
      }),
    )
    .output(PlaygroundFeatureResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminMetricsUnknownFlags: t.procedure.output(UnknownFlagsResponseSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminMetricsApplicationsAppName: t.procedure
    .input(type({ appName: 'string' }))
    .output(ApplicationSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminMetricsApplicationsAppName: t.procedure
    .input(
      type({
        appName: 'string',
        'strategies?': type('string[]').describe(
          'Which [strategies](https://docs.getunleash.io/concepts#activation-strategies) the application has loaded. Useful when trying to figure out if your [custom strategy](https://docs.getunleash.io/concepts/activation-strategies#custom-strategies) has been loaded in the SDK',
        ),
        'url?': type('string').describe(
          'A link to reference the application reporting the metrics. Could for instance be a GitHub link to the repository of the application',
        ),
        'color?': type('string').describe(
          "Css color to be used to color the application's entry in the application list",
        ),
        'icon?': type('string').describe(
          "An URL to an icon file to be used for the applications's entry in the application list",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminMetricsApplicationsAppName: t.procedure
    .input(type({ appName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminMetricsApplications: t.procedure
    .input(
      type({
        'query?': 'string',
        'offset?': 'string',
        'limit?': 'string',
        'sortBy?': 'string',
        'sortOrder?': 'string',
      }),
    )
    .output(ApplicationsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminMetricsApplicationsAppNameOverview: t.procedure
    .input(type({ appName: 'string' }))
    .output(ApplicationOverviewSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminMetricsInstancesAppNameEnvironmentEnvironment: t.procedure
    .input(type({ appName: 'string', environment: 'string' }))
    .output(ApplicationEnvironmentInstancesSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminMetricsSdksOutdated: t.procedure.output(OutdatedSdksSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminClientMetricsFeaturesNameRaw: t.procedure
    .input(type({ name: 'string' }))
    .output(FeatureMetricsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminClientMetricsFeaturesName: t.procedure
    .input(type({ name: 'string' }))
    .output(FeatureUsageSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminUser: t.procedure.output(MeSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminUserProfile: t.procedure.output(ProfileSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminUserChangePassword: t.procedure.input(PasswordSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminUserRoles: t.procedure
    .input(type({ 'projectId?': 'string' }))
    .output(RolesSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminUserTokens: t.procedure.output(PatsSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminUserTokens: t.procedure
    .input(CreatePatSchemaSchema)
    .output(PatSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminUserTokensId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminUiConfig: t.procedure.output(UiConfigSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminUiConfigCors: t.procedure.input(SetCorsSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminContext: t.procedure
    .input(type({ 'include?': 'string' }))
    .output(ContextFieldsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminContext: t.procedure
    .input(CreateContextFieldSchemaSchema)
    .output(ContextFieldSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminContextContextField: t.procedure
    .input(type({ contextField: 'string' }))
    .output(ContextFieldSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminContextContextField: t.procedure
    .input(
      type({
        contextField: 'string',
        'description?': type('string').describe('A description of the context field'),
        'stickiness?': type('boolean').describe(
          '`true` if this field should be available for use with [custom stickiness](https://docs.getunleash.io/concepts/stickiness#custom-stickiness), otherwise `false`',
        ),
        'sortOrder?': type('number.integer').describe(
          'How this context field should be sorted if no other sort order is selected',
        ),
        'legalValues?': type(LegalValueSchemaSchema)
          .array()
          .describe('A list of allowed values for this context field'),
        'project?': type('string').describe(
          'The project this context field belongs to (if it is project-specific)',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminContextContextField: t.procedure
    .input(type({ contextField: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminContextContextFieldStrategies: t.procedure
    .input(type({ contextField: 'string' }))
    .output(ContextFieldStrategiesSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminContextContextFieldLegalValues: t.procedure
    .input(
      type({
        contextField: 'string',
        value: type('string').describe('The valid value'),
        'description?': type('string').describe('Describes this specific legal value'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminContextContextFieldLegalValuesLegalValue: t.procedure
    .input(type({ contextField: 'string', legalValue: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminContextValidate: t.procedure.input(NameSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminFeaturesBatchExport: t.procedure
    .input(ExportQuerySchemaSchema)
    .output(ExportResultSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminFeaturesBatchValidate: t.procedure
    .input(ImportTogglesSchemaSchema)
    .output(ImportTogglesValidateSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminFeaturesBatchImport: t.procedure.input(ImportTogglesSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminTags: t.procedure.output(TagsSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminTags: t.procedure
    .input(CreateTagSchemaSchema)
    .output(TagWithVersionSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminTagsType: t.procedure
    .input(type({ type: 'string' }))
    .output(TagsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminTagsTypeValue: t.procedure
    .input(type({ type: 'string', value: 'string' }))
    .output(TagWithVersionSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminTagsTypeValue: t.procedure
    .input(type({ type: 'string', value: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminTagsTypeValueRename: t.procedure
    .input(type({ type: 'string', value: 'string' }))
    .output(TagWithVersionSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminTagTypes: t.procedure.output(TagTypesSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminTagTypes: t.procedure
    .input(TagTypeSchemaSchema)
    .output(TagTypeSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminTagTypesValidate: t.procedure
    .input(TagTypeSchemaSchema)
    .output(ValidateTagTypeSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminTagTypesName: t.procedure
    .input(type({ name: 'string' }))
    .output(TagTypeSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminTagTypesName: t.procedure
    .input(
      type({
        name: 'string',
        'description?': type('string').describe('The description of the tag type.'),
        'icon?': type('string').describe('The icon of the tag type.'),
        'color?': type('string')
          .and(/^#[0-9A-Fa-f]{6}$/)
          .describe('The hexadecimal color code for the tag type.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminTagTypesName: t.procedure.input(type({ name: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminTagTypesNameValues: t.procedure
    .input(type({ name: 'string', 'limit?': 'string', 'offset?': 'string' }))
    .output(TagValuesUsageSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminAddons: t.procedure
    .input(type({ 'project?': 'string' }))
    .output(AddonsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminAddons: t.procedure
    .input(AddonCreateUpdateSchemaSchema)
    .output(AddonSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminAddonsId: t.procedure
    .input(type({ id: 'string' }))
    .output(AddonSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminAddonsId: t.procedure
    .input(
      type({
        id: 'string',
        provider: type('string').describe(
          'The addon provider, such as "webhook" or "slack". This string is **case sensitive** and maps to the provider\'s `name` property.\n\nThe list of all supported providers and their parameters for a specific Unleash instance can be found by making a GET request to the `api/admin/addons` endpoint: the `providers` property of that response will contain all available providers.\n\nThe default set of providers can be found in the [addons reference documentation](https://docs.getunleash.io/integrate). The default supported options are:\n- `datadog` for [Datadog](https://docs.getunleash.io/integrate/datadog)\n- `slack` for [Slack](https://docs.getunleash.io/integrate/slack)\n- `teams-workflow` for [Microsoft Teams Workflow](https://docs.getunleash.io/integrate/teams-workflow)\n- `webhook` for [webhooks](https://docs.getunleash.io/integrate/webhook)\n\nThe provider you choose for your addon dictates what properties the `parameters` object needs. Refer to the documentation for each provider for more information.\n',
        ),
        'description?': type('string').describe('A description of the addon.'),
        enabled: type('boolean').describe('Whether the addon should be enabled or not.'),
        parameters: type({ '[string]': 'unknown' }).describe(
          'Parameters for the addon provider. This object has different required and optional properties depending on the provider you choose. Consult the documentation for details.',
        ),
        events: type('string[]').describe('The event types that will trigger this specific addon.'),
        'projects?': type('string[]').describe(
          'The projects that this addon will listen to events from. An empty list means it will listen to events from **all** projects.',
        ),
        'environments?': type('string[]').describe(
          'The list of environments that this addon will listen to events from. An empty list means it will listen to events from **all** environments.',
        ),
      }),
    )
    .output(AddonSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminAddonsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminAddonsIdEvents: t.procedure
    .input(type({ id: 'string', 'limit?': 'string', 'offset?': 'string' }))
    .output(IntegrationEventsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminApiTokens: t.procedure
    .input(type({ 'appName?': type('string').and(/^IS:.+$/) }))
    .output(ApiTokensSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminApiTokens: t.procedure
    .input(CreateApiTokenSchemaSchema)
    .output(ApiTokenSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminApiTokensName: t.procedure
    .input(type({ name: 'string' }))
    .output(ApiTokensSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminApiTokensToken: t.procedure
    .input(
      type({
        token: 'string',
        expiresAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The new time when this token should expire.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminApiTokensToken: t.procedure.input(type({ token: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminUserAdminInactive: t.procedure.output(InactiveUsersSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminUserAdminInactiveDelete: t.procedure.input(IdsSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiAdminUserAdminInactiveDelete: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminUserAdminValidatePassword: t.procedure.input(PasswordSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminUserAdminIdChangePassword: t.procedure
    .input(
      type({
        id: 'number.integer',
        password: type('string').describe('The new password to change or validate.'),
        'oldPassword?': type('string').describe(
          'The old password the user is changing. This field is for the non-admin users changing their own password.',
        ),
        'confirmPassword?': type('string').describe(
          'The confirmation of the new password. This field is for the non-admin users changing their own password.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminUserAdminResetPassword: t.procedure
    .input(IdSchemaSchema)
    .output(ResetPasswordSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminUserAdmin: t.procedure.output(UsersSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminUserAdmin: t.procedure
    .input(CreateUserSchemaSchema)
    .output(CreateUserResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminUserAdminSearch: t.procedure
    .input(type({ 'q?': 'string' }))
    .output(UsersSearchSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminUserAdminAccess: t.procedure.output(UsersGroupsBaseSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminUserAdminAdminCount: t.procedure.output(AdminCountSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminUserAdminId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(UserSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminUserAdminId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'email?': type('string').describe(
          "The user's email address. Must be provided if username is not provided.",
        ),
        'name?': type('string').describe("The user's name (not the user's username)."),
        'rootRole?': type(
          "number.integer >= 0 | 'Admin' | 'Editor' | 'Viewer' | 'Owner' | 'Member' | 'Reader'",
        ).describe(
          "The role to assign to the user. Can be either the role's ID or its unique name.",
        ),
      }),
    )
    .output(CreateUserResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminUserAdminId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteApiAdminUserAdminScimUsers: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminFeedback: t.procedure
    .input(FeedbackCreateSchemaSchema)
    .output(FeedbackResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminFeedbackId: t.procedure
    .input(
      type({
        id: 'string',
        'userId?': type('number.integer').describe('The ID of the user that gave the feedback.'),
        'neverShow?': type('boolean').describe(
          '`true` if the user has asked never to see this feedback questionnaire again.',
        ),
        'given?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('When this feedback was given'),
      }),
    )
    .output(FeedbackResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdOverview: t.procedure
    .input(type({ projectId: 'string' }))
    .output(ProjectOverviewSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdDora: t.procedure
    .input(type({ projectId: 'string' }))
    .output(ProjectDoraMetricsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdApplications: t.procedure
    .input(
      type({
        projectId: 'string',
        'query?': 'string',
        'offset?': 'string',
        'limit?': 'string',
        'sortBy?': 'string',
        'sortOrder?': 'string',
      }),
    )
    .output(ProjectApplicationsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdFlagCreators: t.procedure
    .input(type({ projectId: 'string' }))
    .output(ProjectFlagCreatorsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdSdksOutdated: t.procedure
    .input(type({ projectId: 'string' }))
    .output(OutdatedSdksSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironment: t.procedure
    .input(type({ projectId: 'string', featureName: 'string', environment: 'string' }))
    .output(FeatureEnvironmentSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentOff: t.procedure
    .input(type({ projectId: 'string', featureName: 'string', environment: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentOn: t.procedure
    .input(type({ projectId: 'string', featureName: 'string', environment: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdBulkFeaturesEnvironmentsEnvironmentOn: t.procedure
    .input(
      type({
        projectId: 'string',
        environment: 'string',
        features: type(type('string').describe('The feature name we want to toggle'))
          .array()
          .describe('The features that we want to bulk toggle'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdBulkFeaturesEnvironmentsEnvironmentOff: t.procedure
    .input(
      type({
        projectId: 'string',
        environment: 'string',
        features: type(type('string').describe('The feature name we want to toggle'))
          .array()
          .describe('The features that we want to bulk toggle'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategies: t.procedure
    .input(type({ projectId: 'string', featureName: 'string', environment: 'string' }))
    .output(FeatureStrategySchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategies: t.procedure
    .input(
      type({
        projectId: 'string',
        featureName: 'string',
        environment: 'string',
        name: type('string').describe('The name of the strategy type'),
        'title?': type('string | null').describe('A descriptive title for the strategy'),
        'disabled?': type('boolean | null').describe(
          'A toggle to disable the strategy. defaults to false. Disabled strategies are not evaluated or returned to the SDKs',
        ),
        'sortOrder?': type('number').describe('The order of the strategy in the list'),
        'constraints?': type(ConstraintSchemaSchema)
          .array()
          .describe(
            'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
          ),
        'variants?': type(CreateStrategyVariantSchemaSchema)
          .array()
          .describe('Strategy level variants'),
        'parameters?': ParametersSchemaSchema.describe(
          'An object containing the parameters for the strategy',
        ),
        'segments?': type('number[]').describe('Ids of segments to use for this strategy'),
      }),
    )
    .output(FeatureStrategySchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyId:
    t.procedure
      .input(
        type({
          projectId: 'string',
          featureName: 'string',
          environment: 'string',
          strategyId: 'string',
        }),
      )
      .output(FeatureStrategySchemaSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  putApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyId:
    t.procedure
      .input(
        type({
          projectId: 'string',
          featureName: 'string',
          environment: 'string',
          strategyId: 'string',
          'name?': type('string').describe(
            "The name of the strategy type. This property is deprecated and the ability to change a strategy's type will be removed in a future release.",
          ),
          'sortOrder?': type('number').describe(
            'The order of the strategy in the list in feature environment configuration',
          ),
          'constraints?': type(ConstraintSchemaSchema)
            .array()
            .describe(
              'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
            ),
          'title?': type('string | null').describe('A descriptive title for the strategy'),
          'disabled?': type('boolean | null').describe(
            'A toggle to disable the strategy. defaults to true. Disabled strategies are not evaluated or returned to the SDKs',
          ),
          'variants?': type(StrategyVariantSchemaSchema)
            .array()
            .describe('Strategy level variants'),
          'segments?': type('number[]').describe('A list of segment ids attached to the strategy'),
          'parameters?': ParametersSchemaSchema,
        }),
      )
      .output(FeatureStrategySchemaSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyId:
    t.procedure
      .input(
        type({
          projectId: 'string',
          featureName: 'string',
          environment: 'string',
          strategyId: 'string',
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyId:
    t.procedure
      .input(
        type({
          projectId: 'string',
          featureName: 'string',
          environment: 'string',
          strategyId: 'string',
          body: PatchesSchemaSchema,
        }),
      )
      .output(FeatureStrategySchemaSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesSetSortOrder:
    t.procedure
      .input(
        type({
          projectId: 'string',
          featureName: 'string',
          environment: 'string',
          body: SetStrategySortOrderSchemaSchema,
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiAdminProjectsProjectIdFeatures: t.procedure
    .input(type({ projectId: 'string', 'view?': "'core'" }))
    .output(ProjectFeaturesSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeatures: t.procedure
    .input(
      type({
        projectId: 'string',
        name: type('string').describe('Unique feature name'),
        'type?': type(
          "'experiment' | 'kill-switch' | 'release' | 'operational' | 'permission' | 'sunset'",
        ).describe(
          "The feature flag's [type](https://docs.getunleash.io/concepts/feature-flags#feature-flag-types). One of experiment, kill-switch, release, operational, permission, or sunset",
        ),
        'description?': type('string | null').describe('Detailed description of the feature'),
        'impressionData?': type('boolean').describe(
          '`true` if the impression data collection is enabled for the feature, otherwise `false`.',
        ),
        'tags?': type(TagSchemaSchema).array().describe('Tags to add to the feature.'),
      }),
    )
    .output(FeatureSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameClone: t.procedure
    .input(
      type({
        projectId: 'string',
        featureName: 'string',
        name: type('string').describe('The name of the new feature'),
        'replaceGroupId?': type('boolean').describe(
          'Whether to use the new feature name as its group ID or not. Group ID is used for calculating [stickiness](https://docs.getunleash.io/concepts/stickiness#calculation). Defaults to true.',
        ),
      }),
    )
    .output(FeatureSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdFeaturesFeatureName: t.procedure
    .input(type({ projectId: 'string', featureName: 'string' }))
    .output(FeatureSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdFeaturesFeatureName: t.procedure
    .input(
      type({
        projectId: 'string',
        featureName: 'string',
        'description?': type('string').describe('Detailed description of the feature'),
        'type?': type(
          "'experiment' | 'kill-switch' | 'release' | 'operational' | 'permission' | 'sunset'",
        ).describe(
          'Type of the flag e.g. experiment, kill-switch, release, operational, permission, sunset',
        ),
        'stale?': type('boolean').describe('`true` if the feature is archived'),
        'archived?': type('boolean').describe(
          'If `true` the feature flag will be moved to the [archive](https://docs.getunleash.io/concepts/feature-flags#archive-a-feature-flag) with a property `archivedAt` set to current time',
        ),
        'impressionData?': type('boolean').describe(
          '`true` if the impression data collection is enabled for the feature',
        ),
      }),
    )
    .output(FeatureSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdFeaturesFeatureName: t.procedure
    .input(type({ projectId: 'string', featureName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAdminProjectsProjectIdFeaturesFeatureName: t.procedure
    .input(type({ projectId: 'string', featureName: 'string', body: PatchesSchemaSchema }))
    .output(FeatureSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdStale: t.procedure
    .input(
      type({
        projectId: 'string',
        features: type(type('string').describe('A feature name'))
          .array()
          .describe('A list of features to mark as (not) stale'),
        stale: type('boolean').describe(
          'Whether the list of features should be marked as stale or not stale. If `true`, the features will be marked as stale. If `false`, the features will be marked as not stale.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdTags: t.procedure
    .input(
      type({
        projectId: 'string',
        features: type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .array()
          .describe('The list of features that will be affected by the tag changes.'),
        tags: UpdateTagsSchemaSchema.describe('The tag changes to be applied to the features.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesChildDependencies: t.procedure
    .input(
      type({
        projectId: 'string',
        child: 'string',
        feature: type('string').describe('The name of the feature we depend on.'),
        'enabled?': type('boolean').describe(
          'Whether the parent feature should be enabled. When `false` variants are ignored. `true` by default.',
        ),
        'variants?': type('string[]').describe(
          'The list of variants the parent feature should resolve to. Leave empty when you only want to check the `enabled` status.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdFeaturesChildDependencies: t.procedure
    .input(type({ projectId: 'string', child: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdFeaturesChildDependenciesParent: t.procedure
    .input(type({ projectId: 'string', child: 'string', parent: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdFeaturesChildParents: t.procedure
    .input(type({ projectId: 'string', child: 'string' }))
    .output(ParentFeatureOptionsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdFeaturesParentParentVariants: t.procedure
    .input(type({ projectId: 'string', parent: 'string' }))
    .output(ParentVariantOptionsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdDependencies: t.procedure
    .input(type({ projectId: 'string' }))
    .output(DependenciesExistSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdEnvironments: t.procedure
    .input(
      type({
        projectId: 'string',
        environment: type('string').describe('The environment to add to the project'),
        'changeRequestsEnabled?': type('boolean').describe(
          'Whether change requests should be enabled or for this environment on the project or not',
        ),
        'defaultStrategy?': CreateFeatureStrategySchemaSchema.describe(
          'A default strategy to create for this environment on the project.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdEnvironmentsEnvironment: t.procedure
    .input(type({ projectId: 'string', environment: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdEnvironmentsEnvironmentDefaultStrategy: t.procedure
    .input(
      type({
        projectId: 'string',
        environment: 'string',
        name: type('string').describe('The name of the strategy type'),
        'title?': type('string | null').describe('A descriptive title for the strategy'),
        'disabled?': type('boolean | null').describe(
          'A toggle to disable the strategy. defaults to false. Disabled strategies are not evaluated or returned to the SDKs',
        ),
        'sortOrder?': type('number').describe('The order of the strategy in the list'),
        'constraints?': type(ConstraintSchemaSchema)
          .array()
          .describe(
            'A list of the constraints attached to the strategy. See https://docs.getunleash.io/concepts/activation-strategies#constraints',
          ),
        'variants?': type(CreateStrategyVariantSchemaSchema)
          .array()
          .describe('Strategy level variants'),
        'parameters?': ParametersSchemaSchema.describe(
          'An object containing the parameters for the strategy',
        ),
        'segments?': type('number[]').describe('Ids of segments to use for this strategy'),
      }),
    )
    .output(CreateFeatureStrategySchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdHealthReport: t.procedure
    .input(type({ projectId: 'string' }))
    .output(HealthReportSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariants: t.procedure
    .input(type({ projectId: 'string', featureName: 'string', environment: 'string' }))
    .output(FeatureVariantsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariants: t.procedure
    .input(
      type({
        projectId: 'string',
        featureName: 'string',
        environment: 'string',
        body: VariantsSchemaSchema,
      }),
    )
    .output(FeatureVariantsSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariants: t.procedure
    .input(
      type({
        projectId: 'string',
        featureName: 'string',
        environment: 'string',
        body: PatchesSchemaSchema,
      }),
    )
    .output(FeatureVariantsSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdFeaturesFeatureNameVariantsBatch: t.procedure
    .input(
      type({
        projectId: 'string',
        featureName: 'string',
        'variants?': type(VariantSchemaSchema)
          .array()
          .describe('The variants to write to the provided environments'),
        'environments?': type('string[]').describe(
          'The enviromnents to write the provided variants to',
        ),
      }),
    )
    .output(FeatureVariantsSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdApiTokens: t.procedure
    .input(type({ projectId: 'string' }))
    .output(ApiTokensSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdApiTokens: t.procedure
    .input(
      type({
        projectId: 'string',
        type: type('string')
          .and(
            /^([Cc][Ll][Ii][Ee][Nn][Tt]|[Bb][Aa][Cc][Kk][Ee][Nn][Dd]|[Ff][Rr][Oo][Nn][Tt][Ee][Nn][Dd])$/,
          )
          .describe(
            'A client or frontend token. Must be one of the strings "client" (deprecated), "backend" (preferred over "client") or "frontend" (not case sensitive).',
          ),
        'environment?': type('string').describe(
          'The environment that the token should be valid for. Defaults to "default".',
        ),
        'expiresAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time when the token should expire. The date should be in ISO 8601 format.',
        ),
        tokenName: type('string').describe('A unique name for this particular token'),
      }),
    )
    .output(ApiTokenSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdApiTokensToken: t.procedure
    .input(type({ projectId: 'string', token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdDelete: t.procedure
    .input(
      type({
        projectId: 'string',
        features: type('string[]').describe('List of feature flag names'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdRevive: t.procedure
    .input(
      type({
        projectId: 'string',
        features: type('string[]').describe('List of feature flag names'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdArchiveValidate: t.procedure
    .input(
      type({
        projectId: 'string',
        features: type('string[]').describe('List of feature flag names'),
      }),
    )
    .output(ValidateArchiveFeaturesSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdArchive: t.procedure
    .input(
      type({
        projectId: 'string',
        features: type('string[]').describe('List of feature flag names'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdInsights: t.procedure
    .input(type({ projectId: 'string' }))
    .output(ProjectInsightsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdStatus: t.procedure
    .input(type({ projectId: 'string' }))
    .output(ProjectStatusSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdFeaturesFeatureNameLifecycle: t.procedure
    .input(type({ projectId: 'string', featureName: 'string' }))
    .output(FeatureLifecycleSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleComplete: t.procedure
    .input(
      type({
        projectId: 'string',
        featureName: 'string',
        status: type("'kept' | 'discarded'").describe(
          'The status of the feature after it has been marked as completed',
        ),
        'statusValue?': type('string').describe(
          'The metadata value passed in together with status',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleUncomplete: t.procedure
    .input(type({ projectId: 'string', featureName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameLink: t.procedure
    .input(
      type({
        projectId: 'string',
        featureName: 'string',
        url: type('string').describe('The URL the feature is linked to'),
        'title?': type('string | null').describe('The description of the link'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdFeaturesFeatureNameLinkLinkId: t.procedure
    .input(
      type({
        projectId: 'string',
        featureName: 'string',
        linkId: 'string',
        url: type('string').describe('The URL the feature is linked to'),
        'title?': type('string | null').describe('The description of the link'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdFeaturesFeatureNameLinkLinkId: t.procedure
    .input(type({ projectId: 'string', featureName: 'string', linkId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdContext: t.procedure
    .input(type({ projectId: 'string', 'include?': 'string' }))
    .output(ContextFieldsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdContext: t.procedure
    .input(
      type({
        projectId: 'string',
        'description?': type('string').describe('A description of the context field'),
        'stickiness?': type('boolean').describe(
          '`true` if this field should be available for use with [custom stickiness](https://docs.getunleash.io/concepts/stickiness#custom-stickiness), otherwise `false`',
        ),
        'sortOrder?': type('number.integer').describe(
          'How this context field should be sorted if no other sort order is selected',
        ),
        'legalValues?': type(LegalValueSchemaSchema)
          .array()
          .describe('A list of allowed values for this context field'),
        'project?': type('string').describe(
          'The project this context field belongs to (if it is project-specific)',
        ),
        name: type('string').describe('The name of the context field.'),
      }),
    )
    .output(ContextFieldSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdContextContextField: t.procedure
    .input(type({ projectId: 'string', contextField: 'string' }))
    .output(ContextFieldSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdContextContextField: t.procedure
    .input(
      type({
        projectId: 'string',
        contextField: 'string',
        'description?': type('string').describe('A description of the context field'),
        'stickiness?': type('boolean').describe(
          '`true` if this field should be available for use with [custom stickiness](https://docs.getunleash.io/concepts/stickiness#custom-stickiness), otherwise `false`',
        ),
        'sortOrder?': type('number.integer').describe(
          'How this context field should be sorted if no other sort order is selected',
        ),
        'legalValues?': type(LegalValueSchemaSchema)
          .array()
          .describe('A list of allowed values for this context field'),
        'project?': type('string').describe(
          'The project this context field belongs to (if it is project-specific)',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdContextContextField: t.procedure
    .input(type({ projectId: 'string', contextField: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdContextContextFieldStrategies: t.procedure
    .input(type({ projectId: 'string', contextField: 'string' }))
    .output(ContextFieldStrategiesSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdContextContextFieldLegalValues: t.procedure
    .input(
      type({
        projectId: 'string',
        contextField: 'string',
        value: type('string').describe('The valid value'),
        'description?': type('string').describe('Describes this specific legal value'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdContextContextFieldLegalValuesLegalValue: t.procedure
    .input(type({ projectId: 'string', contextField: 'string', legalValue: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdContextValidate: t.procedure
    .input(
      type({
        projectId: 'string',
        name: type('string').describe('The name of the represented object.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminProjectsProjectIdAddons: t.procedure
    .input(type({ projectId: 'string' }))
    .output(AddonsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdAddons: t.procedure
    .input(
      type({
        projectId: 'string',
        provider: type('string').describe(
          'The addon provider, such as "webhook" or "slack". This string is **case sensitive** and maps to the provider\'s `name` property.\n\nThe list of all supported providers and their parameters for a specific Unleash instance can be found by making a GET request to the `api/admin/addons` endpoint: the `providers` property of that response will contain all available providers.\n\nThe default set of providers can be found in the [addons reference documentation](https://docs.getunleash.io/integrate). The default supported options are:\n- `datadog` for [Datadog](https://docs.getunleash.io/integrate/datadog)\n- `slack` for [Slack](https://docs.getunleash.io/integrate/slack)\n- `teams-workflow` for [Microsoft Teams Workflow](https://docs.getunleash.io/integrate/teams-workflow)\n- `webhook` for [webhooks](https://docs.getunleash.io/integrate/webhook)\n\nThe provider you choose for your addon dictates what properties the `parameters` object needs. Refer to the documentation for each provider for more information.\n',
        ),
        'description?': type('string').describe('A description of the addon.'),
        enabled: type('boolean').describe('Whether the addon should be enabled or not.'),
        parameters: type({ '[string]': 'unknown' }).describe(
          'Parameters for the addon provider. This object has different required and optional properties depending on the provider you choose. Consult the documentation for details.',
        ),
        events: type('string[]').describe('The event types that will trigger this specific addon.'),
        'projects?': type('string[]').describe(
          'The projects that this addon will listen to events from. An empty list means it will listen to events from **all** projects.',
        ),
        'environments?': type('string[]').describe(
          'The list of environments that this addon will listen to events from. An empty list means it will listen to events from **all** environments.',
        ),
      }),
    )
    .output(AddonSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminProjectsProjectIdAddonsId: t.procedure
    .input(
      type({
        projectId: 'string',
        id: 'string',
        provider: type('string').describe(
          'The addon provider, such as "webhook" or "slack". This string is **case sensitive** and maps to the provider\'s `name` property.\n\nThe list of all supported providers and their parameters for a specific Unleash instance can be found by making a GET request to the `api/admin/addons` endpoint: the `providers` property of that response will contain all available providers.\n\nThe default set of providers can be found in the [addons reference documentation](https://docs.getunleash.io/integrate). The default supported options are:\n- `datadog` for [Datadog](https://docs.getunleash.io/integrate/datadog)\n- `slack` for [Slack](https://docs.getunleash.io/integrate/slack)\n- `teams-workflow` for [Microsoft Teams Workflow](https://docs.getunleash.io/integrate/teams-workflow)\n- `webhook` for [webhooks](https://docs.getunleash.io/integrate/webhook)\n\nThe provider you choose for your addon dictates what properties the `parameters` object needs. Refer to the documentation for each provider for more information.\n',
        ),
        'description?': type('string').describe('A description of the addon.'),
        enabled: type('boolean').describe('Whether the addon should be enabled or not.'),
        parameters: type({ '[string]': 'unknown' }).describe(
          'Parameters for the addon provider. This object has different required and optional properties depending on the provider you choose. Consult the documentation for details.',
        ),
        events: type('string[]').describe('The event types that will trigger this specific addon.'),
        'projects?': type('string[]').describe(
          'The projects that this addon will listen to events from. An empty list means it will listen to events from **all** projects.',
        ),
        'environments?': type('string[]').describe(
          'The list of environments that this addon will listen to events from. An empty list means it will listen to events from **all** environments.',
        ),
      }),
    )
    .output(AddonSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminLifecycleCount: t.procedure.output(FeatureLifecycleCountSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminPersonalDashboard: t.procedure.output(PersonalDashboardSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminPersonalDashboardProjectId: t.procedure
    .input(type({ projectId: 'string' }))
    .output(PersonalDashboardProjectDetailsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminEnvironments: t.procedure.output(EnvironmentsSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminEnvironmentsName: t.procedure
    .input(type({ name: 'string' }))
    .output(EnvironmentSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminEnvironmentsProjectProjectId: t.procedure
    .input(type({ projectId: 'string' }))
    .output(EnvironmentsProjectSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminEnvironmentsSortOrder: t.procedure.input(SortOrderSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminEnvironmentsNameOn: t.procedure.input(type({ name: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminEnvironmentsNameOff: t.procedure.input(type({ name: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminSplashId: t.procedure
    .input(type({ id: 'string' }))
    .output(SplashResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminConstraintsValidate: t.procedure.input(ConstraintSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminInviteLinkTokens: t.procedure.output(PublicSignupTokensSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminInviteLinkTokens: t.procedure
    .input(PublicSignupTokenCreateSchemaSchema)
    .output(PublicSignupTokenSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminInviteLinkTokensToken: t.procedure
    .input(type({ token: 'string' }))
    .output(PublicSignupTokenSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminInviteLinkTokensToken: t.procedure
    .input(
      type({
        token: 'string',
        'expiresAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe("The token's expiration date."),
        'enabled?': type('boolean').describe('Whether the token is active or not.'),
      }),
    )
    .output(PublicSignupTokenSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminInstanceAdminStatisticsCsv: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminInstanceAdminStatistics: t.procedure
    .output(InstanceAdminStatsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFeaturesFeatureNameFavorites: t.procedure
    .input(type({ projectId: 'string', featureName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdFeaturesFeatureNameFavorites: t.procedure
    .input(type({ projectId: 'string', featureName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminProjectsProjectIdFavorites: t.procedure
    .input(type({ projectId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminProjectsProjectIdFavorites: t.procedure
    .input(type({ projectId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminSegmentsValidate: t.procedure.input(NameSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminSegmentsStrategiesStrategyId: t.procedure
    .input(type({ strategyId: 'string' }))
    .output(SegmentsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminSegmentsStrategies: t.procedure
    .input(UpdateFeatureStrategySegmentsSchemaSchema)
    .output(UpdateFeatureStrategySegmentsSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminSegmentsIdStrategies: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(SegmentStrategiesSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminSegmentsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(AdminSegmentSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAdminSegmentsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        name: type('string').describe('The name of the segment'),
        'description?': type('string | null').describe('A description of what the segment is for'),
        'project?': type('string | null').describe('The project the segment belongs to if any.'),
        constraints: type(ConstraintSchemaSchema)
          .array()
          .describe('The list of constraints that make up this segment'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAdminSegmentsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminSegments: t.procedure.output(SegmentsSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminSegments: t.procedure
    .input(UpsertSegmentSchemaSchema)
    .output(AdminSegmentSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminMaintenance: t.procedure.output(MaintenanceSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiAdminMaintenance: t.procedure.input(ToggleMaintenanceSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminTelemetrySettings: t.procedure.output(TelemetrySettingsSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAdminSearchFeatures: t.procedure
    .input(
      type({
        'query?': 'string',
        'project?': type('string').and(
          /^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/,
        ),
        'state?': type('string').and(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
        'lifecycle?': type('string').and(
          /^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/,
        ),
        'type?': type('string').and(/^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
        'createdBy?': type('string').and(
          /^(IS|IS_NOT|IS_ANY_OF|IS_NONE_OF):(.*?)(,([a-zA-Z0-9_]+))*$/,
        ),
        'tag?': type('string').and(
          /^(INCLUDE|DO_NOT_INCLUDE|INCLUDE_ALL_OF|INCLUDE_ANY_OF|EXCLUDE_IF_ANY_OF|EXCLUDE_ALL):([^:,]+:.+?)(,\s*[^:,]+:.+?)*$/,
        ),
        'segment?': type('string').and(
          /^(INCLUDE|DO_NOT_INCLUDE|INCLUDE_ALL_OF|INCLUDE_ANY_OF|EXCLUDE_IF_ANY_OF|EXCLUDE_ALL):(.*?)(,([a-zA-Z0-9_]+))*$/,
        ),
        'status?': 'string[]',
        'offset?': 'string',
        'limit?': 'string',
        'sortBy?': 'string',
        'sortOrder?': "'asc' | 'desc'",
        'favoritesFirst?': 'string',
        'archived?': type('string').and(/^IS:(true|false)$/),
        'favorite?': type('string').and(/^(IS|IS_ANY_OF):(true|false)(,(true|false))*$/),
        'createdAt?': type('string').and(/^(IS_BEFORE|IS_ON_OR_AFTER):\d{4}-\d{2}-\d{2}$/),
        'lastSeenAt?': type('string').and(/^(IS_BEFORE|IS_ON_OR_AFTER):\d{4}-\d{2}-\d{2}$/),
      }),
    )
    .output(SearchFeaturesSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminSearchEvents: t.procedure
    .input(
      type({
        'query?': 'string',
        'id?': type('string').and(/^(IS|IS_ANY_OF):(.*?)(,([0-9]+))*$/),
        'groupId?': type('string').and(/^(IS|IS_ANY_OF):(.*?)(,([0-9]+))*$/),
        'feature?': type('string').and(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
        'project?': type('string').and(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
        'type?': type('string').and(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
        'createdBy?': type('string').and(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
        'from?': type('string').and(/^(IS):\d{4}-\d{2}-\d{2}$/),
        'to?': type('string').and(/^(IS):\d{4}-\d{2}-\d{2}$/),
        'offset?': 'string',
        'limit?': 'string',
        'environment?': type('string').and(/^(IS|IS_ANY_OF):(.*?)(,([a-zA-Z0-9_]+))*$/),
      }),
    )
    .output(EventSearchResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAdminFlagCreators: t.procedure
    .input(type({ 'q?': 'string', 'offset?': 'string', 'limit?': 'string' }))
    .output(FlagCreatorsSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAdminRecordUiError: t.procedure.input(RecordUiErrorSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiClientFeaturesFeatureName: t.procedure
    .input(type({ featureName: 'string' }))
    .output(ClientFeatureSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClientFeatures: t.procedure.output(ClientFeaturesSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiClientMetrics: t.procedure.input(ClientMetricsSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiClientMetricsBulk: t.procedure.input(BulkMetricsSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiClientRegister: t.procedure.input(ClientApplicationSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiFrontend: t.procedure.output(FrontendApiFeaturesSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiFrontend: t.procedure
    .input(FrontendApiFeaturesPostSchemaSchema)
    .output(FrontendApiFeaturesSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFrontendClientMetrics: t.procedure.input(ClientMetricsSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiFrontendClientRegister: t.procedure.input(FrontendApiClientSchemaSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
