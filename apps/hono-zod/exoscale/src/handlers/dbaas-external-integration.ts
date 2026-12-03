import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const dbaasExternalIntegrationHandler = new Hono().get(
  '/dbaas-external-integration/:integration-id',
  sValidator('param', z.object({ 'integration-id': z.uuid() })),
  (c) => { throw new Error('Not implemented') },
)
