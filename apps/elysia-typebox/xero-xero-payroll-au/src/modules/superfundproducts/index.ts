import { Elysia } from 'elysia'
import {
  APIExceptionSchema,
  SuperFundProductSchema,
  SuperFundProductsSchema,
} from '../../components/schemas'
import { SuperfundproductsModel } from './model'

export const superfundproducts = new Elysia()
  .model({
    APIException: APIExceptionSchema,
    SuperFundProduct: SuperFundProductSchema,
    SuperFundProducts: SuperFundProductsSchema,
  })
  .get('/SuperfundProducts', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SuperfundproductsModel.getSuperfundProductsQuery,
    headers: SuperfundproductsModel.getSuperfundProductsHeaders,
    response: { 200: 'SuperFundProducts', 400: 'APIException' },
    detail: {
      tags: ['PayrollAu'],
      summary: 'Retrieves superfund products',
      operationId: 'getSuperfundProducts',
      security: [{ OAuth2: ['payroll.settings', 'payroll.settings.read'] }],
    },
  })
