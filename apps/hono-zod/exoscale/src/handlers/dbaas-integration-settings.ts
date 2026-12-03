import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const dbaasIntegrationSettingsHandler = new Hono().get(
  '/dbaas-integration-settings/:integration-type/:source-type/:dest-type',
  sValidator(
    'param',
    z.object({
      'integration-type': z.string(),
      'source-type': z.string(),
      'dest-type': z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
