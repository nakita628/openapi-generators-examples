import { Elysia } from 'elysia'
import {
  CreateAWireDrawdownRequestParametersSchema,
  ErrorSchema,
  WireDrawdownRequestSchema,
  WireDrawdownRequestListSchema,
} from '../../components/schemas'
import { WireDrawdownRequestsModel } from './model'

export const wireDrawdownRequests = new Elysia()
  .model({
    CreateAWireDrawdownRequestParameters: CreateAWireDrawdownRequestParametersSchema,
    Error: ErrorSchema,
    WireDrawdownRequest: WireDrawdownRequestSchema,
    WireDrawdownRequestList: WireDrawdownRequestListSchema,
  })
  .get('/wire_drawdown_requests', ({ query }) => { throw new Error('Not implemented') }, {
    query: WireDrawdownRequestsModel.list_wire_drawdown_requestsQuery,
    response: { 200: 'WireDrawdownRequestList', default: 'Error' },
    detail: {
      tags: [],
      summary: 'List Wire Drawdown Requests',
      operationId: 'list_wire_drawdown_requests',
    },
  })
  .post('/wire_drawdown_requests', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateAWireDrawdownRequestParameters',
    response: { 200: 'WireDrawdownRequest', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Create a Wire Drawdown Request',
      operationId: 'create_a_wire_drawdown_request',
    },
  })
  .get('/wire_drawdown_requests/:wire_drawdown_request_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: WireDrawdownRequestsModel.retrieve_a_wire_drawdown_requestParams,
    response: { 200: 'WireDrawdownRequest', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Retrieve a Wire Drawdown Request',
      operationId: 'retrieve_a_wire_drawdown_request',
    },
  })
