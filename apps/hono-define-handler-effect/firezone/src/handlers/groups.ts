import { Hono } from 'hono'
import {
  getGroupsHandler,
  postGroupsHandler,
  getGroupsGroupIdMembershipsHandler,
  putGroupsGroupIdMembershipsHandler,
  patchGroupsGroupIdMembershipsHandler,
  getGroupsIdHandler,
  putGroupsIdHandler,
  deleteGroupsIdHandler,
  patchGroupsIdHandler,
} from '../routes'

export const groupsHandler = new Hono()
  .get(
    '/groups',
    getGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/groups',
    postGroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/:group_id/memberships',
    getGroupsGroupIdMembershipsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/groups/:group_id/memberships',
    putGroupsGroupIdMembershipsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/groups/:group_id/memberships',
    patchGroupsGroupIdMembershipsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/:id',
    getGroupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/groups/:id',
    putGroupsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/groups/:id',
    deleteGroupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/groups/:id',
    patchGroupsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
