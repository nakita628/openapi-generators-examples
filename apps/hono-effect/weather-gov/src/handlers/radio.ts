import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const radioHandler = new Hono()
  .get(
    '/radio',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ cursor: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radio/:callSign',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ callSign: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/radio/:callSign/broadcast',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ callSign: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
