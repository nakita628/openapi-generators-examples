import { Hono } from 'hono'
import {
  getActionDownloadDBLogFilePortionHandler,
  postActionDownloadDBLogFilePortionHandler,
} from '../routes'

export const actionDownloadDbLogFilePortionHandler = new Hono()
  .get(
    '/#Action=DownloadDBLogFilePortion',
    getActionDownloadDBLogFilePortionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DownloadDBLogFilePortion',
    postActionDownloadDBLogFilePortionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
