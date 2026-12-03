import { Elysia } from 'elysia'
import { InventoryModel } from './model'

export const inventory = new Elysia().get('/inventory', ({ query }) => { throw new Error('Not implemented') }, {
  query: InventoryModel.getInventoryQuery,
  response: {
    200: InventoryModel.getInventoryResponse200,
    400: InventoryModel.getInventoryResponse400,
    401: InventoryModel.getInventoryResponse401,
    403: InventoryModel.getInventoryResponse403,
    404: InventoryModel.getInventoryResponse404,
  },
  detail: {
    tags: ['Inventory'],
    summary: 'List of Item Inventories',
    description:
      'Retrieve inventory for one or more items. This API requires elevated permissions, please speak to your success manager.',
    operationId: 'get-inventory',
    security: [{ fdcAuth: ['oms'] }],
  },
})
