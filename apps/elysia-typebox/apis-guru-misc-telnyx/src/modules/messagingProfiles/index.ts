import { Elysia } from 'elysia'
import {
  CreateMessagingProfileRequestSchema,
  ErrorSchema,
  ErrorsSchema,
  MessagingFeatureSetSchema,
  MessagingProfileSchema,
  MessagingProfileDetailedMetricSchema,
  MessagingProfileDetailedMetricsSchema,
  MessagingProfileHighLevelMetricsSchema,
  MessagingProfileMessageTypeMetricsSchema,
  NumberHealthMetricsSchema,
  NumberPoolSettingsSchema,
  PaginationMetaSchema,
  PhoneNumberWithMessagingSettingsSchema,
  ShortCodeSchema,
  UpdateMessagingProfileRequestSchema,
  UrlShortenerSettingsSchema,
} from '../../components/schemas'
import { MessagingProfilesModel } from './model'

export const messagingProfiles = new Elysia()
  .model({
    CreateMessagingProfileRequest: CreateMessagingProfileRequestSchema,
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    MessagingFeatureSet: MessagingFeatureSetSchema,
    MessagingProfile: MessagingProfileSchema,
    MessagingProfileDetailedMetric: MessagingProfileDetailedMetricSchema,
    MessagingProfileDetailedMetrics: MessagingProfileDetailedMetricsSchema,
    MessagingProfileHighLevelMetrics: MessagingProfileHighLevelMetricsSchema,
    MessagingProfileMessageTypeMetrics: MessagingProfileMessageTypeMetricsSchema,
    NumberHealthMetrics: NumberHealthMetricsSchema,
    NumberPoolSettings: NumberPoolSettingsSchema,
    PaginationMeta: PaginationMetaSchema,
    PhoneNumberWithMessagingSettings: PhoneNumberWithMessagingSettingsSchema,
    ShortCode: ShortCodeSchema,
    UpdateMessagingProfileRequest: UpdateMessagingProfileRequestSchema,
    UrlShortenerSettings: UrlShortenerSettingsSchema,
  })
  .get('/messaging_profiles', ({ query }) => { throw new Error('Not implemented') }, {
    query: MessagingProfilesModel.listMessagingProfilesQuery,
    response: { 200: MessagingProfilesModel.listMessagingProfilesResponse200, default: 'Errors' },
    detail: {
      tags: ['Messaging Profiles'],
      summary: 'List messaging profiles',
      operationId: 'listMessagingProfiles',
    },
  })
  .post('/messaging_profiles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateMessagingProfileRequest',
    response: { 200: MessagingProfilesModel.createMessagingProfileResponse200, default: 'Errors' },
    detail: {
      tags: ['Messaging Profiles'],
      summary: 'Create a messaging profile',
      operationId: 'createMessagingProfile',
      callbacks: {
        deliveryUpdate: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/OutboundMessageEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
        inboundMessage: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/InboundMessageEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
        replacedLinkClick: {
          '{$request.body#/webhook_url}': {
            post: {
              requestBody: {
                content: {
                  'application/json': {
                    schema: { $ref: '#/components/schemas/ReplacedLinkClickEvent' },
                  },
                },
                required: true,
              },
              responses: {
                '200': {
                  description:
                    'The server must return an HTTP 200, otherwise we will reattempt delivery at the failover webhook URL.',
                },
              },
            },
          },
        },
      },
    },
  })
  .get('/messaging_profiles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MessagingProfilesModel.retrieveMessagingProfileParams,
    response: {
      200: MessagingProfilesModel.retrieveMessagingProfileResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Messaging Profiles'],
      summary: 'Retrieve a messaging profile',
      operationId: 'retrieveMessagingProfile',
    },
  })
  .delete('/messaging_profiles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MessagingProfilesModel.deleteMessagingProfileParams,
    response: { 200: MessagingProfilesModel.deleteMessagingProfileResponse200, default: 'Errors' },
    detail: {
      tags: ['Messaging Profiles'],
      summary: 'Delete a messaging profile',
      operationId: 'deleteMessagingProfile',
    },
  })
  .patch('/messaging_profiles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: MessagingProfilesModel.updateMessagingProfileParams,
    body: 'UpdateMessagingProfileRequest',
    response: { 200: MessagingProfilesModel.updateMessagingProfileResponse200, default: 'Errors' },
    detail: {
      tags: ['Messaging Profiles'],
      summary: 'Update a messaging profile',
      operationId: 'updateMessagingProfile',
    },
  })
  .get('/messaging_profiles/:id/metrics', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MessagingProfilesModel.retrieveMessagingProfileDetailedMetricsParams,
    query: MessagingProfilesModel.retrieveMessagingProfileDetailedMetricsQuery,
    response: {
      200: MessagingProfilesModel.retrieveMessagingProfileDetailedMetricsResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Messaging Profiles'],
      summary: 'Retrieve messaging profile metrics',
      operationId: 'retrieveMessagingProfileDetailedMetrics',
    },
  })
  .get('/messaging_profiles/:id/phone_numbers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MessagingProfilesModel.listMessagingProfilePhoneNumbersParams,
    query: MessagingProfilesModel.listMessagingProfilePhoneNumbersQuery,
    response: {
      200: MessagingProfilesModel.listMessagingProfilePhoneNumbersResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Messaging Profiles'],
      summary: 'List phone numbers associated with a messaging profile',
      operationId: 'listMessagingProfilePhoneNumbers',
    },
  })
  .get('/messaging_profiles/:id/short_codes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MessagingProfilesModel.listMessagingProfileShortCodesParams,
    query: MessagingProfilesModel.listMessagingProfileShortCodesQuery,
    response: {
      200: MessagingProfilesModel.listMessagingProfileShortCodesResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Messaging Profiles'],
      summary: 'List short codes associated with a messaging profile',
      operationId: 'listMessagingProfileShortCodes',
    },
  })
