import { Hono } from 'hono'
import {
  getMonitorsHandler,
  postMonitorsHandler,
  getMonitorsMonitorUidHandler,
  putMonitorsMonitorUidHandler,
  deleteMonitorsMonitorUidHandler,
  postMonitorsMonitorUidRunHandler,
} from '../routes'

export const monitorsHandler = new Hono()
  .get(
    '/monitors',
    getMonitorsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/monitors',
    postMonitorsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/monitors/:monitor_uid',
    getMonitorsMonitorUidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/monitors/:monitor_uid',
    putMonitorsMonitorUidHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/monitors/:monitor_uid',
    deleteMonitorsMonitorUidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/monitors/:monitor_uid/run',
    postMonitorsMonitorUidRunHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
