import { Hono } from 'hono'
import {
  getDocumentsHandler,
  postDocumentsHandler,
  getDocumentsIdHandler,
  deleteDocumentsIdHandler,
  patchDocumentsIdHandler,
  getDocumentsIdDownloadHandler,
} from '../routes'

export const documentsHandler = new Hono()
  .get(
    '/documents',
    getDocumentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/documents',
    postDocumentsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/documents/:id',
    getDocumentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/documents/:id',
    deleteDocumentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/documents/:id',
    patchDocumentsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/documents/:id/download',
    getDocumentsIdDownloadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
