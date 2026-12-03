import { Hono } from 'hono'
import { getEnterpriseConfigurationsEnterpriseIdHandler } from '../routes'

export const enterpriseConfigurationsHandler = new Hono().get(
  '/enterprise_configurations/:enterprise_id',
  getEnterpriseConfigurationsEnterpriseIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
