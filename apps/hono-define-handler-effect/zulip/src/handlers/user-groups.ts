import { Hono } from 'hono'
import {
  postUserGroupsCreateHandler,
  getUserGroupsUserGroupIdMembersHandler,
  postUserGroupsUserGroupIdMembersHandler,
  patchUserGroupsUserGroupIdHandler,
  getUserGroupsHandler,
  getUserGroupsUserGroupIdSubgroupsHandler,
  postUserGroupsUserGroupIdSubgroupsHandler,
  getUserGroupsUserGroupIdMembersUserIdHandler,
  postUserGroupsUserGroupIdDeactivateHandler,
} from '../routes'

export const userGroupsHandler = new Hono()
  .post(
    '/user_groups/create',
    postUserGroupsCreateHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user_groups/:user_group_id/members',
    getUserGroupsUserGroupIdMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user_groups/:user_group_id/members',
    postUserGroupsUserGroupIdMembersHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/user_groups/:user_group_id',
    patchUserGroupsUserGroupIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user_groups',
    getUserGroupsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user_groups/:user_group_id/subgroups',
    getUserGroupsUserGroupIdSubgroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user_groups/:user_group_id/subgroups',
    postUserGroupsUserGroupIdSubgroupsHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user_groups/:user_group_id/members/:user_id',
    getUserGroupsUserGroupIdMembersUserIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user_groups/:user_group_id/deactivate',
    postUserGroupsUserGroupIdDeactivateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
