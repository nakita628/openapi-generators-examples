import { Hono } from 'hono'
import {
  getBillingCustomersIndexHandler,
  postBillingCustomersIndexHandler,
  getBillingCustomersIdIndexHandler,
  putBillingCustomersIdIndexHandler,
  patchBillingCustomersIdIndexHandler,
  getBillingCustomersIdClientTokenIndexHandler,
  getBillingInvoicesIndexHandler,
  getBillingInvoicesIdIndexHandler,
  putBillingInvoicesIdIndexHandler,
  patchBillingInvoicesIdIndexHandler,
  postBillingInvoicesIdMarkAsPaidIndexHandler,
  getBillingStripePaymentsIndexHandler,
  getBillingStripePaymentsIdIndexHandler,
  getBillingTransactionsIndexHandler,
  getBillingTransactionsIdIndexHandler,
} from '../routes'

export const billingHandler = new Hono()
  .get(
    '/billing/customers/',
    getBillingCustomersIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/billing/customers/',
    postBillingCustomersIndexHandler(async (c, { query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/billing/customers/:id/',
    getBillingCustomersIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/billing/customers/:id/',
    putBillingCustomersIdIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/billing/customers/:id/',
    patchBillingCustomersIdIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/billing/customers/:id/client_token/',
    getBillingCustomersIdClientTokenIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/billing/invoices/',
    getBillingInvoicesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/billing/invoices/:id/',
    getBillingInvoicesIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/billing/invoices/:id/',
    putBillingInvoicesIdIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/billing/invoices/:id/',
    patchBillingInvoicesIdIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/billing/invoices/:id/mark_as_paid/',
    postBillingInvoicesIdMarkAsPaidIndexHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/billing/stripe_payments/',
    getBillingStripePaymentsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/billing/stripe_payments/:id/',
    getBillingStripePaymentsIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/billing/transactions/',
    getBillingTransactionsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/billing/transactions/:id/',
    getBillingTransactionsIdIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
