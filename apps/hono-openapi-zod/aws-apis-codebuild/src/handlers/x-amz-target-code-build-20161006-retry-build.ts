import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputExceptionSchema,
  AccountLimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  RetryBuildOutputSchema,
  RetryBuildInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006RetryBuildHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.RetryBuild',
  describeRoute({
    operationId: 'RetryBuild',
    description: 'Restarts a build.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(RetryBuildOutputSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'AccountLimitExceededException',
        content: { 'application/json': { schema: resolver(AccountLimitExceededExceptionSchema) } },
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
      'x-amz-target': z.literal('CodeBuild_20161006.RetryBuild'),
    }),
  ),
  validator('json', RetryBuildInputSchema),
  (c) => { throw new Error('Not implemented') },
)
