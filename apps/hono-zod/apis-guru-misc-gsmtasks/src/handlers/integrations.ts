import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { IntegrationRequestSchema } from '../components'

export const integrationsHandler = new Hono().post(
  '/integrations/',
  sValidator('query', z.object({ format: z.enum(['json', 'xlsx']).exactOptional() })),
  sValidator('json', IntegrationRequestSchema),
  sValidator('form', IntegrationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
