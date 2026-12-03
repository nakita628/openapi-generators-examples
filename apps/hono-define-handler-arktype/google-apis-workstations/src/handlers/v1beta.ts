import { Hono } from 'hono'
import {
  getV1betaNameHandler,
  deleteV1betaNameHandler,
  patchV1betaNameHandler,
  getV1betaNameOperationsHandler,
  postV1betaNameCancelHandler,
  postV1betaNameStartHandler,
  postV1betaNameStopHandler,
  getV1betaParentWorkstationClustersHandler,
  postV1betaParentWorkstationClustersHandler,
  getV1betaParentWorkstationConfigsHandler,
  postV1betaParentWorkstationConfigsHandler,
  getV1betaParentWorkstationConfigsListUsableHandler,
  getV1betaParentWorkstationsHandler,
  postV1betaParentWorkstationsHandler,
  getV1betaParentWorkstationsListUsableHandler,
  getV1betaResourceGetIamPolicyHandler,
  postV1betaResourceSetIamPolicyHandler,
  postV1betaResourceTestIamPermissionsHandler,
  postV1betaWorkstationGenerateAccessTokenHandler,
} from '../routes'

export const v1betaHandler = new Hono()
  .get(
    '/v1beta/:name',
    getV1betaNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta/:name',
    deleteV1betaNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1beta/:name',
    patchV1betaNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:name/operations',
    getV1betaNameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:name:cancel',
    postV1betaNameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:name:start',
    postV1betaNameStartHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:name:stop',
    postV1betaNameStopHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:parent/workstationClusters',
    getV1betaParentWorkstationClustersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:parent/workstationClusters',
    postV1betaParentWorkstationClustersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:parent/workstationConfigs',
    getV1betaParentWorkstationConfigsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:parent/workstationConfigs',
    postV1betaParentWorkstationConfigsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:parent/workstationConfigs:listUsable',
    getV1betaParentWorkstationConfigsListUsableHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:parent/workstations',
    getV1betaParentWorkstationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:parent/workstations',
    postV1betaParentWorkstationsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:parent/workstations:listUsable',
    getV1betaParentWorkstationsListUsableHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:resource:getIamPolicy',
    getV1betaResourceGetIamPolicyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:resource:setIamPolicy',
    postV1betaResourceSetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:resource:testIamPermissions',
    postV1betaResourceTestIamPermissionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:workstation:generateAccessToken',
    postV1betaWorkstationGenerateAccessTokenHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
