import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  AccountLimitExceededExceptionSchema,
  ImportSourceCredentialsOutputSchema,
  ImportSourceCredentialsInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006ImportSourceCredentialsHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.ImportSourceCredentials',
  describeRoute({
    operationId: 'ImportSourceCredentials',
    description:
      ' Imports the source repository credentials for an CodeBuild project that has its source code stored in a GitHub, GitHub Enterprise, or Bitbucket repository. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ImportSourceCredentialsOutputSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'AccountLimitExceededException',
        content: { 'application/json': { schema: resolver(AccountLimitExceededExceptionSchema) } },
      },
      '482': {
        description: 'ResourceAlreadyExistsException',
        content: { 'application/json': { schema: resolver(ResourceAlreadyExistsExceptionSchema) } },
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
      'x-amz-target': "'CodeBuild_20161006.ImportSourceCredentials'",
    }),
  ),
  validator('json', ImportSourceCredentialsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
