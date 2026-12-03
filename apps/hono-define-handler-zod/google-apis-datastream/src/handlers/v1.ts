import { Hono } from 'hono'
import {
  getV1NameHandler,
  deleteV1NameHandler,
  patchV1NameHandler,
  getV1NameLocationsHandler,
  getV1NameOperationsHandler,
  postV1NameCancelHandler,
  getV1NameFetchStaticIpsHandler,
  postV1ObjectStartBackfillJobHandler,
  postV1ObjectStopBackfillJobHandler,
  getV1ParentConnectionProfilesHandler,
  postV1ParentConnectionProfilesHandler,
  postV1ParentConnectionProfilesDiscoverHandler,
  getV1ParentObjectsHandler,
  postV1ParentObjectsLookupHandler,
  getV1ParentPrivateConnectionsHandler,
  postV1ParentPrivateConnectionsHandler,
  getV1ParentRoutesHandler,
  postV1ParentRoutesHandler,
  getV1ParentStreamsHandler,
  postV1ParentStreamsHandler,
} from '../routes'

export const v1Handler = new Hono()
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
    '/v1/:name:fetchStaticIps',
    getV1NameFetchStaticIpsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:object:startBackfillJob',
    postV1ObjectStartBackfillJobHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:object:stopBackfillJob',
    postV1ObjectStopBackfillJobHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/connectionProfiles',
    getV1ParentConnectionProfilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/connectionProfiles',
    postV1ParentConnectionProfilesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/connectionProfiles:discover',
    postV1ParentConnectionProfilesDiscoverHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/objects',
    getV1ParentObjectsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/objects:lookup',
    postV1ParentObjectsLookupHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/privateConnections',
    getV1ParentPrivateConnectionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/privateConnections',
    postV1ParentPrivateConnectionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/routes',
    getV1ParentRoutesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/routes',
    postV1ParentRoutesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/streams',
    getV1ParentStreamsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/streams',
    postV1ParentStreamsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
