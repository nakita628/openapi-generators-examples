import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ErrorsSchema,
  PaginationMetaSchema,
  SubNumberOrderSchema,
  SubNumberOrderRegulatoryRequirementSchema,
  UpdateRegulatoryRequirementSchema,
  UpdateSubNumberOrderRequestSchema,
} from '../../components/schemas'
import { SubNumberOrdersModel } from './model'

export const subNumberOrders = new Elysia()
  .model({
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    PaginationMeta: PaginationMetaSchema,
    SubNumberOrder: SubNumberOrderSchema,
    SubNumberOrderRegulatoryRequirement: SubNumberOrderRegulatoryRequirementSchema,
    UpdateRegulatoryRequirement: UpdateRegulatoryRequirementSchema,
    UpdateSubNumberOrderRequest: UpdateSubNumberOrderRequestSchema,
  })
  .get('/sub_number_orders', ({ query }) => { throw new Error('Not implemented') }, {
    query: SubNumberOrdersModel.listSubNumberOrdersQuery,
    response: { 200: SubNumberOrdersModel.listSubNumberOrdersResponse200, default: 'Errors' },
    detail: {
      tags: ['Number Orders'],
      summary: 'List sub number orders',
      description: 'Get a paginated list of sub number orders.',
      operationId: 'listSubNumberOrders',
    },
  })
  .get('/sub_number_orders/:sub_number_order_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SubNumberOrdersModel.retrieveSubNumberOrderParams,
    query: SubNumberOrdersModel.retrieveSubNumberOrderQuery,
    response: { 200: SubNumberOrdersModel.retrieveSubNumberOrderResponse200, default: 'Errors' },
    detail: {
      tags: ['Number Orders'],
      summary: 'Retrieve a sub number order',
      description: 'Get an existing sub number order.',
      operationId: 'retrieveSubNumberOrder',
    },
  })
  .patch('/sub_number_orders/:sub_number_order_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SubNumberOrdersModel.updateSubNumberOrderParams,
    body: 'UpdateSubNumberOrderRequest',
    response: { 200: SubNumberOrdersModel.updateSubNumberOrderResponse200, default: 'Errors' },
    detail: {
      tags: ['Number Orders'],
      summary: 'Update a sub number order',
      description: 'Updates a sub number order.',
      operationId: 'updateSubNumberOrder',
    },
  })
