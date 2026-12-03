import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  TaxRateUpdateRequestSchema,
  TaxRatesCreateRequestSchema,
  TaxSettingsUpdateRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .get('/v1/taxes', (c) => { throw new Error('Not implemented') })
  .post('/v1/taxes', tbValidator('json', TaxRatesCreateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/taxes/count', (c) => { throw new Error('Not implemented') })
  .get('/v1/taxes/settings', (c) => { throw new Error('Not implemented') })
  .put('/v1/taxes/settings', tbValidator('json', TaxSettingsUpdateRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/taxes/:taxRateUuid',
    tbValidator('param', Type.Object({ taxRateUuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/taxes/:taxRateUuid',
    tbValidator('param', Type.Object({ taxRateUuid: Type.String({ format: 'uuid' }) })),
    tbValidator('json', TaxRateUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/taxes/:taxRateUuid',
    tbValidator('param', Type.Object({ taxRateUuid: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
