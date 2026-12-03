import { Elysia, t } from 'elysia'
import {
  AccountSchema,
  AccountTransactionSchema,
  AccountTransactionsSchema,
  AccountsSchema,
  AgedCreditorReportSchema,
  AgedDebtorReportSchema,
  AttachmentSchema,
  AttachmentsDatasetSchema,
  BalanceSheetSchema,
  BankAccountSchema,
  BankAccountTransactionsSchema,
  BankAccountsSchema,
  BankStatementAccountSchema,
  BankTransactionsSchema,
  BankTransactionsResponseSchema,
  BillSchema,
  BillCreditNoteSchema,
  BillCreditNotesSchema,
  BillPaymentSchema,
  BillPaymentsSchema,
  BillsSchema,
  CashFlowStatementSchema,
  CompanyDatasetSchema,
  CreateAccountResponseSchema,
  CreateBankAccountResponseSchema,
  CreateBankTransactionsResponseSchema,
  CreateBillCreditNoteResponseSchema,
  CreateBillPaymentResponseSchema,
  CreateBillResponseSchema,
  CreateCreditNoteResponseSchema,
  CreateCustomerResponseSchema,
  CreateDirectCostResponseSchema,
  CreateDirectIncomeResponseSchema,
  CreateInvoiceResponseSchema,
  CreateItemResponseSchema,
  CreateJournalEntryResponseSchema,
  CreatePaymentResponseSchema,
  CreatePurchaseOrderResponseSchema,
  CreateSupplierResponseSchema,
  CreateTransferResponseSchema,
  CreditNoteSchema,
  CreditNotesSchema,
  CustomerSchema,
  CustomersSchema,
  DataTypeSchema,
  DatasetSchema,
  DateTimeSchema,
  DirectCostSchema,
  DirectCostsSchema,
  DirectIncomeSchema,
  DirectIncomesSchema,
  HalRefSchema,
  InvoiceSchema,
  InvoicesSchema,
  ItemSchema,
  ItemsSchema,
  JournalSchema,
  JournalEntriesSchema,
  JournalEntrySchema,
  JournalsSchema,
  LinksSchema,
  MetadataSchema,
  ModifiedDatesSchema,
  PagingInfoSchema,
  PaymentSchema,
  PaymentMethodSchema,
  PaymentMethodsSchema,
  PaymentsSchema,
  ProfitAndLossReportSchema,
  PurchaseOrderSchema,
  PurchaseOrdersSchema,
  PushOperationSummarySchema,
  PushOptionSchema,
  SalesOrderSchema,
  SalesOrdersSchema,
  SupplierSchema,
  SuppliersSchema,
  TaxRateSchema,
  TaxRatesSchema,
  TrackingCategoriesSchema,
  TrackingCategorySchema,
  TrackingCategoryTreeSchema,
  TransferSchema,
  TransfersSchema,
  UpdateBankAccountResponseSchema,
  UpdateBillCreditNoteResponseSchema,
  UpdateBillResponseSchema,
  UpdateCreditNoteResponseSchema,
  UpdateCustomerResponseSchema,
  UpdateInvoiceResponseSchema,
  UpdatePurchaseOrderResponseSchema,
  ValidDataTypeLinksSchema,
} from '../../components/schemas'
import { CompaniesModel } from './model'

export const companies = new Elysia()
  .model({
    Account: AccountSchema,
    AccountTransaction: AccountTransactionSchema,
    AccountTransactions: AccountTransactionsSchema,
    Accounts: AccountsSchema,
    AgedCreditorReport: AgedCreditorReportSchema,
    AgedDebtorReport: AgedDebtorReportSchema,
    Attachment: AttachmentSchema,
    AttachmentsDataset: AttachmentsDatasetSchema,
    BalanceSheet: BalanceSheetSchema,
    BankAccount: BankAccountSchema,
    BankAccountTransactions: BankAccountTransactionsSchema,
    BankAccounts: BankAccountsSchema,
    BankStatementAccount: BankStatementAccountSchema,
    BankTransactions: BankTransactionsSchema,
    BankTransactionsResponse: BankTransactionsResponseSchema,
    Bill: BillSchema,
    BillCreditNote: BillCreditNoteSchema,
    BillCreditNotes: BillCreditNotesSchema,
    BillPayment: BillPaymentSchema,
    BillPayments: BillPaymentsSchema,
    Bills: BillsSchema,
    CashFlowStatement: CashFlowStatementSchema,
    CompanyDataset: CompanyDatasetSchema,
    CreateAccountResponse: CreateAccountResponseSchema,
    CreateBankAccountResponse: CreateBankAccountResponseSchema,
    CreateBankTransactionsResponse: CreateBankTransactionsResponseSchema,
    CreateBillCreditNoteResponse: CreateBillCreditNoteResponseSchema,
    CreateBillPaymentResponse: CreateBillPaymentResponseSchema,
    CreateBillResponse: CreateBillResponseSchema,
    CreateCreditNoteResponse: CreateCreditNoteResponseSchema,
    CreateCustomerResponse: CreateCustomerResponseSchema,
    CreateDirectCostResponse: CreateDirectCostResponseSchema,
    CreateDirectIncomeResponse: CreateDirectIncomeResponseSchema,
    CreateInvoiceResponse: CreateInvoiceResponseSchema,
    CreateItemResponse: CreateItemResponseSchema,
    CreateJournalEntryResponse: CreateJournalEntryResponseSchema,
    CreatePaymentResponse: CreatePaymentResponseSchema,
    CreatePurchaseOrderResponse: CreatePurchaseOrderResponseSchema,
    CreateSupplierResponse: CreateSupplierResponseSchema,
    CreateTransferResponse: CreateTransferResponseSchema,
    CreditNote: CreditNoteSchema,
    CreditNotes: CreditNotesSchema,
    Customer: CustomerSchema,
    Customers: CustomersSchema,
    DataType: DataTypeSchema,
    Dataset: DatasetSchema,
    DateTime: DateTimeSchema,
    DirectCost: DirectCostSchema,
    DirectCosts: DirectCostsSchema,
    DirectIncome: DirectIncomeSchema,
    DirectIncomes: DirectIncomesSchema,
    HalRef: HalRefSchema,
    Invoice: InvoiceSchema,
    Invoices: InvoicesSchema,
    Item: ItemSchema,
    Items: ItemsSchema,
    Journal: JournalSchema,
    JournalEntries: JournalEntriesSchema,
    JournalEntry: JournalEntrySchema,
    Journals: JournalsSchema,
    Links: LinksSchema,
    Metadata: MetadataSchema,
    ModifiedDates: ModifiedDatesSchema,
    PagingInfo: PagingInfoSchema,
    Payment: PaymentSchema,
    PaymentMethod: PaymentMethodSchema,
    PaymentMethods: PaymentMethodsSchema,
    Payments: PaymentsSchema,
    ProfitAndLossReport: ProfitAndLossReportSchema,
    PurchaseOrder: PurchaseOrderSchema,
    PurchaseOrders: PurchaseOrdersSchema,
    PushOperationSummary: PushOperationSummarySchema,
    PushOption: PushOptionSchema,
    SalesOrder: SalesOrderSchema,
    SalesOrders: SalesOrdersSchema,
    Supplier: SupplierSchema,
    Suppliers: SuppliersSchema,
    TaxRate: TaxRateSchema,
    TaxRates: TaxRatesSchema,
    TrackingCategories: TrackingCategoriesSchema,
    TrackingCategory: TrackingCategorySchema,
    TrackingCategoryTree: TrackingCategoryTreeSchema,
    Transfer: TransferSchema,
    Transfers: TransfersSchema,
    UpdateBankAccountResponse: UpdateBankAccountResponseSchema,
    UpdateBillCreditNoteResponse: UpdateBillCreditNoteResponseSchema,
    UpdateBillResponse: UpdateBillResponseSchema,
    UpdateCreditNoteResponse: UpdateCreditNoteResponseSchema,
    UpdateCustomerResponse: UpdateCustomerResponseSchema,
    UpdateInvoiceResponse: UpdateInvoiceResponseSchema,
    UpdatePurchaseOrderResponse: UpdatePurchaseOrderResponseSchema,
    ValidDataTypeLinks: ValidDataTypeLinksSchema,
  })
  .get(
    '/companies/:companyId/connections/:connectionId/data/accountTransactions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.listAccountTransactionsParams,
      query: CompaniesModel.listAccountTransactionsQuery,
      response: { 200: 'AccountTransactions' },
      detail: {
        tags: ['Account transactions'],
        summary: 'List account transactions',
        description: 'Gets the account transactions for a given company.',
        operationId: 'list-account-transactions',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/accountTransactions/:accountTransactionId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.getAccountTransactionParams,
      response: { 200: 'AccountTransaction' },
      detail: {
        tags: ['Account transactions'],
        summary: 'Get account transaction',
        description:
          'Gets the account transactions for a given company.Gets the specified account transaction for a given company and connection.',
        operationId: 'get-account-transaction',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/bankAccounts',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.listBankAccountsParams,
      query: CompaniesModel.listBankAccountsQuery,
      response: { 200: 'BankAccounts' },
      detail: {
        tags: ['Bank accounts'],
        summary: 'List bank accounts',
        description: 'Gets the list of bank accounts for a given connection',
        operationId: 'list-bank-accounts',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/bankAccounts/:accountId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.getBankAccountParams,
      response: { 200: 'BankAccount' },
      detail: {
        tags: ['Bank accounts'],
        summary: 'Get bank account',
        description: 'Gets the bank account with a given ID',
        operationId: 'get-bank-account',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/bankAccounts/:accountId/bankTransactions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.listBankAccountTransactionsParams,
      query: CompaniesModel.listBankAccountTransactionsQuery,
      response: { 200: 'BankTransactionsResponse' },
      detail: {
        tags: ['Bank account transactions'],
        summary: 'List bank transactions for bank account',
        description: 'Gets bank transactions for a given bank account ID',
        operationId: 'list-bank-account-transactions',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/bills/:billId/attachments',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.getBillAttachmentsParams,
      response: { 200: 'AttachmentsDataset' },
      detail: {
        tags: ['Bills'],
        summary: 'List bill attachments',
        description: 'Get bill attachments',
        operationId: 'get-bill-attachments',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/bills/:billId/attachments/:attachmentId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.getBillAttachmentParams,
      response: { 200: 'Attachment' },
      detail: {
        tags: ['Bills'],
        summary: 'Get bill attachment',
        description: 'Get bill attachment',
        operationId: 'get-bill-attachment',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/bills/:billId/attachments/:attachmentId/download',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.downloadBillAttachmentParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['Bills'],
        summary: 'Download bill attachment',
        description: 'Download bill attachment',
        operationId: 'download-bill-attachment',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/customers/:customerId/attachments',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.getCustomerAttachmentsParams,
      response: { 200: 'AttachmentsDataset' },
      detail: {
        tags: ['Customers'],
        summary: 'List customer attachments',
        description: 'Get customer attachments',
        operationId: 'get-customer-attachments',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/customers/:customerId/attachments/:attachmentId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.getCustomerAttachmentParams,
      response: { 200: 'Attachment' },
      detail: {
        tags: ['Customers'],
        summary: 'Get customer attachment',
        description: 'Get  customer attachment',
        operationId: 'get-customer-attachment',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/customers/:customerId/attachments/:attachmentId/download',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.downloadCustomerAttachmentParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['Customers'],
        summary: 'Download customer attachment',
        description: 'Download customer attachment',
        operationId: 'download-customer-attachment',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/directCosts',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.getDirectCostsParams,
      query: CompaniesModel.getDirectCostsQuery,
      response: { 200: 'DirectCosts' },
      detail: {
        tags: ['Direct costs'],
        summary: 'List direct costs',
        description: 'Gets the direct costs for the company.',
        operationId: 'get-direct-costs',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/directCosts/:directCostId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.getDirectCostParams,
      response: { 200: 'DirectCost' },
      detail: {
        tags: ['Direct costs'],
        summary: 'Get direct cost',
        description: 'Gets the specified direct cost for a given company.',
        operationId: 'get-direct-cost',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/directCosts/:directCostId/attachments',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.listDirectCostAttachmentsParams,
      response: { 200: 'AttachmentsDataset' },
      detail: {
        tags: ['Direct costs'],
        summary: 'List direct cost attachments',
        description: 'Gets all attachments for the specified direct cost for a given company.',
        operationId: 'list-direct-cost-attachments',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/directCosts/:directCostId/attachments/:attachmentId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.getDirectCostAttachmentParams,
      response: { 200: 'Attachment' },
      detail: {
        tags: ['Direct costs'],
        summary: 'Get direct cost attachment',
        description: 'Gets the specified direct cost attachment for a given company.',
        operationId: 'get-direct-cost-attachment',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/directCosts/:directCostId/attachments/:attachmentId/download',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.downloadDirectCostAttachmentParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['Direct costs'],
        summary: 'Download direct cost attachment',
        description: 'Downloads an attachment for the specified direct cost for a given company.',
        operationId: 'download-direct-cost-attachment',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/directIncomes',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.getDirectIncomesParams,
      query: CompaniesModel.getDirectIncomesQuery,
      response: { 200: 'DirectIncomes' },
      detail: {
        tags: ['Direct incomes'],
        summary: 'Get direct incomes',
        description: 'Gets the direct incomes for a given company.',
        operationId: 'get-direct-incomes',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/directIncomes/:directIncomeId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.getDirectIncomeParams,
      response: { 200: 'DirectIncome' },
      detail: {
        tags: ['Direct incomes'],
        summary: 'Get direct income',
        description: 'Gets the specified direct income for a given company and connection.',
        operationId: 'get-direct-income',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/directIncomes/:directIncomeId/attachments',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.listDirectIncomeAttachmentsParams,
      response: { 200: 'AttachmentsDataset' },
      detail: {
        tags: ['Direct incomes'],
        summary: 'List direct income attachments',
        description: 'Gets all attachments for the specified direct income for a given company.',
        operationId: 'list-direct-income-attachments',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/directIncomes/:directIncomeId/attachments/:attachmentId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.getDirectIncomeAttachmentParams,
      query: CompaniesModel.getDirectIncomeAttachmentQuery,
      response: { 200: 'Attachment' },
      detail: {
        tags: ['Direct incomes'],
        summary: 'Get direct income attachment',
        description: 'Gets the specified direct income attachment for a given company.',
        operationId: 'get-direct-income-attachment',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/directIncomes/:directIncomeId/attachments/:attachmentId/download',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.downloadDirectIncomeAttachmentParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['Direct incomes'],
        summary: 'Download direct income attachment',
        description: 'Downloads an attachment for the specified direct income for a given company.',
        operationId: 'download-direct-income-attachment',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/invoices/:invoiceId/attachments',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.getInvoiceAttachmentsParams,
      response: { 200: 'AttachmentsDataset' },
      detail: {
        tags: ['Invoices'],
        summary: 'Get invoice attachments',
        description: 'Get invoice attachments',
        operationId: 'get-invoice-attachments',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/invoices/:invoiceId/attachments/:attachmentId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.getInvoiceAttachmentParams,
      response: { 200: 'Attachment' },
      detail: {
        tags: ['Invoices'],
        summary: 'Get invoice attachment',
        description: 'Get invoice attachment',
        operationId: 'get-invoice-attachment',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/invoices/:invoiceId/attachments/:attachmentId/download',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.downloadInvoiceAttachmentParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['Invoices'],
        summary: 'Download invoice attachment',
        description: 'Download invoice attachments',
        operationId: 'download-invoice-attachment',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/suppliers/:supplierId/attachments',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.listSupplierAttachmentsParams,
      response: { 200: 'AttachmentsDataset' },
      detail: {
        tags: ['Suppliers'],
        summary: 'List supplier attachments',
        description: 'Get supplier attachments',
        operationId: 'list-supplier-attachments',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/suppliers/:supplierId/attachments/:attachmentId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.getSupplierAttachmentParams,
      response: { 200: 'Attachment' },
      detail: {
        tags: ['Suppliers'],
        summary: 'Get supplier attachment',
        description: 'Get supplier attachment',
        operationId: 'get-supplier-attachment',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/suppliers/:supplierId/attachments/:attachmentId/download',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.downloadSupplierAttachmentParams,
      response: { 200: t.Void() },
      detail: {
        tags: ['Suppliers'],
        summary: 'Download supplier attachment',
        description: 'Download supplier attachment',
        operationId: 'download-supplier-attachment',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/transfers',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.listTransfersParams,
      query: CompaniesModel.listTransfersQuery,
      response: { 200: 'Transfers' },
      detail: {
        tags: ['Transfers'],
        summary: 'List transfers',
        description: 'Gets the transfers for a given company.',
        operationId: 'list-transfers',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/data/transfers/:transferId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.getTransferParams,
      response: { 200: 'Transfer' },
      detail: {
        tags: ['Transfers'],
        summary: 'Get transfer',
        description: 'Gets the specified transfer for a given company.',
        operationId: 'get-transfer',
      },
    },
  )
  .get('/companies/:companyId/connections/:connectionId/options/bankAccounts', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCreateUpdateBankAccountsModelParams,
    response: { 200: 'PushOption' },
    detail: {
      tags: ['Bank accounts'],
      summary: 'Get create/update bank account model',
      description:
        'Get create/update bank account model. Returns the expected data for the request payload.\n\nSee the examples for integration-specific indicative models.\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=bankAccounts) for integrations that support creating and updating bank accounts.',
      operationId: 'get-create-update-bankAccounts-model',
    },
  })
  .get(
    '/companies/:companyId/connections/:connectionId/options/bankAccounts/:accountId/bankTransactions',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.getCreateBankAccountModelParams,
      response: { 200: 'PushOption' },
      detail: {
        tags: ['Bank account transactions'],
        summary: 'List push options for bank account bank transactions',
        description: 'Gets the options of pushing bank account transactions.',
        operationId: 'get-create-bank-account-model',
      },
    },
  )
  .get(
    '/companies/:companyId/connections/:connectionId/options/billCreditNotes',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.getCreateUpdateBillCreditNotesModelParams,
      response: { 200: 'PushOption' },
      detail: {
        tags: ['Bill credit notes'],
        summary: 'Get create/update bill credit note model',
        description:
          'Get create/update bill credit note model.\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=billCreditNotes) for integrations that support creating and updating bill credit notes.',
        operationId: 'get-create-update-billCreditNotes-model',
      },
    },
  )
  .get('/companies/:companyId/connections/:connectionId/options/billPayments', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCreateBillPaymentsModelParams,
    response: { 200: 'PushOption' },
    detail: {
      tags: ['Bill payments'],
      summary: 'Get create bill payment model',
      description:
        'Get create bill payment model.\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=billPayments) for integrations that support creating and deleting bill payments.',
      operationId: 'get-create-billPayments-model',
    },
  })
  .get('/companies/:companyId/connections/:connectionId/options/bills', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCreateUpdateBillsModelParams,
    response: { 200: 'PushOption' },
    detail: {
      tags: ['Bills'],
      summary: 'Get create/update bill model',
      description:
        'Get create/update bill model.\n\n > **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=bills) for integrations that support creating and updating a bill.',
      operationId: 'get-create-update-bills-model',
    },
  })
  .get(
    '/companies/:companyId/connections/:connectionId/options/chartOfAccounts',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.getCreateChartOfAccountsModelParams,
      response: { 200: 'PushOption' },
      detail: {
        tags: ['Accounts'],
        summary: 'Get create account model',
        description:
          'Get create account model. Returns the expected data for the request payload.\n\nSee the examples for integration-specific indicative models.\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=chartOfAccounts) for integrations that support creating an account.',
        operationId: 'get-create-chartOfAccounts-model',
      },
    },
  )
  .get('/companies/:companyId/connections/:connectionId/options/creditNotes', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCreateUpdateCreditNotesModelParams,
    response: { 200: 'PushOption' },
    detail: {
      tags: ['Credit notes'],
      summary: 'Get create/update credit note model',
      description:
        'Get create/update credit note model. Returns the expected data for the request payload.\n\nSee the examples for integration-specific indicative models.\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=creditNotes) for integrations that support creating and updating a credit note.',
      operationId: 'get-create-update-creditNotes-model',
    },
  })
  .get('/companies/:companyId/connections/:connectionId/options/customers', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCreateUpdateCustomersModelParams,
    response: { 200: 'PushOption' },
    detail: {
      tags: ['Customers'],
      summary: 'Get create/update customer model',
      description:
        'Get create/update customer model. Returns the expected data for the request payload.\n\nSee the examples for integration-specific indicative models.\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=customers) for integrations that support creating and updating customers.',
      operationId: 'get-create-update-customers-model',
    },
  })
  .get('/companies/:companyId/connections/:connectionId/options/directCosts', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCreateDirectCostsModelParams,
    response: { 200: 'PushOption' },
    detail: {
      tags: ['Direct costs'],
      summary: 'Get create direct cost model',
      description:
        'Get create direct cost model. Returns the expected data for the request payload.\n\nSee the examples for integration-specific indicative models.\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=directCosts) for integrations that support creating direct costs.',
      operationId: 'get-create-directCosts-model',
    },
  })
  .get(
    '/companies/:companyId/connections/:connectionId/options/directIncomes',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.getCreateDirectIncomesModelParams,
      response: { 200: 'PushOption' },
      detail: {
        tags: ['Direct incomes'],
        summary: 'Get create direct income model',
        description:
          'Get create direct income model. Returns the expected data for the request payload.\n\nSee the examples for integration-specific indicative models.\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=directIncomes) for integrations that support creating direct incomes.',
        operationId: 'get-create-directIncomes-model',
      },
    },
  )
  .get('/companies/:companyId/connections/:connectionId/options/invoices', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCreateUpdateInvoicesModelParams,
    response: { 200: 'PushOption' },
    detail: {
      tags: ['Invoices'],
      summary: 'Get create/update invoice model',
      description:
        'Get create/update invoice model. Returns the expected data for the request payload.\n\nSee the examples for integration-specific indicative models.\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=invoices) for integrations that support creating and updating invoices.',
      operationId: 'get-create-update-invoices-model',
    },
  })
  .get('/companies/:companyId/connections/:connectionId/options/items', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCreateItemsModelParams,
    response: { 200: 'PushOption' },
    detail: {
      tags: ['Items'],
      summary: 'Get create item model',
      description:
        'Get create item model. Returns the expected data for the request payload.\n\nSee the examples for integration-specific indicative models.\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=items) for integrations that support creating items.',
      operationId: 'get-create-items-model',
    },
  })
  .get(
    '/companies/:companyId/connections/:connectionId/options/journalEntries',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.getCreateJournalEntriesModelParams,
      response: { 200: 'PushOption' },
      detail: {
        tags: ['Journal entries'],
        summary: 'Get create journal entry model',
        description:
          'Get create journal entry model. Returns the expected data for the request payload.\n\nSee the examples for integration-specific indicative models.\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=journalEntries) for integrations that support creating journal entries.',
        operationId: 'get-create-journalEntries-model',
      },
    },
  )
  .get('/companies/:companyId/connections/:connectionId/options/journals', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCreateJournalsModelParams,
    response: { 200: 'PushOption' },
    detail: {
      tags: ['Journals'],
      summary: 'Get create journal model',
      description:
        'Get create journal model. Returns the expected data for the request payload.\n\nSee the examples for integration-specific indicative models.\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=journals) for integrations that support creating journals.',
      operationId: 'get-create-journals-model',
    },
  })
  .get('/companies/:companyId/connections/:connectionId/options/payments', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCreatePaymentsModelParams,
    response: { 200: 'PushOption' },
    detail: {
      tags: ['Payments'],
      summary: 'Get create payment model',
      description:
        'Get create payment model. Returns the expected data for the request payload.\n\nSee the examples for integration-specific indicative models.\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=payments) for integrations that support creating payments.',
      operationId: 'get-create-payments-model',
    },
  })
  .get(
    '/companies/:companyId/connections/:connectionId/options/purchaseOrders',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.getCreateUpdatePurchaseOrdersModelParams,
      response: { 200: 'PushOption' },
      detail: {
        tags: ['Purchase orders'],
        summary: 'Get create/update purchase order model',
        description:
          'Get create/update purchase order model. Returns the expected data for the request payload.\n\nSee the examples for integration-specific indicative models.\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=purchaseOrders) for integrations that support creating and updating purchase orders.',
        operationId: 'get-create-update-purchaseOrders-model',
      },
    },
  )
  .get('/companies/:companyId/connections/:connectionId/options/suppliers', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCreateUpdateSuppliersModelParams,
    response: { 200: 'PushOption' },
    detail: {
      tags: ['Suppliers'],
      summary: 'Get create/update supplier model',
      description:
        'Get create/update supplier model. Returns the expected data for the request payload.\n\nSee the examples for integration-specific indicative models.\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=suppliers) for integrations that support creating and updating suppliers.',
      operationId: 'get-create-update-suppliers-model',
    },
  })
  .get('/companies/:companyId/connections/:connectionId/options/transfers', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCreateTransfersModelParams,
    response: { 200: 'PushOption' },
    detail: {
      tags: ['Transfers'],
      summary: 'Get create transfer model',
      description:
        'Get create transfer model. Returns the expected data for the request payload.\n\nSee the examples for integration-specific indicative models.\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=transfers) for integrations that support creating transfers.',
      operationId: 'get-create-transfers-model',
    },
  })
  .post(
    '/companies/:companyId/connections/:connectionId/push/accounts',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.createAccountParams,
      query: CompaniesModel.createAccountQuery,
      body: 'Account',
      response: { 200: 'CreateAccountResponse' },
      detail: {
        tags: ['Accounts'],
        summary: 'Create account',
        description:
          'Creates a new account for a given company.\n\nRequired data may vary by integration. To see what data to post, first call [Get create account model](https://docs.codat.io/accounting-api#/operations/get-create-chartOfAccounts-model).\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=chartOfAccounts) for integrations that support creating an account.',
        operationId: 'create-account',
      },
    },
  )
  .post(
    '/companies/:companyId/connections/:connectionId/push/bankAccounts',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.createBankAccountParams,
      query: CompaniesModel.createBankAccountQuery,
      body: 'BankAccount',
      response: { 200: 'CreateBankAccountResponse' },
      detail: {
        tags: ['Bank accounts'],
        summary: 'Create bank account',
        description:
          'Posts a new bank account to the accounting package for a given company.\n\nRequired data may vary by integration. To see what data to post, first call []().\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=bankAccounts) for integrations that support creating bank accounts.',
        operationId: 'create-bank-account',
      },
    },
  )
  .post(
    '/companies/:companyId/connections/:connectionId/push/bankAccounts/:bankAccountId/bankTransactions',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.createBankTransactionsParams,
      query: CompaniesModel.createBankTransactionsQuery,
      body: 'BankTransactions',
      response: { 200: 'CreateBankTransactionsResponse' },
      detail: {
        tags: ['Bank account transactions'],
        summary: 'Create bank transactions',
        description:
          'Posts bank transactions to the accounting package for a given company.\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=bankTransactions) for integrations that support POST methods.',
        operationId: 'create-bank-transactions',
      },
    },
  )
  .put(
    '/companies/:companyId/connections/:connectionId/push/bankAccounts/:bankAccountId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.updateBankAccountParams,
      query: CompaniesModel.updateBankAccountQuery,
      body: 'BankAccount',
      response: { 200: 'UpdateBankAccountResponse' },
      detail: {
        tags: ['Bank accounts'],
        summary: 'Update bank account',
        description:
          'Posts an updated bank account to the accounting package for a given company.\n\nRequired data may vary by integration. To see what data to post, first call []().\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=bankAccounts) for integrations that support updating bank accounts.',
        operationId: 'update-bank-account',
      },
    },
  )
  .post(
    '/companies/:companyId/connections/:connectionId/push/billCreditNotes',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.createBillCreditNoteParams,
      query: CompaniesModel.createBillCreditNoteQuery,
      body: 'BillCreditNote',
      response: { 200: 'CreateBillCreditNoteResponse' },
      detail: {
        tags: ['Bill credit notes'],
        summary: 'Create bill credit note',
        description:
          'Posts a new billCreditNote to the accounting package for a given company.\n\nRequired data may vary by integration. To see what data to post, first call [Get create/update bill credit note model](https://docs.codat.io/accounting-api#/operations/get-create-update-billCreditNotes-model).\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=billCreditNotes) for integrations that support creating bill credit notes.',
        operationId: 'create-bill-credit-note',
      },
    },
  )
  .put(
    '/companies/:companyId/connections/:connectionId/push/billCreditNotes/:billCreditNoteId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.updateBillCreditNoteParams,
      query: CompaniesModel.updateBillCreditNoteQuery,
      body: 'BillCreditNote',
      response: { 200: 'UpdateBillCreditNoteResponse' },
      detail: {
        tags: ['Bill credit notes'],
        summary: 'Update bill credit note',
        description:
          'Posts an updated billCreditNote to the accounting package for a given company.\n\nRequired data may vary by integration. To see what data to post, first call [Get create/update bill credit note model](https://docs.codat.io/accounting-api#/operations/get-create-update-billCreditNotes-model).\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=billCreditNotes) for integrations that support updating bill credit notes.',
        operationId: 'update-bill-credit-note',
      },
    },
  )
  .post(
    '/companies/:companyId/connections/:connectionId/push/billPayments',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.createBillPaymentParams,
      query: CompaniesModel.createBillPaymentQuery,
      body: 'BillPayment',
      response: { 200: 'CreateBillPaymentResponse' },
      detail: {
        tags: ['Bill payments'],
        summary: 'Create bill payments',
        description:
          'Posts a new bill payment to the accounting package for a given company.\n\nRequired data may vary by integration. To see what data to post, first call [Get create bill payment model](https://docs.codat.io/accounting-api#/operations/get-create-billPayments-model).\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=billPayments) for integrations that support creating bill payments.',
        operationId: 'create-bill-payment',
      },
    },
  )
  .delete(
    '/companies/:companyId/connections/:connectionId/push/billPayments/:billPaymentId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.deleteBillPaymentParams,
      response: { 200: 'PushOperationSummary' },
      detail: {
        tags: ['Bill payments'],
        summary: 'Delete bill payment',
        description:
          "Deletes a bill payment from the accounting package for a given company.\n\n> **Supported Integrations**\n> \n> This functionality is currently only supported for our Oracle NetSuite integration. Check out our [public roadmap](https://portal.productboard.com/codat/7-public-product-roadmap/tabs/46-accounting-api) to see what we're building next, and to submit ideas for new features.",
        operationId: 'delete-billPayment',
      },
    },
  )
  .post(
    '/companies/:companyId/connections/:connectionId/push/bills',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.createBillParams,
      query: CompaniesModel.createBillQuery,
      body: 'Bill',
      response: { 200: 'CreateBillResponse' },
      detail: {
        tags: ['Bills'],
        summary: 'Create bill',
        description:
          'Posts a new bill to the accounting package for a given company.\n\nRequired data may vary by integration. To see what data to post, first call [Get create/update bill model](https://docs.codat.io/accounting-api#/operations/get-create-update-bills-model).\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=bills) for integrations that support creating a bill.',
        operationId: 'create-bill',
      },
    },
  )
  .put(
    '/companies/:companyId/connections/:connectionId/push/bills/:billId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.updateBillParams,
      query: CompaniesModel.updateBillQuery,
      body: 'Bill',
      response: { 200: 'UpdateBillResponse' },
      detail: {
        tags: ['Bills'],
        summary: 'Update bill',
        description:
          'Posts an updated bill to the accounting package for a given company.\n\nRequired data may vary by integration. To see what data to post, first call [Get create/update bill model](https://docs.codat.io/accounting-api#/operations/get-create-update-bills-model).\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=bills) for integrations that support updating a bill.',
        operationId: 'update-bill',
      },
    },
  )
  .delete(
    '/companies/:companyId/connections/:connectionId/push/bills/:billId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.deleteBillParams,
      response: { 200: 'PushOperationSummary' },
      detail: {
        tags: ['Bills'],
        summary: 'Delete bill',
        description:
          "Deletes a bill from the accounting package for a given company.\n\n> **Supported Integrations**\n> \n> This functionality is currently only supported for our Oracle NetSuite and QuickBooks Online integrations. Check out our [public roadmap](https://portal.productboard.com/codat/7-public-product-roadmap/tabs/46-accounting-api) to see what we're building next, and to submit ideas for new features.",
        operationId: 'delete-bill',
      },
    },
  )
  .post(
    '/companies/:companyId/connections/:connectionId/push/bills/:billId/attachments',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.uploadBillAttachmentsParams,
      body: CompaniesModel.uploadBillAttachmentsBody,
      response: { 200: t.Void() },
      detail: {
        tags: ['Bills'],
        summary: 'Upload bill attachments',
        description: 'Upload bill attachments',
        operationId: 'upload-bill-attachments',
      },
    },
  )
  .post(
    '/companies/:companyId/connections/:connectionId/push/creditNotes',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.createCreditNoteParams,
      query: CompaniesModel.createCreditNoteQuery,
      body: 'CreditNote',
      response: { 200: 'CreateCreditNoteResponse' },
      detail: {
        tags: ['Credit notes'],
        summary: 'Create credit note',
        description:
          'Push credit note\n\n\nRequired data may vary by integration. To see what data to post, first call [Get create/update credit note model](https://docs.codat.io/accounting-api#/operations/get-create-update-creditNotes-model).\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=creditNotes) for integrations that support creating a credit note.',
        operationId: 'create-credit-note',
      },
    },
  )
  .put(
    '/companies/:companyId/connections/:connectionId/push/creditNotes/:creditNoteId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.updateCreditNoteParams,
      query: CompaniesModel.updateCreditNoteQuery,
      body: 'CreditNote',
      response: { 200: 'UpdateCreditNoteResponse' },
      detail: {
        tags: ['Credit notes'],
        summary: 'Update creditNote',
        description:
          'Posts an updated credit note to the accounting package for a given company.\n\nRequired data may vary by integration. To see what data to post, first call [Get create/update credit note model](https://docs.codat.io/accounting-api#/operations/get-create-update-creditNotes-model).\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=creditNotes) for integrations that support updating a credit note.',
        operationId: 'update-credit-note',
      },
    },
  )
  .post(
    '/companies/:companyId/connections/:connectionId/push/customers',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.createCustomerParams,
      query: CompaniesModel.createCustomerQuery,
      body: 'Customer',
      response: { 200: 'CreateCustomerResponse' },
      detail: {
        tags: ['Customers'],
        summary: 'Create customer',
        description:
          'Posts an individual customer for a given company.\n\nRequired data may vary by integration. To see what data to post, first call [Get create/update customer model](https://docs.codat.io/accounting-api#/operations/get-create-update-customers-model).\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=customers) for integrations that support creating customers.',
        operationId: 'create-customer',
      },
    },
  )
  .put(
    '/companies/:companyId/connections/:connectionId/push/customers/:customerId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.updateCustomerParams,
      query: CompaniesModel.updateCustomerQuery,
      body: 'Customer',
      response: { 200: 'UpdateCustomerResponse' },
      detail: {
        tags: ['Customers'],
        summary: 'Update customer',
        description:
          'Posts an updated customer for a given company.\n\nRequired data may vary by integration. To see what data to post, first call [Get create/update customer model](https://docs.codat.io/accounting-api#/operations/get-create-update-customers-model).\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=customers) for integrations that support updating customers.',
        operationId: 'update-customer',
      },
    },
  )
  .post(
    '/companies/:companyId/connections/:connectionId/push/directCosts',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.createDirectCostParams,
      query: CompaniesModel.createDirectCostQuery,
      body: 'DirectCost',
      response: { 200: 'CreateDirectCostResponse' },
      detail: {
        tags: ['Direct costs'],
        summary: 'Create direct cost',
        description:
          'Posts a new direct cost to the accounting package for a given company.\n\nRequired data may vary by integration. To see what data to post, first call [Get create direct cost model](https://docs.codat.io/accounting-api#/operations/get-create-directCosts-model).\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=directCosts) for integrations that support creating direct costs.',
        operationId: 'create-direct-cost',
      },
    },
  )
  .post(
    '/companies/:companyId/connections/:connectionId/push/directCosts/:directCostId/attachment',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.uploadDirectCostAttachmentParams,
      body: CompaniesModel.uploadDirectCostAttachmentBody,
      response: { 200: t.Void() },
      detail: {
        tags: ['Direct costs'],
        summary: 'Upload direct cost attachment',
        description: 'Posts a new direct cost attachment for a given company.',
        operationId: 'upload-direct-cost-attachment',
      },
    },
  )
  .post(
    '/companies/:companyId/connections/:connectionId/push/directIncomes',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.createDirectIncomeParams,
      query: CompaniesModel.createDirectIncomeQuery,
      body: 'DirectIncome',
      response: { 200: 'CreateDirectIncomeResponse' },
      detail: {
        tags: ['Direct incomes'],
        summary: 'Create direct income',
        description:
          'Posts a new direct income to the accounting package for a given company.\n\nRequired data may vary by integration. To see what data to post, first call [Get create direct income model](https://docs.codat.io/accounting-api#/operations/get-create-directIncomes-model).\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=directIncomes) for integrations that support creating direct incomes.',
        operationId: 'create-direct-income',
      },
    },
  )
  .post(
    '/companies/:companyId/connections/:connectionId/push/directIncomes/:directIncomeId/attachment',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.uploadDirectIncomeAttachmentParams,
      body: CompaniesModel.uploadDirectIncomeAttachmentBody,
      response: { 200: t.Void() },
      detail: {
        tags: ['Direct incomes'],
        summary: 'Create direct income attachment',
        description: 'Posts a new direct income attachment for a given company.',
        operationId: 'upload-direct-income-attachment',
      },
    },
  )
  .post(
    '/companies/:companyId/connections/:connectionId/push/invoices',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.createInvoiceParams,
      query: CompaniesModel.createInvoiceQuery,
      body: 'Invoice',
      response: { 200: 'CreateInvoiceResponse' },
      detail: {
        tags: ['Invoices'],
        summary: 'Create invoice',
        description:
          'Posts a new invoice to the accounting package for a given company.\n\nRequired data may vary by integration. To see what data to post, first call [Get create/update invoice model](https://docs.codat.io/accounting-api#/operations/get-create-update-invoices-model).\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=invoices) for integrations that support creating invoices.',
        operationId: 'create-invoice',
      },
    },
  )
  .put(
    '/companies/:companyId/connections/:connectionId/push/invoices/:invoiceId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.updateInvoiceParams,
      query: CompaniesModel.updateInvoiceQuery,
      body: 'Invoice',
      response: { 200: 'UpdateInvoiceResponse' },
      detail: {
        tags: ['Invoices'],
        summary: 'Update invoice',
        description:
          'Posts an updated invoice to the accounting package for a given company.\n\nRequired data may vary by integration. To see what data to post, first call [Get create/update invoice model](https://docs.codat.io/accounting-api#/operations/get-create-update-invoices-model).\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=invoices) for integrations that support updating invoices.',
        operationId: 'update-invoice',
      },
    },
  )
  .delete(
    '/companies/:companyId/connections/:connectionId/push/invoices/:invoiceId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.deleteInvoiceParams,
      response: { 200: 'PushOperationSummary' },
      detail: {
        tags: ['Invoices'],
        summary: 'Delete invoice',
        description:
          "Deletes an invoice from the accounting package for a given company.\n\n> **Supported Integrations**\n> \n> This functionality is currently only supported for our QuickBooks Online integration. Check out our [public roadmap](https://portal.productboard.com/codat/7-public-product-roadmap/tabs/46-accounting-api) to see what we're building next, and to submit ideas for new features.",
        operationId: 'delete-invoice',
      },
    },
  )
  .post(
    '/companies/:companyId/connections/:connectionId/push/invoices/:invoiceId/attachment',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.uploadInvoiceAttachmentParams,
      body: CompaniesModel.uploadInvoiceAttachmentBody,
      response: { 200: t.Void() },
      detail: {
        tags: ['Invoices'],
        summary: 'Push invoice attachment',
        description: 'Push invoice attachment',
        operationId: 'upload-invoice-attachment',
      },
    },
  )
  .post(
    '/companies/:companyId/connections/:connectionId/push/items',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.createItemParams,
      query: CompaniesModel.createItemQuery,
      body: 'Item',
      response: { 200: 'CreateItemResponse' },
      detail: {
        tags: ['Items'],
        summary: 'Create item',
        description:
          'Posts a new item to the accounting package for a given company.\n\nRequired data may vary by integration. To see what data to post, first call [Get create item model](https://docs.codat.io/accounting-api#/operations/get-create-items-model).\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=items) for integrations that support creating items.',
        operationId: 'create-item',
      },
    },
  )
  .post(
    '/companies/:companyId/connections/:connectionId/push/journalEntries',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.createJournalEntryParams,
      query: CompaniesModel.createJournalEntryQuery,
      body: 'JournalEntry',
      response: { 200: 'CreateJournalEntryResponse' },
      detail: {
        tags: ['Journal entries'],
        summary: 'Create journal entry',
        description:
          'Posts a new journalEntry to the accounting package for a given company.\n\nRequired data may vary by integration. To see what data to post, first call [Get create journal entry model](https://docs.codat.io/accounting-api#/operations/get-create-journalEntries-model).\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=journalEntries) for integrations that support creating journal entries.',
        operationId: 'create-journal-entry',
      },
    },
  )
  .delete(
    '/companies/:companyId/connections/:connectionId/push/journalEntries/:journalEntryId',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.deleteJournalEntryParams,
      response: { 200: 'PushOperationSummary' },
      detail: {
        tags: ['Journal entries'],
        summary: 'Delete journal entry',
        description:
          "Deletes a journal entry from the accounting package for a given company.\n\n> **Supported Integrations**\n> \n> This functionality is currently only supported for our QuickBooks Online integration. Check out our [public roadmap](https://portal.productboard.com/codat/7-public-product-roadmap/tabs/46-accounting-api) to see what we're building next, and to submit ideas for new features.",
        operationId: 'delete-journal-entry',
      },
    },
  )
  .post(
    '/companies/:companyId/connections/:connectionId/push/journals',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.pushJournalParams,
      query: CompaniesModel.pushJournalQuery,
      body: 'Journal',
      response: { 200: CompaniesModel.pushJournalResponse200 },
      detail: {
        tags: ['Journals'],
        summary: 'Create journal',
        description:
          'Posts a new journal to the accounting package for a given company.\n\nRequired data may vary by integration. To see what data to post, first call [Get create journal model](https://docs.codat.io/accounting-api#/operations/get-create-journals-model).\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=journals) for integrations that support creating journals.',
        operationId: 'push-journal',
      },
    },
  )
  .post(
    '/companies/:companyId/connections/:connectionId/push/payments',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.createPaymentParams,
      query: CompaniesModel.createPaymentQuery,
      body: 'Payment',
      response: { 200: 'CreatePaymentResponse' },
      detail: {
        tags: ['Payments'],
        summary: 'Create payment',
        description:
          'Posts a new payment to the accounting package for a given company.\n\nRequired data may vary by integration. To see what data to post, first call [Get create payment model](https://docs.codat.io/accounting-api#/operations/get-create-payments-model).\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=payments) for integrations that support creating payments.',
        operationId: 'create-payment',
      },
    },
  )
  .post(
    '/companies/:companyId/connections/:connectionId/push/purchaseOrders',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.createPurchaseOrderParams,
      query: CompaniesModel.createPurchaseOrderQuery,
      body: 'PurchaseOrder',
      response: { 200: 'CreatePurchaseOrderResponse' },
      detail: {
        tags: ['Purchase orders'],
        summary: 'Create purchase order',
        description:
          'Posts a new purchase order to the accounting package for a given company.\n\nRequired data may vary by integration. To see what data to post, first call [Get create/update purchase order model](https://docs.codat.io/accounting-api#/operations/get-create-update-purchaseOrders-model).\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=purchaseOrders) for integrations that support creating purchase orders.',
        operationId: 'create-purchase-order',
      },
    },
  )
  .put(
    '/companies/:companyId/connections/:connectionId/push/purchaseOrders/:purchaseOrderId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.updatePurchaseOrderParams,
      query: CompaniesModel.updatePurchaseOrderQuery,
      body: 'PurchaseOrder',
      response: { 200: 'UpdatePurchaseOrderResponse' },
      detail: {
        tags: ['Purchase orders'],
        summary: 'Update purchase order',
        description:
          'Posts an updated purchase order to the accounting package for a given company.\n\nRequired data may vary by integration. To see what data to post, first call []().\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=purchaseOrders) for integrations that support updating purchase orders.',
        operationId: 'update-purchase-order',
      },
    },
  )
  .post(
    '/companies/:companyId/connections/:connectionId/push/suppliers',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.createSupplierParams,
      query: CompaniesModel.createSupplierQuery,
      body: 'Supplier',
      response: { 200: 'CreateSupplierResponse' },
      detail: {
        tags: ['Suppliers'],
        summary: 'Create suppliers',
        description:
          'Push suppliers\n\nRequired data may vary by integration. To see what data to post, first call [Get create/update supplier model](https://docs.codat.io/accounting-api#/operations/get-create-update-suppliers-model).\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=suppliers) for integrations that support creating suppliers.',
        operationId: 'create-supplier',
      },
    },
  )
  .put(
    '/companies/:companyId/connections/:connectionId/push/suppliers/:supplierId',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.putSupplierParams,
      query: CompaniesModel.putSupplierQuery,
      body: 'Supplier',
      response: { 200: CompaniesModel.putSupplierResponse200 },
      detail: {
        tags: ['Suppliers'],
        summary: 'Update supplier',
        description:
          'Push supplier\n\nRequired data may vary by integration. To see what data to post, first call [Get create/update supplier model](https://docs.codat.io/accounting-api#/operations/get-create-update-suppliers-model).\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=suppliers) for integrations that support updating suppliers.',
        operationId: 'put-supplier',
      },
    },
  )
  .post(
    '/companies/:companyId/connections/:connectionId/push/transfers',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.createTransferParams,
      body: 'Transfer',
      response: { 200: 'CreateTransferResponse' },
      detail: {
        tags: ['Transfers'],
        summary: 'Create transfer',
        description:
          'Posts a new transfer to the accounting package for a given company.\n\nRequired data may vary by integration. To see what data to post, first call [Get create transfer model](https://docs.codat.io/accounting-api#/operations/get-create-transfers-model).\n\n> **Supported Integrations**\n> \n> Check out our [Knowledge UI](https://knowledge.codat.io/supported-features/accounting?view=tab-by-data-type&dataType=transfers) for integrations that support creating transfers.',
        operationId: 'create-transfer',
      },
    },
  )
  .get('/companies/:companyId/data/accounts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.listAccountsParams,
    query: CompaniesModel.listAccountsQuery,
    response: { 200: 'Accounts' },
    detail: {
      tags: ['Accounts'],
      summary: 'List accounts',
      description: 'Gets the latest accounts for a company',
      operationId: 'list-accounts',
    },
  })
  .get('/companies/:companyId/data/accounts/:accountId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getAccountParams,
    response: { 200: 'Account' },
    detail: {
      tags: ['Accounts'],
      summary: 'Get account',
      description: 'Gets a single account corresponding to the given ID.',
      operationId: 'get-account',
    },
  })
  .get('/companies/:companyId/data/bankAccounts/:accountId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getAllBankAccountParams,
    query: CompaniesModel.getAllBankAccountQuery,
    response: { 200: 'BankStatementAccount' },
    detail: {
      tags: ['Bank accounts'],
      summary: 'Get bank account',
      description: 'Gets the bank account for given account ID.',
      operationId: 'get-all-bank-account',
    },
  })
  .get(
    '/companies/:companyId/data/bankAccounts/:accountId/transactions',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: CompaniesModel.listBankTransactionsParams,
      query: CompaniesModel.listBankTransactionsQuery,
      response: { 200: 'BankAccountTransactions' },
      detail: {
        tags: ['Bank account transactions'],
        summary: 'List all bank transactions',
        description:
          "Gets the latest bank transactions for given account ID and company. Doesn't require connection ID.",
        operationId: 'list-bank-transactions',
      },
    },
  )
  .get('/companies/:companyId/data/billCreditNotes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.listBillCreditNotesParams,
    query: CompaniesModel.listBillCreditNotesQuery,
    response: { 200: 'BillCreditNotes' },
    detail: {
      tags: ['Bill credit notes'],
      summary: 'List bill credit notes',
      description: 'Gets a list of all bill credit notes for a company, with pagination',
      operationId: 'list-bill-credit-notes',
    },
  })
  .get('/companies/:companyId/data/billCreditNotes/:billCreditNoteId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getBillCreditNoteParams,
    response: { 200: 'BillCreditNote' },
    detail: {
      tags: ['Bill credit notes'],
      summary: 'Get bill credit note',
      description: 'Gets a single billCreditNote corresponding to the given ID.',
      operationId: 'get-bill-credit-note',
    },
  })
  .get('/companies/:companyId/data/billPayments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.listBillPaymentsParams,
    query: CompaniesModel.listBillPaymentsQuery,
    response: { 200: 'BillPayments' },
    detail: {
      tags: ['Bill payments'],
      summary: 'List bill payments',
      description: 'Gets the latest billPayments for a company, with pagination',
      operationId: 'list-bill-payments',
    },
  })
  .get('/companies/:companyId/data/billPayments/:billPaymentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getBillPaymentsParams,
    response: { 200: 'BillPayment' },
    detail: {
      tags: ['Bill payments'],
      summary: 'Get bill payment',
      description: 'Get a bill payment',
      operationId: 'get-bill-payments',
    },
  })
  .get('/companies/:companyId/data/bills', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.listBillsParams,
    query: CompaniesModel.listBillsQuery,
    response: { 200: 'Bills' },
    detail: {
      tags: ['Bills'],
      summary: 'List bills',
      description: 'Gets the latest bills for a company, with pagination',
      operationId: 'list-bills',
    },
  })
  .get('/companies/:companyId/data/bills/:billId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getBillParams,
    response: { 200: 'Bill' },
    detail: {
      tags: ['Bills'],
      summary: 'Get bill',
      description: 'Get bill',
      operationId: 'get-bill',
    },
  })
  .get('/companies/:companyId/data/creditNotes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.listCreditNotesParams,
    query: CompaniesModel.listCreditNotesQuery,
    response: { 200: 'CreditNotes' },
    detail: {
      tags: ['Credit notes'],
      summary: 'List credit notes',
      description: 'Gets a list of all credit notes for a company, with pagination',
      operationId: 'list-credit-notes',
    },
  })
  .get('/companies/:companyId/data/creditNotes/:creditNoteId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCreditNoteParams,
    response: { 200: 'CreditNote' },
    detail: {
      tags: ['Credit notes'],
      summary: 'Get credit note',
      description: 'Gets a single creditNote corresponding to the given ID.',
      operationId: 'get-credit-note',
    },
  })
  .get('/companies/:companyId/data/customers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCustomersParams,
    query: CompaniesModel.getCustomersQuery,
    response: { 200: 'Customers' },
    detail: {
      tags: ['Customers'],
      summary: 'List customers',
      description: 'Gets the latest customers for a company, with pagination',
      operationId: 'get-customers',
    },
  })
  .get('/companies/:companyId/data/customers/:customerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCustomerParams,
    response: { 200: 'Customer' },
    detail: {
      tags: ['Customers'],
      summary: 'Get customer',
      description: 'Gets a single customer corresponding to the given ID.',
      operationId: 'get-customer',
    },
  })
  .get('/companies/:companyId/data/financials/balanceSheet', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getBalanceSheetParams,
    query: CompaniesModel.getBalanceSheetQuery,
    response: { 200: 'BalanceSheet' },
    detail: {
      tags: ['Financials'],
      summary: 'Get balance sheet',
      description: 'Gets the latest balance sheet for a company.',
      operationId: 'get-balance-sheet',
    },
  })
  .get('/companies/:companyId/data/financials/cashFlowStatement', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCashFlowStatementParams,
    query: CompaniesModel.getCashFlowStatementQuery,
    response: { 200: 'CashFlowStatement' },
    detail: {
      tags: ['Financials'],
      summary: 'Get cash flow statement',
      description: 'Gets the latest cash flow statement for a company.',
      operationId: 'get-cash-flow-statement',
    },
  })
  .get('/companies/:companyId/data/financials/profitAndLoss', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getProfitAndLossParams,
    query: CompaniesModel.getProfitAndLossQuery,
    response: { 200: 'ProfitAndLossReport' },
    detail: {
      tags: ['Financials'],
      summary: 'Get profit and loss',
      description: 'Gets the latest profit and loss for a company.',
      operationId: 'get-profit-and-loss',
    },
  })
  .get('/companies/:companyId/data/info', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getCompanyInfoParams,
    response: { 200: 'CompanyDataset' },
    detail: {
      tags: ['Company info'],
      summary: 'Get company info',
      description: 'Gets the latest basic info for a company.',
      operationId: 'get-company-info',
    },
  })
  .post('/companies/:companyId/data/info', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.postSyncInfoParams,
    response: { 200: 'Dataset' },
    detail: {
      tags: ['Company info'],
      summary: 'Refresh company info',
      description: 'Initiates the process of synchronising basic info for a company',
      operationId: 'post-sync-info',
    },
  })
  .get('/companies/:companyId/data/invoices', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.listInvoicesParams,
    query: CompaniesModel.listInvoicesQuery,
    response: { 200: 'Invoices' },
    detail: {
      tags: ['Invoices'],
      summary: 'List invoices',
      description: 'Gets the latest invoices for a company, with pagination',
      operationId: 'list-invoices',
    },
  })
  .get('/companies/:companyId/data/invoices/:invoiceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getInvoiceParams,
    response: { 200: 'Invoice' },
    detail: {
      tags: ['Invoices'],
      summary: 'Get invoice',
      description: 'Get invoice',
      operationId: 'get-invoice',
    },
  })
  .get('/companies/:companyId/data/invoices/:invoiceId/pdf', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.DownloadInvoicePdfParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Invoices'],
      summary: 'Get invoice as PDF',
      description: 'Get invoice as PDF',
      operationId: 'Download-invoice-pdf',
    },
  })
  .get('/companies/:companyId/data/items', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.listItemsParams,
    query: CompaniesModel.listItemsQuery,
    response: { 200: 'Items' },
    detail: {
      tags: ['Items'],
      summary: 'List items',
      description: 'Gets the items for a given company.',
      operationId: 'list-items',
    },
  })
  .get('/companies/:companyId/data/items/:itemId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getItemParams,
    response: { 200: 'Item' },
    detail: {
      tags: ['Items'],
      summary: 'Get item',
      description: 'Gets the specified item for a given company.',
      operationId: 'get-item',
    },
  })
  .get('/companies/:companyId/data/journalEntries', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.listJournalEntriesParams,
    query: CompaniesModel.listJournalEntriesQuery,
    response: { 200: 'JournalEntries' },
    detail: {
      tags: ['Journal entries'],
      summary: 'List journal entries',
      description: 'Gets the latest journal entries for a company, with pagination',
      operationId: 'list-journal-entries',
    },
  })
  .get('/companies/:companyId/data/journalEntries/:journalEntryId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getJournalEntryParams,
    response: { 200: 'JournalEntry' },
    detail: {
      tags: ['Journal entries'],
      summary: 'Get journal entry',
      description: 'Gets a single JournalEntry corresponding to the given ID.',
      operationId: 'get-journal-entry',
    },
  })
  .get('/companies/:companyId/data/journals', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.listJournalsParams,
    query: CompaniesModel.listJournalsQuery,
    response: { 200: 'Journals' },
    detail: {
      tags: ['Journals'],
      summary: 'List journals',
      description: 'Gets the latest journals for a company, with pagination',
      operationId: 'list-journals',
    },
  })
  .get('/companies/:companyId/data/journals/:journalId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getJournalParams,
    response: { 200: 'Journal' },
    detail: {
      tags: ['Journals'],
      summary: 'Get journal',
      description: 'Gets a single journal corresponding to the given ID.',
      operationId: 'get-journal',
    },
  })
  .get('/companies/:companyId/data/paymentMethods', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.listPaymentMethodsParams,
    query: CompaniesModel.listPaymentMethodsQuery,
    response: { 200: 'PaymentMethods' },
    detail: {
      tags: ['Payment methods'],
      summary: 'List all payment methods',
      description: 'Gets the payment methods for a given company.',
      operationId: 'list-payment-methods',
    },
  })
  .get('/companies/:companyId/data/paymentMethods/:paymentMethodId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getPaymentMethodParams,
    response: { 200: 'PaymentMethod' },
    detail: {
      tags: ['Payment methods'],
      summary: 'Get payment method',
      description: 'Gets the specified payment method for a given company.',
      operationId: 'get-payment-method',
    },
  })
  .get('/companies/:companyId/data/payments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.listPaymentsParams,
    query: CompaniesModel.listPaymentsQuery,
    response: { 200: 'Payments' },
    detail: {
      tags: ['Payments'],
      summary: 'List payments',
      description: 'Gets the latest payments for a company, with pagination',
      operationId: 'list-payments',
    },
  })
  .get('/companies/:companyId/data/payments/:paymentId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getPaymentParams,
    response: { 200: 'Payment' },
    detail: {
      tags: ['Payments'],
      summary: 'Get payment',
      description: 'Get payment',
      operationId: 'get-payment',
    },
  })
  .get('/companies/:companyId/data/purchaseOrders', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.listPurchaseOrdersParams,
    query: CompaniesModel.listPurchaseOrdersQuery,
    response: { 200: 'PurchaseOrders' },
    detail: {
      tags: ['Purchase orders'],
      summary: 'List purchase orders',
      description: 'Get purchase orders',
      operationId: 'list-purchase-orders',
    },
  })
  .get('/companies/:companyId/data/purchaseOrders/:purchaseOrderId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getPurchaseOrderParams,
    response: { 200: 'PurchaseOrder' },
    detail: {
      tags: ['Purchase orders'],
      summary: 'Get purchase order',
      description: 'Get purchase order',
      operationId: 'get-purchase-order',
    },
  })
  .get('/companies/:companyId/data/salesOrders', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.listSalesOrdersParams,
    query: CompaniesModel.listSalesOrdersQuery,
    response: { 200: 'SalesOrders' },
    detail: {
      tags: ['Sales orders'],
      summary: 'List sales orders',
      description: 'Get sales orders',
      operationId: 'list-sales-orders',
    },
  })
  .get('/companies/:companyId/data/salesOrders/:salesOrderId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getSalesOrderParams,
    response: { 200: 'SalesOrder' },
    detail: {
      tags: ['Sales orders'],
      summary: 'Get sales order',
      description: 'Get sales order',
      operationId: 'get-sales-order',
    },
  })
  .get('/companies/:companyId/data/suppliers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.listSuppliersParams,
    query: CompaniesModel.listSuppliersQuery,
    response: { 200: 'Suppliers' },
    detail: {
      tags: ['Suppliers'],
      summary: 'List suppliers',
      description: 'Gets the latest suppliers for a company, with pagination',
      operationId: 'list-suppliers',
    },
  })
  .get('/companies/:companyId/data/suppliers/:supplierId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getSupplierParams,
    response: { 200: 'Supplier' },
    detail: {
      tags: ['Suppliers'],
      summary: 'Get supplier',
      description: 'Gets a single supplier corresponding to the given ID.',
      operationId: 'get-supplier',
    },
  })
  .get('/companies/:companyId/data/taxRates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.listTaxRatesParams,
    query: CompaniesModel.listTaxRatesQuery,
    response: { 200: 'TaxRates' },
    detail: {
      tags: ['Tax rates'],
      summary: 'List all tax rates',
      description: 'Gets the latest tax rates for a given company.',
      operationId: 'list-tax-rates',
    },
  })
  .get('/companies/:companyId/data/taxRates/:taxRateId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getTaxRateParams,
    response: { 200: 'TaxRate' },
    detail: {
      tags: ['Tax rates'],
      summary: 'Get tax rate',
      description: 'Gets the specified tax rate for a given company.',
      operationId: 'get-tax-rate',
    },
  })
  .get('/companies/:companyId/data/trackingCategories', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.listTrackingCategoriesParams,
    query: CompaniesModel.listTrackingCategoriesQuery,
    response: { 200: 'TrackingCategories' },
    detail: {
      tags: ['Tracking categories'],
      summary: 'List tracking categories',
      description: 'Gets the latest tracking categories for a given company.',
      operationId: 'list-tracking-categories',
    },
  })
  .get('/companies/:companyId/data/trackingCategories/:trackingCategoryId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getTrackingCategoryParams,
    response: { 200: 'TrackingCategoryTree' },
    detail: {
      tags: ['Tracking categories'],
      summary: 'Get tracking categories',
      description: 'Gets the specified tracking categories for a given company.',
      operationId: 'get-tracking-category',
    },
  })
  .get('/companies/:companyId/reports/agedCreditor', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getAgedCreditorsReportParams,
    query: CompaniesModel.getAgedCreditorsReportQuery,
    response: { 200: 'AgedCreditorReport' },
    detail: {
      tags: ['Reports'],
      summary: 'Aged creditors report',
      description:
        'Returns aged creditors report for company that shows the total balance owed by a business to its suppliers over time.',
      operationId: 'get-aged-creditors-report',
    },
  })
  .get('/companies/:companyId/reports/agedCreditor/available', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.isAgedCreditorsReportAvailableParams,
    response: { 200: CompaniesModel.isAgedCreditorsReportAvailableResponse200 },
    detail: {
      tags: ['Reports'],
      summary: 'Aged creditors report available',
      description: 'Indicates whether the aged creditor report is available for the company.',
      operationId: 'is-aged-creditors-report-available',
    },
  })
  .get('/companies/:companyId/reports/agedDebtor', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.getAgedDebtorsReportParams,
    query: CompaniesModel.getAgedDebtorsReportQuery,
    response: { 200: 'AgedDebtorReport' },
    detail: {
      tags: ['Reports'],
      summary: 'Aged debtors report',
      description:
        'Returns aged debtors report for company that shows the total outstanding balance due from customers to the business over time.',
      operationId: 'get-aged-debtors-report',
    },
  })
  .get('/companies/:companyId/reports/agedDebtor/available', ({ params }) => { throw new Error('Not implemented') }, {
    params: CompaniesModel.isAgedDebtorReportAvailableParams,
    response: { 200: CompaniesModel.isAgedDebtorReportAvailableResponse200 },
    detail: {
      tags: ['Reports'],
      summary: 'Aged debtors report available',
      description: 'Indicates whether the aged debtor report is available for the company.',
      operationId: 'is-aged-debtor-report-available',
    },
  })
