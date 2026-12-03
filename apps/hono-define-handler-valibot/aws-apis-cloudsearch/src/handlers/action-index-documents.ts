import { Hono } from 'hono'
import { getActionIndexDocumentsHandler, postActionIndexDocumentsHandler } from '../routes'

export const actionIndexDocumentsHandler = new Hono()
  .get(
    '/#Action=IndexDocuments',
    getActionIndexDocumentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=IndexDocuments',
    postActionIndexDocumentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
