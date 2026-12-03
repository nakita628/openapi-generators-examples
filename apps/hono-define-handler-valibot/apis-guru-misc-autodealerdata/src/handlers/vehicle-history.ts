import { Hono } from 'hono'
import { getVehicleHistoryHandler } from '../routes'

export const vehicleHistoryHandler = new Hono().get(
  '/vehicleHistory',
  getVehicleHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
