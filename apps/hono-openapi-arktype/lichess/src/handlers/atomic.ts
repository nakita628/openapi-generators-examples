import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { TablebaseJsonSchema } from '../components'

export const atomicHandler = new Hono().get(
  '/atomic',
  describeRoute({
    operationId: 'tablebaseAtomic',
    summary: 'Tablebase lookup for Atomic chess',
    description: '**Endpoint: <https://tablebase.lichess.org>**\n',
    tags: ['Tablebase'],
    servers: [
      { url: 'https://tablebase.lichess.org' },
      { url: 'http://localhost:{port}', variables: { port: { default: '9000' } } },
    ],
    security: [],
    responses: {
      '200': {
        description: 'The tablebase information for the position in atomic chess.',
        headers: { 'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } } },
        content: {
          'application/json': {
            schema: resolver(TablebaseJsonSchema),
            examples: { default: { $ref: '#/components/examples/tablebase-lookupAtomic.json' } },
          },
        },
      },
    },
  }),
  validator('query', type({ fen: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
