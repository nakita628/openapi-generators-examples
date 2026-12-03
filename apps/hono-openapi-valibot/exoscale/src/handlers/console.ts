import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(v.object({ url: v.string(), host: v.string(), path: v.string() })),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
