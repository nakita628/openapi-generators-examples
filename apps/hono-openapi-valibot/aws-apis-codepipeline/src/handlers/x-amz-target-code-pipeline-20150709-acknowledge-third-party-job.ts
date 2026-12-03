import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  InvalidNonceExceptionSchema,
  JobNotFoundExceptionSchema,
  AcknowledgeThirdPartyJobOutputSchema,
  AcknowledgeThirdPartyJobInputSchema,
  InvalidClientTokenExceptionSchema,
} from '../components'

export const xAmzTargetCodePipeline20150709AcknowledgeThirdPartyJobHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.AcknowledgeThirdPartyJob',
  describeRoute({
    operationId: 'AcknowledgeThirdPartyJob',
    description:
      'Confirms a job worker has received the specified job. Used for partner actions only.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(AcknowledgeThirdPartyJobOutputSchema) } },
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
      '483': {
        description: 'InvalidClientTokenException',
        content: { 'application/json': { schema: resolver(InvalidClientTokenExceptionSchema) } },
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
      'x-amz-target': v.literal('CodePipeline_20150709.AcknowledgeThirdPartyJob'),
    }),
  ),
  validator('json', AcknowledgeThirdPartyJobInputSchema),
  (c) => { throw new Error('Not implemented') },
)
