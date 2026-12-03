import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { NodePeerSchema } from '../components'

export const peersHandler = new Hono().get(
  '/peers/list',
  describeRoute({
    operationId: 'getPeersList',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(v.array(NodePeerSchema)) } },
        description: 'OK',
      },
      '400': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'Bad Request' },
      '401': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'Unauthorized' },
      '404': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'Not Found' },
      '409': { content: { '*/*': { schema: resolver(v.string()) } }, description: 'Conflict' },
    },
    summary: 'Lists known peers sorted by block height',
    tags: ['peerDetection'],
  }),
  validator(
    'query',
    v.object({
      unreachable: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      closedApi: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          '50',
        ),
        v.metadata({ default: 50 }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
