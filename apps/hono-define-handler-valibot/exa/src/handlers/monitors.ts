import { Hono } from 'hono'
import {
  getMonitorsHandler,
  postMonitorsHandler,
  postMonitorsBatchHandler,
  getMonitorsIdHandler,
  deleteMonitorsIdHandler,
  patchMonitorsIdHandler,
  postMonitorsIdTriggerHandler,
  getMonitorsIdRunsHandler,
  getMonitorsIdRunsRunIdHandler,
} from '../routes'

export const monitorsHandler = new Hono()
  .get(
    '/monitors',
    getMonitorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/monitors',
    postMonitorsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/monitors/batch',
    postMonitorsBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/monitors/:id',
    getMonitorsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/monitors/:id',
    deleteMonitorsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/monitors/:id',
    patchMonitorsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/monitors/:id/trigger',
    postMonitorsIdTriggerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/monitors/:id/runs',
    getMonitorsIdRunsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/monitors/:id/runs/:runId',
    getMonitorsIdRunsRunIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
