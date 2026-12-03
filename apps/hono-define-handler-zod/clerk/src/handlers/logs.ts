import { Hono } from 'hono'
import {
  getLogsHandler,
  getLogsSchemasHandler,
  getLogsTypesHandler,
  getLogsGroupsGroupIdEventsHandler,
  getLogsEventTimeAndIdHandler,
} from '../routes'

export const logsHandler = new Hono()
  .get(
    '/logs',
    getLogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/logs/schemas',
    getLogsSchemasHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/logs/types',
    getLogsTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/logs/groups/:group_id/events',
    getLogsGroupsGroupIdEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/logs/:event_time_and_id',
    getLogsEventTimeAndIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
