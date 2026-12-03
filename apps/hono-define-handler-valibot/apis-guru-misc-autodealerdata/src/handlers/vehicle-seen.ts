import { Hono } from 'hono'
import { getVehicleSeenHandler } from '../routes'

export const vehicleSeenHandler = new Hono().get(
  '/vehicleSeen',
  getVehicleSeenHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
