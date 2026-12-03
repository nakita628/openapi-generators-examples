import { Hono } from 'hono'
import {
  getApiAdminProjectsHandler,
  postApiAdminProjectsHandler,
  postApiAdminProjectsValidateHandler,
  putApiAdminProjectsProjectIdHandler,
  deleteApiAdminProjectsProjectIdHandler,
  putApiAdminProjectsProjectIdSettingsHandler,
  postApiAdminProjectsArchiveProjectIdHandler,
  postApiAdminProjectsReviveProjectIdHandler,
  getApiAdminProjectsProjectIdAccessHandler,
  putApiAdminProjectsProjectIdAccessHandler,
  postApiAdminProjectsProjectIdAccessHandler,
  getApiAdminProjectsRolesRoleIdAccessHandler,
  putApiAdminProjectsProjectIdUsersUserIdRolesHandler,
  deleteApiAdminProjectsProjectIdUsersUserIdRolesHandler,
  putApiAdminProjectsProjectIdGroupsGroupIdRolesHandler,
  deleteApiAdminProjectsProjectIdGroupsGroupIdRolesHandler,
  postApiAdminProjectsProjectIdFeaturesFeatureNameChangeProjectHandler,
  getApiAdminPermissionsHandler,
  getApiAdminMetricsRpsHandler,
  getApiAdminMetricsTrafficHandler,
  getApiAdminMetricsConnectionHandler,
  getApiAdminMetricsRequestHandler,
  getApiAdminNotificationsHandler,
  postApiAdminNotificationsReadHandler,
  getApiAdminInsightsLifecycleHandler,
  getApiAdminInsightsHandler,
  putApiAdminEmailSubscriptionSubscriptionHandler,
  deleteApiAdminEmailSubscriptionSubscriptionHandler,
  getApiAdminLicensedUsersHandler,
  postApiClientMetricsEdgeHandler,
  postApiClientEdgeLicensingHeartbeatHandler,
  postApiAdminFeaturesValidateHandler,
  getApiAdminFeaturesFeatureNameTagsHandler,
  putApiAdminFeaturesFeatureNameTagsHandler,
  postApiAdminFeaturesFeatureNameTagsHandler,
  deleteApiAdminFeaturesFeatureNameTagsTypeValueHandler,
  getApiAdminFeatureTypesHandler,
  putApiAdminFeatureTypesIdLifetimeHandler,
  deleteApiAdminArchiveFeatureNameHandler,
  postApiAdminArchiveReviveFeatureNameHandler,
  getApiAdminStrategiesHandler,
  postApiAdminStrategiesHandler,
  getApiAdminStrategiesNameHandler,
  putApiAdminStrategiesNameHandler,
  deleteApiAdminStrategiesNameHandler,
  postApiAdminStrategiesStrategyNameDeprecateHandler,
  postApiAdminStrategiesStrategyNameReactivateHandler,
  getApiAdminEventsHandler,
  getApiAdminEventsFeatureNameHandler,
  getApiAdminEventCreatorsHandler,
  postApiAdminPlaygroundHandler,
  postApiAdminPlaygroundAdvancedHandler,
  postApiAdminPlaygroundFeaturesFeatureNameHandler,
  getApiAdminMetricsUnknownFlagsHandler,
  getApiAdminMetricsApplicationsAppNameHandler,
  postApiAdminMetricsApplicationsAppNameHandler,
  deleteApiAdminMetricsApplicationsAppNameHandler,
  getApiAdminMetricsApplicationsHandler,
  getApiAdminMetricsApplicationsAppNameOverviewHandler,
  getApiAdminMetricsInstancesAppNameEnvironmentEnvironmentHandler,
  getApiAdminMetricsSdksOutdatedHandler,
  getApiAdminClientMetricsFeaturesNameRawHandler,
  getApiAdminClientMetricsFeaturesNameHandler,
  getApiAdminUserHandler,
  getApiAdminUserProfileHandler,
  postApiAdminUserChangePasswordHandler,
  getApiAdminUserRolesHandler,
  getApiAdminUserTokensHandler,
  postApiAdminUserTokensHandler,
  deleteApiAdminUserTokensIdHandler,
  getApiAdminUiConfigHandler,
  postApiAdminUiConfigCorsHandler,
  getApiAdminContextHandler,
  postApiAdminContextHandler,
  getApiAdminContextContextFieldHandler,
  putApiAdminContextContextFieldHandler,
  deleteApiAdminContextContextFieldHandler,
  getApiAdminContextContextFieldStrategiesHandler,
  postApiAdminContextContextFieldLegalValuesHandler,
  deleteApiAdminContextContextFieldLegalValuesLegalValueHandler,
  postApiAdminContextValidateHandler,
  postApiAdminFeaturesBatchExportHandler,
  postApiAdminFeaturesBatchValidateHandler,
  postApiAdminFeaturesBatchImportHandler,
  getApiAdminTagsHandler,
  postApiAdminTagsHandler,
  getApiAdminTagsTypeHandler,
  getApiAdminTagsTypeValueHandler,
  deleteApiAdminTagsTypeValueHandler,
  postApiAdminTagsTypeValueRenameHandler,
  getApiAdminTagTypesHandler,
  postApiAdminTagTypesHandler,
  postApiAdminTagTypesValidateHandler,
  getApiAdminTagTypesNameHandler,
  putApiAdminTagTypesNameHandler,
  deleteApiAdminTagTypesNameHandler,
  getApiAdminTagTypesNameValuesHandler,
  getApiAdminAddonsHandler,
  postApiAdminAddonsHandler,
  getApiAdminAddonsIdHandler,
  putApiAdminAddonsIdHandler,
  deleteApiAdminAddonsIdHandler,
  getApiAdminAddonsIdEventsHandler,
  getApiAdminApiTokensHandler,
  postApiAdminApiTokensHandler,
  getApiAdminApiTokensNameHandler,
  putApiAdminApiTokensTokenHandler,
  deleteApiAdminApiTokensTokenHandler,
  getApiAdminUserAdminInactiveHandler,
  postApiAdminUserAdminInactiveDeleteHandler,
  deleteApiAdminUserAdminInactiveDeleteHandler,
  postApiAdminUserAdminValidatePasswordHandler,
  postApiAdminUserAdminIdChangePasswordHandler,
  postApiAdminUserAdminResetPasswordHandler,
  getApiAdminUserAdminHandler,
  postApiAdminUserAdminHandler,
  getApiAdminUserAdminSearchHandler,
  getApiAdminUserAdminAccessHandler,
  getApiAdminUserAdminAdminCountHandler,
  getApiAdminUserAdminIdHandler,
  putApiAdminUserAdminIdHandler,
  deleteApiAdminUserAdminIdHandler,
  deleteApiAdminUserAdminScimUsersHandler,
  postApiAdminFeedbackHandler,
  putApiAdminFeedbackIdHandler,
  getApiAdminProjectsProjectIdOverviewHandler,
  getApiAdminProjectsProjectIdDoraHandler,
  getApiAdminProjectsProjectIdApplicationsHandler,
  getApiAdminProjectsProjectIdFlagCreatorsHandler,
  getApiAdminProjectsProjectIdSdksOutdatedHandler,
  getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentHandler,
  postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentOffHandler,
  postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentOnHandler,
  postApiAdminProjectsProjectIdBulkFeaturesEnvironmentsEnvironmentOnHandler,
  postApiAdminProjectsProjectIdBulkFeaturesEnvironmentsEnvironmentOffHandler,
  getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesHandler,
  postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesHandler,
  getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdHandler,
  putApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdHandler,
  deleteApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdHandler,
  patchApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdHandler,
  postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesSetSortOrderHandler,
  getApiAdminProjectsProjectIdFeaturesHandler,
  postApiAdminProjectsProjectIdFeaturesHandler,
  postApiAdminProjectsProjectIdFeaturesFeatureNameCloneHandler,
  getApiAdminProjectsProjectIdFeaturesFeatureNameHandler,
  putApiAdminProjectsProjectIdFeaturesFeatureNameHandler,
  deleteApiAdminProjectsProjectIdFeaturesFeatureNameHandler,
  patchApiAdminProjectsProjectIdFeaturesFeatureNameHandler,
  postApiAdminProjectsProjectIdStaleHandler,
  putApiAdminProjectsProjectIdTagsHandler,
  postApiAdminProjectsProjectIdFeaturesChildDependenciesHandler,
  deleteApiAdminProjectsProjectIdFeaturesChildDependenciesHandler,
  deleteApiAdminProjectsProjectIdFeaturesChildDependenciesParentHandler,
  getApiAdminProjectsProjectIdFeaturesChildParentsHandler,
  getApiAdminProjectsProjectIdFeaturesParentParentVariantsHandler,
  getApiAdminProjectsProjectIdDependenciesHandler,
  postApiAdminProjectsProjectIdEnvironmentsHandler,
  deleteApiAdminProjectsProjectIdEnvironmentsEnvironmentHandler,
  postApiAdminProjectsProjectIdEnvironmentsEnvironmentDefaultStrategyHandler,
  getApiAdminProjectsProjectIdHealthReportHandler,
  getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariantsHandler,
  putApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariantsHandler,
  patchApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariantsHandler,
  putApiAdminProjectsProjectIdFeaturesFeatureNameVariantsBatchHandler,
  getApiAdminProjectsProjectIdApiTokensHandler,
  postApiAdminProjectsProjectIdApiTokensHandler,
  deleteApiAdminProjectsProjectIdApiTokensTokenHandler,
  postApiAdminProjectsProjectIdDeleteHandler,
  postApiAdminProjectsProjectIdReviveHandler,
  postApiAdminProjectsProjectIdArchiveValidateHandler,
  postApiAdminProjectsProjectIdArchiveHandler,
  getApiAdminProjectsProjectIdInsightsHandler,
  getApiAdminProjectsProjectIdStatusHandler,
  getApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleHandler,
  postApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleCompleteHandler,
  postApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleUncompleteHandler,
  postApiAdminProjectsProjectIdFeaturesFeatureNameLinkHandler,
  putApiAdminProjectsProjectIdFeaturesFeatureNameLinkLinkIdHandler,
  deleteApiAdminProjectsProjectIdFeaturesFeatureNameLinkLinkIdHandler,
  getApiAdminProjectsProjectIdContextHandler,
  postApiAdminProjectsProjectIdContextHandler,
  getApiAdminProjectsProjectIdContextContextFieldHandler,
  putApiAdminProjectsProjectIdContextContextFieldHandler,
  deleteApiAdminProjectsProjectIdContextContextFieldHandler,
  getApiAdminProjectsProjectIdContextContextFieldStrategiesHandler,
  postApiAdminProjectsProjectIdContextContextFieldLegalValuesHandler,
  deleteApiAdminProjectsProjectIdContextContextFieldLegalValuesLegalValueHandler,
  postApiAdminProjectsProjectIdContextValidateHandler,
  getApiAdminProjectsProjectIdAddonsHandler,
  postApiAdminProjectsProjectIdAddonsHandler,
  putApiAdminProjectsProjectIdAddonsIdHandler,
  getApiAdminLifecycleCountHandler,
  getApiAdminPersonalDashboardHandler,
  getApiAdminPersonalDashboardProjectIdHandler,
  getApiAdminEnvironmentsHandler,
  getApiAdminEnvironmentsNameHandler,
  getApiAdminEnvironmentsProjectProjectIdHandler,
  putApiAdminEnvironmentsSortOrderHandler,
  postApiAdminEnvironmentsNameOnHandler,
  postApiAdminEnvironmentsNameOffHandler,
  postApiAdminSplashIdHandler,
  postApiAdminConstraintsValidateHandler,
  getApiAdminInviteLinkTokensHandler,
  postApiAdminInviteLinkTokensHandler,
  getApiAdminInviteLinkTokensTokenHandler,
  putApiAdminInviteLinkTokensTokenHandler,
  getApiAdminInstanceAdminStatisticsCsvHandler,
  getApiAdminInstanceAdminStatisticsHandler,
  postApiAdminProjectsProjectIdFeaturesFeatureNameFavoritesHandler,
  deleteApiAdminProjectsProjectIdFeaturesFeatureNameFavoritesHandler,
  postApiAdminProjectsProjectIdFavoritesHandler,
  deleteApiAdminProjectsProjectIdFavoritesHandler,
  postApiAdminSegmentsValidateHandler,
  getApiAdminSegmentsStrategiesStrategyIdHandler,
  postApiAdminSegmentsStrategiesHandler,
  getApiAdminSegmentsIdStrategiesHandler,
  getApiAdminSegmentsIdHandler,
  putApiAdminSegmentsIdHandler,
  deleteApiAdminSegmentsIdHandler,
  getApiAdminSegmentsHandler,
  postApiAdminSegmentsHandler,
  getApiAdminMaintenanceHandler,
  postApiAdminMaintenanceHandler,
  getApiAdminTelemetrySettingsHandler,
  getApiAdminSearchFeaturesHandler,
  getApiAdminSearchEventsHandler,
  getApiAdminFlagCreatorsHandler,
  postApiAdminRecordUiErrorHandler,
  getApiClientFeaturesFeatureNameHandler,
  getApiClientFeaturesHandler,
  postApiClientMetricsHandler,
  postApiClientMetricsBulkHandler,
  postApiClientRegisterHandler,
  getApiFrontendHandler,
  postApiFrontendHandler,
  postApiFrontendClientMetricsHandler,
  postApiFrontendClientRegisterHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/admin/projects',
    getApiAdminProjectsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/projects',
    postApiAdminProjectsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/projects/validate',
    postApiAdminProjectsValidateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/admin/projects/:projectId',
    putApiAdminProjectsProjectIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/admin/projects/:projectId',
    deleteApiAdminProjectsProjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/admin/projects/:projectId/settings',
    putApiAdminProjectsProjectIdSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/projects/archive/:projectId',
    postApiAdminProjectsArchiveProjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/projects/revive/:projectId',
    postApiAdminProjectsReviveProjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/projects/:projectId/access',
    getApiAdminProjectsProjectIdAccessHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/admin/projects/:projectId/access',
    putApiAdminProjectsProjectIdAccessHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/projects/:projectId/access',
    postApiAdminProjectsProjectIdAccessHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/projects/roles/:roleId/access',
    getApiAdminProjectsRolesRoleIdAccessHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/admin/projects/:projectId/users/:userId/roles',
    putApiAdminProjectsProjectIdUsersUserIdRolesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/admin/projects/:projectId/users/:userId/roles',
    deleteApiAdminProjectsProjectIdUsersUserIdRolesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/admin/projects/:projectId/groups/:groupId/roles',
    putApiAdminProjectsProjectIdGroupsGroupIdRolesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/admin/projects/:projectId/groups/:groupId/roles',
    deleteApiAdminProjectsProjectIdGroupsGroupIdRolesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/changeProject',
    postApiAdminProjectsProjectIdFeaturesFeatureNameChangeProjectHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/admin/permissions',
    getApiAdminPermissionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/metrics/rps',
    getApiAdminMetricsRpsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/metrics/traffic',
    getApiAdminMetricsTrafficHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/metrics/connection',
    getApiAdminMetricsConnectionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/metrics/request',
    getApiAdminMetricsRequestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/notifications',
    getApiAdminNotificationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/notifications/read',
    postApiAdminNotificationsReadHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/insights/lifecycle',
    getApiAdminInsightsLifecycleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/insights',
    getApiAdminInsightsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/admin/email-subscription/:subscription',
    putApiAdminEmailSubscriptionSubscriptionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/admin/email-subscription/:subscription',
    deleteApiAdminEmailSubscriptionSubscriptionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/licensed-users',
    getApiAdminLicensedUsersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/client/metrics/edge',
    postApiClientMetricsEdgeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/client/edge-licensing/heartbeat',
    postApiClientEdgeLicensingHeartbeatHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/features/validate',
    postApiAdminFeaturesValidateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/features/:featureName/tags',
    getApiAdminFeaturesFeatureNameTagsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/admin/features/:featureName/tags',
    putApiAdminFeaturesFeatureNameTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/features/:featureName/tags',
    postApiAdminFeaturesFeatureNameTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/admin/features/:featureName/tags/:type/:value',
    deleteApiAdminFeaturesFeatureNameTagsTypeValueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/feature-types',
    getApiAdminFeatureTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/admin/feature-types/:id/lifetime',
    putApiAdminFeatureTypesIdLifetimeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/admin/archive/:featureName',
    deleteApiAdminArchiveFeatureNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/archive/revive/:featureName',
    postApiAdminArchiveReviveFeatureNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/strategies',
    getApiAdminStrategiesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/strategies',
    postApiAdminStrategiesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/strategies/:name',
    getApiAdminStrategiesNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/admin/strategies/:name',
    putApiAdminStrategiesNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/admin/strategies/:name',
    deleteApiAdminStrategiesNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/strategies/:strategyName/deprecate',
    postApiAdminStrategiesStrategyNameDeprecateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/strategies/:strategyName/reactivate',
    postApiAdminStrategiesStrategyNameReactivateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/events',
    getApiAdminEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/events/:featureName',
    getApiAdminEventsFeatureNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/event-creators',
    getApiAdminEventCreatorsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/playground',
    postApiAdminPlaygroundHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/playground/advanced',
    postApiAdminPlaygroundAdvancedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/playground/features/:featureName',
    postApiAdminPlaygroundFeaturesFeatureNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/metrics/unknown-flags',
    getApiAdminMetricsUnknownFlagsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/metrics/applications/:appName',
    getApiAdminMetricsApplicationsAppNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/metrics/applications/:appName',
    postApiAdminMetricsApplicationsAppNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/admin/metrics/applications/:appName',
    deleteApiAdminMetricsApplicationsAppNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/metrics/applications',
    getApiAdminMetricsApplicationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/metrics/applications/:appName/overview',
    getApiAdminMetricsApplicationsAppNameOverviewHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/metrics/instances/:appName/environment/:environment',
    getApiAdminMetricsInstancesAppNameEnvironmentEnvironmentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/metrics/sdks/outdated',
    getApiAdminMetricsSdksOutdatedHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/client-metrics/features/:name/raw',
    getApiAdminClientMetricsFeaturesNameRawHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/client-metrics/features/:name',
    getApiAdminClientMetricsFeaturesNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/user',
    getApiAdminUserHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/user/profile',
    getApiAdminUserProfileHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/user/change-password',
    postApiAdminUserChangePasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/user/roles',
    getApiAdminUserRolesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/user/tokens',
    getApiAdminUserTokensHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/user/tokens',
    postApiAdminUserTokensHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/admin/user/tokens/:id',
    deleteApiAdminUserTokensIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/ui-config',
    getApiAdminUiConfigHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/ui-config/cors',
    postApiAdminUiConfigCorsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/context',
    getApiAdminContextHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/context',
    postApiAdminContextHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/context/:contextField',
    getApiAdminContextContextFieldHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/admin/context/:contextField',
    putApiAdminContextContextFieldHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/admin/context/:contextField',
    deleteApiAdminContextContextFieldHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/context/:contextField/strategies',
    getApiAdminContextContextFieldStrategiesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/context/:contextField/legal-values',
    postApiAdminContextContextFieldLegalValuesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/admin/context/:contextField/legal-values/:legalValue',
    deleteApiAdminContextContextFieldLegalValuesLegalValueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/context/validate',
    postApiAdminContextValidateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/features-batch/export',
    postApiAdminFeaturesBatchExportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/features-batch/validate',
    postApiAdminFeaturesBatchValidateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/features-batch/import',
    postApiAdminFeaturesBatchImportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/tags',
    getApiAdminTagsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/tags',
    postApiAdminTagsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/tags/:type',
    getApiAdminTagsTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/tags/:type/:value',
    getApiAdminTagsTypeValueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/admin/tags/:type/:value',
    deleteApiAdminTagsTypeValueHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/tags/:type/:value/rename',
    postApiAdminTagsTypeValueRenameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/tag-types',
    getApiAdminTagTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/tag-types',
    postApiAdminTagTypesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/tag-types/validate',
    postApiAdminTagTypesValidateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/tag-types/:name',
    getApiAdminTagTypesNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/admin/tag-types/:name',
    putApiAdminTagTypesNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/admin/tag-types/:name',
    deleteApiAdminTagTypesNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/tag-types/:name/values',
    getApiAdminTagTypesNameValuesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/addons',
    getApiAdminAddonsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/addons',
    postApiAdminAddonsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/addons/:id',
    getApiAdminAddonsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/admin/addons/:id',
    putApiAdminAddonsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/admin/addons/:id',
    deleteApiAdminAddonsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/addons/:id/events',
    getApiAdminAddonsIdEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/api-tokens',
    getApiAdminApiTokensHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/api-tokens',
    postApiAdminApiTokensHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/api-tokens/:name',
    getApiAdminApiTokensNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/admin/api-tokens/:token',
    putApiAdminApiTokensTokenHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/admin/api-tokens/:token',
    deleteApiAdminApiTokensTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/user-admin/inactive',
    getApiAdminUserAdminInactiveHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/user-admin/inactive/delete',
    postApiAdminUserAdminInactiveDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/admin/user-admin/inactive/delete',
    deleteApiAdminUserAdminInactiveDeleteHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/user-admin/validate-password',
    postApiAdminUserAdminValidatePasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/user-admin/:id/change-password',
    postApiAdminUserAdminIdChangePasswordHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/user-admin/reset-password',
    postApiAdminUserAdminResetPasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/user-admin',
    getApiAdminUserAdminHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/user-admin',
    postApiAdminUserAdminHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/user-admin/search',
    getApiAdminUserAdminSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/user-admin/access',
    getApiAdminUserAdminAccessHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/user-admin/admin-count',
    getApiAdminUserAdminAdminCountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/user-admin/:id',
    getApiAdminUserAdminIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/admin/user-admin/:id',
    putApiAdminUserAdminIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/admin/user-admin/:id',
    deleteApiAdminUserAdminIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/admin/user-admin/scim-users',
    deleteApiAdminUserAdminScimUsersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/feedback',
    postApiAdminFeedbackHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/admin/feedback/:id',
    putApiAdminFeedbackIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/projects/:projectId/overview',
    getApiAdminProjectsProjectIdOverviewHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/projects/:projectId/dora',
    getApiAdminProjectsProjectIdDoraHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/projects/:projectId/applications',
    getApiAdminProjectsProjectIdApplicationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/projects/:projectId/flag-creators',
    getApiAdminProjectsProjectIdFlagCreatorsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/projects/:projectId/sdks/outdated',
    getApiAdminProjectsProjectIdSdksOutdatedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment',
    getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/off',
    postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentOffHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/on',
    postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentOnHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/admin/projects/:projectId/bulk_features/environments/:environment/on',
    postApiAdminProjectsProjectIdBulkFeaturesEnvironmentsEnvironmentOnHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/admin/projects/:projectId/bulk_features/environments/:environment/off',
    postApiAdminProjectsProjectIdBulkFeaturesEnvironmentsEnvironmentOffHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies',
    getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies',
    postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/:strategyId',
    getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/:strategyId',
    putApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/:strategyId',
    deleteApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/:strategyId',
    patchApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesStrategyIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/strategies/set-sort-order',
    postApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentStrategiesSetSortOrderHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/admin/projects/:projectId/features',
    getApiAdminProjectsProjectIdFeaturesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/projects/:projectId/features',
    postApiAdminProjectsProjectIdFeaturesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/clone',
    postApiAdminProjectsProjectIdFeaturesFeatureNameCloneHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName',
    getApiAdminProjectsProjectIdFeaturesFeatureNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName',
    putApiAdminProjectsProjectIdFeaturesFeatureNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/admin/projects/:projectId/features/:featureName',
    deleteApiAdminProjectsProjectIdFeaturesFeatureNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/admin/projects/:projectId/features/:featureName',
    patchApiAdminProjectsProjectIdFeaturesFeatureNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/projects/:projectId/stale',
    postApiAdminProjectsProjectIdStaleHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/admin/projects/:projectId/tags',
    putApiAdminProjectsProjectIdTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/projects/:projectId/features/:child/dependencies',
    postApiAdminProjectsProjectIdFeaturesChildDependenciesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/admin/projects/:projectId/features/:child/dependencies',
    deleteApiAdminProjectsProjectIdFeaturesChildDependenciesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/admin/projects/:projectId/features/:child/dependencies/:parent',
    deleteApiAdminProjectsProjectIdFeaturesChildDependenciesParentHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/admin/projects/:projectId/features/:child/parents',
    getApiAdminProjectsProjectIdFeaturesChildParentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/projects/:projectId/features/:parent/parent-variants',
    getApiAdminProjectsProjectIdFeaturesParentParentVariantsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/projects/:projectId/dependencies',
    getApiAdminProjectsProjectIdDependenciesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/projects/:projectId/environments',
    postApiAdminProjectsProjectIdEnvironmentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/admin/projects/:projectId/environments/:environment',
    deleteApiAdminProjectsProjectIdEnvironmentsEnvironmentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/projects/:projectId/environments/:environment/default-strategy',
    postApiAdminProjectsProjectIdEnvironmentsEnvironmentDefaultStrategyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/admin/projects/:projectId/health-report',
    getApiAdminProjectsProjectIdHealthReportHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/variants',
    getApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariantsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/variants',
    putApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariantsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/admin/projects/:projectId/features/:featureName/environments/:environment/variants',
    patchApiAdminProjectsProjectIdFeaturesFeatureNameEnvironmentsEnvironmentVariantsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName/variants-batch',
    putApiAdminProjectsProjectIdFeaturesFeatureNameVariantsBatchHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/admin/projects/:projectId/api-tokens',
    getApiAdminProjectsProjectIdApiTokensHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/projects/:projectId/api-tokens',
    postApiAdminProjectsProjectIdApiTokensHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/admin/projects/:projectId/api-tokens/:token',
    deleteApiAdminProjectsProjectIdApiTokensTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/projects/:projectId/delete',
    postApiAdminProjectsProjectIdDeleteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/projects/:projectId/revive',
    postApiAdminProjectsProjectIdReviveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/projects/:projectId/archive/validate',
    postApiAdminProjectsProjectIdArchiveValidateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/projects/:projectId/archive',
    postApiAdminProjectsProjectIdArchiveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/projects/:projectId/insights',
    getApiAdminProjectsProjectIdInsightsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/projects/:projectId/status',
    getApiAdminProjectsProjectIdStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/projects/:projectId/features/:featureName/lifecycle',
    getApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/lifecycle/complete',
    postApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleCompleteHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/lifecycle/uncomplete',
    postApiAdminProjectsProjectIdFeaturesFeatureNameLifecycleUncompleteHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/link',
    postApiAdminProjectsProjectIdFeaturesFeatureNameLinkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/admin/projects/:projectId/features/:featureName/link/:linkId',
    putApiAdminProjectsProjectIdFeaturesFeatureNameLinkLinkIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/admin/projects/:projectId/features/:featureName/link/:linkId',
    deleteApiAdminProjectsProjectIdFeaturesFeatureNameLinkLinkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/projects/:projectId/context',
    getApiAdminProjectsProjectIdContextHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/projects/:projectId/context',
    postApiAdminProjectsProjectIdContextHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/projects/:projectId/context/:contextField',
    getApiAdminProjectsProjectIdContextContextFieldHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/admin/projects/:projectId/context/:contextField',
    putApiAdminProjectsProjectIdContextContextFieldHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/admin/projects/:projectId/context/:contextField',
    deleteApiAdminProjectsProjectIdContextContextFieldHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/projects/:projectId/context/:contextField/strategies',
    getApiAdminProjectsProjectIdContextContextFieldStrategiesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/projects/:projectId/context/:contextField/legal-values',
    postApiAdminProjectsProjectIdContextContextFieldLegalValuesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/admin/projects/:projectId/context/:contextField/legal-values/:legalValue',
    deleteApiAdminProjectsProjectIdContextContextFieldLegalValuesLegalValueHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/admin/projects/:projectId/context/validate',
    postApiAdminProjectsProjectIdContextValidateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/projects/:projectId/addons',
    getApiAdminProjectsProjectIdAddonsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/projects/:projectId/addons',
    postApiAdminProjectsProjectIdAddonsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/admin/projects/:projectId/addons/:id',
    putApiAdminProjectsProjectIdAddonsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/lifecycle/count',
    getApiAdminLifecycleCountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/personal-dashboard',
    getApiAdminPersonalDashboardHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/personal-dashboard/:projectId',
    getApiAdminPersonalDashboardProjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/environments',
    getApiAdminEnvironmentsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/environments/:name',
    getApiAdminEnvironmentsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/environments/project/:projectId',
    getApiAdminEnvironmentsProjectProjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/admin/environments/sort-order',
    putApiAdminEnvironmentsSortOrderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/environments/:name/on',
    postApiAdminEnvironmentsNameOnHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/environments/:name/off',
    postApiAdminEnvironmentsNameOffHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/splash/:id',
    postApiAdminSplashIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/constraints/validate',
    postApiAdminConstraintsValidateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/invite-link/tokens',
    getApiAdminInviteLinkTokensHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/invite-link/tokens',
    postApiAdminInviteLinkTokensHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/invite-link/tokens/:token',
    getApiAdminInviteLinkTokensTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/admin/invite-link/tokens/:token',
    putApiAdminInviteLinkTokensTokenHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/instance-admin/statistics/csv',
    getApiAdminInstanceAdminStatisticsCsvHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/instance-admin/statistics',
    getApiAdminInstanceAdminStatisticsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/projects/:projectId/features/:featureName/favorites',
    postApiAdminProjectsProjectIdFeaturesFeatureNameFavoritesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/admin/projects/:projectId/features/:featureName/favorites',
    deleteApiAdminProjectsProjectIdFeaturesFeatureNameFavoritesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/projects/:projectId/favorites',
    postApiAdminProjectsProjectIdFavoritesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/admin/projects/:projectId/favorites',
    deleteApiAdminProjectsProjectIdFavoritesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/segments/validate',
    postApiAdminSegmentsValidateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/segments/strategies/:strategyId',
    getApiAdminSegmentsStrategiesStrategyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/segments/strategies',
    postApiAdminSegmentsStrategiesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/segments/:id/strategies',
    getApiAdminSegmentsIdStrategiesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/segments/:id',
    getApiAdminSegmentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/admin/segments/:id',
    putApiAdminSegmentsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/admin/segments/:id',
    deleteApiAdminSegmentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/segments',
    getApiAdminSegmentsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/segments',
    postApiAdminSegmentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/maintenance',
    getApiAdminMaintenanceHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/maintenance',
    postApiAdminMaintenanceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/telemetry/settings',
    getApiAdminTelemetrySettingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/search/features',
    getApiAdminSearchFeaturesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/search/events',
    getApiAdminSearchEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/admin/flag-creators',
    getApiAdminFlagCreatorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/admin/record-ui-error',
    postApiAdminRecordUiErrorHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/client/features/:featureName',
    getApiClientFeaturesFeatureNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/client/features',
    getApiClientFeaturesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/client/metrics',
    postApiClientMetricsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/client/metrics/bulk',
    postApiClientMetricsBulkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/client/register',
    postApiClientRegisterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/frontend',
    getApiFrontendHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/frontend',
    postApiFrontendHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/frontend/client/metrics',
    postApiFrontendClientMetricsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/frontend/client/register',
    postApiFrontendClientRegisterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
