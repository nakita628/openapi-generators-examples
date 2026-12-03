import { Hono } from 'hono'
import {
  getLogsHandler,
  optionsLogsHandler,
  getLogsLogIdHandler,
  optionsLogsLogIdHandler,
} from '../routes'

export const logsHandler = new Hono()
  .get(
    '/logs',
    getLogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/logs',
    optionsLogsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/logs/:logId',
    getLogsLogIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/logs/:logId',
    optionsLogsLogIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
