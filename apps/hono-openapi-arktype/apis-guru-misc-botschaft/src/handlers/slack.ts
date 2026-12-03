import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Slack Get',
      tags: ['slack'],
    }),
    validator(
      'query',
      type({ channel: 'string', 'message?': 'string', 'base64_message?': 'string' }),
    ),
    validator('header', type({ 'authorization?': 'string' })),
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
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Slack Post',
      tags: ['slack'],
    }),
    validator('header', type({ 'authorization?': 'string' })),
    validator('json', SlackMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
