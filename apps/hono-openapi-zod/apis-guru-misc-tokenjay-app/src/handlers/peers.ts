import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { NodePeerSchema } from '../components'

export const peersHandler = new Hono().get(
  '/peers/list',
  describeRoute({
    operationId: 'getPeersList',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(z.array(NodePeerSchema)) } },
        description: 'OK',
      },
      '400': { content: { '*/*': { schema: resolver(z.string()) } }, description: 'Bad Request' },
      '401': { content: { '*/*': { schema: resolver(z.string()) } }, description: 'Unauthorized' },
      '404': { content: { '*/*': { schema: resolver(z.string()) } }, description: 'Not Found' },
      '409': { content: { '*/*': { schema: resolver(z.string()) } }, description: 'Conflict' },
    },
    summary: 'Lists known peers sorted by block height',
    tags: ['peerDetection'],
  }),
  validator(
    'query',
    z.object({
      unreachable: z.stringbool().default(false).exactOptional(),
      closedApi: z.stringbool().default(false).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(50)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
