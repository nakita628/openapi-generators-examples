import { Hono } from 'hono'
import {
  getUploadsHandler,
  postUploadsHandler,
  getUploadsUplIdHandler,
  deleteUploadsUplIdHandler,
  patchUploadsUplIdHandler,
  postUploadsUplIdFileHandler,
  postUploadsUplIdExportsHandler,
  getUploadsUplIdReportHandler,
  getUploadsUplIdExportsExIdHandler,
} from '../routes'

export const uploadsHandler = new Hono()
  .get(
    '/uploads',
    getUploadsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/uploads',
    postUploadsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/uploads/:upl_id',
    getUploadsUplIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/uploads/:upl_id',
    deleteUploadsUplIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/uploads/:upl_id',
    patchUploadsUplIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/uploads/:upl_id/file',
    postUploadsUplIdFileHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/uploads/:upl_id/exports',
    postUploadsUplIdExportsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/uploads/:upl_id/report',
    getUploadsUplIdReportHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/uploads/:upl_id/exports/:ex_id',
    getUploadsUplIdExportsExIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
