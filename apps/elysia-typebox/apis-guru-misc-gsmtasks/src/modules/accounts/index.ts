import { Elysia, t } from 'elysia'
import {
  AccountSchema,
  AccountBillingMethodEnumSchema,
  AccountOwnerChangeSchema,
  AccountStateEnumSchema,
  AccountStripePaymentMethodAttachSchema,
  AccountStripePaymentMethodDetachSchema,
  AccountStripePaymentMethodSetDefaultSchema,
  AccountStripeSetupIntentCreateSchema,
  AccountUserSchema,
  BlankEnumSchema,
  CountryCodeEnumSchema,
  DateFormatEnumSchema,
  DistanceUnitsEnumSchema,
  FeatureAddressAutosuggestProviderEnumSchema,
  LanguageEnumSchema,
  LocationSchema,
  LocationTypeEnumSchema,
  NestedAddressSchema,
  ObjectiveEnumSchema,
  PatchedAccountSchema,
  TaskExpiryStateEnumSchema,
  TimeFormatEnumSchema,
  TimezoneEnumSchema,
  Type21dEnumSchema,
} from '../../components/schemas'
import { AccountsModel } from './model'

export const accounts = new Elysia()
  .model({
    Account: AccountSchema,
    AccountBillingMethodEnum: AccountBillingMethodEnumSchema,
    AccountOwnerChange: AccountOwnerChangeSchema,
    AccountStateEnum: AccountStateEnumSchema,
    AccountStripePaymentMethodAttach: AccountStripePaymentMethodAttachSchema,
    AccountStripePaymentMethodDetach: AccountStripePaymentMethodDetachSchema,
    AccountStripePaymentMethodSetDefault: AccountStripePaymentMethodSetDefaultSchema,
    AccountStripeSetupIntentCreate: AccountStripeSetupIntentCreateSchema,
    AccountUser: AccountUserSchema,
    BlankEnum: BlankEnumSchema,
    CountryCodeEnum: CountryCodeEnumSchema,
    DateFormatEnum: DateFormatEnumSchema,
    DistanceUnitsEnum: DistanceUnitsEnumSchema,
    FeatureAddressAutosuggestProviderEnum: FeatureAddressAutosuggestProviderEnumSchema,
    LanguageEnum: LanguageEnumSchema,
    Location: LocationSchema,
    LocationTypeEnum: LocationTypeEnumSchema,
    NestedAddress: NestedAddressSchema,
    ObjectiveEnum: ObjectiveEnumSchema,
    PatchedAccount: PatchedAccountSchema,
    TaskExpiryStateEnum: TaskExpiryStateEnumSchema,
    TimeFormatEnum: TimeFormatEnumSchema,
    TimezoneEnum: TimezoneEnumSchema,
    Type21dEnum: Type21dEnumSchema,
  })
  .get('/accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountsModel.accounts_listQuery,
    response: { 200: t.Void() },
    detail: { tags: ['accounts'], operationId: 'accounts_list', security: [{ tokenAuth: [] }] },
  })
  .get('/accounts/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accounts_retrieveParams,
    query: AccountsModel.accounts_retrieveQuery,
    response: { 200: t.Void() },
    detail: { tags: ['accounts'], operationId: 'accounts_retrieve', security: [{ tokenAuth: [] }] },
  })
  .put('/accounts/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accounts_updateParams,
    query: AccountsModel.accounts_updateQuery,
    body: 'Account',
    response: { 200: t.Void() },
    detail: { tags: ['accounts'], operationId: 'accounts_update', security: [{ tokenAuth: [] }] },
  })
  .patch('/accounts/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accounts_partial_updateParams,
    query: AccountsModel.accounts_partial_updateQuery,
    body: 'PatchedAccount',
    response: { 200: t.Void() },
    detail: {
      tags: ['accounts'],
      operationId: 'accounts_partial_update',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/accounts/:id/braintree_customer', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accounts_braintree_customer_retrieveParams,
    query: AccountsModel.accounts_braintree_customer_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['accounts'],
      operationId: 'accounts_braintree_customer_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/accounts/:id/change_owner', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accounts_change_owner_createParams,
    query: AccountsModel.accounts_change_owner_createQuery,
    body: 'AccountOwnerChange',
    response: { 200: t.Void() },
    detail: {
      tags: ['accounts'],
      operationId: 'accounts_change_owner_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/accounts/:id/managers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accounts_managers_retrieveParams,
    query: AccountsModel.accounts_managers_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['accounts'],
      operationId: 'accounts_managers_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/accounts/:id/managers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accounts_managers_createParams,
    query: AccountsModel.accounts_managers_createQuery,
    body: 'AccountUser',
    response: { 200: t.Void() },
    detail: {
      tags: ['accounts'],
      operationId: 'accounts_managers_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .delete('/accounts/:id/managers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accounts_managers_destroyParams,
    query: AccountsModel.accounts_managers_destroyQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['accounts'],
      operationId: 'accounts_managers_destroy',
      security: [{ tokenAuth: [] }],
    },
  })
  .put('/accounts/:id/stripe_attach_payment_method', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accounts_stripe_attach_payment_method_updateParams,
    query: AccountsModel.accounts_stripe_attach_payment_method_updateQuery,
    body: 'AccountStripePaymentMethodAttach',
    response: { 200: t.Void() },
    detail: {
      tags: ['accounts'],
      description:
        "Action to (re)set the account stripe customer and payment method to new values.\nBy default the attached method will also be set as default.\nIf this is not desired, you can send\n\n    'set_default': False",
      operationId: 'accounts_stripe_attach_payment_method_update',
      security: [{ tokenAuth: [] }],
    },
  })
  .put('/accounts/:id/stripe_create_setup_intent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accounts_stripe_create_setup_intent_updateParams,
    query: AccountsModel.accounts_stripe_create_setup_intent_updateQuery,
    body: 'AccountStripeSetupIntentCreate',
    response: { 200: t.Void() },
    detail: {
      tags: ['accounts'],
      description: 'Action to start a new setup intent.',
      operationId: 'accounts_stripe_create_setup_intent_update',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/accounts/:id/stripe_create_setup_intent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accounts_stripe_create_setup_intent_createParams,
    query: AccountsModel.accounts_stripe_create_setup_intent_createQuery,
    body: 'AccountStripeSetupIntentCreate',
    response: { 200: t.Void() },
    detail: {
      tags: ['accounts'],
      description: 'Action to start a new setup intent.',
      operationId: 'accounts_stripe_create_setup_intent_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .put('/accounts/:id/stripe_detach_payment_method', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accounts_stripe_detach_payment_method_updateParams,
    query: AccountsModel.accounts_stripe_detach_payment_method_updateQuery,
    body: 'AccountStripePaymentMethodDetach',
    response: { 200: t.Void() },
    detail: {
      tags: ['accounts'],
      description:
        'Detached payment method from the customer.\nThe payment method itself will remain somewhere in stripe, but as its no longer linked to the customer,\nit might as well be deleted for us',
      operationId: 'accounts_stripe_detach_payment_method_update',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/accounts/:id/stripe_get_payment_method', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accounts_stripe_get_payment_method_retrieveParams,
    query: AccountsModel.accounts_stripe_get_payment_method_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['accounts'],
      description:
        'Fetch a single payment method from stripe.\nThis will also return non-attached payment methods (from setup intents for example)',
      operationId: 'accounts_stripe_get_payment_method_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/accounts/:id/stripe_get_setup_attempt', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accounts_stripe_get_setup_attempt_retrieveParams,
    query: AccountsModel.accounts_stripe_get_setup_attempt_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['accounts'],
      description: 'Fetch a single setup intent',
      operationId: 'accounts_stripe_get_setup_attempt_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/accounts/:id/stripe_get_setup_intent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accounts_stripe_get_setup_intent_retrieveParams,
    query: AccountsModel.accounts_stripe_get_setup_intent_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['accounts'],
      description: 'Fetch a single setup intent',
      operationId: 'accounts_stripe_get_setup_intent_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/accounts/:id/stripe_payment_methods', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accounts_stripe_payment_methods_retrieveParams,
    query: AccountsModel.accounts_stripe_payment_methods_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['accounts'],
      description:
        'Fetch all customer payment methods.\nThis includes all attached payment methods, default method_id',
      operationId: 'accounts_stripe_payment_methods_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
  .put('/accounts/:id/stripe_set_default_payment_method', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accounts_stripe_set_default_payment_method_updateParams,
    query: AccountsModel.accounts_stripe_set_default_payment_method_updateQuery,
    body: 'AccountStripePaymentMethodSetDefault',
    response: { 200: t.Void() },
    detail: {
      tags: ['accounts'],
      description: 'Action to set a payment method to default.',
      operationId: 'accounts_stripe_set_default_payment_method_update',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/accounts/:id/stripe_setup_intents', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accounts_stripe_setup_intents_retrieveParams,
    query: AccountsModel.accounts_stripe_setup_intents_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['accounts'],
      description: 'Fetch existing setup intents',
      operationId: 'accounts_stripe_setup_intents_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/accounts/:id/workers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accounts_workers_retrieveParams,
    query: AccountsModel.accounts_workers_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['accounts'],
      operationId: 'accounts_workers_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/accounts/:id/workers', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accounts_workers_createParams,
    query: AccountsModel.accounts_workers_createQuery,
    body: 'AccountUser',
    response: { 200: t.Void() },
    detail: {
      tags: ['accounts'],
      operationId: 'accounts_workers_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .delete('/accounts/:id/workers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.accounts_workers_destroyParams,
    query: AccountsModel.accounts_workers_destroyQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['accounts'],
      operationId: 'accounts_workers_destroy',
      security: [{ tokenAuth: [] }],
    },
  })
