import { Hono } from 'hono'
import {
  getDocumentSplitsHandler,
  postDocumentSplitsHandler,
  getDocumentSplitsDocumentSplitIdHandler,
} from '../routes'

export const documentSplitsHandler = new Hono()
  .get(
    '/document_splits',
    getDocumentSplitsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/document_splits',
    postDocumentSplitsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/document_splits/:document_split_id',
    getDocumentSplitsDocumentSplitIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
