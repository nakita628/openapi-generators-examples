import { Elysia } from 'elysia'
import {
  RecurringTokenSchema,
  RecurringTokenStoreOperationSchema,
  TokenizationAlreadyExistingDetailsNotificationRequestSchema,
  TokenizationCreatedDetailsNotificationRequestSchema,
  TokenizationDisabledDetailsNotificationRequestSchema,
  TokenizationNotificationResponseSchema,
  TokenizationUpdatedDetailsNotificationRequestSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    RecurringToken: RecurringTokenSchema,
    RecurringTokenStoreOperation: RecurringTokenStoreOperationSchema,
    TokenizationAlreadyExistingDetailsNotificationRequest:
      TokenizationAlreadyExistingDetailsNotificationRequestSchema,
    TokenizationCreatedDetailsNotificationRequest:
      TokenizationCreatedDetailsNotificationRequestSchema,
    TokenizationDisabledDetailsNotificationRequest:
      TokenizationDisabledDetailsNotificationRequestSchema,
    TokenizationNotificationResponse: TokenizationNotificationResponseSchema,
    TokenizationUpdatedDetailsNotificationRequest:
      TokenizationUpdatedDetailsNotificationRequestSchema,
  })
  .post('/webhooks/recurring.token.alreadyExisting', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TokenizationAlreadyExistingDetailsNotificationRequest',
    response: { 200: 'TokenizationNotificationResponse' },
    detail: {
      tags: ['General'],
      summary: 'Token already exists',
      description:
        'Adyen sends this webhook when you attempt to create or update a token with details that match an already existing token.',
      operationId: 'post-recurring.token.alreadyExisting',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/recurring.token.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TokenizationCreatedDetailsNotificationRequest',
    response: { 200: 'TokenizationNotificationResponse' },
    detail: {
      tags: ['General'],
      summary: 'Token created',
      description: 'Adyen sends this webhook when a token is created.',
      operationId: 'post-recurring.token.created',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/recurring.token.disabled', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TokenizationDisabledDetailsNotificationRequest',
    response: { 200: 'TokenizationNotificationResponse' },
    detail: {
      tags: ['General'],
      summary: 'Token disabled',
      description:
        'Adyen sends this webhook when a token is disabled. For example, when you [delete stored payment details](https://docs.adyen.com/online-payments/tokenization/managing-tokens/#delete-stored-details), or when a third party disables the payment details.',
      operationId: 'post-recurring.token.disabled',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/recurring.token.updated', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TokenizationUpdatedDetailsNotificationRequest',
    response: { 200: 'TokenizationNotificationResponse' },
    detail: {
      tags: ['General'],
      summary: 'Token updated',
      description:
        'Adyen sends this webhook when a token is updated, for example, when you [update stored details](https://docs.adyen.com/online-payments/tokenization/managing-tokens/#update-stored-details). Tokens can also be updated by card networks.',
      operationId: 'post-recurring.token.updated',
      security: [{ BasicAuth: [] }],
    },
  })
