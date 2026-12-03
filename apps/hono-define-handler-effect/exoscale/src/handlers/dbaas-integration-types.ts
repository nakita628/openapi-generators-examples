import { Hono } from 'hono'
import { getDbaasIntegrationTypesHandler } from '../routes'

export const dbaasIntegrationTypesHandler = new Hono().get(
  '/dbaas-integration-types',
  getDbaasIntegrationTypesHandler(async (c) => { throw new Error('Not implemented') }),
)
