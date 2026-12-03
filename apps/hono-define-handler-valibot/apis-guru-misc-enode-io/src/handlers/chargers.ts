import { Hono } from 'hono'
import {
  getChargersHandler,
  getChargersChargerIdHandler,
  postChargersChargerIdChargingHandler,
} from '../routes'

export const chargersHandler = new Hono()
  .get(
    '/chargers',
    getChargersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/chargers/:chargerId',
    getChargersChargerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/chargers/:chargerId/charging',
    postChargersChargerIdChargingHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
