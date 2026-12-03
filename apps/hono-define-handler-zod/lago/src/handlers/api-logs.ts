import { Hono } from 'hono'
import { getApiLogsHandler, getApiLogsRequestIdHandler } from '../routes'

export const apiLogsHandler = new Hono()
  .get(
    '/api_logs',
    getApiLogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api_logs/:request_id',
    getApiLogsRequestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
