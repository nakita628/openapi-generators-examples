import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(FeedbackResponseSchema)),
          },
        },
      },
      '400': {
        description: 'Invalid request body',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(FeedbackErrorResponseSchema)),
          },
        },
      },
      '403': {
        description: 'Feedback is not available for this team',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(FeedbackErrorResponseSchema)),
          },
        },
      },
      '404': {
        description: 'Job not found for this team',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(FeedbackErrorResponseSchema)),
          },
        },
      },
      '409': {
        description: 'Feedback cannot be recorded for this job',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(FeedbackErrorResponseSchema)),
          },
        },
      },
      '500': {
        description: 'Server error',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(FeedbackErrorResponseSchema)),
          },
        },
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(EndpointFeedbackRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
