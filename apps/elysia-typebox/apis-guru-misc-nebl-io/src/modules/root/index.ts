import { Elysia, t } from 'elysia'
import { RpcRequestSchema, RpcResponseSchema } from '../../components/schemas'
import { RootModel } from './model'

export const root = new Elysia()
  .model({ RpcRequest: RpcRequestSchema, RpcResponse: RpcResponseSchema })
  .post('/', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RpcRequest',
    response: { 200: 'RpcResponse', 401: t.Void() },
    detail: {
      tags: ['JSON-RPC'],
      summary: 'Send a JSON-RPC call to a localhost neblio-Qt or nebliod node',
      description:
        'Call any Neblio RPC command from the Neblio API libraries. Useful for signing transactions with a local node and other functions. Will not work from a browser due to CORS restrictions. Requires a node to be running locally at 127.0.0.1',
      operationId: 'json_rpc',
      security: [{ rpcAuth: [] }],
    },
  })
