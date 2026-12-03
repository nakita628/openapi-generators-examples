import { Hono } from 'hono'
import { postContentBulkActionsHandler, getContentSearchHandler } from '../routes'

export const contentHandler = new Hono()
  .post(
    '/content/bulk_actions',
    postContentBulkActionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/content/search',
    getContentSearchHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
