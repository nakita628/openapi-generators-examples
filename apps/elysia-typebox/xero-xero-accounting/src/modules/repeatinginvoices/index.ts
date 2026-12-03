import { Elysia, t } from 'elysia'
import {
  AccountsPayableSchema,
  AccountsReceivableSchema,
  AddressSchema,
  AttachmentSchema,
  AttachmentsSchema,
  BalancesSchema,
  BatchPaymentDetailsSchema,
  BillSchema,
  BrandingThemeSchema,
  ContactSchema,
  ContactGroupSchema,
  ContactPersonSchema,
  CurrencyCodeSchema,
  ElementSchema,
  ErrorSchema,
  HistoryRecordSchema,
  HistoryRecordsSchema,
  LineAmountTypesSchema,
  LineItemSchema,
  LineItemItemSchema,
  LineItemTrackingSchema,
  PaymentTermSchema,
  PaymentTermTypeSchema,
  PhoneSchema,
  RepeatingInvoiceSchema,
  RepeatingInvoicesSchema,
  SalesTrackingCategorySchema,
  ScheduleSchema,
  TaxBreakdownComponentSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { RepeatinginvoicesModel } from './model'

export const repeatinginvoices = new Elysia()
  .model({
    AccountsPayable: AccountsPayableSchema,
    AccountsReceivable: AccountsReceivableSchema,
    Address: AddressSchema,
    Attachment: AttachmentSchema,
    Attachments: AttachmentsSchema,
    Balances: BalancesSchema,
    BatchPaymentDetails: BatchPaymentDetailsSchema,
    Bill: BillSchema,
    BrandingTheme: BrandingThemeSchema,
    Contact: ContactSchema,
    ContactGroup: ContactGroupSchema,
    ContactPerson: ContactPersonSchema,
    CurrencyCode: CurrencyCodeSchema,
    Element: ElementSchema,
    Error: ErrorSchema,
    HistoryRecord: HistoryRecordSchema,
    HistoryRecords: HistoryRecordsSchema,
    LineAmountTypes: LineAmountTypesSchema,
    LineItem: LineItemSchema,
    LineItemItem: LineItemItemSchema,
    LineItemTracking: LineItemTrackingSchema,
    PaymentTerm: PaymentTermSchema,
    PaymentTermType: PaymentTermTypeSchema,
    Phone: PhoneSchema,
    RepeatingInvoice: RepeatingInvoiceSchema,
    RepeatingInvoices: RepeatingInvoicesSchema,
    SalesTrackingCategory: SalesTrackingCategorySchema,
    Schedule: ScheduleSchema,
    TaxBreakdownComponent: TaxBreakdownComponentSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/RepeatingInvoices', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: RepeatinginvoicesModel.getRepeatingInvoicesQuery,
    headers: RepeatinginvoicesModel.getRepeatingInvoicesHeaders,
    response: { 200: 'RepeatingInvoices' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves repeating invoices',
      operationId: 'getRepeatingInvoices',
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
    },
  })
  .put('/RepeatingInvoices', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: RepeatinginvoicesModel.createRepeatingInvoicesQuery,
    headers: RepeatinginvoicesModel.createRepeatingInvoicesHeaders,
    body: 'RepeatingInvoices',
    response: { 200: 'RepeatingInvoices', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Creates one or more repeating invoice templates',
      operationId: 'createRepeatingInvoices',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
  .post('/RepeatingInvoices', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: RepeatinginvoicesModel.updateOrCreateRepeatingInvoicesQuery,
    headers: RepeatinginvoicesModel.updateOrCreateRepeatingInvoicesHeaders,
    body: 'RepeatingInvoices',
    response: { 200: 'RepeatingInvoices', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Creates or deletes one or more repeating invoice templates',
      operationId: 'updateOrCreateRepeatingInvoices',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
  .get('/RepeatingInvoices/:RepeatingInvoiceID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RepeatinginvoicesModel.getRepeatingInvoiceParams,
    headers: RepeatinginvoicesModel.getRepeatingInvoiceHeaders,
    response: { 200: 'RepeatingInvoices' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves a specific repeating invoice by using a unique repeating invoice Id',
      operationId: 'getRepeatingInvoice',
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
    },
  })
  .post('/RepeatingInvoices/:RepeatingInvoiceID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RepeatinginvoicesModel.updateRepeatingInvoiceParams,
    headers: RepeatinginvoicesModel.updateRepeatingInvoiceHeaders,
    body: 'RepeatingInvoices',
    response: { 200: 'RepeatingInvoices', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Deletes a specific repeating invoice template',
      operationId: 'updateRepeatingInvoice',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
  .get('/RepeatingInvoices/:RepeatingInvoiceID/Attachments', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RepeatinginvoicesModel.getRepeatingInvoiceAttachmentsParams,
    headers: RepeatinginvoicesModel.getRepeatingInvoiceAttachmentsHeaders,
    response: { 200: 'Attachments' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves attachments from a specific repeating invoice',
      operationId: 'getRepeatingInvoiceAttachments',
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
    },
  })
  .get(
    '/RepeatingInvoices/:RepeatingInvoiceID/Attachments/:AttachmentID',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: RepeatinginvoicesModel.getRepeatingInvoiceAttachmentByIdParams,
      headers: RepeatinginvoicesModel.getRepeatingInvoiceAttachmentByIdHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Accounting'],
        summary: 'Retrieves a specific attachment from a specific repeating invoice',
        operationId: 'getRepeatingInvoiceAttachmentById',
        security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      },
    },
  )
  .get(
    '/RepeatingInvoices/:RepeatingInvoiceID/Attachments/:AttachmentID',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: RepeatinginvoicesModel.getRepeatingInvoiceAttachmentByFileNameParams,
      headers: RepeatinginvoicesModel.getRepeatingInvoiceAttachmentByFileNameHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Accounting'],
        summary: 'Retrieves a specific attachment from a specific repeating invoices by file name',
        operationId: 'getRepeatingInvoiceAttachmentByFileName',
        security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      },
    },
  )
  .put(
    '/RepeatingInvoices/:RepeatingInvoiceID/Attachments/:AttachmentID',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: RepeatinginvoicesModel.createRepeatingInvoiceAttachmentByFileNameParams,
      headers: RepeatinginvoicesModel.createRepeatingInvoiceAttachmentByFileNameHeaders,
      body: RepeatinginvoicesModel.createRepeatingInvoiceAttachmentByFileNameBody,
      response: { 200: 'Attachments', 400: 'Error' },
      detail: {
        tags: ['Accounting'],
        summary: 'Creates an attachment from a specific repeating invoices by file name',
        operationId: 'createRepeatingInvoiceAttachmentByFileName',
        security: [{ OAuth2: ['accounting.attachments'] }],
      },
    },
  )
  .post(
    '/RepeatingInvoices/:RepeatingInvoiceID/Attachments/:AttachmentID',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: RepeatinginvoicesModel.updateRepeatingInvoiceAttachmentByFileNameParams,
      headers: RepeatinginvoicesModel.updateRepeatingInvoiceAttachmentByFileNameHeaders,
      body: RepeatinginvoicesModel.updateRepeatingInvoiceAttachmentByFileNameBody,
      response: { 200: 'Attachments', 400: 'Error' },
      detail: {
        tags: ['Accounting'],
        summary: 'Updates a specific attachment from a specific repeating invoices by file name',
        operationId: 'updateRepeatingInvoiceAttachmentByFileName',
        security: [{ OAuth2: ['accounting.attachments'] }],
      },
    },
  )
  .get('/RepeatingInvoices/:RepeatingInvoiceID/History', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RepeatinginvoicesModel.getRepeatingInvoiceHistoryParams,
    headers: RepeatinginvoicesModel.getRepeatingInvoiceHistoryHeaders,
    response: { 200: 'HistoryRecords' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves history record for a specific repeating invoice',
      operationId: 'getRepeatingInvoiceHistory',
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
    },
  })
  .put('/RepeatingInvoices/:RepeatingInvoiceID/History', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: RepeatinginvoicesModel.createRepeatingInvoiceHistoryParams,
    headers: RepeatinginvoicesModel.createRepeatingInvoiceHistoryHeaders,
    body: 'HistoryRecords',
    response: { 200: 'HistoryRecords', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Creates a  history record for a specific repeating invoice',
      operationId: 'createRepeatingInvoiceHistory',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
