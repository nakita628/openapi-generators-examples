import { Hono } from 'hono'
import {
  postAppsResellerV1CustomersHandler,
  getAppsResellerV1CustomersCustomerIdHandler,
  putAppsResellerV1CustomersCustomerIdHandler,
  patchAppsResellerV1CustomersCustomerIdHandler,
  postAppsResellerV1CustomersCustomerIdSubscriptionsHandler,
  getAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdHandler,
  deleteAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdHandler,
  postAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdActivateHandler,
  postAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangePlanHandler,
  postAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangeRenewalSettingsHandler,
  postAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangeSeatsHandler,
  postAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdStartPaidServiceHandler,
  postAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdSuspendHandler,
  getAppsResellerV1ResellernotifyGetwatchdetailsHandler,
  postAppsResellerV1ResellernotifyRegisterHandler,
  postAppsResellerV1ResellernotifyUnregisterHandler,
  getAppsResellerV1SubscriptionsHandler,
} from '../routes'

export const appsHandler = new Hono()
  .post(
    '/apps/reseller/v1/customers',
    postAppsResellerV1CustomersHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/reseller/v1/customers/:customerId',
    getAppsResellerV1CustomersCustomerIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apps/reseller/v1/customers/:customerId',
    putAppsResellerV1CustomersCustomerIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apps/reseller/v1/customers/:customerId',
    patchAppsResellerV1CustomersCustomerIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/reseller/v1/customers/:customerId/subscriptions',
    postAppsResellerV1CustomersCustomerIdSubscriptionsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apps/reseller/v1/customers/:customerId/subscriptions/:subscriptionId',
    getAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apps/reseller/v1/customers/:customerId/subscriptions/:subscriptionId',
    deleteAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/apps/reseller/v1/customers/:customerId/subscriptions/:subscriptionId/activate',
    postAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdActivateHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/apps/reseller/v1/customers/:customerId/subscriptions/:subscriptionId/changePlan',
    postAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangePlanHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/apps/reseller/v1/customers/:customerId/subscriptions/:subscriptionId/changeRenewalSettings',
    postAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangeRenewalSettingsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/apps/reseller/v1/customers/:customerId/subscriptions/:subscriptionId/changeSeats',
    postAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdChangeSeatsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/apps/reseller/v1/customers/:customerId/subscriptions/:subscriptionId/startPaidService',
    postAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdStartPaidServiceHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/apps/reseller/v1/customers/:customerId/subscriptions/:subscriptionId/suspend',
    postAppsResellerV1CustomersCustomerIdSubscriptionsSubscriptionIdSuspendHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apps/reseller/v1/resellernotify/getwatchdetails',
    getAppsResellerV1ResellernotifyGetwatchdetailsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/reseller/v1/resellernotify/register',
    postAppsResellerV1ResellernotifyRegisterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/reseller/v1/resellernotify/unregister',
    postAppsResellerV1ResellernotifyUnregisterHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/reseller/v1/subscriptions',
    getAppsResellerV1SubscriptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
