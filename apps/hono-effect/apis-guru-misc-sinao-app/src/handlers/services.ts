import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const servicesHandler = new Hono()
  .post(
    '/services/collector',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_identifiant: Schema.String,
          collector_key: Schema.String,
          invoice: Schema.instanceOf(File),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/vies/:siren',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ siren: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
