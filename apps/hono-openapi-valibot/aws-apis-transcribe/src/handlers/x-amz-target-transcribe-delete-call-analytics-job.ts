import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BadRequestExceptionSchema,
  LimitExceededExceptionSchema,
  InternalFailureExceptionSchema,
  DeleteCallAnalyticsJobResponseSchema,
  DeleteCallAnalyticsJobRequestSchema,
} from '../components'

export const xAmzTargetTranscribeDeleteCallAnalyticsJobHandler = new Hono().post(
  '/#X-Amz-Target=Transcribe.DeleteCallAnalyticsJob',
  describeRoute({
    operationId: 'DeleteCallAnalyticsJob',
    description:
      'Deletes a Call Analytics job. To use this operation, specify the name of the job you want to delete using <code>CallAnalyticsJobName</code>. Job names are case sensitive.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteCallAnalyticsJobResponseSchema) } },
      },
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Transcribe.DeleteCallAnalyticsJob'),
    }),
  ),
  validator('json', DeleteCallAnalyticsJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
