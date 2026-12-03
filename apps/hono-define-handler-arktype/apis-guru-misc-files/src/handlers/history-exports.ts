import { Hono } from 'hono'
import { postHistoryExportsHandler, getHistoryExportsIdHandler } from '../routes'

export const historyExportsHandler = new Hono()
  .post(
    '/history_exports',
    postHistoryExportsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/history_exports/:id',
    getHistoryExportsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
