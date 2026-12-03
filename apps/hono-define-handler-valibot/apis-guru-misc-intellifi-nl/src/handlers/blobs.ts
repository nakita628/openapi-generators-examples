import { Hono } from 'hono'
import {
  getBlobsHandler,
  postBlobsHandler,
  getBlobsIdHandler,
  deleteBlobsIdHandler,
  getBlobsIdDownloadFilenameHandler,
  postBlobsIdUploadHandler,
} from '../routes'

export const blobsHandler = new Hono()
  .get(
    '/blobs',
    getBlobsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/blobs',
    postBlobsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/blobs/:id',
    getBlobsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/blobs/:id',
    deleteBlobsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/blobs/:id/download/:filename',
    getBlobsIdDownloadFilenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/blobs/:id/upload',
    postBlobsIdUploadHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
