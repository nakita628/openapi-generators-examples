import { Elysia, t } from 'elysia'
import {
  BraintreeCustomerSchema,
  InvoiceSchema,
  InvoiceAccountSchema,
  InvoiceBillingMethodEnumSchema,
  InvoiceItemSchema,
  InvoiceStateEnumSchema,
  PatchedBraintreeCustomerSchema,
  PatchedInvoiceSchema,
} from '../../components/schemas'
import { BillingModel } from './model'

export const billing = new Elysia()
  .model({
    BraintreeCustomer: BraintreeCustomerSchema,
    Invoice: InvoiceSchema,
    InvoiceAccount: InvoiceAccountSchema,
    InvoiceBillingMethodEnum: InvoiceBillingMethodEnumSchema,
    InvoiceItem: InvoiceItemSchema,
    InvoiceStateEnum: InvoiceStateEnumSchema,
    PatchedBraintreeCustomer: PatchedBraintreeCustomerSchema,
    PatchedInvoice: PatchedInvoiceSchema,
  })
  .get('/billing/customers', ({ query }) => { throw new Error('Not implemented') }, {
    query: BillingModel.billing_customers_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['billing'],
      operationId: 'billing_customers_list',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/billing/customers', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: BillingModel.billing_customers_createQuery,
    body: 'BraintreeCustomer',
    response: { 201: t.Void() },
    detail: {
      tags: ['billing'],
      operationId: 'billing_customers_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/billing/customers/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BillingModel.billing_customers_retrieveParams,
    query: BillingModel.billing_customers_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['billing'],
      operationId: 'billing_customers_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
  .put('/billing/customers/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BillingModel.billing_customers_updateParams,
    query: BillingModel.billing_customers_updateQuery,
    body: 'BraintreeCustomer',
    response: { 200: t.Void() },
    detail: {
      tags: ['billing'],
      operationId: 'billing_customers_update',
      security: [{ tokenAuth: [] }],
    },
  })
  .patch('/billing/customers/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BillingModel.billing_customers_partial_updateParams,
    query: BillingModel.billing_customers_partial_updateQuery,
    body: 'PatchedBraintreeCustomer',
    response: { 200: t.Void() },
    detail: {
      tags: ['billing'],
      operationId: 'billing_customers_partial_update',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/billing/customers/:id/client_token', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BillingModel.billing_customers_client_token_retrieveParams,
    query: BillingModel.billing_customers_client_token_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['billing'],
      operationId: 'billing_customers_client_token_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/billing/invoices', ({ query }) => { throw new Error('Not implemented') }, {
    query: BillingModel.billing_invoices_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['billing'],
      operationId: 'billing_invoices_list',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/billing/invoices/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BillingModel.billing_invoices_retrieveParams,
    query: BillingModel.billing_invoices_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['billing'],
      operationId: 'billing_invoices_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
  .put('/billing/invoices/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BillingModel.billing_invoices_updateParams,
    query: BillingModel.billing_invoices_updateQuery,
    body: 'Invoice',
    response: { 200: t.Void() },
    detail: {
      tags: ['billing'],
      operationId: 'billing_invoices_update',
      security: [{ tokenAuth: [] }],
    },
  })
  .patch('/billing/invoices/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BillingModel.billing_invoices_partial_updateParams,
    query: BillingModel.billing_invoices_partial_updateQuery,
    body: 'PatchedInvoice',
    response: { 200: t.Void() },
    detail: {
      tags: ['billing'],
      operationId: 'billing_invoices_partial_update',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/billing/invoices/:id/mark_as_paid', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BillingModel.billing_invoices_mark_as_paid_createParams,
    query: BillingModel.billing_invoices_mark_as_paid_createQuery,
    body: 'Invoice',
    response: { 200: t.Void() },
    detail: {
      tags: ['billing'],
      operationId: 'billing_invoices_mark_as_paid_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/billing/stripe_payments', ({ query }) => { throw new Error('Not implemented') }, {
    query: BillingModel.billing_stripe_payments_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['billing'],
      operationId: 'billing_stripe_payments_list',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/billing/stripe_payments/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BillingModel.billing_stripe_payments_retrieveParams,
    query: BillingModel.billing_stripe_payments_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['billing'],
      operationId: 'billing_stripe_payments_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/billing/transactions', ({ query }) => { throw new Error('Not implemented') }, {
    query: BillingModel.billing_transactions_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['billing'],
      operationId: 'billing_transactions_list',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/billing/transactions/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: BillingModel.billing_transactions_retrieveParams,
    query: BillingModel.billing_transactions_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['billing'],
      operationId: 'billing_transactions_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
