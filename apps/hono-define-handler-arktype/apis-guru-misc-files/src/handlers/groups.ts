import { Hono } from 'hono'
import {
  getGroupsHandler,
  postGroupsHandler,
  deleteGroupsGroupIdMembershipsUserIdHandler,
  patchGroupsGroupIdMembershipsUserIdHandler,
  getGroupsGroupIdPermissionsHandler,
  getGroupsGroupIdUsersHandler,
  postGroupsGroupIdUsersHandler,
  getGroupsIdHandler,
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
    postGroupsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/groups/:group_id/memberships/:user_id',
    deleteGroupsGroupIdMembershipsUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/groups/:group_id/memberships/:user_id',
    patchGroupsGroupIdMembershipsUserIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/:group_id/permissions',
    getGroupsGroupIdPermissionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/:group_id/users',
    getGroupsGroupIdUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/groups/:group_id/users',
    postGroupsGroupIdUsersHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/:id',
    getGroupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/groups/:id',
    deleteGroupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/groups/:id',
    patchGroupsIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
