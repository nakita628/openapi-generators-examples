import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodePipeline_20150709.AcknowledgeJob'",
    }),
  ),
  validator('json', AcknowledgeJobInputSchema),
  (c) => { throw new Error('Not implemented') },
)
