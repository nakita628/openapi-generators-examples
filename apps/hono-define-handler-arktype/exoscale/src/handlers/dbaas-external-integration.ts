import { Hono } from 'hono'
import { getDbaasExternalIntegrationIntegrationIdHandler } from '../routes'

export const dbaasExternalIntegrationHandler = new Hono().get(
  '/dbaas-external-integration/:integration-id',
  getDbaasExternalIntegrationIntegrationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
