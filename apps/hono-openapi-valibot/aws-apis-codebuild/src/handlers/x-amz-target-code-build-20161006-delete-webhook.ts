import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('CodeBuild_20161006.DeleteWebhook'),
    }),
  ),
  validator('json', DeleteWebhookInputSchema),
  (c) => { throw new Error('Not implemented') },
)
