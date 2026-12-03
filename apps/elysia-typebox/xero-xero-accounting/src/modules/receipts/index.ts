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
  ReceiptSchema,
  ReceiptsSchema,
  SalesTrackingCategorySchema,
  TaxBreakdownComponentSchema,
  UserSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { ReceiptsModel } from './model'

export const receipts = new Elysia()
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
    Receipt: ReceiptSchema,
    Receipts: ReceiptsSchema,
    SalesTrackingCategory: SalesTrackingCategorySchema,
    TaxBreakdownComponent: TaxBreakdownComponentSchema,
    User: UserSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/Receipts', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ReceiptsModel.getReceiptsQuery,
    headers: ReceiptsModel.getReceiptsHeaders,
    response: { 200: 'Receipts' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves draft expense claim receipts for any user',
      operationId: 'getReceipts',
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
    },
  })
  .put('/Receipts', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ReceiptsModel.createReceiptQuery,
    headers: ReceiptsModel.createReceiptHeaders,
    body: 'Receipts',
    response: { 200: 'Receipts', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Creates draft expense claim receipts for any user',
      operationId: 'createReceipt',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
  .get('/Receipts/:ReceiptID', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ReceiptsModel.getReceiptParams,
    query: ReceiptsModel.getReceiptQuery,
    headers: ReceiptsModel.getReceiptHeaders,
    response: { 200: 'Receipts' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves a specific draft expense claim receipt by using a unique receipt Id',
      operationId: 'getReceipt',
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
    },
  })
  .post('/Receipts/:ReceiptID', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ReceiptsModel.updateReceiptParams,
    query: ReceiptsModel.updateReceiptQuery,
    headers: ReceiptsModel.updateReceiptHeaders,
    body: 'Receipts',
    response: { 200: 'Receipts', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Updates a specific draft expense claim receipts',
      operationId: 'updateReceipt',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
  .get('/Receipts/:ReceiptID/Attachments', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ReceiptsModel.getReceiptAttachmentsParams,
    headers: ReceiptsModel.getReceiptAttachmentsHeaders,
    response: { 200: 'Attachments' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves attachments for a specific expense claim receipt',
      operationId: 'getReceiptAttachments',
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
    },
  })
  .get('/Receipts/:ReceiptID/Attachments/:AttachmentID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ReceiptsModel.getReceiptAttachmentByIdParams,
    headers: ReceiptsModel.getReceiptAttachmentByIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounting'],
      summary:
        'Retrieves a specific attachments from a specific expense claim receipts by using a unique attachment Id',
      operationId: 'getReceiptAttachmentById',
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
    },
  })
  .get('/Receipts/:ReceiptID/Attachments/:AttachmentID', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ReceiptsModel.getReceiptAttachmentByFileNameParams,
    headers: ReceiptsModel.getReceiptAttachmentByFileNameHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Accounting'],
      summary:
        'Retrieves a specific attachment from a specific expense claim receipts by file name',
      operationId: 'getReceiptAttachmentByFileName',
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
    },
  })
  .put('/Receipts/:ReceiptID/Attachments/:AttachmentID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ReceiptsModel.createReceiptAttachmentByFileNameParams,
    headers: ReceiptsModel.createReceiptAttachmentByFileNameHeaders,
    body: ReceiptsModel.createReceiptAttachmentByFileNameBody,
    response: { 200: 'Attachments', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Creates an attachment on a specific expense claim receipts by file name',
      operationId: 'createReceiptAttachmentByFileName',
      security: [{ OAuth2: ['accounting.attachments'] }],
    },
  })
  .post('/Receipts/:ReceiptID/Attachments/:AttachmentID', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ReceiptsModel.updateReceiptAttachmentByFileNameParams,
    headers: ReceiptsModel.updateReceiptAttachmentByFileNameHeaders,
    body: ReceiptsModel.updateReceiptAttachmentByFileNameBody,
    response: { 200: 'Attachments', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Updates a specific attachment on a specific expense claim receipts by file name',
      operationId: 'updateReceiptAttachmentByFileName',
      security: [{ OAuth2: ['accounting.attachments'] }],
    },
  })
  .get('/Receipts/:ReceiptID/History', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ReceiptsModel.getReceiptHistoryParams,
    headers: ReceiptsModel.getReceiptHistoryHeaders,
    response: { 200: 'HistoryRecords' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves a history record for a specific receipt',
      operationId: 'getReceiptHistory',
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
    },
  })
  .put('/Receipts/:ReceiptID/History', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ReceiptsModel.createReceiptHistoryParams,
    headers: ReceiptsModel.createReceiptHistoryHeaders,
    body: 'HistoryRecords',
    response: { 200: 'HistoryRecords', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Creates a history record for a specific receipt',
      operationId: 'createReceiptHistory',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
