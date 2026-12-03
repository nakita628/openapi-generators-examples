import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const consoleHandler = new Hono().get(
  '/console/:id',
  describeRoute({
    tags: ['instance'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  url: Schema.optionalKey(Schema.String),
                  host: Schema.optionalKey(Schema.String),
                  path: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
          },
        },
      },
    },
    description: '',
    summary:
      'Retrieve signed url valid for 60 seconds to connect via console-proxy websocket to VM VNC console.',
    operationId: 'get-console-proxy-url',
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
