import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { TablebaseJsonSchema } from '../components'

export const standardHandler = new Hono().get(
  '/standard',
  describeRoute({
    operationId: 'tablebaseStandard',
    summary: 'Tablebase lookup',
    description:
      '**Endpoint: <https://tablebase.lichess.org>**\n\nExample: `curl http://tablebase.lichess.org/standard?fen=4k3/6KP/8/8/8/8/7p/8_w_-_-_0_1`\n',
    tags: ['Tablebase'],
    servers: [
      { url: 'https://tablebase.lichess.org' },
      { url: 'http://localhost:{port}', variables: { port: { default: '9000' } } },
    ],
    security: [],
    responses: {
      '200': {
        description: 'The tablebase information for the position in standard chess.',
        headers: { 'Access-Control-Allow-Origin': { schema: { type: 'string', default: "'*'" } } },
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TablebaseJsonSchema)),
            examples: { default: { $ref: '#/components/examples/tablebase-lookupStandard.json' } },
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        fen: Schema.String,
        dtc: Schema.optionalKey(Schema.Literals(['never', 'auxiliary', 'always'])),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
