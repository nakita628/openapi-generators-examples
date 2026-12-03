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
  LineItemSchema,
  LineItemItemSchema,
  LineItemTrackingSchema,
  PaymentTermSchema,
  PaymentTermTypeSchema,
  PhoneSchema,
  QuoteSchema,
  QuoteLineAmountTypesSchema,
  QuoteStatusCodesSchema,
  QuotesSchema,
  SalesTrackingCategorySchema,
  TaxBreakdownComponentSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { QuotesModel } from './model'

export const quotes = new Elysia()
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
    LineItem: LineItemSchema,
    LineItemItem: LineItemItemSchema,
    LineItemTracking: LineItemTrackingSchema,
    PaymentTerm: PaymentTermSchema,
    PaymentTermType: PaymentTermTypeSchema,
    Phone: PhoneSchema,
    Quote: QuoteSchema,
    QuoteLineAmountTypes: QuoteLineAmountTypesSchema,
    QuoteStatusCodes: QuoteStatusCodesSchema,
    Quotes: QuotesSchema,
    SalesTrackingCategory: SalesTrackingCategorySchema,
    TaxBreakdownComponent: TaxBreakdownComponentSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/Quotes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: QuotesModel.getQuotesQuery,
    headers: QuotesModel.getQuotesHeaders,
    response: { 200: 'Quotes' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves sales quotes',
      operationId: 'getQuotes',
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
    },
  })
  .put('/Quotes', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: QuotesModel.createQuotesQuery,
    headers: QuotesModel.createQuotesHeaders,
    body: 'Quotes',
    response: { 200: 'Quotes', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Create one or more quotes',
      operationId: 'createQuotes',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
  .post('/Quotes', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: QuotesModel.updateOrCreateQuotesQuery,
    headers: QuotesModel.updateOrCreateQuotesHeaders,
    body: 'Quotes',
    response: { 200: 'Quotes', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Updates or creates one or more quotes',
      operationId: 'updateOrCreateQuotes',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
  .get('/Quotes/:QuoteID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: QuotesModel.getQuoteParams,
    headers: QuotesModel.getQuoteHeaders,
    response: { 200: 'Quotes' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves a specific quote using a unique quote Id',
      operationId: 'getQuote',
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
    },
  })
  .post('/Quotes/:QuoteID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: QuotesModel.updateQuoteParams,
    headers: QuotesModel.updateQuoteHeaders,
    body: 'Quotes',
    response: { 200: 'Quotes', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Updates a specific quote',
      operationId: 'updateQuote',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
  .get('/Quotes/:QuoteID/History', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: QuotesModel.getQuoteHistoryParams,
    headers: QuotesModel.getQuoteHistoryHeaders,
    response: { 200: 'HistoryRecords' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves history records of a specific quote',
      operationId: 'getQuoteHistory',
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
    },
  })
  .put('/Quotes/:QuoteID/History', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: QuotesModel.createQuoteHistoryParams,
    headers: QuotesModel.createQuoteHistoryHeaders,
    body: 'HistoryRecords',
    response: { 200: 'HistoryRecords', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Creates a history record for a specific quote',
      operationId: 'createQuoteHistory',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
  .get('/Quotes/:QuoteID/pdf', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: QuotesModel.getQuoteAsPdfParams,
    headers: QuotesModel.getQuoteAsPdfHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves a specific quote as a PDF file using a unique quote Id',
      operationId: 'getQuoteAsPdf',
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
    },
  })
  .get('/Quotes/:QuoteID/Attachments', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: QuotesModel.getQuoteAttachmentsParams,
    headers: QuotesModel.getQuoteAttachmentsHeaders,
    response: { 200: 'Attachments' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves attachments for a specific quote',
      operationId: 'getQuoteAttachments',
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
    },
  })
  .get('/Quotes/:QuoteID/Attachments/:AttachmentID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: QuotesModel.getQuoteAttachmentByIdParams,
    headers: QuotesModel.getQuoteAttachmentByIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves a specific attachment from a specific quote using a unique attachment Id',
      operationId: 'getQuoteAttachmentById',
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
    },
  })
  .get('/Quotes/:QuoteID/Attachments/:AttachmentID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: QuotesModel.getQuoteAttachmentByFileNameParams,
    headers: QuotesModel.getQuoteAttachmentByFileNameHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves a specific attachment from a specific quote by filename',
      operationId: 'getQuoteAttachmentByFileName',
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
    },
  })
  .put('/Quotes/:QuoteID/Attachments/:AttachmentID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: QuotesModel.createQuoteAttachmentByFileNameParams,
    headers: QuotesModel.createQuoteAttachmentByFileNameHeaders,
    body: QuotesModel.createQuoteAttachmentByFileNameBody,
    response: { 200: 'Attachments', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Creates attachment for a specific quote',
      operationId: 'createQuoteAttachmentByFileName',
      security: [{ OAuth2: ['accounting.attachments'] }],
    },
  })
  .post('/Quotes/:QuoteID/Attachments/:AttachmentID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: QuotesModel.updateQuoteAttachmentByFileNameParams,
    headers: QuotesModel.updateQuoteAttachmentByFileNameHeaders,
    body: QuotesModel.updateQuoteAttachmentByFileNameBody,
    response: { 200: 'Attachments', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Updates a specific attachment from a specific quote by filename',
      operationId: 'updateQuoteAttachmentByFileName',
      security: [{ OAuth2: ['accounting.attachments'] }],
    },
  })
