import { Hono } from 'hono'
import { deleteDeleteDistributionConfigurationDistributionConfigurationArnHandler } from '../routes'

export const deleteDistributionConfigurationDistributionConfigurationArnHandler = new Hono().delete(
  '/DeleteDistributionConfiguration#distributionConfigurationArn',
  deleteDeleteDistributionConfigurationDistributionConfigurationArnHandler(
    async (c, { query, header }) => { throw new Error('Not implemented') },
  ),
)
