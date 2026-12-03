import { Hono } from 'hono'
import { getTrafficDistributionIdHandler, putTrafficDistributionIdHandler } from '../routes'

export const trafficDistributionHandler = new Hono()
  .get(
    '/traffic-distribution/:Id',
    getTrafficDistributionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/traffic-distribution/:Id',
    putTrafficDistributionIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
