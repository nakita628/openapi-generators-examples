import { Hono } from 'hono'
import {
  getAdaptersHandler,
  postAdaptersHandler,
  getAdaptersNameHandler,
  putAdaptersNameHandler,
  deleteAdaptersNameHandler,
  getAdaptersNameStatusHandler,
  getAdaptersNameLogsHandler,
  postAdaptersNameMcpHandler,
} from '../routes'

export const adaptersHandler = new Hono()
  .get(
    '/adapters',
    getAdaptersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/adapters',
    postAdaptersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/adapters/:name',
    getAdaptersNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/adapters/:name',
    putAdaptersNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/adapters/:name',
    deleteAdaptersNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/adapters/:name/status',
    getAdaptersNameStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/adapters/:name/logs',
    getAdaptersNameLogsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/adapters/:name/mcp',
    postAdaptersNameMcpHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
