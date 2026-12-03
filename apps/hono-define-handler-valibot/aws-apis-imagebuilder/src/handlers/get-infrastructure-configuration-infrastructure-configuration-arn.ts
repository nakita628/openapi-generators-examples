import { Hono } from 'hono'
import { getGetInfrastructureConfigurationInfrastructureConfigurationArnHandler } from '../routes'

export const getInfrastructureConfigurationInfrastructureConfigurationArnHandler = new Hono().get(
  '/GetInfrastructureConfiguration#infrastructureConfigurationArn',
  getGetInfrastructureConfigurationInfrastructureConfigurationArnHandler(
    async (c, { query, header }) => { throw new Error('Not implemented') },
  ),
)
