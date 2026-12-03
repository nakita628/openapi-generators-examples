import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const logsSocketHandler = new Hono().get(
  '/logs-socket/:appId',
  describeRoute({
    description:
      'WebSocket to get logs for :appID. Optional queryString arg bind_to_es=true to bind WS on log storage and not real time AMQP broker',
    responses: { default: { description: '<No description>' } },
    tags: ['all'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ appId: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
