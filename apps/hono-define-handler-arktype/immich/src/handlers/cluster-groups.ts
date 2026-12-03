import { Hono } from 'hono'
import {
  getClusterGroupsRequestsHandler,
  deleteClusterGroupsRequestsIdHandler,
  postClusterGroupsRequestsIdAcceptHandler,
  postClusterGroupsIdLeaveHandler,
  postClusterGroupsIdRegeneratePeopleHandler,
  getClusterGroupsIdRequestsHandler,
  putClusterGroupsIdRequestsHandler,
  getClusterGroupsIdUsersHandler,
} from '../routes'

export const clusterGroupsHandler = new Hono()
  .get(
    '/cluster-groups/requests',
    getClusterGroupsRequestsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/cluster-groups/requests/:id',
    deleteClusterGroupsRequestsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cluster-groups/requests/:id/accept',
    postClusterGroupsRequestsIdAcceptHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cluster-groups/:id/leave',
    postClusterGroupsIdLeaveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cluster-groups/:id/regenerate-people',
    postClusterGroupsIdRegeneratePeopleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cluster-groups/:id/requests',
    getClusterGroupsIdRequestsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/cluster-groups/:id/requests',
    putClusterGroupsIdRequestsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cluster-groups/:id/users',
    getClusterGroupsIdUsersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
