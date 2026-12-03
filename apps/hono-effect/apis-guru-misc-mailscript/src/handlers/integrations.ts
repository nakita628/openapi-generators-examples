import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const integrationsHandler = new Hono()
  .get('/integrations', (c) => { throw new Error('Not implemented') })
  .delete(
    '/integrations/:integration',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ integration: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
