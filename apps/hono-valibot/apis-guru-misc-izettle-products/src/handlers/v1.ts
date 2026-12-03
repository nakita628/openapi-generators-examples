import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  TaxRateUpdateRequestSchema,
  TaxRatesCreateRequestSchema,
  TaxSettingsUpdateRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .get('/v1/taxes', (c) => { throw new Error('Not implemented') })
  .post('/v1/taxes', sValidator('json', TaxRatesCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/taxes/count', (c) => { throw new Error('Not implemented') })
  .get('/v1/taxes/settings', (c) => { throw new Error('Not implemented') })
  .put('/v1/taxes/settings', sValidator('json', TaxSettingsUpdateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/taxes/:taxRateUuid',
    sValidator(
      'param',
      v.object({
        taxRateUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/taxes/:taxRateUuid',
    sValidator(
      'param',
      v.object({
        taxRateUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', TaxRateUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/taxes/:taxRateUuid',
    sValidator(
      'param',
      v.object({
        taxRateUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
