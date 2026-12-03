import { Hono } from 'hono'
import { getGetDistributionConfigurationDistributionConfigurationArnHandler } from '../routes'

export const getDistributionConfigurationDistributionConfigurationArnHandler = new Hono().get(
  '/GetDistributionConfiguration#distributionConfigurationArn',
  getGetDistributionConfigurationDistributionConfigurationArnHandler(
    async (c, { query, header }) => { throw new Error('Not implemented') },
  ),
)
