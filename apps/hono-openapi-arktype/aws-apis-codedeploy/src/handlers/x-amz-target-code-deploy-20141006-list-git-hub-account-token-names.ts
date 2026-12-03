import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceValidationExceptionSchema,
  OperationNotSupportedExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListGitHubAccountTokenNamesOutputSchema,
  ListGitHubAccountTokenNamesInputSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006ListGitHubAccountTokenNamesHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.ListGitHubAccountTokenNames',
  describeRoute({
    operationId: 'ListGitHubAccountTokenNames',
    description: 'Lists the names of stored connections to GitHub accounts.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListGitHubAccountTokenNamesOutputSchema) },
        },
      },
      '480': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
      '481': {
        description: 'ResourceValidationException',
        content: { 'application/json': { schema: resolver(ResourceValidationExceptionSchema) } },
      },
      '482': {
        description: 'OperationNotSupportedException',
        content: { 'application/json': { schema: resolver(OperationNotSupportedExceptionSchema) } },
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
      'x-amz-target': "'CodeDeploy_20141006.ListGitHubAccountTokenNames'",
    }),
  ),
  validator('json', ListGitHubAccountTokenNamesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
