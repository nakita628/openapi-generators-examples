import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const dbaasIntegrationSettingsHandler = new Hono().get(
  '/dbaas-integration-settings/:integration-type/:source-type/:dest-type',
  tbValidator(
    'param',
    Type.Object({
      'integration-type': Type.String(),
      'source-type': Type.String(),
      'dest-type': Type.String(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
