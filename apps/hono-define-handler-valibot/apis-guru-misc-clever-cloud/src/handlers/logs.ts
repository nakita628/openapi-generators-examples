import { Hono } from 'hono'
import {
  getLogsDrainsHandler,
  putLogsDrainsDrainIdHandler,
  getLogsLogsChunkedAppIdHandler,
  getLogsLogsSocketAppIdHandler,
  getLogsAppIdHandler,
  getLogsAppIdDrainsHandler,
  postLogsAppIdDrainsHandler,
  getLogsAppIdDrainsIdOrUrlHandler,
  deleteLogsAppIdDrainsIdOrUrlHandler,
  getLogsAppIdSseHandler,
} from '../routes'

export const logsHandler = new Hono()
  .get(
    '/logs/drains',
    getLogsDrainsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/logs/drains/:drainId',
    putLogsDrainsDrainIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/logs/logs-chunked/:appId',
    getLogsLogsChunkedAppIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/logs/logs-socket/:appId',
    getLogsLogsSocketAppIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/logs/:appId',
    getLogsAppIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/logs/:appId/drains',
    getLogsAppIdDrainsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/logs/:appId/drains',
    postLogsAppIdDrainsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/logs/:appId/drains/:idOrUrl',
    getLogsAppIdDrainsIdOrUrlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/logs/:appId/drains/:idOrUrl',
    deleteLogsAppIdDrainsIdOrUrlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/logs/:appId/sse',
    getLogsAppIdSseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
