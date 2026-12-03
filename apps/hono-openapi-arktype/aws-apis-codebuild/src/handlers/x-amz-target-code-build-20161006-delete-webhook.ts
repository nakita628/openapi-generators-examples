import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  OAuthProviderExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DeleteWebhookOutputSchema,
  DeleteWebhookInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006DeleteWebhookHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.DeleteWebhook',
  describeRoute({
    operationId: 'DeleteWebhook',
    description:
      'For an existing CodeBuild build project that has its source code stored in a GitHub or Bitbucket repository, stops CodeBuild from rebuilding the source code every time a code change is pushed to the repository.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteWebhookOutputSchema) } },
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
        description: 'OAuthProviderException',
        content: { 'application/json': { schema: resolver(OAuthProviderExceptionSchema) } },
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
      'x-amz-target': "'CodeBuild_20161006.DeleteWebhook'",
    }),
  ),
  validator('json', DeleteWebhookInputSchema),
  (c) => { throw new Error('Not implemented') },
)
