import { Hono } from 'hono'
import {
  postV1DevicesQueryHandler,
  postV1DevicesReportStateAndNotificationHandler,
  postV1DevicesRequestSyncHandler,
  postV1DevicesSyncHandler,
  deleteV1AgentUserIdHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/devices:query',
    postV1DevicesQueryHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/devices:reportStateAndNotification',
    postV1DevicesReportStateAndNotificationHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/devices:requestSync',
    postV1DevicesRequestSyncHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/devices:sync',
    postV1DevicesSyncHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:agentUserId',
    deleteV1AgentUserIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
