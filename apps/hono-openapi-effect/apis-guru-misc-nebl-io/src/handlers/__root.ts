import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { RpcRequestSchema, RpcResponseSchema } from '../components'

export const rootHandler = new Hono().post(
  '/',
  describeRoute({
    description:
      'Call any Neblio RPC command from the Neblio API libraries. Useful for signing transactions with a local node and other functions. Will not work from a browser due to CORS restrictions. Requires a node to be running locally at 127.0.0.1',
    operationId: 'json_rpc',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(RpcResponseSchema)) },
        },
        description: 'Object containing the JSON response from the Neblio node.',
      },
      '401': {
        description: 'Authentication information is missing or invalid',
        headers: { WWW_Authenticate: { schema: { type: 'string' } } },
      },
    },
    security: [{ rpcAuth: [] }],
    servers: [
      {
        description: 'Communicate with locally running Neblio node on Mainnet',
        url: 'http://127.0.0.1:6326',
      },
      {
        description: 'Communicate with locally running Neblio node on Testnet',
        url: 'http://127.0.0.1:16326',
      },
    ],
    summary: 'Send a JSON-RPC call to a localhost neblio-Qt or nebliod node',
    tags: ['JSON-RPC'],
  }),
  validator('json', Schema.toStandardSchemaV1(RpcRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
