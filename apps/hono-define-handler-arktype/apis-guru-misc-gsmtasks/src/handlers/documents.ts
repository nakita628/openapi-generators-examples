import { Hono } from 'hono'
import {
  getDocumentsIndexHandler,
  postDocumentsIndexHandler,
  postDocumentsBatchDeleteIndexHandler,
  getDocumentsIdIndexHandler,
  deleteDocumentsIdIndexHandler,
} from '../routes'

export const documentsHandler = new Hono()
  .get(
    '/documents/',
    getDocumentsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/documents/',
    postDocumentsIndexHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/documents/batch_delete/',
    postDocumentsBatchDeleteIndexHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/documents/:id/',
    getDocumentsIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/documents/:id/',
    deleteDocumentsIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
