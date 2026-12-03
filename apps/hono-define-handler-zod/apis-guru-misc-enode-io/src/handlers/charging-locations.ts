import { Hono } from 'hono'
import {
  getChargingLocationsHandler,
  postChargingLocationsHandler,
  getChargingLocationsChargingLocationIdHandler,
  putChargingLocationsChargingLocationIdHandler,
  deleteChargingLocationsChargingLocationIdHandler,
} from '../routes'

export const chargingLocationsHandler = new Hono()
  .get(
    '/charging-locations',
    getChargingLocationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/charging-locations',
    postChargingLocationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/charging-locations/:chargingLocationId',
    getChargingLocationsChargingLocationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/charging-locations/:chargingLocationId',
    putChargingLocationsChargingLocationIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/charging-locations/:chargingLocationId',
    deleteChargingLocationsChargingLocationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
