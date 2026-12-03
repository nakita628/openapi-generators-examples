import { Hono } from 'hono'
import {
  getGroupsHandler,
  putGroupsHandler,
  putGroupsCategoriesHandler,
  getGroupsCategoriesGroupCategoryIdHandler,
  postGroupsCategoriesGroupCategoryIdHandler,
  deleteGroupsCategoriesGroupCategoryIdHandler,
  getGroupsTreeHandler,
  getGroupsGroupIdHandler,
  postGroupsGroupIdHandler,
  deleteGroupsGroupIdHandler,
  postGroupsGroupIdReloadHandler,
} from '../routes'

export const groupsHandler = new Hono()
  .get(
    '/groups',
    getGroupsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/groups',
    putGroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/groups/categories',
    putGroupsCategoriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/categories/:groupCategoryId',
    getGroupsCategoriesGroupCategoryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/groups/categories/:groupCategoryId',
    postGroupsCategoriesGroupCategoryIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/groups/categories/:groupCategoryId',
    deleteGroupsCategoriesGroupCategoryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/tree',
    getGroupsTreeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/:groupId',
    getGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/groups/:groupId',
    postGroupsGroupIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/groups/:groupId',
    deleteGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/groups/:groupId/reload',
    postGroupsGroupIdReloadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
