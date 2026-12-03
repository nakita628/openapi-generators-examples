import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('CodePipeline_20150709.AcknowledgeThirdPartyJob'),
    }),
  ),
  validator('json', AcknowledgeThirdPartyJobInputSchema),
  (c) => { throw new Error('Not implemented') },
)
