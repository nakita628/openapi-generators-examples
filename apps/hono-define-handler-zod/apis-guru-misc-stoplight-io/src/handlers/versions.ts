import { Hono } from 'hono'
import {
  postVersionsPublishAnonHandler,
  getVersionsVersionIdExportFormatHandler,
  putVersionsVersionIdImportHandler,
  postVersionsVersionIdPublishHandler,
  putVersionsVersionIdUnpublishHandler,
} from '../routes'

export const versionsHandler = new Hono()
  .post(
    '/versions/publish/anon',
    postVersionsPublishAnonHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/versions/:versionId/export/:format',
    getVersionsVersionIdExportFormatHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/versions/:versionId/import',
    putVersionsVersionIdImportHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/versions/:versionId/publish',
    postVersionsVersionIdPublishHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/versions/:versionId/unpublish',
    putVersionsVersionIdUnpublishHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
