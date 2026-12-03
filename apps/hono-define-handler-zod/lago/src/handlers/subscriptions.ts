import { Hono } from 'hono'
import {
  getSubscriptionsHandler,
  postSubscriptionsHandler,
  getSubscriptionsExternalIdHandler,
  putSubscriptionsExternalIdHandler,
  deleteSubscriptionsExternalIdHandler,
  getSubscriptionsExternalIdLifetimeUsageHandler,
  putSubscriptionsExternalIdLifetimeUsageHandler,
  getSubscriptionsExternalIdAlertsHandler,
  postSubscriptionsExternalIdAlertsHandler,
  deleteSubscriptionsExternalIdAlertsHandler,
  getSubscriptionsExternalIdAlertsCodeHandler,
  putSubscriptionsExternalIdAlertsCodeHandler,
  deleteSubscriptionsExternalIdAlertsCodeHandler,
  getSubscriptionsExternalIdEntitlementsHandler,
  patchSubscriptionsExternalIdEntitlementsHandler,
  deleteSubscriptionsExternalIdEntitlementsFeatureCodeHandler,
  deleteSubscriptionsExternalIdEntitlementsFeatureCodePrivilegesPrivilegeCodeHandler,
  getSubscriptionsExternalIdFixedChargesHandler,
  getSubscriptionsExternalIdChargesHandler,
  getSubscriptionsExternalIdChargesChargeCodeHandler,
  putSubscriptionsExternalIdChargesChargeCodeHandler,
  getSubscriptionsExternalIdChargesChargeCodeFiltersHandler,
  postSubscriptionsExternalIdChargesChargeCodeFiltersHandler,
  getSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdHandler,
  putSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdHandler,
  deleteSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdHandler,
  getSubscriptionsExternalIdFixedChargesFixedChargeCodeHandler,
  putSubscriptionsExternalIdFixedChargesFixedChargeCodeHandler,
} from '../routes'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions',
    getSubscriptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions',
    postSubscriptionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/:external_id',
    getSubscriptionsExternalIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/subscriptions/:external_id',
    putSubscriptionsExternalIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/subscriptions/:external_id',
    deleteSubscriptionsExternalIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/:external_id/lifetime_usage',
    getSubscriptionsExternalIdLifetimeUsageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/subscriptions/:external_id/lifetime_usage',
    putSubscriptionsExternalIdLifetimeUsageHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/:external_id/alerts',
    getSubscriptionsExternalIdAlertsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions/:external_id/alerts',
    postSubscriptionsExternalIdAlertsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/subscriptions/:external_id/alerts',
    deleteSubscriptionsExternalIdAlertsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/:external_id/alerts/:code',
    getSubscriptionsExternalIdAlertsCodeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/subscriptions/:external_id/alerts/:code',
    putSubscriptionsExternalIdAlertsCodeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/subscriptions/:external_id/alerts/:code',
    deleteSubscriptionsExternalIdAlertsCodeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/:external_id/entitlements',
    getSubscriptionsExternalIdEntitlementsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/subscriptions/:external_id/entitlements',
    patchSubscriptionsExternalIdEntitlementsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/subscriptions/:external_id/entitlements/:feature_code',
    deleteSubscriptionsExternalIdEntitlementsFeatureCodeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/subscriptions/:external_id/entitlements/:feature_code/privileges/:privilege_code',
    deleteSubscriptionsExternalIdEntitlementsFeatureCodePrivilegesPrivilegeCodeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/subscriptions/:external_id/fixed_charges',
    getSubscriptionsExternalIdFixedChargesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/:external_id/charges',
    getSubscriptionsExternalIdChargesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/:external_id/charges/:charge_code',
    getSubscriptionsExternalIdChargesChargeCodeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/subscriptions/:external_id/charges/:charge_code',
    putSubscriptionsExternalIdChargesChargeCodeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subscriptions/:external_id/charges/:charge_code/filters',
    getSubscriptionsExternalIdChargesChargeCodeFiltersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subscriptions/:external_id/charges/:charge_code/filters',
    postSubscriptionsExternalIdChargesChargeCodeFiltersHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/subscriptions/:external_id/charges/:charge_code/filters/:filter_id',
    getSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/subscriptions/:external_id/charges/:charge_code/filters/:filter_id',
    putSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/subscriptions/:external_id/charges/:charge_code/filters/:filter_id',
    deleteSubscriptionsExternalIdChargesChargeCodeFiltersFilterIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/subscriptions/:external_id/fixed_charges/:fixed_charge_code',
    getSubscriptionsExternalIdFixedChargesFixedChargeCodeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/subscriptions/:external_id/fixed_charges/:fixed_charge_code',
    putSubscriptionsExternalIdFixedChargesFixedChargeCodeHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
