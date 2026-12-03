import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  WebhookNotFoundExceptionSchema,
  RegisterWebhookWithThirdPartyOutputSchema,
  RegisterWebhookWithThirdPartyInputSchema,
} from '../components'

export const xAmzTargetCodePipeline20150709RegisterWebhookWithThirdPartyHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.RegisterWebhookWithThirdParty',
  describeRoute({
    operationId: 'RegisterWebhookWithThirdParty',
    description:
      'Configures a connection between the webhook that was created and the external tool with events to be detected.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(RegisterWebhookWithThirdPartyOutputSchema) },
        },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'WebhookNotFoundException',
        content: { 'application/json': { schema: resolver(WebhookNotFoundExceptionSchema) } },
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
      'x-amz-target': v.literal('CodePipeline_20150709.RegisterWebhookWithThirdParty'),
    }),
  ),
  validator('json', RegisterWebhookWithThirdPartyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
