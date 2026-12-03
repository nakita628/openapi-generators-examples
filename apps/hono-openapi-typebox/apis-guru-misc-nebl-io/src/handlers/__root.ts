import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { RpcRequestSchema, RpcResponseSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const rootHandler = new Hono().post(
  '/',
  describeRoute({
    description:
      'Call any Neblio RPC command from the Neblio API libraries. Useful for signing transactions with a local node and other functions. Will not work from a browser due to CORS restrictions. Requires a node to be running locally at 127.0.0.1',
    operationId: 'json_rpc',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(RpcResponseSchema)) },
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
  validator('json', toStandardSchemaV1(RpcRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
