import { Hono } from 'hono'
import { postDownloadArchiveHandler, postDownloadInfoHandler } from '../routes'

export const downloadHandler = new Hono()
  .post(
    '/download/archive',
    postDownloadArchiveHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/download/info',
    postDownloadInfoHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
