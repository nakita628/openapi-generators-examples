import { Elysia } from 'elysia'
import {
  RegisterWebhookWithThirdPartyInputSchema,
  RegisterWebhookWithThirdPartyOutputSchema,
  ValidationExceptionSchema,
  WebhookNameSchema,
  WebhookNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodepipeline20150709RegisterwebhookwiththirdpartyModel } from './model'

export const xAmzTargetCodepipeline20150709Registerwebhookwiththirdparty = new Elysia()
  .model({
    RegisterWebhookWithThirdPartyInput: RegisterWebhookWithThirdPartyInputSchema,
    RegisterWebhookWithThirdPartyOutput: RegisterWebhookWithThirdPartyOutputSchema,
    ValidationException: ValidationExceptionSchema,
    WebhookName: WebhookNameSchema,
    WebhookNotFoundException: WebhookNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=CodePipeline_20150709.RegisterWebhookWithThirdParty',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetCodepipeline20150709RegisterwebhookwiththirdpartyModel.RegisterWebhookWithThirdPartyHeaders,
      body: 'RegisterWebhookWithThirdPartyInput',
      response: {
        200: 'RegisterWebhookWithThirdPartyOutput',
        480: 'ValidationException',
        481: 'WebhookNotFoundException',
      },
      detail: {
        tags: [],
        description:
          'Configures a connection between the webhook that was created and the external tool with events to be detected.',
        operationId: 'RegisterWebhookWithThirdParty',
      },
    },
  )
