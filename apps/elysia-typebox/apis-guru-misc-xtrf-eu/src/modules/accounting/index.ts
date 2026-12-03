import { Elysia, t } from 'elysia'
import { ProviderInvoiceCreateDTOSchema, StatusRequestDTOSchema } from '../../components/schemas'
import { AccountingModel } from './model'

export const accounting = new Elysia()
  .model({
    ProviderInvoiceCreateDTO: ProviderInvoiceCreateDTOSchema,
    StatusRequestDTO: StatusRequestDTOSchema,
  })
  .get('/accounting/customers/invoices', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountingModel.getAllQuery,
    response: { default: t.Void() },
    detail: {
      tags: ['Client Invoices'],
      summary:
        'Lists all client invoices in all statuses (including not ready and drafts) that have been updated since a specific date.',
      description:
        'Lists all client invoices in all statuses (including not ready and drafts) that have been updated since a specific date.',
      operationId: 'getAll',
    },
  })
  .post('/accounting/customers/invoices', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['Client Invoices'],
      summary: 'Creates a new invoice.',
      description:
        'Creates a new invoice from tasks. Tasks are grouped by client and currency, therefore multiple invoices can be created.If any of the tasks cannot be invoiced (ie. it is already invoiced, not invoiceable, not associated with a project) then an error is reported.',
      operationId: 'create_1',
    },
  })
  .post('/accounting/customers/invoices/documents', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['Client Invoices'],
      summary: "Generates client invoices' documents.",
      description: "Generates client invoices' documents.",
      operationId: 'downloadDocuments',
    },
  })
  .get('/accounting/customers/invoices/ids', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountingModel.getAllIdsQuery,
    response: { default: t.Void() },
    detail: {
      tags: ['Client Invoices'],
      summary: "Returns client invoices' internal identifiers.",
      description: "Returns client invoices' internal identifiers.",
      operationId: 'getAllIds',
    },
  })
  .post('/accounting/customers/invoices/sendReminders', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: {
      tags: ['Client Invoices'],
      summary: 'Sends reminders. Returns number of sent e-mails.',
      description: 'Sends reminders. Returns number of sent e-mails.',
      operationId: 'sendReminders',
    },
  })
  .get('/accounting/customers/invoices/:invoiceId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AccountingModel.getByIdParams,
    query: AccountingModel.getByIdQuery,
    response: { default: t.Void() },
    detail: {
      tags: ['Client Invoices'],
      summary: 'Returns client invoice details.',
      description: 'Returns client invoice details.',
      operationId: 'getById',
    },
  })
  .delete('/accounting/customers/invoices/:invoiceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountingModel.delete_1Params,
    response: { 204: t.Void() },
    detail: {
      tags: ['Client Invoices'],
      summary: 'Removes a client invoice.',
      description: 'Removes a client invoice.',
      operationId: 'delete_1',
    },
  })
  .get('/accounting/customers/invoices/:invoiceId/dates', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountingModel.getDatesParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Client Invoices'],
      summary: 'Returns dates of a given client invoice.',
      description: 'Returns dates of a given client invoice.',
      operationId: 'getDates',
    },
  })
  .get('/accounting/customers/invoices/:invoiceId/document', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountingModel.getDocumentParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Client Invoices'],
      summary: 'Generates client invoice document (PDF).',
      description: 'Generates client invoice document (PDF).',
      operationId: 'getDocument',
    },
  })
  .post('/accounting/customers/invoices/:invoiceId/duplicate', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountingModel.duplicateParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Client Invoices'],
      summary: 'Duplicate client invoice.',
      description: 'Duplicate client invoice.',
      operationId: 'duplicate',
    },
  })
  .post('/accounting/customers/invoices/:invoiceId/duplicate/proForma', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountingModel.duplicateAsProFormaParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Client Invoices'],
      summary: 'Duplicate client invoice as pro forma.',
      description: 'Duplicate client invoice as pro forma.',
      operationId: 'duplicateAsProForma',
    },
  })
  .get('/accounting/customers/invoices/:invoiceId/paymentTerms', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountingModel.getPaymentTermsParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Client Invoices'],
      summary: 'Returns payment terms of a given client invoice.',
      description: 'Returns payment terms of a given client invoice.',
      operationId: 'getPaymentTerms',
    },
  })
  .get('/accounting/customers/invoices/:invoiceId/payments', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountingModel.getPaymentsParams,
    response: { default: t.Void() },
    detail: {
      tags: ['Client Invoices'],
      summary: 'Returns all payments for the client invoice.',
      description: 'Returns all payments for the client invoice.',
      operationId: 'getPayments',
    },
  })
  .post('/accounting/customers/invoices/:invoiceId/payments', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountingModel.createPaymentParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Client Invoices'],
      summary:
        'Adds a new payment to the client invoice. The invoice payment status (Not Paid, Partially Paid, Fully Paid) is automatically recalculated.',
      description:
        'Adds a new payment to the client invoice. The invoice payment status (Not Paid, Partially Paid, Fully Paid) is automatically recalculated.',
      operationId: 'createPayment',
    },
  })
  .post('/accounting/customers/invoices/:invoiceId/sendReminder', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountingModel.sendReminderParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Client Invoices'],
      summary: 'Sends reminder.',
      description: 'Sends reminder.',
      operationId: 'sendReminder',
    },
  })
  .delete('/accounting/customers/payments/:paymentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountingModel.delete_2Params,
    response: { 204: t.Void() },
    detail: {
      tags: ['Client Invoices'],
      summary: 'Removes a customer payment.',
      description: 'Removes a customer payment.',
      operationId: 'delete_2',
    },
  })
  .get('/accounting/providers/invoices', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountingModel.getAll_2Query,
    response: { default: t.Void() },
    detail: {
      tags: ['Vendor Invoices'],
      summary:
        'Lists all vendor invoices in all statuses (including not ready and drafts) that have been updated since a specific date.',
      description:
        'Lists all vendor invoices in all statuses (including not ready and drafts) that have been updated since a specific date.',
      operationId: 'getAll_2',
    },
  })
  .post('/accounting/providers/invoices', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProviderInvoiceCreateDTO',
    response: { 200: t.Void() },
    detail: {
      tags: ['Vendor Invoices'],
      summary: 'Creates a new invoice.',
      description:
        'Creates a new invoice from jobs. Jobs are grouped by provider and currency, therefore multiple invoices can be created.If any of the jobs cannot be invoiced (ie. it is already invoiced) then an error is reported.',
      operationId: 'create_4',
    },
  })
  .get('/accounting/providers/invoices/ids', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountingModel.getAllIds_3Query,
    response: { default: t.Void() },
    detail: {
      tags: ['Vendor Invoices'],
      summary: "Returns vendor invoices' internal identifiers.",
      description: "Returns vendor invoices' internal identifiers.",
      operationId: 'getAllIds_3',
    },
  })
  .get('/accounting/providers/invoices/:invoiceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountingModel.getById_3Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Vendor Invoices'],
      summary: 'Returns provider invoice details.',
      description: 'Returns provider invoice details.',
      operationId: 'getById_3',
    },
  })
  .delete('/accounting/providers/invoices/:invoiceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountingModel.delete_6Params,
    response: { 204: t.Void() },
    detail: {
      tags: ['Vendor Invoices'],
      summary: 'Removes a provider invoice.',
      description: 'Removes a provider invoice.',
      operationId: 'delete_6',
    },
  })
  .get('/accounting/providers/invoices/:invoiceId/document', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountingModel.getDocument_1Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Vendor Invoices'],
      summary: 'Generates provider invoice document (PDF).',
      description: 'Generates provider invoice document (PDF).',
      operationId: 'getDocument_1',
    },
  })
  .get('/accounting/providers/invoices/:invoiceId/payments', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountingModel.getPayments_1Params,
    response: { default: t.Void() },
    detail: {
      tags: ['Vendor Invoices'],
      summary: 'Returns all payments for the vendor invoice.',
      description: 'Returns all payments for the vendor invoice.',
      operationId: 'getPayments_1',
    },
  })
  .post('/accounting/providers/invoices/:invoiceId/payments', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountingModel.createPayment_1Params,
    response: { 204: t.Void() },
    detail: {
      tags: ['Vendor Invoices'],
      summary:
        'Creates a new payment on the vendor account and assigns the payment to the invoice.',
      description:
        'Creates a new payment on the vendor account and assigns the payment to the invoice.',
      operationId: 'createPayment_1',
    },
  })
  .post('/accounting/providers/invoices/:invoiceId/send', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountingModel.sendParams,
    response: { 204: t.Void() },
    detail: {
      tags: ['Vendor Invoices'],
      summary: 'Sends a provider invoice.',
      description: 'Sends a provider invoice.',
      operationId: 'send',
    },
  })
  .post('/accounting/providers/invoices/:invoiceId/status', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountingModel.setStatusParams,
    body: 'StatusRequestDTO',
    response: { 204: t.Void() },
    detail: {
      tags: ['Vendor Invoices'],
      summary: 'Changes invoice status to given status.',
      description: 'Changes invoice status to given status.',
      operationId: 'setStatus',
    },
  })
  .delete('/accounting/providers/payments/:paymentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountingModel.delete_7Params,
    response: { 204: t.Void() },
    detail: {
      tags: ['Vendor Invoices'],
      summary: 'Removes a provider payment.',
      description: 'Removes a provider payment.',
      operationId: 'delete_7',
    },
  })
