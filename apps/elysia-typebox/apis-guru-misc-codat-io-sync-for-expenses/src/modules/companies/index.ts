import { Elysia } from 'elysia'
import {
  AccountMappingInfoSchema,
  AttachmentSchema,
  BankAccountSchema,
  CodatErrorMessageSchema,
  CompanyConfigurationSchema,
  CompanySyncStatusSchema,
  CreateExpenseRequestSchema,
  CreateExpenseResponseSchema,
  CustomerSchema,
  DataConnectionSchema,
  ExpenseTransactionSchema,
  ExpenseTransactionLineSchema,
  HalLinkSchema,
  IntegrationTypeSchema,
  MappingOptionsSchema,
  PagingInfoSchema,
  PostSyncSchema,
  RecordRefSchema,
  SupplierSchema,
  SyncInitiatedSchema,
  TaxRateMappingInfoSchema,
  TrackingCategoryMappingInfoSchema,
  TransactionMetadataSchema,
  TransactionMetadataListSchema,
  TransactionStatusSchema,
} from '../../components/schemas'
import { CompaniesModel } from './model'

export const companies = new Elysia()
  .model({
    AccountMappingInfo: AccountMappingInfoSchema,
    Attachment: AttachmentSchema,
    BankAccount: BankAccountSchema,
    CodatErrorMessage: CodatErrorMessageSchema,
    CompanyConfiguration: CompanyConfigurationSchema,
    CompanySyncStatus: CompanySyncStatusSchema,
    CreateExpenseRequest: CreateExpenseRequestSchema,
    CreateExpenseResponse: CreateExpenseResponseSchema,
    Customer: CustomerSchema,
    DataConnection: DataConnectionSchema,
    ExpenseTransaction: ExpenseTransactionSchema,
    ExpenseTransactionLine: ExpenseTransactionLineSchema,
    HalLink: HalLinkSchema,
    IntegrationType: IntegrationTypeSchema,
    MappingOptions: MappingOptionsSchema,
    PagingInfo: PagingInfoSchema,
    PostSync: PostSyncSchema,
    RecordRef: RecordRefSchema,
    Supplier: SupplierSchema,
    SyncInitiated: SyncInitiatedSchema,
    TaxRateMappingInfo: TaxRateMappingInfoSchema,
    TrackingCategoryMappingInfo: TrackingCategoryMappingInfoSchema,
    TransactionMetadata: TransactionMetadataSchema,
    TransactionMetadataList: TransactionMetadataListSchema,
    TransactionStatus: TransactionStatusSchema,
  })
  .get('/companies/:companyId/sync/expenses/config', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CompanyConfiguration' },
    detail: {
      tags: ['Configuration'],
      summary: 'Get company configuration',
      description: 'Gets a companies expense sync configuration',
      operationId: 'get-company-configuration',
    },
  })
  .post('/companies/:companyId/sync/expenses/config', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CompanyConfiguration',
    response: { 200: 'CompanyConfiguration', 400: 'CodatErrorMessage' },
    detail: {
      tags: ['Configuration'],
      summary: 'Set company configuration',
      description: 'Sets a companies expense sync configuration',
      operationId: 'save-company-configuration',
    },
  })
  .post('/companies/:companyId/sync/expenses/connections/partnerExpense', () => { throw new Error('Not implemented') }, {
    response: { 200: 'DataConnection' },
    detail: {
      tags: ['Connections'],
      summary: 'Create Partner Expense connection',
      description: 'Creates a Partner Expense data connection',
      operationId: 'create-partner-expense-connection',
    },
  })
  .post('/companies/:companyId/sync/expenses/data/expense-transactions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateExpenseRequest',
    response: { 200: 'CreateExpenseResponse' },
    detail: {
      tags: ['Expenses'],
      summary: 'Create expense-transactions',
      description: 'Create an expense transaction',
      operationId: 'create-expense-dataset',
    },
  })
  .get('/companies/:companyId/sync/expenses/mappingOptions', () => { throw new Error('Not implemented') }, {
    response: { 200: 'MappingOptions' },
    detail: {
      tags: ['Mapping options'],
      summary: 'Mapping options',
      description: 'Gets the expense mapping options for a companies accounting software',
      operationId: 'get-mapping-options',
    },
  })
  .post('/companies/:companyId/sync/expenses/syncs', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.intiateSyncParams,
    body: 'PostSync',
    response: {
      202: 'SyncInitiated',
      400: 'CodatErrorMessage',
      404: 'CodatErrorMessage',
      422: 'CodatErrorMessage',
    },
    detail: {
      tags: ['Sync'],
      summary: 'Initiate sync',
      description: 'Initiate sync of pending transactions.',
      operationId: 'intiate-sync',
    },
  })
  .get('/companies/:companyId/sync/expenses/syncs/lastSuccessful/status', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CompanySyncStatus' },
    detail: {
      tags: ['Sync status'],
      summary: 'Last successful sync',
      description: 'Gets the status of the last successfull sync',
      operationId: 'get-last-successful-sync',
    },
  })
  .get('/companies/:companyId/sync/expenses/syncs/latest/status', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CompanySyncStatus' },
    detail: {
      tags: ['Sync status'],
      summary: 'Latest sync status',
      description: 'Gets the latest sync status',
      operationId: 'get-latest-sync',
    },
  })
  .get('/companies/:companyId/sync/expenses/syncs/list/status', () => { throw new Error('Not implemented') }, {
    response: { 200: CompaniesModel.listSyncsResponse200 },
    detail: {
      tags: ['Sync status'],
      summary: 'List sync statuses',
      description: 'Gets a list of sync statuses',
      operationId: 'list-syncs',
    },
  })
  .get('/companies/:companyId/sync/expenses/syncs/:syncId/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getSyncByIdParams,
    response: { 200: 'CompanySyncStatus' },
    detail: {
      tags: ['Sync status'],
      summary: 'Get Sync status',
      description: 'Get the sync status for a specified sync',
      operationId: 'get-sync-by-id',
    },
  })
  .get(
    '/companies/:companyId/sync/expenses/syncs/:syncId/transactions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.listSyncTransactionsParams,
      query: CompaniesModel.listSyncTransactionsQuery,
      response: { 200: 'TransactionMetadataList' },
      detail: {
        tags: ['Transaction status'],
        summary: 'Get Sync transactions',
        description: "Get's the transactions and status for a sync",
        operationId: 'list-sync-transactions',
      },
    },
  )
  .get(
    '/companies/:companyId/sync/expenses/syncs/:syncId/transactions/:transactionId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.getSyncTransactionParams,
      response: { 200: CompaniesModel.getSyncTransactionResponse200 },
      detail: {
        tags: ['Transaction status'],
        summary: 'Get Sync Transaction',
        description: 'Gets the status of a transaction for a sync',
        operationId: 'get-sync-transaction',
      },
    },
  )
  .post(
    '/companies/:companyId/sync/expenses/syncs/:syncId/transactions/:transactionId/attachments',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.uploadAttachmentParams,
      body: CompaniesModel.uploadAttachmentBody,
      response: { 200: 'Attachment' },
      detail: {
        tags: ['Expenses'],
        summary: 'Upload attachment',
        description:
          'Creates an attachment in the accounting software against the given transactionId',
        operationId: 'upload-attachment',
      },
    },
  )
