import { Hono } from 'hono'
import {
  getTrafficCountsSegmentIdHandler,
  getTrafficRoadsNearestLatitudeLongitudeHandler,
} from '../routes'

export const trafficHandler = new Hono()
  .get(
    '/traffic/counts/:segment_id',
    getTrafficCountsSegmentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/traffic/roads/nearest/:latitude/:longitude',
    getTrafficRoadsNearestLatitudeLongitudeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
