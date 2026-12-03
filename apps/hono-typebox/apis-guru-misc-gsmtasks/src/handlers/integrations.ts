import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { IntegrationRequestSchema } from '../components'

export const integrationsHandler = new Hono().post(
  '/integrations/',
  tbValidator(
    'query',
    Type.Object({
      format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xlsx')])),
    }),
  ),
  tbValidator('json', IntegrationRequestSchema),
  tbValidator('form', IntegrationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
