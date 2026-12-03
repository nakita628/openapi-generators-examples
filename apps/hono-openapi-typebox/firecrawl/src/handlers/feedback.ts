import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EndpointFeedbackRequestSchema,
  FeedbackResponseSchema,
  FeedbackErrorResponseSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          'application/json': { schema: resolver(toStandardSchemaV1(FeedbackResponseSchema)) },
        },
      },
      '400': {
        description: 'Invalid request body',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(FeedbackErrorResponseSchema)) },
        },
      },
      '403': {
        description: 'Feedback is not available for this team',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(FeedbackErrorResponseSchema)) },
        },
      },
      '404': {
        description: 'Job not found for this team',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(FeedbackErrorResponseSchema)) },
        },
      },
      '409': {
        description: 'Feedback cannot be recorded for this job',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(FeedbackErrorResponseSchema)) },
        },
      },
      '500': {
        description: 'Server error',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(FeedbackErrorResponseSchema)) },
        },
      },
    },
  }),
  validator('json', toStandardSchemaV1(EndpointFeedbackRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
