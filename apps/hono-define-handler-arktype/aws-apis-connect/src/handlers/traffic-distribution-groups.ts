import { Hono } from 'hono'
import { getTrafficDistributionGroupsHandler } from '../routes'

export const trafficDistributionGroupsHandler = new Hono().get(
  '/traffic-distribution-groups',
  getTrafficDistributionGroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
