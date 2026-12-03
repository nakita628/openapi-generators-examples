import { Hono } from 'hono'
import {
  getNumberOrderDocumentsHandler,
  postNumberOrderDocumentsHandler,
  getNumberOrderDocumentsNumberOrderDocumentIdHandler,
  patchNumberOrderDocumentsNumberOrderDocumentIdHandler,
} from '../routes'

export const numberOrderDocumentsHandler = new Hono()
  .get(
    '/number_order_documents',
    getNumberOrderDocumentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/number_order_documents',
    postNumberOrderDocumentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/number_order_documents/:number_order_document_id',
    getNumberOrderDocumentsNumberOrderDocumentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/number_order_documents/:number_order_document_id',
    patchNumberOrderDocumentsNumberOrderDocumentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
