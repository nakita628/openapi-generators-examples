import { Hono } from 'hono'
import {
  getMaintenanceHandler,
  getMaintenanceMaintenanceRunIDHandler,
  patchMaintenanceMaintenanceRunIDHandler,
  postMaintenanceMaintenanceRunIDTriggerHandler,
} from '../routes'

export const maintenanceHandler = new Hono()
  .get(
    '/maintenance',
    getMaintenanceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/maintenance/:maintenanceRunID',
    getMaintenanceMaintenanceRunIDHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/maintenance/:maintenanceRunID',
    patchMaintenanceMaintenanceRunIDHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/maintenance/:maintenanceRunID/trigger',
    postMaintenanceMaintenanceRunIDTriggerHandler(async (c) => { throw new Error('Not implemented') }),
  )
