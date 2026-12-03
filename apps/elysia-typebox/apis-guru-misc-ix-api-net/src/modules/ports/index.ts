import { Elysia } from 'elysia'
import {
  PortSchema,
  PortPartialSchema,
  ProblemResponseSchema,
  ProblemResponsePartialSchema,
  StatusSchema,
  StatusPartialSchema,
} from '../../components/schemas'
import { PortsModel } from './model'

export const ports = new Elysia()
  .model({
    Port: PortSchema,
    PortPartial: PortPartialSchema,
    ProblemResponse: ProblemResponseSchema,
    ProblemResponsePartial: ProblemResponsePartialSchema,
    Status: StatusSchema,
    StatusPartial: StatusPartialSchema,
  })
  .get('/ports', ({ query }) => { throw new Error('Not implemented') }, {
    query: PortsModel.ports_listQuery,
    response: {
      200: PortsModel.ports_listResponse200,
      400: PortsModel.ports_listResponse400,
      401: PortsModel.ports_listResponse401,
      403: PortsModel.ports_listResponse403,
    },
    detail: { tags: ['ports'], description: 'List all ports.', operationId: 'ports_list' },
  })
  .get('/ports/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PortsModel.ports_readParams,
    response: {
      200: 'Port',
      401: PortsModel.ports_readResponse401,
      403: PortsModel.ports_readResponse403,
      404: PortsModel.ports_readResponse404,
    },
    detail: { tags: ['ports'], description: 'Retrieve a port.', operationId: 'ports_read' },
  })
