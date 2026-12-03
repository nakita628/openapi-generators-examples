import { Hono } from 'hono'
import {
  getHistoryHandler,
  getHistoryClientsHandler,
  getHistoryDatabaseHandler,
  getHistoryDatabaseClientsHandler,
} from '../routes'

export const historyHandler = new Hono()
  .get(
    '/history',
    getHistoryHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/history/clients',
    getHistoryClientsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/history/database',
    getHistoryDatabaseHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/history/database/clients',
    getHistoryDatabaseClientsHandler(async (c) => { throw new Error('Not implemented') }),
  )
