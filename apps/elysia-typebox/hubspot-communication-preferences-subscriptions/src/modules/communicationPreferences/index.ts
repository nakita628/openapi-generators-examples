import { Elysia, t } from 'elysia'
import {
  ActionResponseWithResultsPublicStatusSchema,
  ActionResponseWithResultsPublicWideStatusSchema,
  ActionResponseWithResultsSubscriptionDefinitionSchema,
  BatchInputPublicStatusRequestSchema,
  BatchInputStringSchema,
  BatchResponsePublicBulkOptOutFromAllResponseSchema,
  BatchResponsePublicStatusSchema,
  BatchResponsePublicStatusBulkResponseSchema,
  BatchResponsePublicStatusBulkResponseWithErrorsSchema,
  BatchResponsePublicWideStatusBulkResponseSchema,
  BatchResponsePublicWideStatusBulkResponseWithErrorsSchema,
  ErrorDetailSchema,
  PartialPublicStatusRequestSchema,
  PublicBulkOptOutFromAllResponseSchema,
  PublicStatusSchema,
  PublicStatusBulkResponseSchema,
  PublicStatusRequestSchema,
  PublicSubscriptionTranslationSchema,
  PublicWideStatusSchema,
  PublicWideStatusBulkResponseSchema,
  StandardErrorSchema,
  SubscriptionDefinitionSchema,
} from '../../components/schemas'
import { CommunicationPreferencesModel } from './model'

export const communicationPreferences = new Elysia()
  .model({
    ActionResponseWithResultsPublicStatus: ActionResponseWithResultsPublicStatusSchema,
    ActionResponseWithResultsPublicWideStatus: ActionResponseWithResultsPublicWideStatusSchema,
    ActionResponseWithResultsSubscriptionDefinition:
      ActionResponseWithResultsSubscriptionDefinitionSchema,
    BatchInputPublicStatusRequest: BatchInputPublicStatusRequestSchema,
    BatchInputString: BatchInputStringSchema,
    BatchResponsePublicBulkOptOutFromAllResponse:
      BatchResponsePublicBulkOptOutFromAllResponseSchema,
    BatchResponsePublicStatus: BatchResponsePublicStatusSchema,
    BatchResponsePublicStatusBulkResponse: BatchResponsePublicStatusBulkResponseSchema,
    BatchResponsePublicStatusBulkResponseWithErrors:
      BatchResponsePublicStatusBulkResponseWithErrorsSchema,
    BatchResponsePublicWideStatusBulkResponse: BatchResponsePublicWideStatusBulkResponseSchema,
    BatchResponsePublicWideStatusBulkResponseWithErrors:
      BatchResponsePublicWideStatusBulkResponseWithErrorsSchema,
    ErrorDetail: ErrorDetailSchema,
    PartialPublicStatusRequest: PartialPublicStatusRequestSchema,
    PublicBulkOptOutFromAllResponse: PublicBulkOptOutFromAllResponseSchema,
    PublicStatus: PublicStatusSchema,
    PublicStatusBulkResponse: PublicStatusBulkResponseSchema,
    PublicStatusRequest: PublicStatusRequestSchema,
    PublicSubscriptionTranslation: PublicSubscriptionTranslationSchema,
    PublicWideStatus: PublicWideStatusSchema,
    PublicWideStatusBulkResponse: PublicWideStatusBulkResponseSchema,
    StandardError: StandardErrorSchema,
    SubscriptionDefinition: SubscriptionDefinitionSchema,
  })
  .get('/communication-preferences/2026-09/definitions', ({ query }) => { throw new Error('Not implemented') }, {
    query: CommunicationPreferencesModel.getCommunicationPreferences202609DefinitionsQuery,
    response: { 200: 'ActionResponseWithResultsSubscriptionDefinition', default: t.Void() },
    detail: {
      tags: ['Definitions'],
      summary: 'Retrieve all subscription status definitions',
      description: 'Get a list of subscription status definitions from the account.',
      operationId: 'get-/communication-preferences/2026-09/definitions',
      security: [
        { oauth2: ['communication_preferences.read_write'] },
        { oauth2: ['communication_preferences.read'] },
      ],
    },
  })
  .post('/communication-preferences/2026-09/statuses/batch/read', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: CommunicationPreferencesModel.postCommunicationPreferences202609StatusesBatchReadQuery,
    body: 'BatchInputString',
    response: {
      200: 'BatchResponsePublicStatusBulkResponse',
      207: 'BatchResponsePublicStatusBulkResponseWithErrors',
      default: t.Void(),
    },
    detail: {
      tags: ['Batch'],
      summary: 'Batch retrieve subscription statuses',
      description: 'Batch retrieve subscription statuses for a set of contacts.',
      operationId: 'post-/communication-preferences/2026-09/statuses/batch/read',
      security: [{ oauth2: ['communication_preferences.statuses.batch.read'] }],
    },
  })
  .post(
    '/communication-preferences/2026-09/statuses/batch/unsubscribe-all',
    ({ query, body }) => { throw new Error('Not implemented') },
    {
      query:
        CommunicationPreferencesModel.postCommunicationPreferences202609StatusesBatchUnsubscribeAllQuery,
      body: 'BatchInputString',
      response: { 200: 'BatchResponsePublicBulkOptOutFromAllResponse', default: t.Void() },
      detail: {
        tags: ['Batch'],
        summary: 'Batch unsubscribe contacts from all subscriptions',
        description: 'Unsubscribe a set of contacts from all email subscriptions.',
        operationId: 'post-/communication-preferences/2026-09/statuses/batch/unsubscribe-all',
        security: [{ oauth2: ['communication_preferences.statuses.batch.write'] }],
      },
    },
  )
  .post(
    '/communication-preferences/2026-09/statuses/batch/unsubscribe-all/read',
    ({ query, body }) => { throw new Error('Not implemented') },
    {
      query:
        CommunicationPreferencesModel.postCommunicationPreferences202609StatusesBatchUnsubscribeAllReadQuery,
      body: 'BatchInputString',
      response: {
        200: 'BatchResponsePublicWideStatusBulkResponse',
        207: 'BatchResponsePublicWideStatusBulkResponseWithErrors',
        default: t.Void(),
      },
      detail: {
        tags: ['Batch'],
        summary: 'Batch retrieve contacts who have opted out of all communications',
        description: 'Checks whether a set of contacts have opted out of all communications.',
        operationId: 'post-/communication-preferences/2026-09/statuses/batch/unsubscribe-all/read',
        security: [{ oauth2: ['communication_preferences.statuses.batch.read'] }],
      },
    },
  )
  .post('/communication-preferences/2026-09/statuses/batch/write', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BatchInputPublicStatusRequest',
    response: { 200: 'BatchResponsePublicStatus', default: t.Void() },
    detail: {
      tags: ['Batch'],
      summary: 'Batch update subscription status',
      description: 'Update the subscription status for a set of contacts.',
      operationId: 'post-/communication-preferences/2026-09/statuses/batch/write',
      security: [{ oauth2: ['communication_preferences.statuses.batch.write'] }],
    },
  })
  .get(
    '/communication-preferences/2026-09/statuses/:subscriberIdString',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        CommunicationPreferencesModel.getCommunicationPreferences202609StatusesSubscriberIdStringParams,
      query:
        CommunicationPreferencesModel.getCommunicationPreferences202609StatusesSubscriberIdStringQuery,
      response: { 200: 'ActionResponseWithResultsPublicStatus', default: t.Void() },
      detail: {
        tags: ['Status'],
        summary: 'Get subscription preferences for a specific contact',
        description: "Retrieve a contact's current email subscription preferences.",
        operationId: 'get-/communication-preferences/2026-09/statuses/{subscriberIdString}',
        security: [
          { oauth2: ['communication_preferences.read_write'] },
          { oauth2: ['communication_preferences.read'] },
        ],
      },
    },
  )
  .post(
    '/communication-preferences/2026-09/statuses/:subscriberIdString',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params:
        CommunicationPreferencesModel.postCommunicationPreferences202609StatusesSubscriberIdStringParams,
      body: 'PartialPublicStatusRequest',
      response: { 200: 'ActionResponseWithResultsPublicStatus', default: t.Void() },
      detail: {
        tags: ['Status'],
        summary: "Update a contact's subscription status",
        description: 'Set the subscription status of a specific contact.',
        operationId: 'post-/communication-preferences/2026-09/statuses/{subscriberIdString}',
        security: [
          { oauth2: ['communication_preferences.read_write'] },
          { oauth2: ['communication_preferences.write'] },
        ],
      },
    },
  )
  .get(
    '/communication-preferences/2026-09/statuses/:subscriberIdString/unsubscribe-all',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        CommunicationPreferencesModel.getCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAllParams,
      query:
        CommunicationPreferencesModel.getCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAllQuery,
      response: { 200: 'ActionResponseWithResultsPublicWideStatus', default: t.Void() },
      detail: {
        tags: ['Status'],
        summary: "Retrieve a contact's unsubscribed status",
        description:
          'Check whether a contact has unsubscribed from all email subscriptions. If a contact has not opted out of all communications, the response `results` array will be empty.',
        operationId:
          'get-/communication-preferences/2026-09/statuses/{subscriberIdString}/unsubscribe-all',
        security: [
          { oauth2: ['communication_preferences.read_write'] },
          { oauth2: ['communication_preferences.read'] },
        ],
      },
    },
  )
  .post(
    '/communication-preferences/2026-09/statuses/:subscriberIdString/unsubscribe-all',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params:
        CommunicationPreferencesModel.postCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAllParams,
      query:
        CommunicationPreferencesModel.postCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAllQuery,
      response: { 200: 'ActionResponseWithResultsPublicStatus', default: t.Void() },
      detail: {
        tags: ['Definitions'],
        summary: 'Unsubscribe a contact from all subscriptions',
        description: 'Unsubscribe a contact from all email subscriptions.',
        operationId:
          'post-/communication-preferences/2026-09/statuses/{subscriberIdString}/unsubscribe-all',
        security: [
          { oauth2: ['communication_preferences.read_write'] },
          { oauth2: ['communication_preferences.write'] },
        ],
      },
    },
  )
