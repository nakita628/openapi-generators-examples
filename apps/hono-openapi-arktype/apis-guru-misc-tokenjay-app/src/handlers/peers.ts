import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { NodePeerSchema } from '../components'

export const peersHandler = new Hono().get(
  '/peers/list',
  describeRoute({
    operationId: 'getPeersList',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(type(NodePeerSchema).array()) } },
        description: 'OK',
      },
      '400': {
        content: { '*/*': { schema: resolver(type('string')) } },
        description: 'Bad Request',
      },
      '401': {
        content: { '*/*': { schema: resolver(type('string')) } },
        description: 'Unauthorized',
      },
      '404': { content: { '*/*': { schema: resolver(type('string')) } }, description: 'Not Found' },
      '409': { content: { '*/*': { schema: resolver(type('string')) } }, description: 'Conflict' },
    },
    summary: 'Lists known peers sorted by block height',
    tags: ['peerDetection'],
  }),
  validator(
    'query',
    type({
      'unreachable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'closedApi?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
