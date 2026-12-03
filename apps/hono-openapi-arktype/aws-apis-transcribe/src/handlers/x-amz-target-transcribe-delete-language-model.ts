import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BadRequestExceptionSchema,
  LimitExceededExceptionSchema,
  InternalFailureExceptionSchema,
  DeleteLanguageModelRequestSchema,
} from '../components'

export const xAmzTargetTranscribeDeleteLanguageModelHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.DeleteLanguageModel',
  describeRoute({
    operationId: 'DeleteLanguageModel',
    description:
      'Deletes a custom language model. To use this operation, specify the name of the language model you want to delete using <code>ModelName</code>. custom language model names are case sensitive.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'BadRequestException',
        content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
      },
      '481': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '482': {
        description: 'InternalFailureException',
        content: { 'application/json': { schema: resolver(InternalFailureExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Transcribe.DeleteLanguageModel'",
    }),
  ),
  validator('json', DeleteLanguageModelRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
