import { Hono } from 'hono'
import { postListDistributionConfigurationsHandler } from '../routes'

export const listDistributionConfigurationsHandler = new Hono().post(
  '/ListDistributionConfigurations',
  postListDistributionConfigurationsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
