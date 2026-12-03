import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                url: z.string().exactOptional(),
                host: z.string().exactOptional(),
                path: z.string().exactOptional(),
              }),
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
  validator('param', z.object({ id: z.uuid() })),
  (c) => { throw new Error('Not implemented') },
)
