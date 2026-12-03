import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  OAuthProviderExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UpdateWebhookOutputSchema,
  UpdateWebhookInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006UpdateWebhookHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.UpdateWebhook',
  describeRoute({
    operationId: 'UpdateWebhook',
    description:
      '<p> Updates the webhook associated with an CodeBuild build project. </p> <note> <p> If you use Bitbucket for your repository, <code>rotateSecret</code> is ignored. </p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateWebhookOutputSchema) } },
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
      'x-amz-target': "'CodeBuild_20161006.UpdateWebhook'",
    }),
  ),
  validator('json', UpdateWebhookInputSchema),
  (c) => { throw new Error('Not implemented') },
)
