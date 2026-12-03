import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.RetryBuild'",
    }),
  ),
  validator('json', RetryBuildInputSchema),
  (c) => { throw new Error('Not implemented') },
)
