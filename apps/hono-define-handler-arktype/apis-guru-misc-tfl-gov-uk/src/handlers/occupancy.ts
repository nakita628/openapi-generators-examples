import { Hono } from 'hono'
import {
  getOccupancyBikePointsIdsHandler,
  getOccupancyCarParkHandler,
  getOccupancyCarParkIdHandler,
  getOccupancyChargeConnectorHandler,
  getOccupancyChargeConnectorIdsHandler,
} from '../routes'

export const occupancyHandler = new Hono()
  .get(
    '/Occupancy/BikePoints/:ids',
    getOccupancyBikePointsIdsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Occupancy/CarPark',
    getOccupancyCarParkHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Occupancy/CarPark/:id',
    getOccupancyCarParkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Occupancy/ChargeConnector',
    getOccupancyChargeConnectorHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Occupancy/ChargeConnector/:ids',
    getOccupancyChargeConnectorIdsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
