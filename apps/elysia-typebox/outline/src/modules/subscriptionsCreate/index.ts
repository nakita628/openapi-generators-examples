import { Elysia } from 'elysia'
import {
  AbilitySchema,
  ErrorSchema,
  PolicySchema,
  SubscriptionSchema,
} from '../../components/schemas'
import { SubscriptionsCreateModel } from './model'

export const subscriptionsCreate = new Elysia()
  .model({
    Ability: AbilitySchema,
    Error: ErrorSchema,
    Policy: PolicySchema,
    Subscription: SubscriptionSchema,
  })
  .post('/subscriptions.create', ({ body }) => { throw new Error('Not implemented') }, {
    body: SubscriptionsCreateModel.subscriptionsCreateBody,
    response: {
      200: SubscriptionsCreateModel.subscriptionsCreateResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: SubscriptionsCreateModel.subscriptionsCreateResponse429,
    },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Create a subscription',
      description:
        'Subscribe the authenticated user to a document or collection so that they receive notifications when it changes. Provide exactly one of `documentId` or `collectionId`.',
      operationId: 'subscriptionsCreate',
    },
  })
