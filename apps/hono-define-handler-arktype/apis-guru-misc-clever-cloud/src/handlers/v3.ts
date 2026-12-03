import { Hono } from 'hono'
import {
  getV3LogsAppIdHandler,
  getV3LogsAppIdDrainsHandler,
  postV3LogsAppIdDrainsHandler,
  getV3LogsAppIdDrainsIdOrUrlHandler,
  deleteV3LogsAppIdDrainsIdOrUrlHandler,
  getV3LogsAppIdLogsChunkedHandler,
  getV3LogsAppIdLogsSocketHandler,
} from '../routes'

export const v3Handler = new Hono()
  .get(
    '/v3/logs/:appId',
    getV3LogsAppIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/logs/:appId/drains',
    getV3LogsAppIdDrainsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/logs/:appId/drains',
    postV3LogsAppIdDrainsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/logs/:appId/drains/:idOrUrl',
    getV3LogsAppIdDrainsIdOrUrlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v3/logs/:appId/drains/:idOrUrl',
    deleteV3LogsAppIdDrainsIdOrUrlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/logs/:appId/logs-chunked',
    getV3LogsAppIdLogsChunkedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/logs/:appId/logs-socket',
    getV3LogsAppIdLogsSocketHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
