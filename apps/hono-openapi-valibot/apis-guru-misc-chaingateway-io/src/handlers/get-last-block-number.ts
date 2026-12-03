import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator(
    'header',
    v.object({
      'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      authorization: v.pipe(
        v.string(),
        v.metadata({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
