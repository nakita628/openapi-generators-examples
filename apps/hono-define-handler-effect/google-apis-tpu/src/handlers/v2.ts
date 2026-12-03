import { Hono } from 'hono'
import {
  getV2NameHandler,
  deleteV2NameHandler,
  patchV2NameHandler,
  getV2NameLocationsHandler,
  getV2NameOperationsHandler,
  postV2NameCancelHandler,
  postV2NameGetGuestAttributesHandler,
  postV2NameStartHandler,
  postV2NameStopHandler,
  getV2ParentAcceleratorTypesHandler,
  getV2ParentNodesHandler,
  postV2ParentNodesHandler,
  getV2ParentRuntimeVersionsHandler,
  postV2ParentGenerateServiceIdentityHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/:name',
    getV2NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/:name',
    deleteV2NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/:name',
    patchV2NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:name/locations',
    getV2NameLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:name/operations',
    getV2NameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:name:cancel',
    postV2NameCancelHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:name:getGuestAttributes',
    postV2NameGetGuestAttributesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:name:start',
    postV2NameStartHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:name:stop',
    postV2NameStopHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/acceleratorTypes',
    getV2ParentAcceleratorTypesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/nodes',
    getV2ParentNodesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/nodes',
    postV2ParentNodesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/runtimeVersions',
    getV2ParentRuntimeVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent:generateServiceIdentity',
    postV2ParentGenerateServiceIdentityHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
