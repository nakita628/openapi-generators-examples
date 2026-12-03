import { Elysia } from 'elysia'
import {
  EarningsRateSchema,
  EarningsRateObjectSchema,
  EarningsRatesSchema,
  InvalidFieldSchema,
  PaginationSchema,
  ProblemSchema,
} from '../../components/schemas'
import { EarningsratesModel } from './model'

export const earningsrates = new Elysia()
  .model({
    EarningsRate: EarningsRateSchema,
    EarningsRateObject: EarningsRateObjectSchema,
    EarningsRates: EarningsRatesSchema,
    InvalidField: InvalidFieldSchema,
    Pagination: PaginationSchema,
    Problem: ProblemSchema,
  })
  .get('/EarningsRates', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: EarningsratesModel.getEarningsRatesQuery,
    headers: EarningsratesModel.getEarningsRatesHeaders,
    response: { 200: 'EarningsRates' },
    detail: {
      tags: ['PayrollNz'],
      summary: 'Retrieves earnings rates',
      operationId: 'getEarningsRates',
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
    },
  })
  .post('/EarningsRates', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: EarningsratesModel.createEarningsRateHeaders,
    body: 'EarningsRate',
    response: { 200: 'EarningsRateObject', 400: 'Problem' },
    detail: {
      tags: ['PayrollNz'],
      summary: 'Creates a new earnings rate',
      operationId: 'createEarningsRate',
      security: [{ OAuth2: ['payroll.settings'] }],
    },
  })
  .get('/EarningsRates/:EarningsRateID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EarningsratesModel.getEarningsRateParams,
    headers: EarningsratesModel.getEarningsRateHeaders,
    response: { 200: 'EarningsRateObject' },
    detail: {
      tags: ['PayrollNz'],
      summary: 'Retrieves a specific earnings rates by using a unique earnings rate id',
      operationId: 'getEarningsRate',
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
    },
  })
