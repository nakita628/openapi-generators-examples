import { Elysia } from 'elysia'
import {
  AmountSchema,
  AuthenticationDecisionSchema,
  AuthenticationInfoSchema,
  AuthenticationNotificationDataSchema,
  AuthenticationNotificationRequestSchema,
  BalancePlatformNotificationResponseSchema,
  ChallengeInfoSchema,
  PurchaseSchema,
  PurchaseInfoSchema,
  RelayedAuthenticationRequestSchema,
  RelayedAuthenticationResponseSchema,
  ServiceErrorSchema,
} from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({
    Amount: AmountSchema,
    AuthenticationDecision: AuthenticationDecisionSchema,
    AuthenticationInfo: AuthenticationInfoSchema,
    AuthenticationNotificationData: AuthenticationNotificationDataSchema,
    AuthenticationNotificationRequest: AuthenticationNotificationRequestSchema,
    BalancePlatformNotificationResponse: BalancePlatformNotificationResponseSchema,
    ChallengeInfo: ChallengeInfoSchema,
    Purchase: PurchaseSchema,
    PurchaseInfo: PurchaseInfoSchema,
    RelayedAuthenticationRequest: RelayedAuthenticationRequestSchema,
    RelayedAuthenticationResponse: RelayedAuthenticationResponseSchema,
    ServiceError: ServiceErrorSchema,
  })
  .post('/webhooks/balancePlatform.authentication.created', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AuthenticationNotificationRequest',
    response: { 200: 'BalancePlatformNotificationResponse' },
    detail: {
      tags: ['General'],
      summary: 'Cardholder authenticated',
      description:
        'Adyen sends this webhook when the process of cardholder authentication is finalized, whether it is completed successfully, fails, or expires.',
      operationId: 'post-balancePlatform.authentication.created',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/webhooks/balancePlatform.authentication.relayed', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RelayedAuthenticationRequest',
    response: {
      200: 'RelayedAuthenticationResponse',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Out-of-band'],
      summary: 'Out-of-band authentication requested',
      description:
        'Adyen sends this webhook when a cardholder must perform [out-of-band authentication](https://docs.adyen.com/issuing/3d-secure/oob-auth-sdk/authenticate-cardholders).\n\nTo complete the authentication process, respond to this webhook with an **HTTP 200** response. Include the `authenticationDecision` in the response body.\n\nIf we do not receive the response within two seconds, the authentication process stops.',
      operationId: 'post-balancePlatform.authentication.relayed',
      security: [{ BasicAuth: [] }],
    },
  })
