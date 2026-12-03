import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BadRequestExceptionSchema,
  LimitExceededExceptionSchema,
  InternalFailureExceptionSchema,
  DeleteTranscriptionJobRequestSchema,
} from '../components'

export const xAmzTargetTranscribeDeleteTranscriptionJobHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.DeleteTranscriptionJob',
  describeRoute({
    operationId: 'DeleteTranscriptionJob',
    description:
      'Deletes a transcription job. To use this operation, specify the name of the job you want to delete using <code>TranscriptionJobName</code>. Job names are case sensitive.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '481': {
        description: 'BadRequestException',
        content: { 'application/json': { schema: resolver(BadRequestExceptionSchema) } },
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
      'x-amz-target': "'Transcribe.DeleteTranscriptionJob'",
    }),
  ),
  validator('json', DeleteTranscriptionJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
