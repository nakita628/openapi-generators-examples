import { Elysia } from 'elysia'
import {
  APIClientIDSchema,
  APISecretSchema,
  PaymentProfileCreateRequestSchema,
  PaymentProfileCreateResponseSchema,
  PaymentProfileGetRequestSchema,
  PaymentProfileGetResponseSchema,
  PaymentProfileRemoveRequestSchema,
  PaymentProfileRemoveResponseSchema,
  PaymentProfileStatusSchema,
  PaymentProfileTokenSchema,
  PlaidErrorSchema,
  PlaidErrorTypeSchema,
  RequestIDSchema,
} from '../../components/schemas'
import { PaymentProfileModel } from './model'

export const paymentProfile = new Elysia()
  .model({
    APIClientID: APIClientIDSchema,
    APISecret: APISecretSchema,
    PaymentProfileCreateRequest: PaymentProfileCreateRequestSchema,
    PaymentProfileCreateResponse: PaymentProfileCreateResponseSchema,
    PaymentProfileGetRequest: PaymentProfileGetRequestSchema,
    PaymentProfileGetResponse: PaymentProfileGetResponseSchema,
    PaymentProfileRemoveRequest: PaymentProfileRemoveRequestSchema,
    PaymentProfileRemoveResponse: PaymentProfileRemoveResponseSchema,
    PaymentProfileStatus: PaymentProfileStatusSchema,
    PaymentProfileToken: PaymentProfileTokenSchema,
    PlaidError: PlaidErrorSchema,
    PlaidErrorType: PlaidErrorTypeSchema,
    RequestID: RequestIDSchema,
  })
  .post('/payment_profile/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentProfileCreateRequest',
    response: { 200: 'PaymentProfileCreateResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Create payment profile',
      description:
        'Use `/payment_profile/create` endpoint to create a new payment profile.\nTo initiate the account linking experience, call `/link/token/create` and provide the `payment_profile_token` in the `transfer.payment_profile_token` field.\nYou can then use the `payment_profile_token` when creating transfers using `/transfer/authorization/create` and `/transfer/create`.',
      operationId: 'paymentProfileCreate',
    },
  })
  .post('/payment_profile/get', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentProfileGetRequest',
    response: { 200: 'PaymentProfileGetResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Get payment profile',
      description:
        'Use `/payment_profile/get` endpoint to get the status of a given Payment Profile.',
      operationId: 'paymentProfileGet',
    },
  })
  .post('/payment_profile/remove', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentProfileRemoveRequest',
    response: { 200: 'PaymentProfileRemoveResponse', default: 'PlaidError' },
    detail: {
      tags: ['plaid'],
      summary: 'Remove payment profile',
      description:
        "Use the `/payment_profile/remove` endpoint to remove a given Payment Profile. Once it's removed, it can no longer be used to create transfers.",
      operationId: 'paymentProfileRemove',
    },
  })
