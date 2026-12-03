import { Hono } from 'hono'
import { putUpdateDistributionConfigurationHandler } from '../routes'

export const updateDistributionConfigurationHandler = new Hono().put(
  '/UpdateDistributionConfiguration',
  putUpdateDistributionConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
