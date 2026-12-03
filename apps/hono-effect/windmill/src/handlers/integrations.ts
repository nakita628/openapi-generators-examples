import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const integrationsHandler = new Hono()
  .get(
    '/integrations/hub/list',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ kind: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/hub/:app/meta',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ app: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
