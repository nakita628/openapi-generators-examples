import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  AccountLimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StartBuildOutputSchema,
  StartBuildInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006StartBuildHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.StartBuild',
  describeRoute({
    operationId: 'StartBuild',
    description: 'Starts running a build.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StartBuildOutputSchema) } },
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
      'x-amz-target': "'CodeBuild_20161006.StartBuild'",
    }),
  ),
  validator('json', StartBuildInputSchema),
  (c) => { throw new Error('Not implemented') },
)
