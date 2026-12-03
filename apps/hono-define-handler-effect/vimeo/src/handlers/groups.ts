import { Hono } from 'hono'
import {
  getGroupsHandler,
  postGroupsHandler,
  getGroupsGroupIdHandler,
  deleteGroupsGroupIdHandler,
  getGroupsGroupIdUsersHandler,
  getGroupsGroupIdVideosHandler,
  getGroupsGroupIdVideosVideoIdHandler,
  putGroupsGroupIdVideosVideoIdHandler,
  deleteGroupsGroupIdVideosVideoIdHandler,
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
    '/groups/:group_id',
    getGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/groups/:group_id',
    deleteGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/:group_id/users',
    getGroupsGroupIdUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/:group_id/videos',
    getGroupsGroupIdVideosHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/:group_id/videos/:video_id',
    getGroupsGroupIdVideosVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/groups/:group_id/videos/:video_id',
    putGroupsGroupIdVideosVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/groups/:group_id/videos/:video_id',
    deleteGroupsGroupIdVideosVideoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
