import { Elysia } from 'elysia'
import {
  APIClientIDSchema,
  APISecretSchema,
  AccessTokenSchema,
  AccountSubtypeSchema,
  AccountTypeSchema,
  ConsentEventSchema,
  ConsentEventCodeSchema,
  ConsentEventInitiatorSchema,
  ConsentEventTypeSchema,
  ConsentEventsGetRequestSchema,
  ConsentEventsGetResponseSchema,
  ConsentedAccountSchema,
  PlaidErrorSchema,
  PlaidErrorTypeSchema,
  RequestIDSchema,
} from '../../components/schemas'
import { ConsentModel } from './model'

export const consent = new Elysia()
  .model({
    APIClientID: APIClientIDSchema,
    APISecret: APISecretSchema,
    AccessToken: AccessTokenSchema,
    AccountSubtype: AccountSubtypeSchema,
    AccountType: AccountTypeSchema,
    ConsentEvent: ConsentEventSchema,
    ConsentEventCode: ConsentEventCodeSchema,
    ConsentEventInitiator: ConsentEventInitiatorSchema,
    ConsentEventType: ConsentEventTypeSchema,
    ConsentEventsGetRequest: ConsentEventsGetRequestSchema,
    ConsentEventsGetResponse: ConsentEventsGetResponseSchema,
    ConsentedAccount: ConsentedAccountSchema,
    PlaidError: PlaidErrorSchema,
    PlaidErrorType: PlaidErrorTypeSchema,
    RequestID: RequestIDSchema,
  })
  .post('/consent/events/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ConsentEventsGetRequest',
    response: { 200: 'ConsentEventsGetResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'List a historical log of item consent events',
      description:
        'List a historical log of Item consent events. Consent logs are only available for events occurring on or after November 7, 2024. Extremely recent events (occurring within the past 12 hours) may not be available via this endpoint. Up to three years of consent logs will be available via the endpoint.',
      operationId: 'consentEventsGet',
    },
  })
