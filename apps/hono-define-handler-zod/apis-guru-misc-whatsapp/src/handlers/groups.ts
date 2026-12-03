import { Hono } from 'hono'
import {
  getGroupsHandler,
  postGroupsHandler,
  getGroupsGroupIdHandler,
  putGroupsGroupIdHandler,
  deleteGroupsGroupIdAdminsHandler,
  patchGroupsGroupIdAdminsHandler,
  getGroupsGroupIdIconHandler,
  postGroupsGroupIdIconHandler,
  deleteGroupsGroupIdIconHandler,
  getGroupsGroupIdInviteHandler,
  deleteGroupsGroupIdInviteHandler,
  postGroupsGroupIdLeaveHandler,
  deleteGroupsGroupIdParticipantsHandler,
} from '../routes'

export const groupsHandler = new Hono()
  .get(
    '/groups',
    getGroupsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/groups',
    postGroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/:GroupId',
    getGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/groups/:GroupId',
    putGroupsGroupIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/groups/:GroupId/admins',
    deleteGroupsGroupIdAdminsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/groups/:GroupId/admins',
    patchGroupsGroupIdAdminsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/:GroupId/icon',
    getGroupsGroupIdIconHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/groups/:GroupId/icon',
    postGroupsGroupIdIconHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/groups/:GroupId/icon',
    deleteGroupsGroupIdIconHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/:GroupId/invite',
    getGroupsGroupIdInviteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/groups/:GroupId/invite',
    deleteGroupsGroupIdInviteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/groups/:GroupId/leave',
    postGroupsGroupIdLeaveHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/groups/:GroupId/participants',
    deleteGroupsGroupIdParticipantsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
