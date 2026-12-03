import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { EndpointSchema } from '../components'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    summary: 'Get an API specification',
    description: 'This method returns a full specification for the Vimeo API.',
    operationId: 'get_endpoints',
    tags: ['API Information'],
    responses: {
      '200': {
        description: 'Standard request.',
        content: {
          'application/vnd.vimeo.endpoint+json': {
            schema: resolver(Schema.toStandardSchemaV1(EndpointSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        openapi: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [true] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
