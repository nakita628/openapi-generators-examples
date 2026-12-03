import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ taxRateUuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/taxes/:taxRateUuid',
    sValidator('param', type({ taxRateUuid: 'string.uuid' })),
    sValidator('json', TaxRateUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/taxes/:taxRateUuid',
    sValidator('param', type({ taxRateUuid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
