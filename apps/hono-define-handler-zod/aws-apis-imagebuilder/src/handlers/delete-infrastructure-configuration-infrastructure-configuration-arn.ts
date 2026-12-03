import { Hono } from 'hono'
import { deleteDeleteInfrastructureConfigurationInfrastructureConfigurationArnHandler } from '../routes'

export const deleteInfrastructureConfigurationInfrastructureConfigurationArnHandler =
  new Hono().delete(
    '/DeleteInfrastructureConfiguration#infrastructureConfigurationArn',
    deleteDeleteInfrastructureConfigurationInfrastructureConfigurationArnHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
