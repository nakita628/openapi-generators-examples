import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { IntegrationModelGetSchema } from '../components'

export const integrationsHandler = new Hono()
  .get('/integrations/', (c) => { throw new Error('Not implemented') })
  .post(
    '/integrations/',
    sValidator('json', Schema.toStandardSchemaV1(IntegrationModelGetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:integration_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ integration_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integrations/:integration_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ integration_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/integrations/:integration_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ integration_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(IntegrationModelGetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:integration_id/activate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ integration_id: Schema.String })),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ secret: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
