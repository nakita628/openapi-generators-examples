import { Elysia } from 'elysia'
import {
  EmptySchema,
  ListSubscriptionsResponseSchema,
  ListTopicSubscriptionsResponseSchema,
  ListTopicsResponseSchema,
  OidcTokenSchema,
  PushConfigSchema,
  SubscriptionSchema,
  TopicSchema,
} from '../../components/schemas'
import { V1beta2Model } from './model'

export const v1beta2 = new Elysia()
  .model({
    Empty: EmptySchema,
    ListSubscriptionsResponse: ListSubscriptionsResponseSchema,
    ListTopicSubscriptionsResponse: ListTopicSubscriptionsResponseSchema,
    ListTopicsResponse: ListTopicsResponseSchema,
    OidcToken: OidcTokenSchema,
    PushConfig: PushConfigSchema,
    Subscription: SubscriptionSchema,
    Topic: TopicSchema,
  })
  .put('/v1beta2/:subscription', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.pubsubProjectsTopicsCreateParams,
    query: V1beta2Model.pubsubProjectsTopicsCreateQuery,
    body: 'Topic',
    response: { 200: 'Topic' },
    detail: {
      tags: ['projects'],
      description: 'Creates the given topic with the given name.',
      operationId: 'pubsub.projects.topics.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/pubsub'],
          Oauth2c: ['https://www.googleapis.com/auth/pubsub'],
        },
      ],
    },
  })
  .get('/v1beta2/:subscription/subscriptions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.pubsubProjectsSubscriptionsListParams,
    query: V1beta2Model.pubsubProjectsSubscriptionsListQuery,
    response: { 200: 'ListSubscriptionsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists matching subscriptions.',
      operationId: 'pubsub.projects.subscriptions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/pubsub'],
          Oauth2c: ['https://www.googleapis.com/auth/pubsub'],
        },
      ],
    },
  })
  .get('/v1beta2/:subscription/topics', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.pubsubProjectsTopicsListParams,
    query: V1beta2Model.pubsubProjectsTopicsListQuery,
    response: { 200: 'ListTopicsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists matching topics.',
      operationId: 'pubsub.projects.topics.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/pubsub'],
          Oauth2c: ['https://www.googleapis.com/auth/pubsub'],
        },
      ],
    },
  })
  .get('/v1beta2/:subscription', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.pubsubProjectsSubscriptionsGetParams,
    query: V1beta2Model.pubsubProjectsSubscriptionsGetQuery,
    response: { 200: 'Subscription' },
    detail: {
      tags: ['projects'],
      description: 'Gets the configuration details of a subscription.',
      operationId: 'pubsub.projects.subscriptions.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/pubsub'],
          Oauth2c: ['https://www.googleapis.com/auth/pubsub'],
        },
      ],
    },
  })
  .delete('/v1beta2/:subscription', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.pubsubProjectsSubscriptionsDeleteParams,
    query: V1beta2Model.pubsubProjectsSubscriptionsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        'Deletes an existing subscription. All pending messages in the subscription are immediately dropped. Calls to `Pull` after deletion will return `NOT_FOUND`. After a subscription is deleted, a new one may be created with the same name, but the new one has no association with the old subscription, or its topic unless the same topic is specified.',
      operationId: 'pubsub.projects.subscriptions.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/pubsub'],
          Oauth2c: ['https://www.googleapis.com/auth/pubsub'],
        },
      ],
    },
  })
  .get('/v1beta2/:subscription', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.pubsubProjectsTopicsGetParams,
    query: V1beta2Model.pubsubProjectsTopicsGetQuery,
    response: { 200: 'Topic' },
    detail: {
      tags: ['projects'],
      description: 'Gets the configuration of a topic.',
      operationId: 'pubsub.projects.topics.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/pubsub'],
          Oauth2c: ['https://www.googleapis.com/auth/pubsub'],
        },
      ],
    },
  })
  .delete('/v1beta2/:subscription', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.pubsubProjectsTopicsDeleteParams,
    query: V1beta2Model.pubsubProjectsTopicsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        'Deletes the topic with the given name. Returns `NOT_FOUND` if the topic does not exist. After a topic is deleted, a new topic may be created with the same name; this is an entirely new topic with none of the old configuration or subscriptions. Existing subscriptions to this topic are not deleted, but their `topic` field is set to `_deleted-topic_`.',
      operationId: 'pubsub.projects.topics.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/pubsub'],
          Oauth2c: ['https://www.googleapis.com/auth/pubsub'],
        },
      ],
    },
  })
  .get('/v1beta2/:subscription/subscriptions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.pubsubProjectsTopicsSubscriptionsListParams,
    query: V1beta2Model.pubsubProjectsTopicsSubscriptionsListQuery,
    response: { 200: 'ListTopicSubscriptionsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists the name of the subscriptions for this topic.',
      operationId: 'pubsub.projects.topics.subscriptions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/pubsub'],
          Oauth2c: ['https://www.googleapis.com/auth/pubsub'],
        },
      ],
    },
  })
