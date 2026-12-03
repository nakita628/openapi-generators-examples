import { Hono } from 'hono'
import {
  getResourcesHandler,
  postResourcesHandler,
  deleteResourcesHandler,
  postResourcesCompressHandler,
  postResourcesCopyHandler,
  getResourcesDownloadHandler,
  postResourcesExtractHandler,
  getResourcesListHandler,
  getResourcesListIdHandler,
  postResourcesMoveHandler,
  getResourcesPreviewHandler,
  postResourcesUploadHandler,
  getResourcesIdHandler,
  deleteResourcesIdHandler,
  patchResourcesIdHandler,
} from '../routes'

export const resourcesHandler = new Hono()
  .get(
    '/resources',
    getResourcesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/resources',
    postResourcesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/resources',
    deleteResourcesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/resources/compress',
    postResourcesCompressHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/resources/copy',
    postResourcesCopyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/download',
    getResourcesDownloadHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/resources/extract',
    postResourcesExtractHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/list',
    getResourcesListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/list/:id',
    getResourcesListIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/resources/move',
    postResourcesMoveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/preview',
    getResourcesPreviewHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/resources/upload',
    postResourcesUploadHandler(async (c, { query, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/resources/:id',
    getResourcesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/resources/:id',
    deleteResourcesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/resources/:id',
    patchResourcesIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
