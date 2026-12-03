import { Hono } from 'hono'
import {
  getGroupsListHandler,
  getGroupsListWithWorkspacesHandler,
  getGroupsGetNameHandler,
  postGroupsCreateHandler,
  postGroupsUpdateNameHandler,
  deleteGroupsDeleteNameHandler,
  postGroupsAdduserNameHandler,
  postGroupsRemoveuserNameHandler,
  getGroupsExportHandler,
  postGroupsOverwriteHandler,
} from '../routes'

export const groupsHandler = new Hono()
  .get(
    '/groups/list',
    getGroupsListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/list_with_workspaces',
    getGroupsListWithWorkspacesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/get/:name',
    getGroupsGetNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/groups/create',
    postGroupsCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/groups/update/:name',
    postGroupsUpdateNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/groups/delete/:name',
    deleteGroupsDeleteNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/groups/adduser/:name',
    postGroupsAdduserNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/groups/removeuser/:name',
    postGroupsRemoveuserNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/export',
    getGroupsExportHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/groups/overwrite',
    postGroupsOverwriteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
