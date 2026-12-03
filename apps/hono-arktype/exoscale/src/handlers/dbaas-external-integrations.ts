import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DbaasServiceNameSchema } from '../components'

export const dbaasExternalIntegrationsHandler = new Hono().get(
  '/dbaas-external-integrations/:service-name',
  sValidator('param', type({ 'service-name': DbaasServiceNameSchema })),
  (c) => { throw new Error('Not implemented') },
)
