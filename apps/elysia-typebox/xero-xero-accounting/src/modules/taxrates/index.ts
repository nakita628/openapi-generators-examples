import { Elysia } from 'elysia'
import {
  ElementSchema,
  ErrorSchema,
  TaxComponentSchema,
  TaxRateSchema,
  TaxRatesSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { TaxratesModel } from './model'

export const taxrates = new Elysia()
  .model({
    Element: ElementSchema,
    Error: ErrorSchema,
    TaxComponent: TaxComponentSchema,
    TaxRate: TaxRateSchema,
    TaxRates: TaxRatesSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/TaxRates', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TaxratesModel.getTaxRatesQuery,
    headers: TaxratesModel.getTaxRatesHeaders,
    response: { 200: 'TaxRates' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves tax rates',
      operationId: 'getTaxRates',
      security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
    },
  })
  .put('/TaxRates', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TaxratesModel.createTaxRatesHeaders,
    body: 'TaxRates',
    response: { 200: 'TaxRates', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Creates one or more tax rates',
      operationId: 'createTaxRates',
      security: [{ OAuth2: ['accounting.settings'] }],
    },
  })
  .post('/TaxRates', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: TaxratesModel.updateTaxRateHeaders,
    body: 'TaxRates',
    response: { 200: 'TaxRates', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Updates tax rates',
      operationId: 'updateTaxRate',
      security: [{ OAuth2: ['accounting.settings'] }],
    },
  })
  .get('/TaxRates/:TaxType', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TaxratesModel.getTaxRateByTaxTypeParams,
    headers: TaxratesModel.getTaxRateByTaxTypeHeaders,
    response: { 200: 'TaxRates' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves a specific tax rate according to given TaxType code',
      operationId: 'getTaxRateByTaxType',
      security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
    },
  })
