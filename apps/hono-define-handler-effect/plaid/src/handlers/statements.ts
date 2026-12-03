import { Hono } from 'hono'
import {
  postStatementsListHandler,
  postStatementsDownloadHandler,
  postStatementsRefreshHandler,
} from '../routes'

export const statementsHandler = new Hono()
  .post(
    '/statements/list',
    postStatementsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/statements/download',
    postStatementsDownloadHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/statements/refresh',
    postStatementsRefreshHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
