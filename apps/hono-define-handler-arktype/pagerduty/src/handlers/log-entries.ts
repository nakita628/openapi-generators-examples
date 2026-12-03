import { Hono } from 'hono'
import {
  getLogEntriesHandler,
  getLogEntriesIdHandler,
  putLogEntriesIdChannelHandler,
} from '../routes'

export const logEntriesHandler = new Hono()
  .get(
    '/log_entries',
    getLogEntriesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/log_entries/:id',
    getLogEntriesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/log_entries/:id/channel',
    putLogEntriesIdChannelHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
