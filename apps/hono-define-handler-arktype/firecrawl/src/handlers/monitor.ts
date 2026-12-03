import { Hono } from 'hono'
import {
  getMonitorHandler,
  postMonitorHandler,
  getMonitorMonitorIdHandler,
  deleteMonitorMonitorIdHandler,
  patchMonitorMonitorIdHandler,
  postMonitorMonitorIdRunHandler,
  getMonitorMonitorIdChecksHandler,
  getMonitorMonitorIdChecksCheckIdHandler,
} from '../routes'

export const monitorHandler = new Hono()
  .get(
    '/monitor',
    getMonitorHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/monitor',
    postMonitorHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/monitor/:monitorId',
    getMonitorMonitorIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/monitor/:monitorId',
    deleteMonitorMonitorIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/monitor/:monitorId',
    patchMonitorMonitorIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/monitor/:monitorId/run',
    postMonitorMonitorIdRunHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/monitor/:monitorId/checks',
    getMonitorMonitorIdChecksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/monitor/:monitorId/checks/:checkId',
    getMonitorMonitorIdChecksCheckIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
