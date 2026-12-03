import { Elysia } from 'elysia'
import { OrderFinancialStatusListJsonModel } from './model'

export const orderFinancialStatusListJson = new Elysia().get(
  '/order.financial_status.list.json',
  () => { throw new Error('Not implemented') },
  {
    response: { 200: OrderFinancialStatusListJsonModel.OrderFinancialStatusListResponse200 },
    detail: {
      tags: ['order'],
      description: 'Retrieve list of financial statuses',
      operationId: 'OrderFinancialStatusList',
      security: [{ api_key: [], store_key: [] }],
    },
  },
)
