import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(v.object({ echo: v.partial(v.object({ _content: v.string() })) })),
            ),
          },
        },
        description: 'OK',
      },
    },
    tags: ['Public'],
  }),
  validator('query', v.object({ api_key: v.string(), echo: v.optional(v.string()) })),
  (c) => { throw new Error('Not implemented') },
)
