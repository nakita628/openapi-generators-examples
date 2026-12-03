import { Hono } from 'hono'
import { putUpdateInfrastructureConfigurationHandler } from '../routes'

export const updateInfrastructureConfigurationHandler = new Hono().put(
  '/UpdateInfrastructureConfiguration',
  putUpdateInfrastructureConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
