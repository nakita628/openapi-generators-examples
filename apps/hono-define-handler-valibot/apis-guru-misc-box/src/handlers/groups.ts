import { Hono } from 'hono'
import {
  getGroupsHandler,
  postGroupsHandler,
  postGroupsTerminateSessionsHandler,
  getGroupsGroupIdHandler,
  putGroupsGroupIdHandler,
  deleteGroupsGroupIdHandler,
  getGroupsGroupIdCollaborationsHandler,
  getGroupsGroupIdMembershipsHandler,
} from '../routes'

export const groupsHandler = new Hono()
  .get(
    '/groups',
    getGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/groups',
    postGroupsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/groups/terminate_sessions',
    postGroupsTerminateSessionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/:group_id',
    getGroupsGroupIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/groups/:group_id',
    putGroupsGroupIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/groups/:group_id',
    deleteGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/:group_id/collaborations',
    getGroupsGroupIdCollaborationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/:group_id/memberships',
    getGroupsGroupIdMembershipsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
