import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const sosHandler = new Hono().get(
  '/sos/:bucket/presigned-url',
  describeRoute({
    tags: ['sos'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.optionalKey(Schema.String) })),
            ),
          },
        },
      },
    },
    description: 'Generates Presigned Download URL for SOS object',
    summary: 'Retrieve Presigned Download URL for SOS object',
    operationId: 'get-sos-presigned-url',
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ bucket: Schema.String }))),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
