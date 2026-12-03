import { Hono } from 'hono'
import {
  getV1WhoamiHandler,
  getV1OrganizationsHandler,
  getV1OrganizationsOrganizationIdHandler,
  patchV1OrganizationsOrganizationIdHandler,
  getV1OrganizationsOrganizationIdPrometheusHandler,
  getV1OrganizationsOrganizationIdPrometheusDiscoveryHandler,
  getV1OrganizationsOrganizationIdRolesHandler,
  postV1OrganizationsOrganizationIdRolesHandler,
  getV1OrganizationsOrganizationIdRolesRoleIdHandler,
  deleteV1OrganizationsOrganizationIdRolesRoleIdHandler,
  patchV1OrganizationsOrganizationIdRolesRoleIdHandler,
  getV1OrganizationsOrganizationIdQuotasHandler,
  getV1OrganizationsOrganizationIdQuotasQuotaCodeHandler,
  getV1OrganizationsOrganizationIdServiceProfilesHandler,
  getV1OrganizationsOrganizationIdPreviewsHandler,
  patchV1OrganizationsOrganizationIdPreviewsPreviewIdHandler,
  getV1OrganizationsOrganizationIdServicesHandler,
  postV1OrganizationsOrganizationIdServicesHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdHandler,
  deleteV1OrganizationsOrganizationIdServicesServiceIdHandler,
  patchV1OrganizationsOrganizationIdServicesServiceIdHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointConfigHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointHandler,
  postV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointHandler,
  deleteV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointHandler,
  patchV1OrganizationsOrganizationIdServicesServiceIdStateHandler,
  patchV1OrganizationsOrganizationIdServicesServiceIdScalingHandler,
  patchV1OrganizationsOrganizationIdServicesServiceIdReplicaScalingHandler,
  patchV1OrganizationsOrganizationIdServicesServiceIdPasswordHandler,
  postV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdPrometheusHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleHandler,
  postV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleHandler,
  deleteV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowHandler,
  putV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowHandler,
  deleteV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersHandler,
  postV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameHandler,
  putV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameHandler,
  deleteV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsHandler,
  patchV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSchemaHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingNameHandler,
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingNameHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdBackupsHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdBackupsBackupIdHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsSnapshotIdHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdBackupConfigurationHandler,
  patchV1OrganizationsOrganizationIdServicesServiceIdBackupConfigurationHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfigurationHandler,
  patchV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfigurationHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRoutingHandler,
  patchV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRoutingHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdBackupBucketHandler,
  postV1OrganizationsOrganizationIdServicesServiceIdBackupBucketHandler,
  deleteV1OrganizationsOrganizationIdServicesServiceIdBackupBucketHandler,
  patchV1OrganizationsOrganizationIdServicesServiceIdBackupBucketHandler,
  getV1OrganizationsOrganizationIdKeysHandler,
  postV1OrganizationsOrganizationIdKeysHandler,
  getV1OrganizationsOrganizationIdKeysKeyIdHandler,
  deleteV1OrganizationsOrganizationIdKeysKeyIdHandler,
  patchV1OrganizationsOrganizationIdKeysKeyIdHandler,
  getV1OrganizationsOrganizationIdMembersHandler,
  getV1OrganizationsOrganizationIdMembersUserIdHandler,
  deleteV1OrganizationsOrganizationIdMembersUserIdHandler,
  patchV1OrganizationsOrganizationIdMembersUserIdHandler,
  getV1OrganizationsOrganizationIdInvitationsHandler,
  postV1OrganizationsOrganizationIdInvitationsHandler,
  getV1OrganizationsOrganizationIdInvitationsInvitationIdHandler,
  deleteV1OrganizationsOrganizationIdInvitationsInvitationIdHandler,
  getV1OrganizationsOrganizationIdActivitiesHandler,
  getV1OrganizationsOrganizationIdActivitiesActivityIdHandler,
  getV1OrganizationsOrganizationIdNotificationsHandler,
  getV1OrganizationsOrganizationIdNotificationTypesHandler,
  getV1OrganizationsOrganizationIdMembersUserIdNotificationSettingsHandler,
  patchV1OrganizationsOrganizationIdMembersUserIdNotificationSettingsHandler,
  getV1OrganizationsOrganizationIdUsageCostHandler,
  getV1OrganizationsOrganizationIdInferenceUsageCostHandler,
  getV1OrganizationsOrganizationIdActiveBalancesHandler,
  getV1OrganizationsOrganizationIdCreditBalancesHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipesHandler,
  postV1OrganizationsOrganizationIdServicesServiceIdClickpipesHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipesContextHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdHandler,
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdHandler,
  patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettingsHandler,
  putV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettingsHandler,
  postV1OrganizationsOrganizationIdServicesServiceIdClickpipesSchemaDiscoveryHandler,
  patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdScalingHandler,
  patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdStateHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScalingHandler,
  patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScalingHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsHandler,
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdHandler,
  putV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdHandler,
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdHandler,
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsValidateHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsHandler,
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesHandler,
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdHandler,
  putV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdHandler,
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdHandler,
  putV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdHandler,
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdHandler,
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilencedHandler,
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilencedHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksHandler,
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksHandler,
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksValidateHandler,
  putV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookIdHandler,
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookIdHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesHandler,
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdHandler,
  putV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdHandler,
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesHandler,
  postV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdHandler,
  putV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdHandler,
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdHandler,
  getV1OrganizationsOrganizationIdPostgresHandler,
  postV1OrganizationsOrganizationIdPostgresHandler,
  getV1OrganizationsOrganizationIdPostgresPrometheusHandler,
  getV1OrganizationsOrganizationIdPostgresPostgresIdHandler,
  deleteV1OrganizationsOrganizationIdPostgresPostgresIdHandler,
  patchV1OrganizationsOrganizationIdPostgresPostgresIdHandler,
  getV1OrganizationsOrganizationIdPostgresPostgresIdCaCertificatesHandler,
  postV1OrganizationsOrganizationIdPostgresPostgresIdRestoredServiceHandler,
  patchV1OrganizationsOrganizationIdPostgresPostgresIdPasswordHandler,
  patchV1OrganizationsOrganizationIdPostgresPostgresIdStateHandler,
  postV1OrganizationsOrganizationIdPostgresPostgresIdReadReplicaHandler,
  getV1OrganizationsOrganizationIdPostgresPostgresIdConfigHandler,
  postV1OrganizationsOrganizationIdPostgresPostgresIdConfigHandler,
  patchV1OrganizationsOrganizationIdPostgresPostgresIdConfigHandler,
  getV1OrganizationsOrganizationIdPostgresPostgresIdPrometheusHandler,
  getV1OrganizationsOrganizationIdPostgresPostgresIdMetricsHandler,
  getV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointHandler,
  postV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointHandler,
  deleteV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointHandler,
  patchV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointHandler,
  getV1OrganizationsOrganizationIdPostgresPostgresIdBackupsHandler,
  getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsHandler,
  getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryIdHandler,
  getV1OrganizationsOrganizationIdPostgresPostgresIdBlockingQueriesHandler,
  getV1OrganizationsOrganizationIdPostgresPostgresIdLogsHandler,
  getV1OrganizationsOrganizationIdPrivateEndpointConfigHandler,
  postV1OrganizationsOrganizationIdByocInfrastructureHandler,
  postV1OrganizationsOrganizationIdByocInfrastructureValidateHandler,
  postV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdEnrollmentTokenHandler,
  getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdHandler,
  deleteV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdHandler,
  patchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdHandler,
  getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdProgressHandler,
  getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdTagsHandler,
  getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdPrivateEndpointConfigHandler,
  getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccessHandler,
  patchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccessHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsHandler,
  postV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdHandler,
  deleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdHandler,
  patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsHandler,
  postV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdHandler,
  putV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdHandler,
  deleteV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesHandler,
  postV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesHandler,
  getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdHandler,
  putV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdHandler,
  deleteV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdHandler,
  postV1OrganizationsOrganizationIdUdfUploadsUrlHandler,
  getV1OrganizationsOrganizationIdUdfsHandler,
  postV1OrganizationsOrganizationIdUdfsHandler,
  getV1OrganizationsOrganizationIdUdfsFunctionNameHandler,
  deleteV1OrganizationsOrganizationIdUdfsFunctionNameHandler,
  getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsHandler,
  getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdHandler,
  putV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdHandler,
  deleteV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdHandler,
  getV1OrganizationsOrganizationIdUdfsFunctionNameVersionsHandler,
  postV1OrganizationsOrganizationIdUdfsFunctionNameVersionsHandler,
  deleteV1OrganizationsOrganizationIdUdfsFunctionNameVersionsVersionHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/whoami',
    getV1WhoamiHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations',
    getV1OrganizationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:organizationId',
    getV1OrganizationsOrganizationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/organizations/:organizationId',
    patchV1OrganizationsOrganizationIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:organizationId/prometheus',
    getV1OrganizationsOrganizationIdPrometheusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:organizationId/prometheus/discovery',
    getV1OrganizationsOrganizationIdPrometheusDiscoveryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:organizationId/roles',
    getV1OrganizationsOrganizationIdRolesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/organizations/:organizationId/roles',
    postV1OrganizationsOrganizationIdRolesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:organizationId/roles/:roleId',
    getV1OrganizationsOrganizationIdRolesRoleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/organizations/:organizationId/roles/:roleId',
    deleteV1OrganizationsOrganizationIdRolesRoleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/organizations/:organizationId/roles/:roleId',
    patchV1OrganizationsOrganizationIdRolesRoleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:organizationId/quotas',
    getV1OrganizationsOrganizationIdQuotasHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:organizationId/quotas/:quotaCode',
    getV1OrganizationsOrganizationIdQuotasQuotaCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:organizationId/serviceProfiles',
    getV1OrganizationsOrganizationIdServiceProfilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:organizationId/previews',
    getV1OrganizationsOrganizationIdPreviewsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/organizations/:organizationId/previews/:previewId',
    patchV1OrganizationsOrganizationIdPreviewsPreviewIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:organizationId/services',
    getV1OrganizationsOrganizationIdServicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/organizations/:organizationId/services',
    postV1OrganizationsOrganizationIdServicesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId',
    getV1OrganizationsOrganizationIdServicesServiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId',
    deleteV1OrganizationsOrganizationIdServicesServiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId',
    patchV1OrganizationsOrganizationIdServicesServiceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/privateEndpointConfig',
    getV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointConfigHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/serviceQueryEndpoint',
    getV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/serviceQueryEndpoint',
    postV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/serviceQueryEndpoint',
    deleteV1OrganizationsOrganizationIdServicesServiceIdServiceQueryEndpointHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/state',
    patchV1OrganizationsOrganizationIdServicesServiceIdStateHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/scaling',
    patchV1OrganizationsOrganizationIdServicesServiceIdScalingHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/replicaScaling',
    patchV1OrganizationsOrganizationIdServicesServiceIdReplicaScalingHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/password',
    patchV1OrganizationsOrganizationIdServicesServiceIdPasswordHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/privateEndpoint',
    postV1OrganizationsOrganizationIdServicesServiceIdPrivateEndpointHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/prometheus',
    getV1OrganizationsOrganizationIdServicesServiceIdPrometheusHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/scalingSchedule',
    getV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/scalingSchedule',
    postV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/scalingSchedule',
    deleteV1OrganizationsOrganizationIdServicesServiceIdScalingScheduleHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/upgradeWindow',
    getV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/upgradeWindow',
    putV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/upgradeWindow',
    deleteV1OrganizationsOrganizationIdServicesServiceIdUpgradeWindowHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/jwtProviders',
    getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/jwtProviders',
    postV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/jwtProviders/:jwtProviderName',
    getV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/jwtProviders/:jwtProviderName',
    putV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/jwtProviders/:jwtProviderName',
    deleteV1OrganizationsOrganizationIdServicesServiceIdJwtProvidersJwtProviderNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickhouseSettings',
    getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/clickhouseSettings',
    patchV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickhouseSettings/schema',
    getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSchemaHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickhouseSettings/:settingName',
    getV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickhouseSettings/:settingName',
    deleteV1OrganizationsOrganizationIdServicesServiceIdClickhouseSettingsSettingNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/backups',
    getV1OrganizationsOrganizationIdServicesServiceIdBackupsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/backups/:backupId',
    getV1OrganizationsOrganizationIdServicesServiceIdBackupsBackupIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/snapshots',
    getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/snapshots/:snapshotId',
    getV1OrganizationsOrganizationIdServicesServiceIdSnapshotsSnapshotIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/backupConfiguration',
    getV1OrganizationsOrganizationIdServicesServiceIdBackupConfigurationHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/backupConfiguration',
    patchV1OrganizationsOrganizationIdServicesServiceIdBackupConfigurationHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/snapshotConfiguration',
    getV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfigurationHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/snapshotConfiguration',
    patchV1OrganizationsOrganizationIdServicesServiceIdSnapshotConfigurationHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/replicaAwareRouting',
    getV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRoutingHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/replicaAwareRouting',
    patchV1OrganizationsOrganizationIdServicesServiceIdReplicaAwareRoutingHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/backupBucket',
    getV1OrganizationsOrganizationIdServicesServiceIdBackupBucketHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/backupBucket',
    postV1OrganizationsOrganizationIdServicesServiceIdBackupBucketHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/backupBucket',
    deleteV1OrganizationsOrganizationIdServicesServiceIdBackupBucketHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/backupBucket',
    patchV1OrganizationsOrganizationIdServicesServiceIdBackupBucketHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/keys',
    getV1OrganizationsOrganizationIdKeysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/organizations/:organizationId/keys',
    postV1OrganizationsOrganizationIdKeysHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:organizationId/keys/:keyId',
    getV1OrganizationsOrganizationIdKeysKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/organizations/:organizationId/keys/:keyId',
    deleteV1OrganizationsOrganizationIdKeysKeyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/organizations/:organizationId/keys/:keyId',
    patchV1OrganizationsOrganizationIdKeysKeyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:organizationId/members',
    getV1OrganizationsOrganizationIdMembersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:organizationId/members/:userId',
    getV1OrganizationsOrganizationIdMembersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/organizations/:organizationId/members/:userId',
    deleteV1OrganizationsOrganizationIdMembersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/organizations/:organizationId/members/:userId',
    patchV1OrganizationsOrganizationIdMembersUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:organizationId/invitations',
    getV1OrganizationsOrganizationIdInvitationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/organizations/:organizationId/invitations',
    postV1OrganizationsOrganizationIdInvitationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:organizationId/invitations/:invitationId',
    getV1OrganizationsOrganizationIdInvitationsInvitationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/organizations/:organizationId/invitations/:invitationId',
    deleteV1OrganizationsOrganizationIdInvitationsInvitationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:organizationId/activities',
    getV1OrganizationsOrganizationIdActivitiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:organizationId/activities/:activityId',
    getV1OrganizationsOrganizationIdActivitiesActivityIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:organizationId/notifications',
    getV1OrganizationsOrganizationIdNotificationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:organizationId/notificationTypes',
    getV1OrganizationsOrganizationIdNotificationTypesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:organizationId/members/:userId/notificationSettings',
    getV1OrganizationsOrganizationIdMembersUserIdNotificationSettingsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/organizations/:organizationId/members/:userId/notificationSettings',
    patchV1OrganizationsOrganizationIdMembersUserIdNotificationSettingsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/usageCost',
    getV1OrganizationsOrganizationIdUsageCostHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:organizationId/inferenceUsageCost',
    getV1OrganizationsOrganizationIdInferenceUsageCostHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:organizationId/activeBalances',
    getV1OrganizationsOrganizationIdActiveBalancesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:organizationId/creditBalances',
    getV1OrganizationsOrganizationIdCreditBalancesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes',
    getV1OrganizationsOrganizationIdServicesServiceIdClickpipesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes',
    postV1OrganizationsOrganizationIdServicesServiceIdClickpipesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/context',
    getV1OrganizationsOrganizationIdServicesServiceIdClickpipesContextHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId',
    getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId',
    deleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId',
    patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId/settings',
    getV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettingsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId/settings',
    putV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdSettingsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/schemaDiscovery',
    postV1OrganizationsOrganizationIdServicesServiceIdClickpipesSchemaDiscoveryHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId/scaling',
    patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdScalingHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipes/:clickPipeId/state',
    patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesClickPipeIdStateHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesCdcScaling',
    getV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScalingHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesCdcScaling',
    patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesCdcScalingHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards',
    getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards',
    postV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards/:clickStackDashboardId',
    getV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards/:clickStackDashboardId',
    putV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards/:clickStackDashboardId',
    deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsClickStackDashboardIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/dashboards/validate',
    postV1OrganizationsOrganizationIdServicesServiceIdClickstackDashboardsValidateHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts',
    getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts',
    postV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/sources',
    getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/sources',
    postV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/sources/:clickStackSourceId',
    getV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/sources/:clickStackSourceId',
    putV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/sources/:clickStackSourceId',
    deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSourcesClickStackSourceIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts/:clickStackAlertId',
    getV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts/:clickStackAlertId',
    putV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts/:clickStackAlertId',
    deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts/:clickStackAlertId/silenced',
    postV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilencedHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/alerts/:clickStackAlertId/silenced',
    deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackAlertsClickStackAlertIdSilencedHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/webhooks',
    getV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/webhooks',
    postV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/webhooks/validate',
    postV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksValidateHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/webhooks/:clickStackWebhookId',
    putV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/webhooks/:clickStackWebhookId',
    deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackWebhooksClickStackWebhookIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/roles',
    getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/roles',
    postV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/roles/:clickStackRoleId',
    getV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/roles/:clickStackRoleId',
    putV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/roles/:clickStackRoleId',
    deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackRolesClickStackRoleIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/saved-searches',
    getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/saved-searches',
    postV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/saved-searches/:clickStackSavedSearchId',
    getV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/saved-searches/:clickStackSavedSearchId',
    putV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickstack/saved-searches/:clickStackSavedSearchId',
    deleteV1OrganizationsOrganizationIdServicesServiceIdClickstackSavedSearchesClickStackSavedSearchIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/postgres',
    getV1OrganizationsOrganizationIdPostgresHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/organizations/:organizationId/postgres',
    postV1OrganizationsOrganizationIdPostgresHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:organizationId/postgres/prometheus',
    getV1OrganizationsOrganizationIdPostgresPrometheusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId',
    getV1OrganizationsOrganizationIdPostgresPostgresIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/organizations/:organizationId/postgres/:postgresId',
    deleteV1OrganizationsOrganizationIdPostgresPostgresIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/organizations/:organizationId/postgres/:postgresId',
    patchV1OrganizationsOrganizationIdPostgresPostgresIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/caCertificates',
    getV1OrganizationsOrganizationIdPostgresPostgresIdCaCertificatesHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/organizations/:organizationId/postgres/:postgresId/restoredService',
    postV1OrganizationsOrganizationIdPostgresPostgresIdRestoredServiceHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/organizations/:organizationId/postgres/:postgresId/password',
    patchV1OrganizationsOrganizationIdPostgresPostgresIdPasswordHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/organizations/:organizationId/postgres/:postgresId/state',
    patchV1OrganizationsOrganizationIdPostgresPostgresIdStateHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/organizations/:organizationId/postgres/:postgresId/readReplica',
    postV1OrganizationsOrganizationIdPostgresPostgresIdReadReplicaHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/config',
    getV1OrganizationsOrganizationIdPostgresPostgresIdConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/organizations/:organizationId/postgres/:postgresId/config',
    postV1OrganizationsOrganizationIdPostgresPostgresIdConfigHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/organizations/:organizationId/postgres/:postgresId/config',
    patchV1OrganizationsOrganizationIdPostgresPostgresIdConfigHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/prometheus',
    getV1OrganizationsOrganizationIdPostgresPostgresIdPrometheusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/metrics',
    getV1OrganizationsOrganizationIdPostgresPostgresIdMetricsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/privateEndpoint',
    getV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/organizations/:organizationId/postgres/:postgresId/privateEndpoint',
    postV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/organizations/:organizationId/postgres/:postgresId/privateEndpoint',
    deleteV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/organizations/:organizationId/postgres/:postgresId/privateEndpoint',
    patchV1OrganizationsOrganizationIdPostgresPostgresIdPrivateEndpointHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/backups',
    getV1OrganizationsOrganizationIdPostgresPostgresIdBackupsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/slowQueryPatterns',
    getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/slowQueryPatterns/:queryId',
    getV1OrganizationsOrganizationIdPostgresPostgresIdSlowQueryPatternsQueryIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/blockingQueries',
    getV1OrganizationsOrganizationIdPostgresPostgresIdBlockingQueriesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/postgres/:postgresId/logs',
    getV1OrganizationsOrganizationIdPostgresPostgresIdLogsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/privateEndpointConfig',
    getV1OrganizationsOrganizationIdPrivateEndpointConfigHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/organizations/:organizationId/byocInfrastructure',
    postV1OrganizationsOrganizationIdByocInfrastructureHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/organizations/:organizationId/byocInfrastructure/validate',
    postV1OrganizationsOrganizationIdByocInfrastructureValidateHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/enrollmentToken',
    postV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdEnrollmentTokenHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId',
    getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId',
    deleteV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId',
    patchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/progress',
    getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdProgressHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/tags',
    getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdTagsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/privateEndpointConfig',
    getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdPrivateEndpointConfigHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/customerAuthorizedAccess',
    getV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccessHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/organizations/:organizationId/byocInfrastructure/:byocInfrastructureId/customerAuthorizedAccess',
    patchV1OrganizationsOrganizationIdByocInfrastructureByocInfrastructureIdCustomerAuthorizedAccessHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesReversePrivateEndpoints',
    getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesReversePrivateEndpoints',
    postV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesReversePrivateEndpoints/:reversePrivateEndpointId',
    getV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesReversePrivateEndpoints/:reversePrivateEndpointId',
    deleteV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v1/organizations/:organizationId/services/:serviceId/clickpipesReversePrivateEndpoints/:reversePrivateEndpointId',
    patchV1OrganizationsOrganizationIdServicesServiceIdClickpipesReversePrivateEndpointsReversePrivateEndpointIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/query-api-endpoints',
    getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/query-api-endpoints',
    postV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/query-api-endpoints/:endpointId',
    getV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/query-api-endpoints/:endpointId',
    putV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/query-api-endpoints/:endpointId',
    deleteV1OrganizationsOrganizationIdServicesServiceIdQueryApiEndpointsEndpointIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/saved-queries',
    getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/organizations/:organizationId/services/:serviceId/saved-queries',
    postV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/services/:serviceId/saved-queries/:queryId',
    getV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/organizations/:organizationId/services/:serviceId/saved-queries/:queryId',
    putV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/organizations/:organizationId/services/:serviceId/saved-queries/:queryId',
    deleteV1OrganizationsOrganizationIdServicesServiceIdSavedQueriesQueryIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/organizations/:organizationId/udfUploads/url',
    postV1OrganizationsOrganizationIdUdfUploadsUrlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:organizationId/udfs',
    getV1OrganizationsOrganizationIdUdfsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/organizations/:organizationId/udfs',
    postV1OrganizationsOrganizationIdUdfsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:organizationId/udfs/:functionName',
    getV1OrganizationsOrganizationIdUdfsFunctionNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/organizations/:organizationId/udfs/:functionName',
    deleteV1OrganizationsOrganizationIdUdfsFunctionNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/organizations/:organizationId/udfs/:functionName/attachments',
    getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/udfs/:functionName/attachments/:serviceId',
    getV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/organizations/:organizationId/udfs/:functionName/attachments/:serviceId',
    putV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/organizations/:organizationId/udfs/:functionName/attachments/:serviceId',
    deleteV1OrganizationsOrganizationIdUdfsFunctionNameAttachmentsServiceIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/organizations/:organizationId/udfs/:functionName/versions',
    getV1OrganizationsOrganizationIdUdfsFunctionNameVersionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/organizations/:organizationId/udfs/:functionName/versions',
    postV1OrganizationsOrganizationIdUdfsFunctionNameVersionsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v1/organizations/:organizationId/udfs/:functionName/versions/:version',
    deleteV1OrganizationsOrganizationIdUdfsFunctionNameVersionsVersionHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
