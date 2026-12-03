import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  EndpointFeedbackRequestSchema,
  FeedbackResponseSchema,
  FeedbackErrorResponseSchema,
} from '../components'

export const feedbackHandler = new Hono().post(
  '/feedback',
  describeRoute({
    summary: 'Submit feedback for a v2 job',
    operationId: 'submitEndpointFeedback',
    tags: ['Feedback'],
    security: [{ bearerAuth: [] }],
    responses: {
      '200': {
        description: 'Feedback recorded',
        content: { 'application/json': { schema: resolver(FeedbackResponseSchema) } },
      },
      '400': {
        description: 'Invalid request body',
        content: { 'application/json': { schema: resolver(FeedbackErrorResponseSchema) } },
      },
      '403': {
        description: 'Feedback is not available for this team',
        content: { 'application/json': { schema: resolver(FeedbackErrorResponseSchema) } },
      },
      '404': {
        description: 'Job not found for this team',
        content: { 'application/json': { schema: resolver(FeedbackErrorResponseSchema) } },
      },
      '409': {
        description: 'Feedback cannot be recorded for this job',
        content: { 'application/json': { schema: resolver(FeedbackErrorResponseSchema) } },
      },
      '500': {
        description: 'Server error',
        content: { 'application/json': { schema: resolver(FeedbackErrorResponseSchema) } },
      },
    },
  }),
  validator('json', EndpointFeedbackRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
