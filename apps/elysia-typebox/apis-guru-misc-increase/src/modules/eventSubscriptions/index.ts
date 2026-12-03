import { Elysia } from 'elysia'
import {
  CreateAnEventSubscriptionParametersSchema,
  ErrorSchema,
  EventSubscriptionSchema,
  EventSubscriptionListSchema,
  UpdateAnEventSubscriptionParametersSchema,
} from '../../components/schemas'
import { EventSubscriptionsModel } from './model'

export const eventSubscriptions = new Elysia()
  .model({
    CreateAnEventSubscriptionParameters: CreateAnEventSubscriptionParametersSchema,
    Error: ErrorSchema,
    EventSubscription: EventSubscriptionSchema,
    EventSubscriptionList: EventSubscriptionListSchema,
    UpdateAnEventSubscriptionParameters: UpdateAnEventSubscriptionParametersSchema,
  })
  .get('/event_subscriptions', ({ query }) => { throw new Error('Not implemented') }, {
    query: EventSubscriptionsModel.list_event_subscriptionsQuery,
    response: { 200: 'EventSubscriptionList', default: 'Error' },
    detail: {
      tags: [],
      summary: 'List Event Subscriptions',
      operationId: 'list_event_subscriptions',
    },
  })
  .post('/event_subscriptions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateAnEventSubscriptionParameters',
    response: { 200: 'EventSubscription', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Create an Event Subscription',
      operationId: 'create_an_event_subscription',
    },
  })
  .get('/event_subscriptions/:event_subscription_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventSubscriptionsModel.retrieve_an_event_subscriptionParams,
    response: { 200: 'EventSubscription', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Retrieve an Event Subscription',
      operationId: 'retrieve_an_event_subscription',
    },
  })
  .patch('/event_subscriptions/:event_subscription_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EventSubscriptionsModel.update_an_event_subscriptionParams,
    body: 'UpdateAnEventSubscriptionParameters',
    response: { 200: 'EventSubscription', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Update an Event Subscription',
      operationId: 'update_an_event_subscription',
    },
  })
