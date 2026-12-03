import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const consoleHandler = new Hono().get(
  '/console/:id',
  describeRoute({
    tags: ['instance'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': {
            schema: resolver(type({ 'url?': 'string', 'host?': 'string', 'path?': 'string' })),
          },
        },
      },
    },
    description: '',
    summary:
      'Retrieve signed url valid for 60 seconds to connect via console-proxy websocket to VM VNC console.',
    operationId: 'get-console-proxy-url',
  }),
  validator('param', type({ id: 'string.uuid' })),
  (c) => { throw new Error('Not implemented') },
)
