import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AcknowledgeJobOutputSchema,
  AcknowledgeJobInputSchema,
  ValidationExceptionSchema,
  InvalidNonceExceptionSchema,
  JobNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetCodePipeline20150709AcknowledgeJobHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.AcknowledgeJob',
  describeRoute({
    operationId: 'AcknowledgeJob',
    description:
      'Returns information about a specified job and whether that job has been received by the job worker. Used for custom actions only.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(AcknowledgeJobOutputSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'InvalidNonceException',
        content: { 'application/json': { schema: resolver(InvalidNonceExceptionSchema) } },
      },
      '482': {
        description: 'JobNotFoundException',
        content: { 'application/json': { schema: resolver(JobNotFoundExceptionSchema) } },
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
      'x-amz-target': v.literal('CodePipeline_20150709.AcknowledgeJob'),
    }),
  ),
  validator('json', AcknowledgeJobInputSchema),
  (c) => { throw new Error('Not implemented') },
)
