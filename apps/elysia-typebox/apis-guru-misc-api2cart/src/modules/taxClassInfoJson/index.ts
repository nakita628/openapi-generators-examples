import { Elysia } from 'elysia'
import {
  TaxClassSchema,
  TaxClassCountriesSchema,
  TaxClassRateSchema,
  TaxClassStatesSchema,
  TaxClassZipCodesSchema,
  TaxClassZipCodesRangeSchema,
} from '../../components/schemas'
import { TaxClassInfoJsonModel } from './model'

export const taxClassInfoJson = new Elysia()
  .model({
    TaxClass: TaxClassSchema,
    TaxClassCountries: TaxClassCountriesSchema,
    TaxClassRate: TaxClassRateSchema,
    TaxClassStates: TaxClassStatesSchema,
    TaxClassZipCodes: TaxClassZipCodesSchema,
    TaxClassZipCodesRange: TaxClassZipCodesRangeSchema,
  })
  .get('/tax.class.info.json', ({ query }) => { throw new Error('Not implemented') }, {
    query: TaxClassInfoJsonModel.TaxClassInfoQuery,
    response: { 200: TaxClassInfoJsonModel.TaxClassInfoResponse200 },
    detail: {
      tags: ['tax'],
      description: 'Get info about tax',
      operationId: 'TaxClassInfo',
      security: [{ api_key: [], store_key: [] }],
    },
  })
