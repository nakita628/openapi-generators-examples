import { Hono } from 'hono'
import {
  getApiEventsHandler,
  getApiLogsHandler,
  getApiLogsStreamHandler,
  postApiRunHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/events',
    getApiEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/logs',
    getApiLogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/logs/stream',
    getApiLogsStreamHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/run',
    postApiRunHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
