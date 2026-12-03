import { Hono } from 'hono'
import {
  postDocumentsHandler,
  getDocumentsIdHandler,
  deleteDocumentsIdHandler,
  patchDocumentsIdHandler,
} from '../routes'

export const documentsHandler = new Hono()
  .post(
    '/documents',
    postDocumentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/documents/:id',
    getDocumentsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/documents/:id',
    deleteDocumentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/documents/:id',
    patchDocumentsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
