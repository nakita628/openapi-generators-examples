import { Elysia, t } from 'elysia'
import { AdministeredModel } from './model'

export const administered = new Elysia()
  .get('/administered/identities/me', () => { throw new Error('Not implemented') }, {
    response: { 200: AdministeredModel.getAdministeredIdentitiesMeResponse200 },
    detail: {
      tags: ['administered', 'monitor', 'identities', 'me'],
      summary: 'Returns the identity of the current user.',
      description: 'Returns the identity of the current user.',
      operationId: 'getAdministeredIdentitiesMe',
    },
  })
  .get('/administered/identities/me/api/keys', () => { throw new Error('Not implemented') }, {
    response: { 200: AdministeredModel.getAdministeredIdentitiesMeApiKeysResponse200 },
    detail: {
      tags: ['administered', 'configure', 'identities', 'me', 'api', 'keys'],
      summary:
        'List the non-sensitive metadata associated with the API keys that belong to the user',
      description:
        'List the non-sensitive metadata associated with the API keys that belong to the user',
      operationId: 'getAdministeredIdentitiesMeApiKeys',
    },
  })
  .post('/administered/identities/me/api/keys/generate', () => { throw new Error('Not implemented') }, {
    response: { 202: AdministeredModel.generateAdministeredIdentitiesMeApiKeysResponse202 },
    detail: {
      tags: ['administered', 'configure', 'identities', 'me', 'api', 'keys'],
      summary: 'Generates an API key for an identity',
      description:
        'Generates an API key for an identity. For users who have access to more than one organization, the change will take up to five minutes to propagate. If one of the organizations is currently under maintenance, the change may not propagate fully until after the maintenance has been completed.',
      operationId: 'generateAdministeredIdentitiesMeApiKeys',
    },
  })
  .post('/administered/identities/me/api/keys/:suffix/revoke', ({ params }) => { throw new Error('Not implemented') }, {
    params: AdministeredModel.revokeAdministeredIdentitiesMeApiKeysParams,
    response: { 202: t.Void() },
    detail: {
      tags: ['administered', 'configure', 'identities', 'me', 'api', 'keys'],
      summary: "Revokes an identity's API key, using the last four characters of the key",
      description:
        "Revokes an identity's API key, using the last four characters of the key. For users who have access to more than one organization, the change will take up to five minutes to propagate. If one of the organizations is currently under maintenance, the change may not propagate fully until after the maintenance has been completed.",
      operationId: 'revokeAdministeredIdentitiesMeApiKeys',
    },
  })
  .get('/administered/licensing/subscription/entitlements', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdministeredModel.getAdministeredLicensingSubscriptionEntitlementsQuery,
    response: {
      200: AdministeredModel.getAdministeredLicensingSubscriptionEntitlementsResponse200,
    },
    detail: {
      tags: ['licensing', 'configure', 'subscription', 'entitlements'],
      summary: 'Retrieve the list of purchasable entitlements',
      description: 'Retrieve the list of purchasable entitlements',
      operationId: 'getAdministeredLicensingSubscriptionEntitlements',
      security: [{ oauth2: ['dashboard:licensing:config:read'] }],
    },
  })
  .get('/administered/licensing/subscription/subscriptions', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdministeredModel.getAdministeredLicensingSubscriptionSubscriptionsQuery,
    response: {
      200: AdministeredModel.getAdministeredLicensingSubscriptionSubscriptionsResponse200,
    },
    detail: {
      tags: ['licensing', 'configure', 'subscription', 'subscriptions'],
      summary: 'List available subscriptions',
      description: 'List available subscriptions',
      operationId: 'getAdministeredLicensingSubscriptionSubscriptions',
      security: [{ oauth2: ['dashboard:licensing:config:read'] }],
    },
  })
  .post('/administered/licensing/subscription/subscriptions/claim', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdministeredModel.claimAdministeredLicensingSubscriptionSubscriptionsQuery,
    body: AdministeredModel.claimAdministeredLicensingSubscriptionSubscriptionsBody,
    response: {
      200: AdministeredModel.claimAdministeredLicensingSubscriptionSubscriptionsResponse200,
    },
    detail: {
      tags: ['licensing', 'configure', 'subscription', 'subscriptions'],
      summary: 'Claim a subscription into an organization.',
      description: 'Claim a subscription into an organization.',
      operationId: 'claimAdministeredLicensingSubscriptionSubscriptions',
      security: [{ oauth2: ['dashboard:licensing:config:write'] }],
    },
  })
  .post('/administered/licensing/subscription/subscriptions/claimKey/validate', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdministeredModel.validateAdministeredLicensingSubscriptionSubscriptionsClaimKeyBody,
    response: {
      200: AdministeredModel.validateAdministeredLicensingSubscriptionSubscriptionsClaimKeyResponse200,
    },
    detail: {
      tags: ['licensing', 'configure', 'subscription', 'subscriptions', 'claimKey'],
      summary: 'Find a subscription by claim key',
      description:
        'Find a subscription by claim key. Returns 400 if the key has already been claimed.',
      operationId: 'validateAdministeredLicensingSubscriptionSubscriptionsClaimKey',
      security: [{ oauth2: ['dashboard:licensing:config:write'] }],
    },
  })
  .get(
    '/administered/licensing/subscription/subscriptions/compliance/statuses',
    ({ query }) => { throw new Error('Not implemented') },
    {
      query:
        AdministeredModel.getAdministeredLicensingSubscriptionSubscriptionsComplianceStatusesQuery,
      response: {
        200: AdministeredModel.getAdministeredLicensingSubscriptionSubscriptionsComplianceStatusesResponse200,
      },
      detail: {
        tags: ['licensing', 'configure', 'subscription', 'subscriptions', 'compliance', 'statuses'],
        summary: 'Get compliance status for requested subscriptions',
        description: 'Get compliance status for requested subscriptions',
        operationId: 'getAdministeredLicensingSubscriptionSubscriptionsComplianceStatuses',
        security: [{ oauth2: ['dashboard:licensing:config:read'] }],
      },
    },
  )
  .post(
    '/administered/licensing/subscription/subscriptions/:subscriptionId/bind',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AdministeredModel.bindAdministeredLicensingSubscriptionSubscriptionParams,
      query: AdministeredModel.bindAdministeredLicensingSubscriptionSubscriptionQuery,
      body: AdministeredModel.bindAdministeredLicensingSubscriptionSubscriptionBody,
      response: {
        200: AdministeredModel.bindAdministeredLicensingSubscriptionSubscriptionResponse200,
      },
      detail: {
        tags: ['licensing', 'configure', 'subscription', 'subscriptions'],
        summary: 'Bind networks to a subscription',
        description: 'Bind networks to a subscription',
        operationId: 'bindAdministeredLicensingSubscriptionSubscription',
        security: [{ oauth2: ['dashboard:licensing:config:write'] }],
      },
    },
  )
