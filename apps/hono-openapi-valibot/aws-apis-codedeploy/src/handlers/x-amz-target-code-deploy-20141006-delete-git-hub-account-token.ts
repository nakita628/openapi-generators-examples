import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DeleteGitHubAccountTokenOutputSchema,
  DeleteGitHubAccountTokenInputSchema,
  GitHubAccountTokenNameRequiredExceptionSchema,
  GitHubAccountTokenDoesNotExistExceptionSchema,
  InvalidGitHubAccountTokenNameExceptionSchema,
  ResourceValidationExceptionSchema,
  OperationNotSupportedExceptionSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006DeleteGitHubAccountTokenHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.DeleteGitHubAccountToken',
  describeRoute({
    operationId: 'DeleteGitHubAccountToken',
    description: 'Deletes a GitHub account connection.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteGitHubAccountTokenOutputSchema) } },
      },
      '480': {
        description: 'GitHubAccountTokenNameRequiredException',
        content: {
          'application/json': { schema: resolver(GitHubAccountTokenNameRequiredExceptionSchema) },
        },
      },
      '481': {
        description: 'GitHubAccountTokenDoesNotExistException',
        content: {
          'application/json': { schema: resolver(GitHubAccountTokenDoesNotExistExceptionSchema) },
        },
      },
      '482': {
        description: 'InvalidGitHubAccountTokenNameException',
        content: {
          'application/json': { schema: resolver(InvalidGitHubAccountTokenNameExceptionSchema) },
        },
      },
      '483': {
        description: 'ResourceValidationException',
        content: { 'application/json': { schema: resolver(ResourceValidationExceptionSchema) } },
      },
      '484': {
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
      'x-amz-target': v.literal('CodeDeploy_20141006.DeleteGitHubAccountToken'),
    }),
  ),
  validator('json', DeleteGitHubAccountTokenInputSchema),
  (c) => { throw new Error('Not implemented') },
)
