import { Hono } from 'hono'
import {
  putTrafficDistributionGroupHandler,
  getTrafficDistributionGroupTrafficDistributionGroupIdHandler,
  deleteTrafficDistributionGroupTrafficDistributionGroupIdHandler,
} from '../routes'

export const trafficDistributionGroupHandler = new Hono()
  .put(
    '/traffic-distribution-group',
    putTrafficDistributionGroupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/traffic-distribution-group/:TrafficDistributionGroupId',
    getTrafficDistributionGroupTrafficDistributionGroupIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/traffic-distribution-group/:TrafficDistributionGroupId',
    deleteTrafficDistributionGroupTrafficDistributionGroupIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
