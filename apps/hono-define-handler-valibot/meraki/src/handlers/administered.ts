import { Hono } from 'hono'
import {
  getAdministeredIdentitiesMeHandler,
  getAdministeredIdentitiesMeApiKeysHandler,
  postAdministeredIdentitiesMeApiKeysGenerateHandler,
  postAdministeredIdentitiesMeApiKeysSuffixRevokeHandler,
  getAdministeredLicensingSubscriptionEntitlementsHandler,
  getAdministeredLicensingSubscriptionSubscriptionsHandler,
  postAdministeredLicensingSubscriptionSubscriptionsClaimHandler,
  postAdministeredLicensingSubscriptionSubscriptionsClaimKeyValidateHandler,
  getAdministeredLicensingSubscriptionSubscriptionsComplianceStatusesHandler,
  postAdministeredLicensingSubscriptionSubscriptionsSubscriptionIdBindHandler,
} from '../routes'

export const administeredHandler = new Hono()
  .get(
    '/administered/identities/me',
    getAdministeredIdentitiesMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/administered/identities/me/api/keys',
    getAdministeredIdentitiesMeApiKeysHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/administered/identities/me/api/keys/generate',
    postAdministeredIdentitiesMeApiKeysGenerateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/administered/identities/me/api/keys/:suffix/revoke',
    postAdministeredIdentitiesMeApiKeysSuffixRevokeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/administered/licensing/subscription/entitlements',
    getAdministeredLicensingSubscriptionEntitlementsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/administered/licensing/subscription/subscriptions',
    getAdministeredLicensingSubscriptionSubscriptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/administered/licensing/subscription/subscriptions/claim',
    postAdministeredLicensingSubscriptionSubscriptionsClaimHandler(
      async (c, { query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/administered/licensing/subscription/subscriptions/claimKey/validate',
    postAdministeredLicensingSubscriptionSubscriptionsClaimKeyValidateHandler(
      async (c, { json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/administered/licensing/subscription/subscriptions/compliance/statuses',
    getAdministeredLicensingSubscriptionSubscriptionsComplianceStatusesHandler(
      async (c, { query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/administered/licensing/subscription/subscriptions/:subscriptionId/bind',
    postAdministeredLicensingSubscriptionSubscriptionsSubscriptionIdBindHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
