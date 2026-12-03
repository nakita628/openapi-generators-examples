import { Elysia } from 'elysia'
import {
  HTTPValidationErrorSchema,
  SlackMessageRequestSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { SlackModel } from './model'

export const slack = new Elysia()
  .model({
    HTTPValidationError: HTTPValidationErrorSchema,
    SlackMessageRequest: SlackMessageRequestSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/slack', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SlackModel.slack_get_slack_getQuery,
    headers: SlackModel.slack_get_slack_getHeaders,
    response: { 200: SlackModel.slack_get_slack_getResponse200, 422: 'HTTPValidationError' },
    detail: { tags: ['slack'], summary: 'Slack Get', operationId: 'slack_get_slack_get' },
  })
  .post('/slack', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SlackModel.slack_post_slack_postHeaders,
    body: 'SlackMessageRequest',
    response: { 200: SlackModel.slack_post_slack_postResponse200, 422: 'HTTPValidationError' },
    detail: { tags: ['slack'], summary: 'Slack Post', operationId: 'slack_post_slack_post' },
  })
