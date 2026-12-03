import { Hono } from 'hono'
import {
  getToolsHandler,
  postToolsHandler,
  getToolsNameHandler,
  putToolsNameHandler,
  deleteToolsNameHandler,
  getToolsNameStatusHandler,
  getToolsNameLogsHandler,
} from '../routes'

export const toolsHandler = new Hono()
  .get(
    '/tools',
    getToolsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tools',
    postToolsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tools/:name',
    getToolsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tools/:name',
    putToolsNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tools/:name',
    deleteToolsNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tools/:name/status',
    getToolsNameStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tools/:name/logs',
    getToolsNameLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
