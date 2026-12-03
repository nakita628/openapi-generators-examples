import { Hono } from 'hono'
import { postListInfrastructureConfigurationsHandler } from '../routes'

export const listInfrastructureConfigurationsHandler = new Hono().post(
  '/ListInfrastructureConfigurations',
  postListInfrastructureConfigurationsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
