import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ErrorsSchema,
  PaginationMetaSchema,
  SIMCardOrderSchema,
  SimCardOrderCreateSchema,
} from '../../components/schemas'
import { SimCardOrdersModel } from './model'

export const simCardOrders = new Elysia()
  .model({
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    PaginationMeta: PaginationMetaSchema,
    SIMCardOrder: SIMCardOrderSchema,
    SimCardOrderCreate: SimCardOrderCreateSchema,
  })
  .get('/sim_card_orders', ({ query }) => { throw new Error('Not implemented') }, {
    query: SimCardOrdersModel.SimCardOrdersGetQuery,
    response: { 200: SimCardOrdersModel.SimCardOrdersGetResponse200, default: 'Errors' },
    detail: {
      tags: ['SIM Card Orders'],
      summary: 'Get all SIM card orders',
      description: 'Get all SIM card orders according to filters.',
      operationId: 'SimCardOrdersGet',
    },
  })
  .post('/sim_card_orders', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SimCardOrderCreate',
    response: { 200: SimCardOrdersModel.SimCardOrdersPostResponse200, default: 'Errors' },
    detail: {
      tags: ['SIM Card Orders'],
      summary: 'Create a SIM card order',
      description: 'Creates a new order for SIM cards.',
      operationId: 'SimCardOrdersPost',
    },
  })
  .get('/sim_card_orders/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SimCardOrdersModel.SimCardOrderGetParams,
    response: {
      200: SimCardOrdersModel.SimCardOrderGetResponse200,
      404: 'Error',
      default: 'Errors',
    },
    detail: {
      tags: ['SIM Card Orders'],
      summary: 'Get a single SIM card order',
      description: 'Get a single SIM card order by its ID.',
      operationId: 'SimCardOrderGet',
    },
  })
