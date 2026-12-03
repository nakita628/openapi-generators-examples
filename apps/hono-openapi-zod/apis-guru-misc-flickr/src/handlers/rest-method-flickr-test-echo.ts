import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const restMethodFlickrTestEchoHandler = new Hono().get(
  '/rest?method=flickr.test.echo',
  describeRoute({
    description: 'Echos the input parameters back in the response',
    operationId: 'echo',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                echo: z.object({ _content: z.string().exactOptional() }).exactOptional(),
              }),
            ),
          },
        },
        description: 'OK',
      },
    },
    tags: ['Public'],
  }),
  validator('query', z.object({ api_key: z.string(), echo: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
