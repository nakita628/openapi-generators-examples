import { Elysia, t } from 'elysia'
import { NotificationSchema, SubscriptionSchema, UserActionSchema } from '../../components/schemas'
import { SubscriptionsModel } from './model'

export const subscriptions = new Elysia()
  .model({
    Notification: NotificationSchema,
    Subscription: SubscriptionSchema,
    UserAction: UserActionSchema,
  })
  .get('/subscriptions', ({ query }) => { throw new Error('Not implemented') }, {
    query: SubscriptionsModel.mirrorSubscriptionsListQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['subscriptions'],
      description: 'Retrieves a list of subscriptions for the authenticated user and service.',
      operationId: 'mirror.subscriptions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
    },
  })
  .post('/subscriptions', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: SubscriptionsModel.mirrorSubscriptionsInsertQuery,
    body: 'Subscription',
    response: { 200: t.Void() },
    detail: {
      tags: ['subscriptions'],
      description: 'Creates a new subscription.',
      operationId: 'mirror.subscriptions.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
    },
  })
  .put('/subscriptions/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.mirrorSubscriptionsUpdateParams,
    query: SubscriptionsModel.mirrorSubscriptionsUpdateQuery,
    body: 'Subscription',
    response: { 200: t.Void() },
    detail: {
      tags: ['subscriptions'],
      description: 'Updates an existing subscription in place.',
      operationId: 'mirror.subscriptions.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
    },
  })
  .delete('/subscriptions/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.mirrorSubscriptionsDeleteParams,
    query: SubscriptionsModel.mirrorSubscriptionsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['subscriptions'],
      description: 'Deletes a subscription.',
      operationId: 'mirror.subscriptions.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
    },
  })
