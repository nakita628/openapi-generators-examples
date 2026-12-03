import { Elysia, t } from 'elysia'
import {
  APIExceptionSchema,
  SuperFundSchema,
  SuperFundTypeSchema,
  SuperFundsSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { SuperfundsModel } from './model'

export const superfunds = new Elysia()
  .model({
    APIException: APIExceptionSchema,
    SuperFund: SuperFundSchema,
    SuperFundType: SuperFundTypeSchema,
    SuperFunds: SuperFundsSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/Superfunds', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SuperfundsModel.getSuperfundsQuery,
    headers: SuperfundsModel.getSuperfundsHeaders,
    response: { 200: 'SuperFunds', 400: 'APIException' },
    detail: {
      tags: ['PayrollAu'],
      summary: 'Retrieves superfunds',
      operationId: 'getSuperfunds',
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
    },
  })
  .post('/Superfunds', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SuperfundsModel.createSuperfundHeaders,
    body: SuperfundsModel.createSuperfundBody,
    response: { 200: 'SuperFunds', 400: t.Void() },
    detail: {
      tags: ['PayrollAu'],
      summary: 'Creates a superfund',
      operationId: 'createSuperfund',
      security: [{ OAuth2: ['payroll.settings'] }],
    },
  })
  .get('/Superfunds/:SuperFundID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SuperfundsModel.getSuperfundParams,
    headers: SuperfundsModel.getSuperfundHeaders,
    response: { 200: 'SuperFunds' },
    detail: {
      tags: ['PayrollAu'],
      summary: 'Retrieves a superfund by using a unique superfund ID',
      operationId: 'getSuperfund',
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
    },
  })
  .post('/Superfunds/:SuperFundID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: SuperfundsModel.updateSuperfundParams,
    headers: SuperfundsModel.updateSuperfundHeaders,
    body: SuperfundsModel.updateSuperfundBody,
    response: { 200: 'SuperFunds' },
    detail: {
      tags: ['PayrollAu'],
      summary: 'Updates a superfund',
      description: 'Update properties on a single Superfund',
      operationId: 'updateSuperfund',
      security: [{ OAuth2: ['payroll.settings'] }],
    },
  })
