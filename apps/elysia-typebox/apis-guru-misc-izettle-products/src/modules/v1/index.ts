import { Elysia, t } from 'elysia'
import {
  ConstraintViolationSchema,
  ErrorResponseSchema,
  TaxRateSchema,
  TaxRateProductCountSchema,
  TaxRateProductCountResponseSchema,
  TaxRateUpdateRequestSchema,
  TaxRatesCreateRequestSchema,
  TaxRatesResponseSchema,
  TaxSettingsResponseSchema,
  TaxSettingsUpdateRequestSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    ConstraintViolation: ConstraintViolationSchema,
    ErrorResponse: ErrorResponseSchema,
    TaxRate: TaxRateSchema,
    TaxRateProductCount: TaxRateProductCountSchema,
    TaxRateProductCountResponse: TaxRateProductCountResponseSchema,
    TaxRateUpdateRequest: TaxRateUpdateRequestSchema,
    TaxRatesCreateRequest: TaxRatesCreateRequestSchema,
    TaxRatesResponse: TaxRatesResponseSchema,
    TaxSettingsResponse: TaxSettingsResponseSchema,
    TaxSettingsUpdateRequest: TaxSettingsUpdateRequestSchema,
  })
  .get('/v1/taxes', () => { throw new Error('Not implemented') }, {
    response: { 200: V1Model.getTaxRatesResponse200, 403: t.Void() },
    detail: {
      tags: ['taxes'],
      summary: 'Get all available tax rates',
      operationId: 'getTaxRates',
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
    },
  })
  .post('/v1/taxes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TaxRatesCreateRequest',
    response: { 201: 'TaxRatesResponse', 400: 'ErrorResponse', 403: t.Void() },
    detail: {
      tags: ['taxes'],
      summary: 'Create new tax rates',
      operationId: 'createTaxRates',
      security: [{ ZettleOauth: ['WRITE:PRODUCT'] }],
    },
  })
  .get('/v1/taxes/count', () => { throw new Error('Not implemented') }, {
    response: { 200: 'TaxRateProductCountResponse', 403: t.Void() },
    detail: {
      tags: ['taxes'],
      summary: 'Get all tax rates and a count of products associated with each',
      operationId: 'getProductCountForAllTaxes',
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
    },
  })
  .get('/v1/taxes/settings', () => { throw new Error('Not implemented') }, {
    response: { 200: 'TaxSettingsResponse', 403: t.Void() },
    detail: {
      tags: ['taxes'],
      summary: 'Get the organization tax settings ',
      operationId: 'getTaxSettings',
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
    },
  })
  .put('/v1/taxes/settings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TaxSettingsUpdateRequest',
    response: { 200: 'TaxSettingsResponse', 400: 'ErrorResponse', 403: t.Void() },
    detail: {
      tags: ['taxes'],
      summary: 'Update the organization tax settings',
      operationId: 'setTaxationMode',
      security: [{ ZettleOauth: ['WRITE:PRODUCT'] }],
    },
  })
  .get('/v1/taxes/:taxRateUuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getTaxRateParams,
    response: { 200: 'TaxRate', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['taxes'],
      summary: 'Get a single tax rate',
      operationId: 'getTaxRate',
      security: [{ ZettleOauth: ['READ:PRODUCT'] }],
    },
  })
  .put('/v1/taxes/:taxRateUuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.updateTaxRateParams,
    body: 'TaxRateUpdateRequest',
    response: { 200: 'TaxRate', 400: 'ErrorResponse', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['taxes'],
      summary: 'Update a single tax rate',
      operationId: 'updateTaxRate',
      security: [{ ZettleOauth: ['WRITE:PRODUCT'] }],
    },
  })
  .delete('/v1/taxes/:taxRateUuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.deleteTaxRateParams,
    response: { 204: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['taxes'],
      summary: 'Delete a single tax rate',
      operationId: 'deleteTaxRate',
      security: [{ ZettleOauth: ['WRITE:PRODUCT'] }],
    },
  })
