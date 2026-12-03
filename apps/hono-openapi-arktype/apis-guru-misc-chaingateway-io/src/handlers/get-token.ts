import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { GetTokenSchema, GetTokenRequestSchema } from '../components'

export const getTokenHandler = new Hono().post(
  '/getToken',
  describeRoute({
    deprecated: false,
    description:
      'Returns information about a specific ERC20 token like name, symbol, decimal places and total supply.',
    operationId: 'getToken',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              contractaddress: '0x5b86a33f0c232fe909eb4602a9d039072869d915',
              decimals: 2,
              name: 'Bitfranken',
              ok: true,
              supply: 76507131570,
              symbol: 'BIFRA',
            },
            schema: resolver(GetTokenSchema),
          },
        },
        description: '',
        headers: {},
      },
    },
    security: [],
    summary: 'getToken',
    tags: ['Info Requests'],
  }),
  validator('header', type({ authorization: 'string' })),
  validator('json', GetTokenRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
