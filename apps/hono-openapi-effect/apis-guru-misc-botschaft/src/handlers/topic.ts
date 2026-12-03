import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { HTTPValidationErrorSchema } from '../components'

export const topicHandler = new Hono().get(
  '/topic/:topic_name',
  describeRoute({
    operationId: 'topic_topic__topic_name__get',
    responses: {
      '200': {
        content: { 'application/json': { schema: {} } },
        description: 'Successful Response',
      },
      '422': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
          },
        },
        description: 'Validation Error',
      },
    },
    summary: 'Topic',
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ topic_name: Schema.String }))),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        message: Schema.optionalKey(Schema.String),
        base64_message: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
