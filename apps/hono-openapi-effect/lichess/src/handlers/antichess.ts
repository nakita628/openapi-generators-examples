import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { TablebaseJsonSchema } from '../components'

export const antichessHandler = new Hono().get(
  '/antichess',
  describeRoute({
    operationId: 'antichessAtomic',
    summary: 'Tablebase lookup for Antichess',
    description: '**Endpoint: <https://tablebase.lichess.org>**\n',
    tags: ['Tablebase'],
    servers: [
      { url: 'https://tablebase.lichess.org' },
      { url: 'http://localhost:{port}', variables: { port: { default: '9000' } } },
    ],
    security: [],
    responses: {
      '200': {
        description: 'The tablebase information for the position in antichess.',
        headers: { 'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } } },
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TablebaseJsonSchema)),
            examples: { default: { $ref: '#/components/examples/tablebase-lookupAntichess.json' } },
          },
        },
      },
    },
  }),
  validator('query', Schema.toStandardSchemaV1(Schema.Struct({ fen: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
