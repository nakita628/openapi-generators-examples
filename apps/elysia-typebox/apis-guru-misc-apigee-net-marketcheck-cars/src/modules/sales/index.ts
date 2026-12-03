import { Elysia } from 'elysia'
import { ErrorSchema, SalesSchema, SalesStatsSchema } from '../../components/schemas'
import { SalesModel } from './model'

export const sales = new Elysia()
  .model({ Error: ErrorSchema, Sales: SalesSchema, SalesStats: SalesStatsSchema })
  .get('/sales/car', ({ query }) => { throw new Error('Not implemented') }, {
    query: SalesModel.getSalesCountQuery,
    response: { 200: 'Sales', default: 'Error' },
    detail: {
      tags: ['Cars Market API'],
      summary: 'Get sales count by make, model, year, trim or taxonomy vin',
      description:
        'Get a sales count for city, state or national level by make, model, year, trim or taxonomy vin',
      operationId: 'getSalesCount',
    },
  })
