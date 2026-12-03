import { Hono } from 'hono'
import { postLogsStderrHandler, postLogsStreamHandler, deleteLogsStreamHandler } from '../routes'

export const logsHandler = new Hono()
  .post(
    '/logs/stderr',
    postLogsStderrHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/logs/stream',
    postLogsStreamHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/logs/stream',
    deleteLogsStreamHandler(async (c) => { throw new Error('Not implemented') }),
  )
