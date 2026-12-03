import { Hono } from 'hono'
import {
  putUserHierarchyGroupsInstanceIdHandler,
  getUserHierarchyGroupsInstanceIdHierarchyGroupIdHandler,
  deleteUserHierarchyGroupsInstanceIdHierarchyGroupIdHandler,
  postUserHierarchyGroupsInstanceIdHierarchyGroupIdNameHandler,
} from '../routes'

export const userHierarchyGroupsHandler = new Hono()
  .put(
    '/user-hierarchy-groups/:InstanceId',
    putUserHierarchyGroupsInstanceIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user-hierarchy-groups/:InstanceId/:HierarchyGroupId',
    getUserHierarchyGroupsInstanceIdHierarchyGroupIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user-hierarchy-groups/:InstanceId/:HierarchyGroupId',
    deleteUserHierarchyGroupsInstanceIdHierarchyGroupIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user-hierarchy-groups/:InstanceId/:HierarchyGroupId/name',
    postUserHierarchyGroupsInstanceIdHierarchyGroupIdNameHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
