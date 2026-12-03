import { Hono } from 'hono'
import { getConfigHandler, postConfigHandler, getConfigLogsHandler } from '../routes'

export const configHandler = new Hono()
  .get(
    '/config',
    getConfigHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/config',
    postConfigHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/config/logs',
    getConfigLogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
