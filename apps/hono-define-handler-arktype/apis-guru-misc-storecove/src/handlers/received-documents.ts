import { Hono } from 'hono'
import { postReceivedDocumentsHandler, getReceivedDocumentsGuidFormatHandler } from '../routes'

export const receivedDocumentsHandler = new Hono()
  .post(
    '/received_documents',
    postReceivedDocumentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/received_documents/:guid/:format',
    getReceivedDocumentsGuidFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
