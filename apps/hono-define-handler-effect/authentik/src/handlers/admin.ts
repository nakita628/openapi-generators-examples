import { Hono } from 'hono'
import {
  getAdminAppsIndexHandler,
  getAdminFileIndexHandler,
  postAdminFileIndexHandler,
  deleteAdminFileIndexHandler,
  getAdminFileUsedByIndexHandler,
  getAdminModelsIndexHandler,
  getAdminSettingsIndexHandler,
  putAdminSettingsIndexHandler,
  patchAdminSettingsIndexHandler,
  getAdminSystemIndexHandler,
  postAdminSystemIndexHandler,
  getAdminVersionIndexHandler,
  getAdminVersionHistoryIndexHandler,
  getAdminVersionHistoryIdIndexHandler,
} from '../routes'

export const adminHandler = new Hono()
  .get(
    '/admin/apps/',
    getAdminAppsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/file/',
    getAdminFileIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/file/',
    postAdminFileIndexHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/admin/file/',
    deleteAdminFileIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/file/used_by/',
    getAdminFileUsedByIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/models/',
    getAdminModelsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/settings/',
    getAdminSettingsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/admin/settings/',
    putAdminSettingsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/admin/settings/',
    patchAdminSettingsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/system/',
    getAdminSystemIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/admin/system/',
    postAdminSystemIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/version/',
    getAdminVersionIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/version/history/',
    getAdminVersionHistoryIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/admin/version/history/:id/',
    getAdminVersionHistoryIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
