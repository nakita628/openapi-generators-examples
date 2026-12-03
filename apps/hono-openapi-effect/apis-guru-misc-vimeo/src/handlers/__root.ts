import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { EndpointSchema } from '../components'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    operationId: 'get_endpoints',
    responses: {
      '200': {
        content: {
          'application/vnd.vimeo.endpoint+json': {
            schema: resolver(Schema.toStandardSchemaV1(EndpointSchema)),
          },
        },
        description: 'Standard request.',
      },
    },
    summary: 'Get an API specification',
    tags: ['API Information'],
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
            .annotate({ jsonSchemaExamples: ['true'] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
