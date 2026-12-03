import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const dbaasIntegrationSettingsHandler = new Hono().get(
  '/dbaas-integration-settings/:integration-type/:source-type/:dest-type',
  sValidator(
    'param',
    type({ 'integration-type': 'string', 'source-type': 'string', 'dest-type': 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
