import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const preprintProvidersHandler = new Hono()
  .get('/preprint_providers/', (c) => { throw new Error('Not implemented') })
  .get(
    '/preprint_providers/:preprint_provider_id/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ preprint_provider_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preprint_providers/:preprint_provider_id/licenses/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ preprint_provider_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preprint_providers/:preprint_provider_id/preprints/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ preprint_provider_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/preprint_providers/:preprint_provider_id/taxonomies/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ preprint_provider_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
