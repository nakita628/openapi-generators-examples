import { Hono } from 'hono'
import { putCreateDistributionConfigurationHandler } from '../routes'

export const createDistributionConfigurationHandler = new Hono().put(
  '/CreateDistributionConfiguration',
  putCreateDistributionConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
