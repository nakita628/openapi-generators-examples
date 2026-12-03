import { Hono } from 'hono'
import { getVehicleIdsArrivalsHandler } from '../routes'

export const vehicleHandler = new Hono().get(
  '/Vehicle/:ids/Arrivals',
  getVehicleIdsArrivalsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
