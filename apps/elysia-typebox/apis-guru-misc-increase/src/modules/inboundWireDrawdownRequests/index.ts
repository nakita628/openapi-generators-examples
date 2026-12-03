import { Elysia } from 'elysia'
import {
  ErrorSchema,
  InboundWireDrawdownRequestSchema,
  InboundWireDrawdownRequestListSchema,
} from '../../components/schemas'
import { InboundWireDrawdownRequestsModel } from './model'

export const inboundWireDrawdownRequests = new Elysia()
  .model({
    Error: ErrorSchema,
    InboundWireDrawdownRequest: InboundWireDrawdownRequestSchema,
    InboundWireDrawdownRequestList: InboundWireDrawdownRequestListSchema,
  })
  .get('/inbound_wire_drawdown_requests', ({ query }) => { throw new Error('Not implemented') }, {
    query: InboundWireDrawdownRequestsModel.list_inbound_wire_drawdown_requestsQuery,
    response: { 200: 'InboundWireDrawdownRequestList', default: 'Error' },
    detail: {
      tags: [],
      summary: 'List Inbound Wire Drawdown Requests',
      operationId: 'list_inbound_wire_drawdown_requests',
    },
  })
  .get('/inbound_wire_drawdown_requests/:inbound_wire_drawdown_request_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: InboundWireDrawdownRequestsModel.retrieve_an_inbound_wire_drawdown_requestParams,
    response: { 200: 'InboundWireDrawdownRequest', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Retrieve an Inbound Wire Drawdown Request',
      operationId: 'retrieve_an_inbound_wire_drawdown_request',
    },
  })
