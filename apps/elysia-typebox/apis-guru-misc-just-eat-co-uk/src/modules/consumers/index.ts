import { Elysia, t } from 'elysia'
import {
  _4XXErrorSchemaSchema,
  _500ErrorSchemaSchema,
  _5XXErrorSchemaSchema,
  ChannelSubscriptionsSchema,
  ChannelSubscriptionsWithDerivedFieldSchema,
  CommunicationChannelsSchema,
  CommunicationPreferencesSchema,
  ConsumerCreateSchema,
  ConsumerCreateResponseSchema,
  ConsumerMarketingPreferenceSchema,
} from '../../components/schemas'
import { ConsumersModel } from './model'

export const consumers = new Elysia()
  .model({
    _4XXErrorSchema: _4XXErrorSchemaSchema,
    _500ErrorSchema: _500ErrorSchemaSchema,
    _5XXErrorSchema: _5XXErrorSchemaSchema,
    ChannelSubscriptions: ChannelSubscriptionsSchema,
    ChannelSubscriptionsWithDerivedField: ChannelSubscriptionsWithDerivedFieldSchema,
    CommunicationChannels: CommunicationChannelsSchema,
    CommunicationPreferences: CommunicationPreferencesSchema,
    ConsumerCreate: ConsumerCreateSchema,
    ConsumerCreateResponse: ConsumerCreateResponseSchema,
    ConsumerMarketingPreference: ConsumerMarketingPreferenceSchema,
  })
  .get('/consumers/:tenant', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ConsumersModel.getConsumersByTenantParams,
    query: ConsumersModel.getConsumersByTenantQuery,
    response: {
      200: t.Void(),
      400: '_4XXErrorSchema',
      404: '_4XXErrorSchema',
      500: '_500ErrorSchema',
      501: '_5XXErrorSchema',
    },
    detail: {
      tags: ['Consumers', 'publicly-accessible'],
      summary: 'Get consumers details',
      description:
        'Currently this operation only supports retrieving a count of consumer accounts given an email address.',
      operationId: 'getConsumersByTenant',
    },
  })
  .post('/consumers/:tenant', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConsumersModel.postConsumersByTenantParams,
    body: 'ConsumerCreate',
    response: {
      201: 'ConsumerCreateResponse',
      400: '_4XXErrorSchema',
      403: '_4XXErrorSchema',
      404: '_4XXErrorSchema',
      409: '_4XXErrorSchema',
      500: '_500ErrorSchema',
    },
    detail: {
      tags: ['Consumers', 'publicly-accessible'],
      summary: 'Create consumer',
      description: 'Creates a consumer for the given tenant.',
      operationId: 'postConsumersByTenant',
    },
  })
  .get('/consumers/:tenant/me/communication-preferences', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConsumersModel.getConsumersByTenantMeCommunicationPreferencesParams,
    response: {
      200: 'CommunicationPreferences',
      401: '_4XXErrorSchema',
      403: '_4XXErrorSchema',
      404: '_4XXErrorSchema',
      500: '_500ErrorSchema',
    },
    detail: {
      tags: ['Consumers', 'publicly-accessible'],
      summary: 'Get communication preferences',
      description: 'Get all communication preferences for a given consumer.',
      operationId: 'getConsumersByTenantMeCommunicationPreferences',
    },
  })
  .get('/consumers/:tenant/me/communication-preferences/:type', ({ params }) => { throw new Error('Not implemented') }, {
    params: ConsumersModel.getConsumersByTenantMeCommunicationPreferencesByTypeParams,
    response: {
      200: 'ChannelSubscriptionsWithDerivedField',
      401: '_4XXErrorSchema',
      403: '_4XXErrorSchema',
      404: '_4XXErrorSchema',
      500: '_500ErrorSchema',
    },
    detail: {
      tags: ['Consumers', 'publicly-accessible'],
      summary: "Get channel subscriptions for a given consumer's communication preference type",
      description: "Get channel subscriptions for a given consumer's communication preference type",
      operationId: 'getConsumersByTenantMeCommunicationPreferencesByType',
    },
  })
  .put('/consumers/:tenant/me/communication-preferences/:type', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ConsumersModel.putConsumersByTenantMeCommunicationPreferencesByTypeParams,
    body: 'ChannelSubscriptions',
    response: {
      204: t.Void(),
      401: '_4XXErrorSchema',
      404: '_4XXErrorSchema',
      500: '_500ErrorSchema',
    },
    detail: {
      tags: ['Consumers', 'publicly-accessible'],
      summary:
        "Set only the channel subscriptions for a given consumer's communication preference type",
      description:
        "Set only the channel subscriptions for a given consumer's communication preference type. E.g., An empty list of subscribed Channels implies unsubscribe from all channels.",
      operationId: 'putConsumersByTenantMeCommunicationPreferencesByType',
    },
  })
  .post(
    '/consumers/:tenant/me/communication-preferences/:type/subscribedChannels/:channel',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        ConsumersModel.postConsumersByTenantMeCommunicationPreferencesByTypeSubscribedChannelsByChannelParams,
      response: {
        204: t.Void(),
        401: '_4XXErrorSchema',
        403: '_4XXErrorSchema',
        404: '_4XXErrorSchema',
        500: '_500ErrorSchema',
      },
      detail: {
        tags: ['Consumers', 'publicly-accessible'],
        summary: 'Subscribe to a specific communication preference channel',
        description: 'Subscribe to a specific communication preference channel.',
        operationId:
          'postConsumersByTenantMeCommunicationPreferencesByTypeSubscribedChannelsByChannel',
      },
    },
  )
  .delete(
    '/consumers/:tenant/me/communication-preferences/:type/subscribedChannels/:channel',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        ConsumersModel.deleteConsumersByTenantMeCommunicationPreferencesByTypeSubscribedChannelsByChannelParams,
      response: {
        204: t.Void(),
        401: '_4XXErrorSchema',
        404: '_4XXErrorSchema',
        500: '_500ErrorSchema',
      },
      detail: {
        tags: ['Consumers', 'publicly-accessible'],
        summary: 'Remove subscription of a specific communication preference channel',
        description: 'Remove subscription of a specific communication preference channel.',
        operationId:
          'deleteConsumersByTenantMeCommunicationPreferencesByTypeSubscribedChannelsByChannel',
      },
    },
  )
