import { Elysia } from 'elysia'
import {
  CustomSchema,
  EventSchema,
  EventTopicActionSchema,
  EventTopicArgumentSchema,
  EventTopicResourceTypeSchema,
  IdReadOnlySchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  SubscriptionSchema,
  TimeCreatedSchema,
  TimeEventSchema,
  TimeExpireSchema,
  TimeUpdatedSchema,
  UrlSchema,
} from '../../components/schemas'
import { SubscriptionsModel } from './model'

export const subscriptions = new Elysia()
  .model({
    Custom: CustomSchema,
    Event: EventSchema,
    EventTopicAction: EventTopicActionSchema,
    EventTopicArgument: EventTopicArgumentSchema,
    EventTopicResourceType: EventTopicResourceTypeSchema,
    IdReadOnly: IdReadOnlySchema,
    ResponseDefaultResource: ResponseDefaultResourceSchema,
    ResponseEnvelope: ResponseEnvelopeSchema,
    Subscription: SubscriptionSchema,
    TimeCreated: TimeCreatedSchema,
    TimeEvent: TimeEventSchema,
    TimeExpire: TimeExpireSchema,
    TimeUpdated: TimeUpdatedSchema,
    Url: UrlSchema,
  })
  .get('/subscriptions', ({ query }) => { throw new Error('Not implemented') }, {
    query: SubscriptionsModel.getSubscriptionsQuery,
    response: { 200: SubscriptionsModel.getSubscriptionsResponse200 },
    detail: {
      tags: ['subscriptions'],
      summary: 'Get all subscriptions',
      operationId: 'getSubscriptions',
    },
  })
  .post('/subscriptions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Subscription',
    response: { 201: 'ResponseDefaultResource' },
    detail: {
      tags: ['subscriptions'],
      summary: 'Create subscription',
      operationId: 'addSubscription',
    },
  })
  .get('/subscriptions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.getSubscriptionByIdParams,
    response: { 200: 'Subscription' },
    detail: {
      tags: ['subscriptions'],
      summary: 'Get subscription',
      operationId: 'getSubscriptionById',
    },
  })
  .put('/subscriptions/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.updateSubscriptionParams,
    body: 'Subscription',
    response: { 200: 'ResponseDefaultResource' },
    detail: {
      tags: ['subscriptions'],
      summary: 'Update existing subscription',
      operationId: 'updateSubscription',
    },
  })
  .delete('/subscriptions/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.deleteSubscriptionParams,
    response: { 200: 'ResponseDefaultResource' },
    detail: {
      tags: ['subscriptions'],
      summary: 'Delete subscription',
      operationId: 'deleteSubscription',
    },
  })
  .get('/subscriptions/:id/events', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SubscriptionsModel.getEventsForSubscriptionByIdParams,
    query: SubscriptionsModel.getEventsForSubscriptionByIdQuery,
    response: { 200: SubscriptionsModel.getEventsForSubscriptionByIdResponse200 },
    detail: {
      tags: ['subscriptions'],
      summary: 'Get subscription events',
      operationId: 'getEventsForSubscriptionById',
    },
  })
