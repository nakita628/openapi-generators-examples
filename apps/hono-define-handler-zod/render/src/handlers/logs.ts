import { Hono } from 'hono'
import {
  getLogsHandler,
  getLogsSubscribeHandler,
  getLogsValuesHandler,
  getLogsStreamsOwnerOwnerIdHandler,
  putLogsStreamsOwnerOwnerIdHandler,
  deleteLogsStreamsOwnerOwnerIdHandler,
  getLogsStreamsResourceHandler,
  getLogsStreamsResourceResourceIdHandler,
  putLogsStreamsResourceResourceIdHandler,
  deleteLogsStreamsResourceResourceIdHandler,
} from '../routes'

export const logsHandler = new Hono()
  .get(
    '/logs',
    getLogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/logs/subscribe',
    getLogsSubscribeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/logs/values',
    getLogsValuesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/logs/streams/owner/:ownerId',
    getLogsStreamsOwnerOwnerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/logs/streams/owner/:ownerId',
    putLogsStreamsOwnerOwnerIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/logs/streams/owner/:ownerId',
    deleteLogsStreamsOwnerOwnerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/logs/streams/resource',
    getLogsStreamsResourceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/logs/streams/resource/:resourceId',
    getLogsStreamsResourceResourceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/logs/streams/resource/:resourceId',
    putLogsStreamsResourceResourceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/logs/streams/resource/:resourceId',
    deleteLogsStreamsResourceResourceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
