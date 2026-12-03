import { Hono } from 'hono'
import {
  getV1TaxesHandler,
  postV1TaxesHandler,
  getV1TaxesCountHandler,
  getV1TaxesSettingsHandler,
  putV1TaxesSettingsHandler,
  getV1TaxesTaxRateUuidHandler,
  putV1TaxesTaxRateUuidHandler,
  deleteV1TaxesTaxRateUuidHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/taxes',
    getV1TaxesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/taxes',
    postV1TaxesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/taxes/count',
    getV1TaxesCountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/taxes/settings',
    getV1TaxesSettingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/taxes/settings',
    putV1TaxesSettingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/taxes/:taxRateUuid',
    getV1TaxesTaxRateUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/taxes/:taxRateUuid',
    putV1TaxesTaxRateUuidHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/taxes/:taxRateUuid',
    deleteV1TaxesTaxRateUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
