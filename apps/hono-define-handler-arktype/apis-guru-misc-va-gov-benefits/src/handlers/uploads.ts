import { Hono } from 'hono'
import {
  postUploadsHandler,
  postUploadsReportHandler,
  postUploadsValidateDocumentHandler,
  getUploadsIdHandler,
  getUploadsIdDownloadHandler,
} from '../routes'

export const uploadsHandler = new Hono()
  .post(
    '/uploads',
    postUploadsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/uploads/report',
    postUploadsReportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/uploads/validate_document',
    postUploadsValidateDocumentHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/uploads/:id',
    getUploadsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/uploads/:id/download',
    getUploadsIdDownloadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
