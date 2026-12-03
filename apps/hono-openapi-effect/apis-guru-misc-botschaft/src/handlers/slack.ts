import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { HTTPValidationErrorSchema, SlackMessageRequestSchema } from '../components'

export const slackHandler = new Hono()
  .get(
    '/slack',
    describeRoute({
      operationId: 'slack_get_slack_get',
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
      summary: 'Slack Get',
      tags: ['slack'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel: Schema.String,
          message: Schema.optionalKey(Schema.String),
          base64_message: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/slack',
    describeRoute({
      operationId: 'slack_post_slack_post',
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
      summary: 'Slack Post',
      tags: ['slack'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ authorization: Schema.optionalKey(Schema.String) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SlackMessageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
