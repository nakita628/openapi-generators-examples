import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  TaxRateUpdateRequestSchema,
  TaxRatesCreateRequestSchema,
  TaxSettingsUpdateRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .get('/v1/taxes', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/taxes',
    sValidator('json', Schema.toStandardSchemaV1(TaxRatesCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/taxes/count', (c) => { throw new Error('Not implemented') })
  .get('/v1/taxes/settings', (c) => { throw new Error('Not implemented') })
  .put(
    '/v1/taxes/settings',
    sValidator('json', Schema.toStandardSchemaV1(TaxSettingsUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/taxes/:taxRateUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ taxRateUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/taxes/:taxRateUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ taxRateUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TaxRateUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/taxes/:taxRateUuid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ taxRateUuid: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
