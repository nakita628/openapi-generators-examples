import { Hono } from 'hono'
import {
  getGroupsHandler,
  postGroupsHandler,
  getGroupsGroupIdHandler,
  deleteGroupsGroupIdHandler,
  patchGroupsGroupIdHandler,
  getGroupsGroupIdLockSettingsHandler,
  patchGroupsGroupIdLockSettingsHandler,
  getGroupsGroupIdMembersHandler,
  postGroupsGroupIdMembersHandler,
  deleteGroupsGroupIdMembersMemberIdHandler,
  patchGroupsGroupIdMembersMemberIdHandler,
  getGroupsGroupIdSettingsHandler,
  patchGroupsGroupIdSettingsHandler,
  postGroupsGroupIdSettingsVirtualBackgroundsHandler,
  deleteGroupsGroupIdSettingsVirtualBackgroundsHandler,
} from '../routes'

export const groupsHandler = new Hono()
  .get(
    '/groups',
    getGroupsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/groups',
    postGroupsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/:groupId',
    getGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/groups/:groupId',
    deleteGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/groups/:groupId',
    patchGroupsGroupIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/:groupId/lock_settings',
    getGroupsGroupIdLockSettingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/groups/:groupId/lock_settings',
    patchGroupsGroupIdLockSettingsHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/:groupId/members',
    getGroupsGroupIdMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/groups/:groupId/members',
    postGroupsGroupIdMembersHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/groups/:groupId/members/:memberId',
    deleteGroupsGroupIdMembersMemberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/groups/:groupId/members/:memberId',
    patchGroupsGroupIdMembersMemberIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/:groupId/settings',
    getGroupsGroupIdSettingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/groups/:groupId/settings',
    patchGroupsGroupIdSettingsHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/groups/:groupId/settings/virtual_backgrounds',
    postGroupsGroupIdSettingsVirtualBackgroundsHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/groups/:groupId/settings/virtual_backgrounds',
    deleteGroupsGroupIdSettingsVirtualBackgroundsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
