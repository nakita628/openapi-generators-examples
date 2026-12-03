import { Hono } from 'hono'
import { putCreateInfrastructureConfigurationHandler } from '../routes'

export const createInfrastructureConfigurationHandler = new Hono().put(
  '/CreateInfrastructureConfiguration',
  putCreateInfrastructureConfigurationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
