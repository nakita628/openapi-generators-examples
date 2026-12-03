import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('CodeDeploy_20141006.ListGitHubAccountTokenNames'),
    }),
  ),
  validator('json', ListGitHubAccountTokenNamesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
