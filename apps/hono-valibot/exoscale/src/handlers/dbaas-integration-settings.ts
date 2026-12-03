import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const dbaasIntegrationSettingsHandler = new Hono().get(
  '/dbaas-integration-settings/:integration-type/:source-type/:dest-type',
  sValidator(
    'param',
    v.object({
      'integration-type': v.string(),
      'source-type': v.string(),
      'dest-type': v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
