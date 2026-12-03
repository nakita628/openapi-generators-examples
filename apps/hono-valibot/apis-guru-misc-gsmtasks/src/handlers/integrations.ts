import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { IntegrationRequestSchema } from '../components'

export const integrationsHandler = new Hono().post(
  '/integrations/',
  sValidator('query', v.partial(v.object({ format: v.picklist(['json', 'xlsx']) }))),
  sValidator('json', IntegrationRequestSchema),
  sValidator('form', IntegrationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
