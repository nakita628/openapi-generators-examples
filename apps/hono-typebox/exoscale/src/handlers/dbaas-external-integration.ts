import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const dbaasExternalIntegrationHandler = new Hono().get(
  '/dbaas-external-integration/:integration-id',
  tbValidator('param', Type.Object({ 'integration-id': Type.String({ format: 'uuid' }) })),
  (c) => { throw new Error('Not implemented') },
)
