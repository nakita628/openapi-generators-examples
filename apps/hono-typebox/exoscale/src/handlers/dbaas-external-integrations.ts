import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DbaasServiceNameSchema } from '../components'

export const dbaasExternalIntegrationsHandler = new Hono().get(
  '/dbaas-external-integrations/:service-name',
  tbValidator('param', Type.Object({ 'service-name': DbaasServiceNameSchema })),
  (c) => { throw new Error('Not implemented') },
)
