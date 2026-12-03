import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { IntegrationRequestSchema } from '../components'

export const integrationsHandler = new Hono().post(
  '/integrations/',
  sValidator('query', type({ 'format?': "'json' | 'xlsx'" })),
  sValidator('json', IntegrationRequestSchema),
  sValidator('form', IntegrationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
