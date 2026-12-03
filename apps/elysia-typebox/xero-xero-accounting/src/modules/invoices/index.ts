import { Elysia, t } from 'elysia'
import {
  AccountSchema,
  AccountTypeSchema,
  AccountsPayableSchema,
  AccountsReceivableSchema,
  AddressSchema,
  AllocationSchema,
  AttachmentSchema,
  AttachmentsSchema,
  BalancesSchema,
  BatchPaymentSchema,
  BatchPaymentDetailsSchema,
  BillSchema,
  BrandingThemeSchema,
  ContactSchema,
  ContactGroupSchema,
  ContactPersonSchema,
  CreditNoteSchema,
  CurrencyCodeSchema,
  ElementSchema,
  ErrorSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  InvoiceSchema,
  InvoiceAddressSchema,
  InvoicesSchema,
  LineAmountTypesSchema,
  LineItemSchema,
  LineItemItemSchema,
  LineItemTrackingSchema,
  OnlineInvoiceSchema,
  OnlineInvoicesSchema,
  OverpaymentSchema,
  PaginationSchema,
  PaymentSchema,
  PaymentTermSchema,
  PaymentTermTypeSchema,
  PhoneSchema,
  PrepaymentSchema,
  RequestEmptySchema,
  SalesTrackingCategorySchema,
  TaxBreakdownComponentSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { InvoicesModel } from './model'

export const invoices = new Elysia()
  .model({
    Account: AccountSchema,
    AccountType: AccountTypeSchema,
    AccountsPayable: AccountsPayableSchema,
    AccountsReceivable: AccountsReceivableSchema,
    Address: AddressSchema,
    Allocation: AllocationSchema,
    Attachment: AttachmentSchema,
    Attachments: AttachmentsSchema,
    Balances: BalancesSchema,
    BatchPayment: BatchPaymentSchema,
    BatchPaymentDetails: BatchPaymentDetailsSchema,
    Bill: BillSchema,
    BrandingTheme: BrandingThemeSchema,
    Contact: ContactSchema,
    ContactGroup: ContactGroupSchema,
    ContactPerson: ContactPersonSchema,
    CreditNote: CreditNoteSchema,
    CurrencyCode: CurrencyCodeSchema,
    Element: ElementSchema,
    Error: ErrorSchema,
    HistoryRecord: HistoryRecordSchema,
    HistoryRecords: HistoryRecordsSchema,
    Invoice: InvoiceSchema,
    InvoiceAddress: InvoiceAddressSchema,
    Invoices: InvoicesSchema,
    LineAmountTypes: LineAmountTypesSchema,
    LineItem: LineItemSchema,
    LineItemItem: LineItemItemSchema,
    LineItemTracking: LineItemTrackingSchema,
    OnlineInvoice: OnlineInvoiceSchema,
    OnlineInvoices: OnlineInvoicesSchema,
    Overpayment: OverpaymentSchema,
    Pagination: PaginationSchema,
    Payment: PaymentSchema,
    PaymentTerm: PaymentTermSchema,
    PaymentTermType: PaymentTermTypeSchema,
    Phone: PhoneSchema,
    Prepayment: PrepaymentSchema,
    RequestEmpty: RequestEmptySchema,
    SalesTrackingCategory: SalesTrackingCategorySchema,
    TaxBreakdownComponent: TaxBreakdownComponentSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/Invoices', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: InvoicesModel.getInvoicesQuery,
    headers: InvoicesModel.getInvoicesHeaders,
    response: { 200: 'Invoices' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves sales invoices or purchase bills',
      operationId: 'getInvoices',
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
    },
  })
  .put('/Invoices', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: InvoicesModel.createInvoicesQuery,
    headers: InvoicesModel.createInvoicesHeaders,
    body: 'Invoices',
    response: { 200: 'Invoices', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Creates one or more sales invoices or purchase bills',
      operationId: 'createInvoices',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
  .post('/Invoices', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: InvoicesModel.updateOrCreateInvoicesQuery,
    headers: InvoicesModel.updateOrCreateInvoicesHeaders,
    body: 'Invoices',
    response: { 200: 'Invoices', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Updates or creates one or more sales invoices or purchase bills',
      operationId: 'updateOrCreateInvoices',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
  .get('/Invoices/:InvoiceID', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: InvoicesModel.getInvoiceParams,
    query: InvoicesModel.getInvoiceQuery,
    headers: InvoicesModel.getInvoiceHeaders,
    response: { 200: 'Invoices' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves a specific sales invoice or purchase bill using a unique invoice Id',
      operationId: 'getInvoice',
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
    },
  })
  .post('/Invoices/:InvoiceID', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: InvoicesModel.updateInvoiceParams,
    query: InvoicesModel.updateInvoiceQuery,
    headers: InvoicesModel.updateInvoiceHeaders,
    body: 'Invoices',
    response: { 200: 'Invoices', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Updates a specific sales invoices or purchase bills',
      operationId: 'updateInvoice',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
  .get('/Invoices/:InvoiceID/pdf', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: InvoicesModel.getInvoiceAsPdfParams,
    headers: InvoicesModel.getInvoiceAsPdfHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves invoices or purchase bills as PDF files',
      operationId: 'getInvoiceAsPdf',
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
    },
  })
  .get('/Invoices/:InvoiceID/Attachments', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: InvoicesModel.getInvoiceAttachmentsParams,
    headers: InvoicesModel.getInvoiceAttachmentsHeaders,
    response: { 200: 'Attachments' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves attachments for a specific invoice or purchase bill',
      operationId: 'getInvoiceAttachments',
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
    },
  })
  .get('/Invoices/:InvoiceID/Attachments/:AttachmentID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: InvoicesModel.getInvoiceAttachmentByIdParams,
    headers: InvoicesModel.getInvoiceAttachmentByIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounting'],
      summary:
        'Retrieves a specific attachment from a specific invoices or purchase bills by using a unique attachment Id',
      operationId: 'getInvoiceAttachmentById',
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
    },
  })
  .get('/Invoices/:InvoiceID/Attachments/:AttachmentID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: InvoicesModel.getInvoiceAttachmentByFileNameParams,
    headers: InvoicesModel.getInvoiceAttachmentByFileNameHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves an attachment from a specific invoice or purchase bill by filename',
      operationId: 'getInvoiceAttachmentByFileName',
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
    },
  })
  .put('/Invoices/:InvoiceID/Attachments/:AttachmentID', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: InvoicesModel.createInvoiceAttachmentByFileNameParams,
    query: InvoicesModel.createInvoiceAttachmentByFileNameQuery,
    headers: InvoicesModel.createInvoiceAttachmentByFileNameHeaders,
    body: InvoicesModel.createInvoiceAttachmentByFileNameBody,
    response: { 200: 'Attachments', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Creates an attachment for a specific invoice or purchase bill by filename',
      operationId: 'createInvoiceAttachmentByFileName',
      security: [{ OAuth2: ['accounting.attachments'] }],
    },
  })
  .post('/Invoices/:InvoiceID/Attachments/:AttachmentID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: InvoicesModel.updateInvoiceAttachmentByFileNameParams,
    headers: InvoicesModel.updateInvoiceAttachmentByFileNameHeaders,
    body: InvoicesModel.updateInvoiceAttachmentByFileNameBody,
    response: { 200: 'Attachments', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Updates an attachment from a specific invoices or purchase bill by filename',
      operationId: 'updateInvoiceAttachmentByFileName',
      security: [{ OAuth2: ['accounting.attachments'] }],
    },
  })
  .get('/Invoices/:InvoiceID/OnlineInvoice', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: InvoicesModel.getOnlineInvoiceParams,
    headers: InvoicesModel.getOnlineInvoiceHeaders,
    response: { 200: 'OnlineInvoices' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves a URL to an online invoice',
      operationId: 'getOnlineInvoice',
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
    },
  })
  .post('/Invoices/:InvoiceID/Email', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: InvoicesModel.emailInvoiceParams,
    headers: InvoicesModel.emailInvoiceHeaders,
    body: 'RequestEmpty',
    response: { 204: t.Void(), 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Sends a copy of a specific invoice to related contact via email',
      operationId: 'emailInvoice',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
  .get('/Invoices/:InvoiceID/History', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: InvoicesModel.getInvoiceHistoryParams,
    headers: InvoicesModel.getInvoiceHistoryHeaders,
    response: { 200: 'HistoryRecords' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves history records for a specific invoice',
      operationId: 'getInvoiceHistory',
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
    },
  })
  .put('/Invoices/:InvoiceID/History', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: InvoicesModel.createInvoiceHistoryParams,
    headers: InvoicesModel.createInvoiceHistoryHeaders,
    body: 'HistoryRecords',
    response: { 200: 'HistoryRecords', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Creates a history record for a specific invoice',
      operationId: 'createInvoiceHistory',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
