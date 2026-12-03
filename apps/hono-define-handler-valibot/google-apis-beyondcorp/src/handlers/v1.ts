import { Hono } from 'hono'
import {
  postV1AppConnectorReportStatusHandler,
  getV1AppConnectorResolveInstanceConfigHandler,
  getV1NameHandler,
  deleteV1NameHandler,
  patchV1NameHandler,
  getV1NameLocationsHandler,
  getV1NameOperationsHandler,
  postV1NameCancelHandler,
  getV1ParentAppConnectionsHandler,
  postV1ParentAppConnectionsHandler,
  getV1ParentAppConnectionsResolveHandler,
  getV1ParentAppConnectorsHandler,
  postV1ParentAppConnectorsHandler,
  getV1ParentAppGatewaysHandler,
  postV1ParentAppGatewaysHandler,
  getV1ResourceGetIamPolicyHandler,
  postV1ResourceSetIamPolicyHandler,
  postV1ResourceTestIamPermissionsHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/:appConnector:reportStatus',
    postV1AppConnectorReportStatusHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:appConnector:resolveInstanceConfig',
    getV1AppConnectorResolveInstanceConfigHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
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
  .get(
    '/v1/:name/locations',
    getV1NameLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name/operations',
    getV1NameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:cancel',
    postV1NameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/appConnections',
    getV1ParentAppConnectionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/appConnections',
    postV1ParentAppConnectionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/appConnections:resolve',
    getV1ParentAppConnectionsResolveHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/appConnectors',
    getV1ParentAppConnectorsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/appConnectors',
    postV1ParentAppConnectorsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/appGateways',
    getV1ParentAppGatewaysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/appGateways',
    postV1ParentAppGatewaysHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:resource:getIamPolicy',
    getV1ResourceGetIamPolicyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:resource:setIamPolicy',
    postV1ResourceSetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:resource:testIamPermissions',
    postV1ResourceTestIamPermissionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
