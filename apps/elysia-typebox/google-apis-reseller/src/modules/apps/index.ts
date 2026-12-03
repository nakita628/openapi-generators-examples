import { Elysia, t } from 'elysia'
import {
  AddressSchema,
  ChangePlanRequestSchema,
  CustomerSchema,
  PrimaryAdminSchema,
  RenewalSettingsSchema,
  ResellernotifyGetwatchdetailsResponseSchema,
  ResellernotifyResourceSchema,
  SeatsSchema,
  SubscriptionSchema,
  SubscriptionsSchema,
} from '../../components/schemas'
import { AppsModel } from './model'

export const apps = new Elysia()
  .model({
    Address: AddressSchema,
    ChangePlanRequest: ChangePlanRequestSchema,
    Customer: CustomerSchema,
    PrimaryAdmin: PrimaryAdminSchema,
    RenewalSettings: RenewalSettingsSchema,
    ResellernotifyGetwatchdetailsResponse: ResellernotifyGetwatchdetailsResponseSchema,
    ResellernotifyResource: ResellernotifyResourceSchema,
    Seats: SeatsSchema,
    Subscription: SubscriptionSchema,
    Subscriptions: SubscriptionsSchema,
  })
  .post('/apps/reseller/v1/customers', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AppsModel.resellerCustomersInsertQuery,
    body: 'Customer',
    response: { 200: 'Customer' },
    detail: {
      tags: ['customers'],
      description:
        "Orders a new customer's account. Before ordering a new customer account, establish whether the customer account already exists using the [`customers.get`](/admin-sdk/reseller/v1/reference/customers/get) If the customer account exists as a direct Google account or as a resold customer account from another reseller, use the `customerAuthToken\\` as described in [order a resold account for an existing customer](/admin-sdk/reseller/v1/how-tos/manage_customers#create_existing_customer). For more information about ordering a new customer account, see [order a new customer account](/admin-sdk/reseller/v1/how-tos/manage_customers#create_customer). After creating a new customer account, you must provision a user as an administrator. The customer's administrator is required to sign in to the Admin console and sign the G Suite via Reseller agreement to activate the account. Resellers are prohibited from signing the G Suite via Reseller agreement on the customer's behalf. For more information, see [order a new customer account](/admin-sdk/reseller/v1/how-tos/manage_customers#tos).",
      operationId: 'reseller.customers.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.order'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.order'],
        },
      ],
    },
  })
  .get('/apps/reseller/v1/customers/:customerId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppsModel.resellerCustomersGetParams,
    query: AppsModel.resellerCustomersGetQuery,
    response: { 200: 'Customer' },
    detail: {
      tags: ['customers'],
      description:
        'Gets a customer account. Use this operation to see a customer account already in your reseller management, or to see the minimal account information for an existing customer that you do not manage. For more information about the API response for existing customers, see [retrieving a customer account](/admin-sdk/reseller/v1/how-tos/manage_customers#get_customer).',
      operationId: 'reseller.customers.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.order'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.order'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.order.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.order.readonly'],
        },
      ],
    },
  })
  .put('/apps/reseller/v1/customers/:customerId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AppsModel.resellerCustomersUpdateParams,
    query: AppsModel.resellerCustomersUpdateQuery,
    body: 'Customer',
    response: { 200: 'Customer' },
    detail: {
      tags: ['customers'],
      description:
        'Updates a customer account\'s settings. You cannot update `customerType` via the Reseller API, but a `"team"` customer can verify their domain and become `customerType = "domain"`. For more information, see [update a customer\'s settings](/admin-sdk/reseller/v1/how-tos/manage_customers#update_customer).',
      operationId: 'reseller.customers.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.order'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.order'],
        },
      ],
    },
  })
  .patch('/apps/reseller/v1/customers/:customerId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AppsModel.resellerCustomersPatchParams,
    query: AppsModel.resellerCustomersPatchQuery,
    body: 'Customer',
    response: { 200: 'Customer' },
    detail: {
      tags: ['customers'],
      description:
        'Updates a customer account\'s settings. This method supports patch semantics. You cannot update `customerType` via the Reseller API, but a `"team"` customer can verify their domain and become `customerType = "domain"`. For more information, see [Verify your domain to unlock Essentials features](https://support.google.com/a/answer/9122284).',
      operationId: 'reseller.customers.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.order'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.order'],
        },
      ],
    },
  })
  .post('/apps/reseller/v1/customers/:customerId/subscriptions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AppsModel.resellerSubscriptionsInsertParams,
    query: AppsModel.resellerSubscriptionsInsertQuery,
    body: 'Subscription',
    response: { 200: 'Subscription' },
    detail: {
      tags: ['subscriptions'],
      description:
        "Creates or transfer a subscription. Create a subscription for a customer's account that you ordered using the [Order a new customer account](/admin-sdk/reseller/v1/reference/customers/insert.html) method. For more information about creating a subscription for different payment plans, see [manage subscriptions](/admin-sdk/reseller/v1/how-tos/manage_subscriptions#create_subscription).\\ If you did not order the customer's account using the customer insert method, use the customer's `customerAuthToken` when creating a subscription for that customer. If transferring a G Suite subscription with an associated Google Drive or Google Vault subscription, use the [batch operation](/admin-sdk/reseller/v1/how-tos/batch.html) to transfer all of these subscriptions. For more information, see how to [transfer subscriptions](/admin-sdk/reseller/v1/how-tos/manage_subscriptions#transfer_a_subscription).",
      operationId: 'reseller.subscriptions.insert',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.order'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.order'],
        },
      ],
    },
  })
  .get(
    '/apps/reseller/v1/customers/:customerId/subscriptions/:subscriptionId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AppsModel.resellerSubscriptionsGetParams,
      query: AppsModel.resellerSubscriptionsGetQuery,
      response: { 200: 'Subscription' },
      detail: {
        tags: ['subscriptions'],
        description:
          'Gets a specific subscription. The `subscriptionId` can be found using the [Retrieve all reseller subscriptions](/admin-sdk/reseller/v1/how-tos/manage_subscriptions#get_all_subscriptions) method. For more information about retrieving a specific subscription, see the information descrived in [manage subscriptions](/admin-sdk/reseller/v1/how-tos/manage_subscriptions#get_subscription).',
        operationId: 'reseller.subscriptions.get',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/apps.order'],
            Oauth2c: ['https://www.googleapis.com/auth/apps.order'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/apps.order.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/apps.order.readonly'],
          },
        ],
      },
    },
  )
  .delete(
    '/apps/reseller/v1/customers/:customerId/subscriptions/:subscriptionId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AppsModel.resellerSubscriptionsDeleteParams,
      query: AppsModel.resellerSubscriptionsDeleteQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['subscriptions'],
        description: 'Cancels, suspends, or transfers a subscription to direct.',
        operationId: 'reseller.subscriptions.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/apps.order'],
            Oauth2c: ['https://www.googleapis.com/auth/apps.order'],
          },
        ],
      },
    },
  )
  .post(
    '/apps/reseller/v1/customers/:customerId/subscriptions/:subscriptionId/activate',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AppsModel.resellerSubscriptionsActivateParams,
      query: AppsModel.resellerSubscriptionsActivateQuery,
      response: { 200: 'Subscription' },
      detail: {
        tags: ['subscriptions'],
        description:
          'Activates a subscription previously suspended by the reseller. If you did not suspend the customer subscription and it is suspended for any other reason, such as for abuse or a pending ToS acceptance, this call will not reactivate the customer subscription.',
        operationId: 'reseller.subscriptions.activate',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/apps.order'],
            Oauth2c: ['https://www.googleapis.com/auth/apps.order'],
          },
        ],
      },
    },
  )
  .post(
    '/apps/reseller/v1/customers/:customerId/subscriptions/:subscriptionId/changePlan',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AppsModel.resellerSubscriptionsChangePlanParams,
      query: AppsModel.resellerSubscriptionsChangePlanQuery,
      body: 'ChangePlanRequest',
      response: { 200: 'Subscription' },
      detail: {
        tags: ['subscriptions'],
        description:
          'Updates a subscription plan. Use this method to update a plan for a 30-day trial or a flexible plan subscription to an annual commitment plan with monthly or yearly payments. How a plan is updated differs depending on the plan and the products. For more information, see the description in [manage subscriptions](/admin-sdk/reseller/v1/how-tos/manage_subscriptions#update_subscription_plan).',
        operationId: 'reseller.subscriptions.changePlan',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/apps.order'],
            Oauth2c: ['https://www.googleapis.com/auth/apps.order'],
          },
        ],
      },
    },
  )
  .post(
    '/apps/reseller/v1/customers/:customerId/subscriptions/:subscriptionId/changeRenewalSettings',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AppsModel.resellerSubscriptionsChangeRenewalSettingsParams,
      query: AppsModel.resellerSubscriptionsChangeRenewalSettingsQuery,
      body: 'RenewalSettings',
      response: { 200: 'Subscription' },
      detail: {
        tags: ['subscriptions'],
        description:
          "Updates a user license's renewal settings. This is applicable for accounts with annual commitment plans only. For more information, see the description in [manage subscriptions](/admin-sdk/reseller/v1/how-tos/manage_subscriptions#update_renewal).",
        operationId: 'reseller.subscriptions.changeRenewalSettings',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/apps.order'],
            Oauth2c: ['https://www.googleapis.com/auth/apps.order'],
          },
        ],
      },
    },
  )
  .post(
    '/apps/reseller/v1/customers/:customerId/subscriptions/:subscriptionId/changeSeats',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: AppsModel.resellerSubscriptionsChangeSeatsParams,
      query: AppsModel.resellerSubscriptionsChangeSeatsQuery,
      body: 'Seats',
      response: { 200: 'Subscription' },
      detail: {
        tags: ['subscriptions'],
        description:
          "Updates a subscription's user license settings. For more information about updating an annual commitment plan or a flexible plan subscription’s licenses, see [Manage Subscriptions](/admin-sdk/reseller/v1/how-tos/manage_subscriptions#update_subscription_seat).",
        operationId: 'reseller.subscriptions.changeSeats',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/apps.order'],
            Oauth2c: ['https://www.googleapis.com/auth/apps.order'],
          },
        ],
      },
    },
  )
  .post(
    '/apps/reseller/v1/customers/:customerId/subscriptions/:subscriptionId/startPaidService',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AppsModel.resellerSubscriptionsStartPaidServiceParams,
      query: AppsModel.resellerSubscriptionsStartPaidServiceQuery,
      response: { 200: 'Subscription' },
      detail: {
        tags: ['subscriptions'],
        description:
          'Immediately move a 30-day free trial subscription to a paid service subscription. This method is only applicable if a payment plan has already been set up for the 30-day trial subscription. For more information, see [manage subscriptions](/admin-sdk/reseller/v1/how-tos/manage_subscriptions#paid_service).',
        operationId: 'reseller.subscriptions.startPaidService',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/apps.order'],
            Oauth2c: ['https://www.googleapis.com/auth/apps.order'],
          },
        ],
      },
    },
  )
  .post(
    '/apps/reseller/v1/customers/:customerId/subscriptions/:subscriptionId/suspend',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: AppsModel.resellerSubscriptionsSuspendParams,
      query: AppsModel.resellerSubscriptionsSuspendQuery,
      response: { 200: 'Subscription' },
      detail: {
        tags: ['subscriptions'],
        description:
          'Suspends an active subscription. You can use this method to suspend a paid subscription that is currently in the `ACTIVE` state. * For `FLEXIBLE` subscriptions, billing is paused. * For `ANNUAL_MONTHLY_PAY` or `ANNUAL_YEARLY_PAY` subscriptions: * Suspending the subscription does not change the renewal date that was originally committed to. * A suspended subscription does not renew. If you activate the subscription after the original renewal date, a new annual subscription will be created, starting on the day of activation. We strongly encourage you to suspend subscriptions only for short periods of time as suspensions over 60 days may result in the subscription being cancelled.',
        operationId: 'reseller.subscriptions.suspend',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/apps.order'],
            Oauth2c: ['https://www.googleapis.com/auth/apps.order'],
          },
        ],
      },
    },
  )
  .get('/apps/reseller/v1/resellernotify/getwatchdetails', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppsModel.resellerResellernotifyGetwatchdetailsQuery,
    response: { 200: 'ResellernotifyGetwatchdetailsResponse' },
    detail: {
      tags: ['resellernotify'],
      description: 'Returns all the details of the watch corresponding to the reseller.',
      operationId: 'reseller.resellernotify.getwatchdetails',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.order'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.order'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.order.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.order.readonly'],
        },
      ],
    },
  })
  .post('/apps/reseller/v1/resellernotify/register', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppsModel.resellerResellernotifyRegisterQuery,
    response: { 200: 'ResellernotifyResource' },
    detail: {
      tags: ['resellernotify'],
      description: 'Registers a Reseller for receiving notifications.',
      operationId: 'reseller.resellernotify.register',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.order'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.order'],
        },
      ],
    },
  })
  .post('/apps/reseller/v1/resellernotify/unregister', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppsModel.resellerResellernotifyUnregisterQuery,
    response: { 200: 'ResellernotifyResource' },
    detail: {
      tags: ['resellernotify'],
      description: 'Unregisters a Reseller for receiving notifications.',
      operationId: 'reseller.resellernotify.unregister',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.order'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.order'],
        },
      ],
    },
  })
  .get('/apps/reseller/v1/subscriptions', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppsModel.resellerSubscriptionsListQuery,
    response: { 200: 'Subscriptions' },
    detail: {
      tags: ['subscriptions'],
      description:
        "Lists of subscriptions managed by the reseller. The list can be all subscriptions, all of a customer's subscriptions, or all of a customer's transferable subscriptions. Optionally, this method can filter the response by a `customerNamePrefix`. For more information, see [manage subscriptions](/admin-sdk/reseller/v1/how-tos/manage_subscriptions).",
      operationId: 'reseller.subscriptions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.order'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.order'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.order.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.order.readonly'],
        },
      ],
    },
  })
