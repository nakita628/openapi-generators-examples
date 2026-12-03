import { Hono } from 'hono'
import {
  getAccountsIndexHandler,
  getAccountsIdIndexHandler,
  putAccountsIdIndexHandler,
  patchAccountsIdIndexHandler,
  getAccountsIdBraintreeCustomerIndexHandler,
  postAccountsIdChangeOwnerIndexHandler,
  getAccountsIdManagersIndexHandler,
  postAccountsIdManagersIndexHandler,
  deleteAccountsIdManagersIndexHandler,
  putAccountsIdStripeAttachPaymentMethodIndexHandler,
  putAccountsIdStripeCreateSetupIntentIndexHandler,
  postAccountsIdStripeCreateSetupIntentIndexHandler,
  putAccountsIdStripeDetachPaymentMethodIndexHandler,
  getAccountsIdStripeGetPaymentMethodIndexHandler,
  getAccountsIdStripeGetSetupAttemptIndexHandler,
  getAccountsIdStripeGetSetupIntentIndexHandler,
  getAccountsIdStripePaymentMethodsIndexHandler,
  putAccountsIdStripeSetDefaultPaymentMethodIndexHandler,
  getAccountsIdStripeSetupIntentsIndexHandler,
  getAccountsIdWorkersIndexHandler,
  postAccountsIdWorkersIndexHandler,
  deleteAccountsIdWorkersIndexHandler,
} from '../routes'

export const accountsHandler = new Hono()
  .get(
    '/accounts/',
    getAccountsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:id/',
    getAccountsIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/accounts/:id/',
    putAccountsIdIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/accounts/:id/',
    patchAccountsIdIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:id/braintree_customer/',
    getAccountsIdBraintreeCustomerIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:id/change_owner/',
    postAccountsIdChangeOwnerIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:id/managers/',
    getAccountsIdManagersIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:id/managers/',
    postAccountsIdManagersIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounts/:id/managers/',
    deleteAccountsIdManagersIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/accounts/:id/stripe_attach_payment_method/',
    putAccountsIdStripeAttachPaymentMethodIndexHandler(
      async (c, { param, query, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/accounts/:id/stripe_create_setup_intent/',
    putAccountsIdStripeCreateSetupIntentIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:id/stripe_create_setup_intent/',
    postAccountsIdStripeCreateSetupIntentIndexHandler(
      async (c, { param, query, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/accounts/:id/stripe_detach_payment_method/',
    putAccountsIdStripeDetachPaymentMethodIndexHandler(
      async (c, { param, query, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:id/stripe_get_payment_method/',
    getAccountsIdStripeGetPaymentMethodIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:id/stripe_get_setup_attempt/',
    getAccountsIdStripeGetSetupAttemptIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:id/stripe_get_setup_intent/',
    getAccountsIdStripeGetSetupIntentIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:id/stripe_payment_methods/',
    getAccountsIdStripePaymentMethodsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/accounts/:id/stripe_set_default_payment_method/',
    putAccountsIdStripeSetDefaultPaymentMethodIndexHandler(
      async (c, { param, query, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:id/stripe_setup_intents/',
    getAccountsIdStripeSetupIntentsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:id/workers/',
    getAccountsIdWorkersIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:id/workers/',
    postAccountsIdWorkersIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounts/:id/workers/',
    deleteAccountsIdWorkersIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
