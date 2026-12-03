import { Elysia, t } from 'elysia'
import {
  AccountSchema,
  AccountTypeSchema,
  AccountsPayableSchema,
  AccountsReceivableSchema,
  AddressSchema,
  AttachmentSchema,
  AttachmentsSchema,
  BalancesSchema,
  BankTransactionSchema,
  BankTransactionsSchema,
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
  PaginationSchema,
  PaymentTermSchema,
  PaymentTermTypeSchema,
  PhoneSchema,
  SalesTrackingCategorySchema,
  TaxBreakdownComponentSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { BanktransactionsModel } from './model'

export const banktransactions = new Elysia()
  .model({
    Account: AccountSchema,
    AccountType: AccountTypeSchema,
    AccountsPayable: AccountsPayableSchema,
    AccountsReceivable: AccountsReceivableSchema,
    Address: AddressSchema,
    Attachment: AttachmentSchema,
    Attachments: AttachmentsSchema,
    Balances: BalancesSchema,
    BankTransaction: BankTransactionSchema,
    BankTransactions: BankTransactionsSchema,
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
    Pagination: PaginationSchema,
    PaymentTerm: PaymentTermSchema,
    PaymentTermType: PaymentTermTypeSchema,
    Phone: PhoneSchema,
    SalesTrackingCategory: SalesTrackingCategorySchema,
    TaxBreakdownComponent: TaxBreakdownComponentSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/BankTransactions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: BanktransactionsModel.getBankTransactionsQuery,
    headers: BanktransactionsModel.getBankTransactionsHeaders,
    response: { 200: 'BankTransactions' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves any spent or received money transactions',
      operationId: 'getBankTransactions',
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
    },
  })
  .put('/BankTransactions', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: BanktransactionsModel.createBankTransactionsQuery,
    headers: BanktransactionsModel.createBankTransactionsHeaders,
    body: 'BankTransactions',
    response: { 200: 'BankTransactions', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Creates one or more spent or received money transaction',
      operationId: 'createBankTransactions',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
  .post('/BankTransactions', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: BanktransactionsModel.updateOrCreateBankTransactionsQuery,
    headers: BanktransactionsModel.updateOrCreateBankTransactionsHeaders,
    body: 'BankTransactions',
    response: { 200: 'BankTransactions', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Updates or creates one or more spent or received money transaction',
      operationId: 'updateOrCreateBankTransactions',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
  .get('/BankTransactions/:BankTransactionID', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: BanktransactionsModel.getBankTransactionParams,
    query: BanktransactionsModel.getBankTransactionQuery,
    headers: BanktransactionsModel.getBankTransactionHeaders,
    response: { 200: 'BankTransactions' },
    detail: {
      tags: ['Accounting'],
      summary:
        'Retrieves a single spent or received money transaction by using a unique bank transaction Id',
      operationId: 'getBankTransaction',
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
    },
  })
  .post('/BankTransactions/:BankTransactionID', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: BanktransactionsModel.updateBankTransactionParams,
    query: BanktransactionsModel.updateBankTransactionQuery,
    headers: BanktransactionsModel.updateBankTransactionHeaders,
    body: 'BankTransactions',
    response: { 200: 'BankTransactions', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Updates a single spent or received money transaction',
      operationId: 'updateBankTransaction',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
  .get('/BankTransactions/:BankTransactionID/Attachments', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BanktransactionsModel.getBankTransactionAttachmentsParams,
    headers: BanktransactionsModel.getBankTransactionAttachmentsHeaders,
    response: { 200: 'Attachments' },
    detail: {
      tags: ['Accounting'],
      summary: 'Retrieves any attachments from a specific bank transactions',
      operationId: 'getBankTransactionAttachments',
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
    },
  })
  .get(
    '/BankTransactions/:BankTransactionID/Attachments/:AttachmentID',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: BanktransactionsModel.getBankTransactionAttachmentByIdParams,
      headers: BanktransactionsModel.getBankTransactionAttachmentByIdHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Accounting'],
        summary:
          'Retrieves specific attachments from a specific BankTransaction using a unique attachment Id',
        operationId: 'getBankTransactionAttachmentById',
        security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      },
    },
  )
  .get(
    '/BankTransactions/:BankTransactionID/Attachments/:AttachmentID',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: BanktransactionsModel.getBankTransactionAttachmentByFileNameParams,
      headers: BanktransactionsModel.getBankTransactionAttachmentByFileNameHeaders,
      response: { 200: t.Void() },
      detail: {
        tags: ['Accounting'],
        summary: 'Retrieves a specific attachment from a specific bank transaction by filename',
        operationId: 'getBankTransactionAttachmentByFileName',
        security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      },
    },
  )
  .put(
    '/BankTransactions/:BankTransactionID/Attachments/:AttachmentID',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: BanktransactionsModel.createBankTransactionAttachmentByFileNameParams,
      headers: BanktransactionsModel.createBankTransactionAttachmentByFileNameHeaders,
      body: BanktransactionsModel.createBankTransactionAttachmentByFileNameBody,
      response: { 200: 'Attachments', 400: 'Error' },
      detail: {
        tags: ['Accounting'],
        summary: 'Creates an attachment for a specific bank transaction by filename',
        operationId: 'createBankTransactionAttachmentByFileName',
        security: [{ OAuth2: ['accounting.attachments'] }],
      },
    },
  )
  .post(
    '/BankTransactions/:BankTransactionID/Attachments/:AttachmentID',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: BanktransactionsModel.updateBankTransactionAttachmentByFileNameParams,
      headers: BanktransactionsModel.updateBankTransactionAttachmentByFileNameHeaders,
      body: BanktransactionsModel.updateBankTransactionAttachmentByFileNameBody,
      response: { 200: 'Attachments', 400: 'Error' },
      detail: {
        tags: ['Accounting'],
        summary: 'Updates a specific attachment from a specific bank transaction by filename',
        operationId: 'updateBankTransactionAttachmentByFileName',
        security: [{ OAuth2: ['accounting.attachments'] }],
      },
    },
  )
  .get('/BankTransactions/:BankTransactionID/History', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: BanktransactionsModel.getBankTransactionsHistoryParams,
    headers: BanktransactionsModel.getBankTransactionsHistoryHeaders,
    response: { 200: 'HistoryRecords' },
    detail: {
      tags: ['Accounting'],
      summary:
        'Retrieves history from a specific bank transaction using a unique bank transaction Id',
      operationId: 'getBankTransactionsHistory',
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
    },
  })
  .put('/BankTransactions/:BankTransactionID/History', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: BanktransactionsModel.createBankTransactionHistoryRecordParams,
    headers: BanktransactionsModel.createBankTransactionHistoryRecordHeaders,
    body: 'HistoryRecords',
    response: { 200: 'HistoryRecords', 400: 'Error' },
    detail: {
      tags: ['Accounting'],
      summary: 'Creates a history record for a specific bank transactions',
      operationId: 'createBankTransactionHistoryRecord',
      security: [{ OAuth2: ['accounting.transactions'] }],
    },
  })
