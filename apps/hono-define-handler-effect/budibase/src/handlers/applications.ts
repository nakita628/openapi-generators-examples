import { Hono } from 'hono'
import {
  postApplicationsHandler,
  getApplicationsAppIdHandler,
  putApplicationsAppIdHandler,
  deleteApplicationsAppIdHandler,
  postApplicationsAppIdUnpublishHandler,
  postApplicationsAppIdPublishHandler,
  postApplicationsAppIdImportHandler,
  postApplicationsAppIdExportHandler,
  postApplicationsSearchHandler,
} from '../routes'

export const applicationsHandler = new Hono()
  .post(
    '/applications',
    postApplicationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/applications/:appId',
    getApplicationsAppIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/applications/:appId',
    putApplicationsAppIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/applications/:appId',
    deleteApplicationsAppIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/applications/:appId/unpublish',
    postApplicationsAppIdUnpublishHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/applications/:appId/publish',
    postApplicationsAppIdPublishHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/applications/:appId/import',
    postApplicationsAppIdImportHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/applications/:appId/export',
    postApplicationsAppIdExportHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/applications/search',
    postApplicationsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
