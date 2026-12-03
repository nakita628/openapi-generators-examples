import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  echo: Schema.optionalKey(
                    Schema.Struct({ _content: Schema.optionalKey(Schema.String) }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'OK',
      },
    },
    tags: ['Public'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ api_key: Schema.String, echo: Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
