import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('CodeBuild_20161006.RetryBuild'),
    }),
  ),
  validator('json', RetryBuildInputSchema),
  (c) => { throw new Error('Not implemented') },
)
