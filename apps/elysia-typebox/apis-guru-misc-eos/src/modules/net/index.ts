import { Elysia } from 'elysia'
import { NetModel } from './model'

export const net = new Elysia()
  .post('/net/connect', ({ body }) => { throw new Error('Not implemented') }, {
    body: NetModel.connectBody,
    response: { 200: NetModel.connectResponse200 },
    detail: {
      tags: [],
      summary: 'connect',
      description: 'Initiate a connection to a specified peer.',
      operationId: 'connect',
    },
  })
  .post('/net/connections', ({ body }) => { throw new Error('Not implemented') }, {
    body: NetModel.connectionsBody,
    response: { 200: NetModel.connectionsResponse200 },
    detail: {
      tags: [],
      summary: 'connections',
      description: 'Returns an array of all peer connection statuses.',
      operationId: 'connections',
    },
  })
  .post('/net/disconnect', ({ body }) => { throw new Error('Not implemented') }, {
    body: NetModel.disconnectBody,
    response: { 200: NetModel.disconnectResponse200 },
    detail: {
      tags: [],
      summary: 'disconnect',
      description: 'Initiate disconnection from a specified peer.',
      operationId: 'disconnect',
    },
  })
  .post('/net/status', ({ body }) => { throw new Error('Not implemented') }, {
    body: NetModel.statusBody,
    response: { 200: NetModel.statusResponse200 },
    detail: {
      tags: [],
      summary: 'status',
      description: 'Retrieves the connection status for a specified peer.',
      operationId: 'status',
    },
  })
