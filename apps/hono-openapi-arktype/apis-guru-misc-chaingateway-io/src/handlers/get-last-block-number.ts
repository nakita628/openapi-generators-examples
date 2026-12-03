import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { GetLastBlockNumberSchema } from '../components'

export const getLastBlockNumberHandler = new Hono().post(
  '/getLastBlockNumber',
  describeRoute({
    deprecated: false,
    description: 'Returns the block number of the last mined ethereum block.',
    operationId: 'getLastBlockNumber',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: { blocknumber: 10892021, ok: true },
            schema: resolver(GetLastBlockNumberSchema),
          },
        },
        description: '',
        headers: {},
      },
    },
    security: [],
    summary: 'getLastBlockNumber',
    tags: ['Info Requests'],
  }),
  validator('header', type({ 'content-type': 'string', authorization: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
