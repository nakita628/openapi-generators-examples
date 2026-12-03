import { Elysia } from 'elysia'
import {
  APIClientIDSchema,
  APISecretSchema,
  AccessTokenSchema,
  IdentityVerificationStatusSchema,
  PlaidErrorSchema,
  PlaidErrorTypeSchema,
  RequestIDSchema,
  UserAccountIdentitySchema,
  UserAccountIdentityAddressSchema,
  UserAccountIdentityEditCountsSchema,
  UserAccountIdentityEditHistorySchema,
  UserAccountIdentityNameSchema,
  UserAccountIdentityOfficialDocumentSchema,
  UserAccountItemSchema,
  UserAccountSessionEventSchema,
  UserAccountSessionEventSendRequestSchema,
  UserAccountSessionEventSendResponseSchema,
  UserAccountSessionGetRequestSchema,
  UserAccountSessionGetResponseSchema,
} from '../../components/schemas'
import { UserAccountModel } from './model'

export const userAccount = new Elysia()
  .model({
    APIClientID: APIClientIDSchema,
    APISecret: APISecretSchema,
    AccessToken: AccessTokenSchema,
    IdentityVerificationStatus: IdentityVerificationStatusSchema,
    PlaidError: PlaidErrorSchema,
    PlaidErrorType: PlaidErrorTypeSchema,
    RequestID: RequestIDSchema,
    UserAccountIdentity: UserAccountIdentitySchema,
    UserAccountIdentityAddress: UserAccountIdentityAddressSchema,
    UserAccountIdentityEditCounts: UserAccountIdentityEditCountsSchema,
    UserAccountIdentityEditHistory: UserAccountIdentityEditHistorySchema,
    UserAccountIdentityName: UserAccountIdentityNameSchema,
    UserAccountIdentityOfficialDocument: UserAccountIdentityOfficialDocumentSchema,
    UserAccountItem: UserAccountItemSchema,
    UserAccountSessionEvent: UserAccountSessionEventSchema,
    UserAccountSessionEventSendRequest: UserAccountSessionEventSendRequestSchema,
    UserAccountSessionEventSendResponse: UserAccountSessionEventSendResponseSchema,
    UserAccountSessionGetRequest: UserAccountSessionGetRequestSchema,
    UserAccountSessionGetResponse: UserAccountSessionGetResponseSchema,
  })
  .post('/user_account/session/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserAccountSessionGetRequest',
    response: { 200: 'UserAccountSessionGetResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Retrieve User Account',
      description:
        'This endpoint returns user permissioned account data, including identity and Item access tokens, for use with [Plaid Layer](https://plaid.com/docs/layer). Note that end users are permitted to edit the prefilled identity data in the Link flow before sharing it with you; you should treat any identity data returned by this endpoint as user-submitted, unverified data. For a verification layer, you can add [Identity Verification](https://plaid.com/docs/identity-verification/) to your flow, or check the submitted identity data against bank account data from linked accounts using [Identity Match](https://plaid.com/docs/identity/#identity-match).',
      operationId: 'userAccountSessionGet',
    },
  })
  .post('/user_account/session/event/send', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'UserAccountSessionEventSendRequest',
    response: { 200: 'UserAccountSessionEventSendResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Send User Account Session Event',
      description:
        'This endpoint allows sending client-specific events related to Layer sessions for analytics and tracking purposes.',
      operationId: 'userAccountSessionEventSend',
    },
  })
