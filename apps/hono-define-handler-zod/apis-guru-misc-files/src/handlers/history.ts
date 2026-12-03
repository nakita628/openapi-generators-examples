import { Hono } from 'hono'
import {
  getHistoryHandler,
  getHistoryFilesPathHandler,
  getHistoryFoldersPathHandler,
  getHistoryLoginHandler,
  getHistoryUsersUserIdHandler,
} from '../routes'

export const historyHandler = new Hono()
  .get(
    '/history',
    getHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/history/files/:path',
    getHistoryFilesPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/history/folders/:path',
    getHistoryFoldersPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/history/login',
    getHistoryLoginHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/history/users/:user_id',
    getHistoryUsersUserIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
