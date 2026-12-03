import { Elysia } from 'elysia'
import {
  DeregisterWebhookWithThirdPartyInputSchema,
  DeregisterWebhookWithThirdPartyOutputSchema,
  ValidationExceptionSchema,
  WebhookNameSchema,
  WebhookNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodepipeline20150709DeregisterwebhookwiththirdpartyModel } from './model'

export const xAmzTargetCodepipeline20150709Deregisterwebhookwiththirdparty = new Elysia()
  .model({
    DeregisterWebhookWithThirdPartyInput: DeregisterWebhookWithThirdPartyInputSchema,
    DeregisterWebhookWithThirdPartyOutput: DeregisterWebhookWithThirdPartyOutputSchema,
    ValidationException: ValidationExceptionSchema,
    WebhookName: WebhookNameSchema,
    WebhookNotFoundException: WebhookNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=CodePipeline_20150709.DeregisterWebhookWithThirdParty',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetCodepipeline20150709DeregisterwebhookwiththirdpartyModel.DeregisterWebhookWithThirdPartyHeaders,
      body: 'DeregisterWebhookWithThirdPartyInput',
      response: {
        200: 'DeregisterWebhookWithThirdPartyOutput',
        480: 'ValidationException',
        481: 'WebhookNotFoundException',
      },
      detail: {
        tags: [],
        description:
          'Removes the connection between the webhook that was created by CodePipeline and the external tool with events to be detected. Currently supported only for webhooks that target an action type of GitHub.',
        operationId: 'DeregisterWebhookWithThirdParty',
      },
    },
  )
