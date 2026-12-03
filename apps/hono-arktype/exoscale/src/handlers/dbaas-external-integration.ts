import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const dbaasExternalIntegrationHandler = new Hono().get(
  '/dbaas-external-integration/:integration-id',
  sValidator('param', type({ 'integration-id': 'string.uuid' })),
  (c) => { throw new Error('Not implemented') },
)
