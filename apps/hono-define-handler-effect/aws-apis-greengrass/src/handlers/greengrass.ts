import { Hono } from 'hono'
import {
  getGreengrassGroupsGroupIdRoleHandler,
  putGreengrassGroupsGroupIdRoleHandler,
  deleteGreengrassGroupsGroupIdRoleHandler,
  getGreengrassServiceroleHandler,
  putGreengrassServiceroleHandler,
  deleteGreengrassServiceroleHandler,
  getGreengrassDefinitionConnectorsHandler,
  postGreengrassDefinitionConnectorsHandler,
  getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsHandler,
  postGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsHandler,
  getGreengrassDefinitionCoresHandler,
  postGreengrassDefinitionCoresHandler,
  getGreengrassDefinitionCoresCoreDefinitionIdVersionsHandler,
  postGreengrassDefinitionCoresCoreDefinitionIdVersionsHandler,
  getGreengrassGroupsGroupIdDeploymentsHandler,
  postGreengrassGroupsGroupIdDeploymentsHandler,
  getGreengrassDefinitionDevicesHandler,
  postGreengrassDefinitionDevicesHandler,
  getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsHandler,
  postGreengrassDefinitionDevicesDeviceDefinitionIdVersionsHandler,
  getGreengrassDefinitionFunctionsHandler,
  postGreengrassDefinitionFunctionsHandler,
  getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsHandler,
  postGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsHandler,
  getGreengrassGroupsHandler,
  postGreengrassGroupsHandler,
  getGreengrassGroupsGroupIdCertificateauthoritiesHandler,
  postGreengrassGroupsGroupIdCertificateauthoritiesHandler,
  getGreengrassGroupsGroupIdVersionsHandler,
  postGreengrassGroupsGroupIdVersionsHandler,
  getGreengrassDefinitionLoggersHandler,
  postGreengrassDefinitionLoggersHandler,
  getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsHandler,
  postGreengrassDefinitionLoggersLoggerDefinitionIdVersionsHandler,
  getGreengrassDefinitionResourcesHandler,
  postGreengrassDefinitionResourcesHandler,
  getGreengrassDefinitionResourcesResourceDefinitionIdVersionsHandler,
  postGreengrassDefinitionResourcesResourceDefinitionIdVersionsHandler,
  postGreengrassUpdatesHandler,
  getGreengrassDefinitionSubscriptionsHandler,
  postGreengrassDefinitionSubscriptionsHandler,
  getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsHandler,
  postGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsHandler,
  getGreengrassDefinitionConnectorsConnectorDefinitionIdHandler,
  putGreengrassDefinitionConnectorsConnectorDefinitionIdHandler,
  deleteGreengrassDefinitionConnectorsConnectorDefinitionIdHandler,
  getGreengrassDefinitionCoresCoreDefinitionIdHandler,
  putGreengrassDefinitionCoresCoreDefinitionIdHandler,
  deleteGreengrassDefinitionCoresCoreDefinitionIdHandler,
  getGreengrassDefinitionDevicesDeviceDefinitionIdHandler,
  putGreengrassDefinitionDevicesDeviceDefinitionIdHandler,
  deleteGreengrassDefinitionDevicesDeviceDefinitionIdHandler,
  getGreengrassDefinitionFunctionsFunctionDefinitionIdHandler,
  putGreengrassDefinitionFunctionsFunctionDefinitionIdHandler,
  deleteGreengrassDefinitionFunctionsFunctionDefinitionIdHandler,
  getGreengrassGroupsGroupIdHandler,
  putGreengrassGroupsGroupIdHandler,
  deleteGreengrassGroupsGroupIdHandler,
  getGreengrassDefinitionLoggersLoggerDefinitionIdHandler,
  putGreengrassDefinitionLoggersLoggerDefinitionIdHandler,
  deleteGreengrassDefinitionLoggersLoggerDefinitionIdHandler,
  getGreengrassDefinitionResourcesResourceDefinitionIdHandler,
  putGreengrassDefinitionResourcesResourceDefinitionIdHandler,
  deleteGreengrassDefinitionResourcesResourceDefinitionIdHandler,
  getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdHandler,
  putGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdHandler,
  deleteGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdHandler,
  getGreengrassBulkDeploymentsBulkDeploymentIdStatusHandler,
  getGreengrassThingsThingNameConnectivityInfoHandler,
  putGreengrassThingsThingNameConnectivityInfoHandler,
  getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsConnectorDefinitionVersionIdHandler,
  getGreengrassDefinitionCoresCoreDefinitionIdVersionsCoreDefinitionVersionIdHandler,
  getGreengrassGroupsGroupIdDeploymentsDeploymentIdStatusHandler,
  getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsDeviceDefinitionVersionIdHandler,
  getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsFunctionDefinitionVersionIdHandler,
  getGreengrassGroupsGroupIdCertificateauthoritiesCertificateAuthorityIdHandler,
  getGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiryHandler,
  putGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiryHandler,
  getGreengrassGroupsGroupIdVersionsGroupVersionIdHandler,
  getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsLoggerDefinitionVersionIdHandler,
  getGreengrassDefinitionResourcesResourceDefinitionIdVersionsResourceDefinitionVersionIdHandler,
  getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsSubscriptionDefinitionVersionIdHandler,
  getGreengrassThingsThingNameRuntimeconfigHandler,
  putGreengrassThingsThingNameRuntimeconfigHandler,
  getGreengrassBulkDeploymentsBulkDeploymentIdDetailedReportsHandler,
  getGreengrassBulkDeploymentsHandler,
  postGreengrassBulkDeploymentsHandler,
  postGreengrassGroupsGroupIdDeploymentsResetHandler,
  putGreengrassBulkDeploymentsBulkDeploymentIdStopHandler,
} from '../routes'

export const greengrassHandler = new Hono()
  .get(
    '/greengrass/groups/:GroupId/role',
    getGreengrassGroupsGroupIdRoleHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/greengrass/groups/:GroupId/role',
    putGreengrassGroupsGroupIdRoleHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/greengrass/groups/:GroupId/role',
    deleteGreengrassGroupsGroupIdRoleHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/greengrass/servicerole',
    getGreengrassServiceroleHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/greengrass/servicerole',
    putGreengrassServiceroleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/greengrass/servicerole',
    deleteGreengrassServiceroleHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/greengrass/definition/connectors',
    getGreengrassDefinitionConnectorsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/greengrass/definition/connectors',
    postGreengrassDefinitionConnectorsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/greengrass/definition/connectors/:ConnectorDefinitionId/versions',
    getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/greengrass/definition/connectors/:ConnectorDefinitionId/versions',
    postGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/greengrass/definition/cores',
    getGreengrassDefinitionCoresHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/greengrass/definition/cores',
    postGreengrassDefinitionCoresHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/greengrass/definition/cores/:CoreDefinitionId/versions',
    getGreengrassDefinitionCoresCoreDefinitionIdVersionsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/greengrass/definition/cores/:CoreDefinitionId/versions',
    postGreengrassDefinitionCoresCoreDefinitionIdVersionsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/greengrass/groups/:GroupId/deployments',
    getGreengrassGroupsGroupIdDeploymentsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/greengrass/groups/:GroupId/deployments',
    postGreengrassGroupsGroupIdDeploymentsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/greengrass/definition/devices',
    getGreengrassDefinitionDevicesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/greengrass/definition/devices',
    postGreengrassDefinitionDevicesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/greengrass/definition/devices/:DeviceDefinitionId/versions',
    getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/greengrass/definition/devices/:DeviceDefinitionId/versions',
    postGreengrassDefinitionDevicesDeviceDefinitionIdVersionsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/greengrass/definition/functions',
    getGreengrassDefinitionFunctionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/greengrass/definition/functions',
    postGreengrassDefinitionFunctionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/greengrass/definition/functions/:FunctionDefinitionId/versions',
    getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/greengrass/definition/functions/:FunctionDefinitionId/versions',
    postGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/greengrass/groups',
    getGreengrassGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/greengrass/groups',
    postGreengrassGroupsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/greengrass/groups/:GroupId/certificateauthorities',
    getGreengrassGroupsGroupIdCertificateauthoritiesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/greengrass/groups/:GroupId/certificateauthorities',
    postGreengrassGroupsGroupIdCertificateauthoritiesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/greengrass/groups/:GroupId/versions',
    getGreengrassGroupsGroupIdVersionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/greengrass/groups/:GroupId/versions',
    postGreengrassGroupsGroupIdVersionsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/greengrass/definition/loggers',
    getGreengrassDefinitionLoggersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/greengrass/definition/loggers',
    postGreengrassDefinitionLoggersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/greengrass/definition/loggers/:LoggerDefinitionId/versions',
    getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/greengrass/definition/loggers/:LoggerDefinitionId/versions',
    postGreengrassDefinitionLoggersLoggerDefinitionIdVersionsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/greengrass/definition/resources',
    getGreengrassDefinitionResourcesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/greengrass/definition/resources',
    postGreengrassDefinitionResourcesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/greengrass/definition/resources/:ResourceDefinitionId/versions',
    getGreengrassDefinitionResourcesResourceDefinitionIdVersionsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/greengrass/definition/resources/:ResourceDefinitionId/versions',
    postGreengrassDefinitionResourcesResourceDefinitionIdVersionsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/greengrass/updates',
    postGreengrassUpdatesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/greengrass/definition/subscriptions',
    getGreengrassDefinitionSubscriptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/greengrass/definition/subscriptions',
    postGreengrassDefinitionSubscriptionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/greengrass/definition/subscriptions/:SubscriptionDefinitionId/versions',
    getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/greengrass/definition/subscriptions/:SubscriptionDefinitionId/versions',
    postGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/greengrass/definition/connectors/:ConnectorDefinitionId',
    getGreengrassDefinitionConnectorsConnectorDefinitionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/greengrass/definition/connectors/:ConnectorDefinitionId',
    putGreengrassDefinitionConnectorsConnectorDefinitionIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/greengrass/definition/connectors/:ConnectorDefinitionId',
    deleteGreengrassDefinitionConnectorsConnectorDefinitionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/greengrass/definition/cores/:CoreDefinitionId',
    getGreengrassDefinitionCoresCoreDefinitionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/greengrass/definition/cores/:CoreDefinitionId',
    putGreengrassDefinitionCoresCoreDefinitionIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/greengrass/definition/cores/:CoreDefinitionId',
    deleteGreengrassDefinitionCoresCoreDefinitionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/greengrass/definition/devices/:DeviceDefinitionId',
    getGreengrassDefinitionDevicesDeviceDefinitionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/greengrass/definition/devices/:DeviceDefinitionId',
    putGreengrassDefinitionDevicesDeviceDefinitionIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/greengrass/definition/devices/:DeviceDefinitionId',
    deleteGreengrassDefinitionDevicesDeviceDefinitionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/greengrass/definition/functions/:FunctionDefinitionId',
    getGreengrassDefinitionFunctionsFunctionDefinitionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/greengrass/definition/functions/:FunctionDefinitionId',
    putGreengrassDefinitionFunctionsFunctionDefinitionIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/greengrass/definition/functions/:FunctionDefinitionId',
    deleteGreengrassDefinitionFunctionsFunctionDefinitionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/greengrass/groups/:GroupId',
    getGreengrassGroupsGroupIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/greengrass/groups/:GroupId',
    putGreengrassGroupsGroupIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/greengrass/groups/:GroupId',
    deleteGreengrassGroupsGroupIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/greengrass/definition/loggers/:LoggerDefinitionId',
    getGreengrassDefinitionLoggersLoggerDefinitionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/greengrass/definition/loggers/:LoggerDefinitionId',
    putGreengrassDefinitionLoggersLoggerDefinitionIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/greengrass/definition/loggers/:LoggerDefinitionId',
    deleteGreengrassDefinitionLoggersLoggerDefinitionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/greengrass/definition/resources/:ResourceDefinitionId',
    getGreengrassDefinitionResourcesResourceDefinitionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/greengrass/definition/resources/:ResourceDefinitionId',
    putGreengrassDefinitionResourcesResourceDefinitionIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/greengrass/definition/resources/:ResourceDefinitionId',
    deleteGreengrassDefinitionResourcesResourceDefinitionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/greengrass/definition/subscriptions/:SubscriptionDefinitionId',
    getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/greengrass/definition/subscriptions/:SubscriptionDefinitionId',
    putGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/greengrass/definition/subscriptions/:SubscriptionDefinitionId',
    deleteGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/greengrass/bulk/deployments/:BulkDeploymentId/status',
    getGreengrassBulkDeploymentsBulkDeploymentIdStatusHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/greengrass/things/:ThingName/connectivityInfo',
    getGreengrassThingsThingNameConnectivityInfoHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/greengrass/things/:ThingName/connectivityInfo',
    putGreengrassThingsThingNameConnectivityInfoHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/greengrass/definition/connectors/:ConnectorDefinitionId/versions/:ConnectorDefinitionVersionId',
    getGreengrassDefinitionConnectorsConnectorDefinitionIdVersionsConnectorDefinitionVersionIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/greengrass/definition/cores/:CoreDefinitionId/versions/:CoreDefinitionVersionId',
    getGreengrassDefinitionCoresCoreDefinitionIdVersionsCoreDefinitionVersionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/greengrass/groups/:GroupId/deployments/:DeploymentId/status',
    getGreengrassGroupsGroupIdDeploymentsDeploymentIdStatusHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/greengrass/definition/devices/:DeviceDefinitionId/versions/:DeviceDefinitionVersionId',
    getGreengrassDefinitionDevicesDeviceDefinitionIdVersionsDeviceDefinitionVersionIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/greengrass/definition/functions/:FunctionDefinitionId/versions/:FunctionDefinitionVersionId',
    getGreengrassDefinitionFunctionsFunctionDefinitionIdVersionsFunctionDefinitionVersionIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/greengrass/groups/:GroupId/certificateauthorities/:CertificateAuthorityId',
    getGreengrassGroupsGroupIdCertificateauthoritiesCertificateAuthorityIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/greengrass/groups/:GroupId/certificateauthorities/configuration/expiry',
    getGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiryHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/greengrass/groups/:GroupId/certificateauthorities/configuration/expiry',
    putGreengrassGroupsGroupIdCertificateauthoritiesConfigurationExpiryHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/greengrass/groups/:GroupId/versions/:GroupVersionId',
    getGreengrassGroupsGroupIdVersionsGroupVersionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/greengrass/definition/loggers/:LoggerDefinitionId/versions/:LoggerDefinitionVersionId',
    getGreengrassDefinitionLoggersLoggerDefinitionIdVersionsLoggerDefinitionVersionIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/greengrass/definition/resources/:ResourceDefinitionId/versions/:ResourceDefinitionVersionId',
    getGreengrassDefinitionResourcesResourceDefinitionIdVersionsResourceDefinitionVersionIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/greengrass/definition/subscriptions/:SubscriptionDefinitionId/versions/:SubscriptionDefinitionVersionId',
    getGreengrassDefinitionSubscriptionsSubscriptionDefinitionIdVersionsSubscriptionDefinitionVersionIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/greengrass/things/:ThingName/runtimeconfig',
    getGreengrassThingsThingNameRuntimeconfigHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/greengrass/things/:ThingName/runtimeconfig',
    putGreengrassThingsThingNameRuntimeconfigHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/greengrass/bulk/deployments/:BulkDeploymentId/detailed-reports',
    getGreengrassBulkDeploymentsBulkDeploymentIdDetailedReportsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/greengrass/bulk/deployments',
    getGreengrassBulkDeploymentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/greengrass/bulk/deployments',
    postGreengrassBulkDeploymentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/greengrass/groups/:GroupId/deployments/$reset',
    postGreengrassGroupsGroupIdDeploymentsResetHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/greengrass/bulk/deployments/:BulkDeploymentId/$stop',
    putGreengrassBulkDeploymentsBulkDeploymentIdStopHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
