import { Hono } from 'hono'
import {
  postV1DocumentsHandler,
  getV1DocumentsDocumentIdHandler,
  postV1DocumentsDocumentIdBatchUpdateHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/documents',
    postV1DocumentsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/documents/:documentId',
    getV1DocumentsDocumentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/documents/:documentId:batchUpdate',
    postV1DocumentsDocumentIdBatchUpdateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
