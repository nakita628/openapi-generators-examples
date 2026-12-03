import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('CodeDeploy_20141006.ListGitHubAccountTokenNames'),
    }),
  ),
  validator('json', ListGitHubAccountTokenNamesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
