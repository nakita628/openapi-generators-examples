import { Hono } from 'hono'
import {
  getV1CallbackGenerateTokenHandler,
  getV1ConnectorPlatformRegionsEnumerateHandler,
  postV1IntegrationVersionTakeoverEditLockHandler,
  getV1NameHandler,
  deleteV1NameHandler,
  patchV1NameHandler,
  postV1NameCancelHandler,
  getV1NameDownloadHandler,
  postV1NameExecuteHandler,
  postV1NameLiftHandler,
  postV1NamePublishHandler,
  postV1NameResolveHandler,
  postV1NameScheduleHandler,
  postV1NameTestHandler,
  postV1NameUnpublishHandler,
  postV1ParentAppsScriptProjectsHandler,
  postV1ParentAppsScriptProjectsLinkHandler,
  getV1ParentAuthConfigsHandler,
  postV1ParentAuthConfigsHandler,
  getV1ParentCertificatesHandler,
  postV1ParentCertificatesHandler,
  getV1ParentClientmetadataHandler,
  getV1ParentClientsHandler,
  postV1ParentClientsDeprovisionHandler,
  postV1ParentClientsProvisionHandler,
  postV1ParentClientsSwitchHandler,
  postV1ParentCloudFunctionsHandler,
  getV1ParentConnectionsHandler,
  getV1ParentExecutionsHandler,
  getV1ParentIntegrationsHandler,
  getV1ParentRuntimeActionSchemasHandler,
  getV1ParentRuntimeEntitySchemasHandler,
  getV1ParentSfdcChannelsHandler,
  postV1ParentSfdcChannelsHandler,
  getV1ParentSfdcInstancesHandler,
  postV1ParentSfdcInstancesHandler,
  getV1ParentSuspensionsHandler,
  getV1ParentVersionsHandler,
  postV1ParentVersionsHandler,
  postV1ParentVersionsUploadHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/callback:generateToken',
    getV1CallbackGenerateTokenHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/connectorPlatformRegions:enumerate',
    getV1ConnectorPlatformRegionsEnumerateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:integrationVersion:takeoverEditLock',
    postV1IntegrationVersionTakeoverEditLockHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:name',
    deleteV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/:name',
    patchV1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:cancel',
    postV1NameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name:download',
    getV1NameDownloadHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:execute',
    postV1NameExecuteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:lift',
    postV1NameLiftHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:publish',
    postV1NamePublishHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:resolve',
    postV1NameResolveHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:schedule',
    postV1NameScheduleHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:test',
    postV1NameTestHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:unpublish',
    postV1NameUnpublishHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/appsScriptProjects',
    postV1ParentAppsScriptProjectsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/appsScriptProjects:link',
    postV1ParentAppsScriptProjectsLinkHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/authConfigs',
    getV1ParentAuthConfigsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/authConfigs',
    postV1ParentAuthConfigsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/certificates',
    getV1ParentCertificatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/certificates',
    postV1ParentCertificatesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/clientmetadata',
    getV1ParentClientmetadataHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/clients',
    getV1ParentClientsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/clients:deprovision',
    postV1ParentClientsDeprovisionHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/clients:provision',
    postV1ParentClientsProvisionHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/clients:switch',
    postV1ParentClientsSwitchHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/cloudFunctions',
    postV1ParentCloudFunctionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/connections',
    getV1ParentConnectionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/executions',
    getV1ParentExecutionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/integrations',
    getV1ParentIntegrationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/runtimeActionSchemas',
    getV1ParentRuntimeActionSchemasHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/runtimeEntitySchemas',
    getV1ParentRuntimeEntitySchemasHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/sfdcChannels',
    getV1ParentSfdcChannelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/sfdcChannels',
    postV1ParentSfdcChannelsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/sfdcInstances',
    getV1ParentSfdcInstancesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/sfdcInstances',
    postV1ParentSfdcInstancesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/suspensions',
    getV1ParentSuspensionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/versions',
    getV1ParentVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/versions',
    postV1ParentVersionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/versions:upload',
    postV1ParentVersionsUploadHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
