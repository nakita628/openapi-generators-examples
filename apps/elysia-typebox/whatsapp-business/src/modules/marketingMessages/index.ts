import { Elysia } from 'elysia'
import {
  ErrorObjectSchema,
  ErrorResponseSchema,
  LanguageObjectSchema,
  MarketingMessageRequestPayloadSchema,
  MarketingMessageResponsePayloadSchema,
  MessageStatusSchema,
  TemplateComponentSchema,
  TemplateObjectSchema,
} from '../../components/schemas'
import { MarketingMessagesModel } from './model'

export const marketingMessages = new Elysia()
  .model({
    ErrorObject: ErrorObjectSchema,
    ErrorResponse: ErrorResponseSchema,
    LanguageObject: LanguageObjectSchema,
    MarketingMessageRequestPayload: MarketingMessageRequestPayloadSchema,
    MarketingMessageResponsePayload: MarketingMessageResponsePayloadSchema,
    MessageStatus: MessageStatusSchema,
    TemplateComponent: TemplateComponentSchema,
    TemplateObject: TemplateObjectSchema,
  })
  .post('/:Version/:Phone-Number-ID/marketing_messages', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: MarketingMessagesModel.sendMarketingMessageParams,
    headers: MarketingMessagesModel.sendMarketingMessageHeaders,
    body: 'MarketingMessageRequestPayload',
    response: {
      200: 'MarketingMessageResponsePayload',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
    },
    detail: {
      tags: ['Marketing Messages'],
      summary: 'Send Marketing Template Message',
      description:
        'Send marketing template messages using pre-approved templates. Supports optional product policy controls and message activity sharing settings.',
      operationId: 'sendMarketingMessage',
      security: [{ bearerAuth: [] }],
    },
  })
