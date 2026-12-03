import { Elysia } from 'elysia'
import {
  CreateAnAchReturnParametersSchema,
  ErrorSchema,
  InboundAchTransferReturnSchema,
  InboundAchTransferReturnListSchema,
} from '../../components/schemas'
import { InboundAchTransferReturnsModel } from './model'

export const inboundAchTransferReturns = new Elysia()
  .model({
    CreateAnAchReturnParameters: CreateAnAchReturnParametersSchema,
    Error: ErrorSchema,
    InboundAchTransferReturn: InboundAchTransferReturnSchema,
    InboundAchTransferReturnList: InboundAchTransferReturnListSchema,
  })
  .get('/inbound_ach_transfer_returns', ({ query }) => { throw new Error('Not implemented') }, {
    query: InboundAchTransferReturnsModel.list_inbound_ach_transfer_returnsQuery,
    response: { 200: 'InboundAchTransferReturnList', default: 'Error' },
    detail: {
      tags: [],
      summary: 'List Inbound ACH Transfer Returns',
      operationId: 'list_inbound_ach_transfer_returns',
    },
  })
  .post('/inbound_ach_transfer_returns', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateAnAchReturnParameters',
    response: { 200: 'InboundAchTransferReturn', default: 'Error' },
    detail: { tags: [], summary: 'Create an ACH Return', operationId: 'create_an_ach_return' },
  })
  .get('/inbound_ach_transfer_returns/:inbound_ach_transfer_return_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: InboundAchTransferReturnsModel.retrieve_an_inbound_ach_transfer_returnParams,
    response: { 200: 'InboundAchTransferReturn', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Retrieve an Inbound ACH Transfer Return',
      operationId: 'retrieve_an_inbound_ach_transfer_return',
    },
  })
