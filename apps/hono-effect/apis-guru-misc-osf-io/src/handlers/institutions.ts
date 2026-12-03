import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const institutionsHandler = new Hono()
  .get('/institutions/', (c) => { throw new Error('Not implemented') })
  .get(
    '/institutions/:institution_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ institution_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/institutions/:institution_id/nodes/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ institution_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/institutions/:institution_id/registrations/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ institution_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/institutions/:institution_id/users/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ institution_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
