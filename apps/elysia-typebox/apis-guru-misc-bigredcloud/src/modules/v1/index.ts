import { Elysia } from 'elysia'
import {
  AcEntryDtoSchema,
  AccountDtoSchema,
  AccountTranDtoSchema,
  AcudfValueDtoSchema,
  AnalysisCategoryDtoSchema,
  BankAccountDtoSchema,
  BankAccountQueryDtoSchema,
  BatchItemBankAccountDtoSchema,
  BatchItemCashPaymentDtoSchema,
  BatchItemCashReceiptDtoSchema,
  BatchItemCustomerDtoSchema,
  BatchItemPaymentDtoSchema,
  BatchItemProductDtoSchema,
  BatchItemPurchaseDtoSchema,
  BatchItemQuoteDtoSchema,
  BatchItemSaleRepsDtoSchema,
  BatchItemSalesEntryDtoSchema,
  BatchItemSalesInvoiceCreditNoteDtoSchema,
  BatchItemSupplierDtoSchema,
  BookTranTypeDtoSchema,
  CashPaymentDtoSchema,
  CashPaymentQueryDtoSchema,
  CashReceiptDtoSchema,
  CashReceiptQueryDtoSchema,
  CategoryTypeDtoSchema,
  CompanyFinancialYearViewModelSchema,
  CompanyGeneralDetaisViewModelSchema,
  CompanyOptionDtoSchema,
  CompanyOptionViewModelSchema,
  CompanyReferenceSettingViewModelSchema,
  CompanySettingDtoSchema,
  CompanySetupConfigViewModelSchema,
  CustomerDtoSchema,
  CustomerQueryDtoSchema,
  EFTBankDtoSchema,
  EmailQuoteDtoSchema,
  EmailStatementDtoSchema,
  FinancialYearDtoSchema,
  OwnerOpeningBalanceDtoSchema,
  OwnerOpeningBalanceInPeriodsDtoSchema,
  OwnerOpeningBalanceVatEntryDtoSchema,
  OwnerTypeDtoSchema,
  OwnerTypeGroupDtoSchema,
  PageResultAccountDtoSchema,
  PageResultAnalysisCategoryDtoSchema,
  PageResultBankAccountQueryDtoSchema,
  PageResultBookTranTypeDtoSchema,
  PageResultCashPaymentQueryDtoSchema,
  PageResultCashReceiptQueryDtoSchema,
  PageResultCategoryTypeDtoSchema,
  PageResultCompanySettingDtoSchema,
  PageResultCustomerQueryDtoSchema,
  PageResultOwnerTypeDtoSchema,
  PageResultOwnerTypeGroupDtoSchema,
  PageResultPaymentQueryDtoSchema,
  PageResultProductDtoSchema,
  PageResultPurchaseQueryDtoSchema,
  PageResultQuoteDtoSchema,
  PageResultSaleRepsDtoSchema,
  PageResultSalesCreditNoteQueryDtoSchema,
  PageResultSalesEntryQueryDtoSchema,
  PageResultSalesInvoiceQueryDtoSchema,
  PageResultSalesQueryDtoSchema,
  PageResultSupplierQueryDtoSchema,
  PageResultUserDefinedFieldDtoSchema,
  PageResultVatAnalysisTypeDtoSchema,
  PageResultVatCategoryDtoSchema,
  PageResultVatRateDtoSchema,
  PageResultVatTypeDtoSchema,
  PaymentDtoSchema,
  PaymentQueryDtoSchema,
  ProductDtoSchema,
  ProductTranDtoSchema,
  ProductTranQueryDtoSchema,
  PurchaseDtoSchema,
  PurchaseQueryDtoSchema,
  QuoteAcEntriesDtoSchema,
  QuoteDtoSchema,
  QuoteGeneratingInvoiceDtoSchema,
  QuoteProductTransDtoSchema,
  SaleRepsDtoSchema,
  SalesCreditNoteQueryDtoSchema,
  SalesEntryDtoSchema,
  SalesEntryQueryDtoSchema,
  SalesInvoiceCreditNoteDtoSchema,
  SalesInvoiceEmailInfoDtoSchema,
  SalesInvoiceQueryDtoSchema,
  SalesQueryDtoSchema,
  SupplierDtoSchema,
  SupplierQueryDtoSchema,
  UserDefinedFieldDtoSchema,
  VatAnalysisTypeDtoSchema,
  VatCategoryDtoSchema,
  VatEntryDtoSchema,
  VatRateDtoSchema,
  VatRatesByVatCategoryDtoSchema,
  VatTypeDtoSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AcEntryDto: AcEntryDtoSchema,
    AccountDto: AccountDtoSchema,
    AccountTranDto: AccountTranDtoSchema,
    AcudfValueDto: AcudfValueDtoSchema,
    AnalysisCategoryDto: AnalysisCategoryDtoSchema,
    BankAccountDto: BankAccountDtoSchema,
    BankAccountQueryDto: BankAccountQueryDtoSchema,
    BatchItemBankAccountDto: BatchItemBankAccountDtoSchema,
    BatchItemCashPaymentDto: BatchItemCashPaymentDtoSchema,
    BatchItemCashReceiptDto: BatchItemCashReceiptDtoSchema,
    BatchItemCustomerDto: BatchItemCustomerDtoSchema,
    BatchItemPaymentDto: BatchItemPaymentDtoSchema,
    BatchItemProductDto: BatchItemProductDtoSchema,
    BatchItemPurchaseDto: BatchItemPurchaseDtoSchema,
    BatchItemQuoteDto: BatchItemQuoteDtoSchema,
    BatchItemSaleRepsDto: BatchItemSaleRepsDtoSchema,
    BatchItemSalesEntryDto: BatchItemSalesEntryDtoSchema,
    BatchItemSalesInvoiceCreditNoteDto: BatchItemSalesInvoiceCreditNoteDtoSchema,
    BatchItemSupplierDto: BatchItemSupplierDtoSchema,
    BookTranTypeDto: BookTranTypeDtoSchema,
    CashPaymentDto: CashPaymentDtoSchema,
    CashPaymentQueryDto: CashPaymentQueryDtoSchema,
    CashReceiptDto: CashReceiptDtoSchema,
    CashReceiptQueryDto: CashReceiptQueryDtoSchema,
    CategoryTypeDto: CategoryTypeDtoSchema,
    CompanyFinancialYearViewModel: CompanyFinancialYearViewModelSchema,
    CompanyGeneralDetaisViewModel: CompanyGeneralDetaisViewModelSchema,
    CompanyOptionDto: CompanyOptionDtoSchema,
    CompanyOptionViewModel: CompanyOptionViewModelSchema,
    CompanyReferenceSettingViewModel: CompanyReferenceSettingViewModelSchema,
    CompanySettingDto: CompanySettingDtoSchema,
    CompanySetupConfigViewModel: CompanySetupConfigViewModelSchema,
    CustomerDto: CustomerDtoSchema,
    CustomerQueryDto: CustomerQueryDtoSchema,
    EFTBankDto: EFTBankDtoSchema,
    EmailQuoteDto: EmailQuoteDtoSchema,
    EmailStatementDto: EmailStatementDtoSchema,
    FinancialYearDto: FinancialYearDtoSchema,
    OwnerOpeningBalanceDto: OwnerOpeningBalanceDtoSchema,
    OwnerOpeningBalanceInPeriodsDto: OwnerOpeningBalanceInPeriodsDtoSchema,
    OwnerOpeningBalanceVatEntryDto: OwnerOpeningBalanceVatEntryDtoSchema,
    OwnerTypeDto: OwnerTypeDtoSchema,
    OwnerTypeGroupDto: OwnerTypeGroupDtoSchema,
    PageResultAccountDto: PageResultAccountDtoSchema,
    PageResultAnalysisCategoryDto: PageResultAnalysisCategoryDtoSchema,
    PageResultBankAccountQueryDto: PageResultBankAccountQueryDtoSchema,
    PageResultBookTranTypeDto: PageResultBookTranTypeDtoSchema,
    PageResultCashPaymentQueryDto: PageResultCashPaymentQueryDtoSchema,
    PageResultCashReceiptQueryDto: PageResultCashReceiptQueryDtoSchema,
    PageResultCategoryTypeDto: PageResultCategoryTypeDtoSchema,
    PageResultCompanySettingDto: PageResultCompanySettingDtoSchema,
    PageResultCustomerQueryDto: PageResultCustomerQueryDtoSchema,
    PageResultOwnerTypeDto: PageResultOwnerTypeDtoSchema,
    PageResultOwnerTypeGroupDto: PageResultOwnerTypeGroupDtoSchema,
    PageResultPaymentQueryDto: PageResultPaymentQueryDtoSchema,
    PageResultProductDto: PageResultProductDtoSchema,
    PageResultPurchaseQueryDto: PageResultPurchaseQueryDtoSchema,
    PageResultQuoteDto: PageResultQuoteDtoSchema,
    PageResultSaleRepsDto: PageResultSaleRepsDtoSchema,
    PageResultSalesCreditNoteQueryDto: PageResultSalesCreditNoteQueryDtoSchema,
    PageResultSalesEntryQueryDto: PageResultSalesEntryQueryDtoSchema,
    PageResultSalesInvoiceQueryDto: PageResultSalesInvoiceQueryDtoSchema,
    PageResultSalesQueryDto: PageResultSalesQueryDtoSchema,
    PageResultSupplierQueryDto: PageResultSupplierQueryDtoSchema,
    PageResultUserDefinedFieldDto: PageResultUserDefinedFieldDtoSchema,
    PageResultVatAnalysisTypeDto: PageResultVatAnalysisTypeDtoSchema,
    PageResultVatCategoryDto: PageResultVatCategoryDtoSchema,
    PageResultVatRateDto: PageResultVatRateDtoSchema,
    PageResultVatTypeDto: PageResultVatTypeDtoSchema,
    PaymentDto: PaymentDtoSchema,
    PaymentQueryDto: PaymentQueryDtoSchema,
    ProductDto: ProductDtoSchema,
    ProductTranDto: ProductTranDtoSchema,
    ProductTranQueryDto: ProductTranQueryDtoSchema,
    PurchaseDto: PurchaseDtoSchema,
    PurchaseQueryDto: PurchaseQueryDtoSchema,
    QuoteAcEntriesDto: QuoteAcEntriesDtoSchema,
    QuoteDto: QuoteDtoSchema,
    QuoteGeneratingInvoiceDto: QuoteGeneratingInvoiceDtoSchema,
    QuoteProductTransDto: QuoteProductTransDtoSchema,
    SaleRepsDto: SaleRepsDtoSchema,
    SalesCreditNoteQueryDto: SalesCreditNoteQueryDtoSchema,
    SalesEntryDto: SalesEntryDtoSchema,
    SalesEntryQueryDto: SalesEntryQueryDtoSchema,
    SalesInvoiceCreditNoteDto: SalesInvoiceCreditNoteDtoSchema,
    SalesInvoiceEmailInfoDto: SalesInvoiceEmailInfoDtoSchema,
    SalesInvoiceQueryDto: SalesInvoiceQueryDtoSchema,
    SalesQueryDto: SalesQueryDtoSchema,
    SupplierDto: SupplierDtoSchema,
    SupplierQueryDto: SupplierQueryDtoSchema,
    UserDefinedFieldDto: UserDefinedFieldDtoSchema,
    VatAnalysisTypeDto: VatAnalysisTypeDtoSchema,
    VatCategoryDto: VatCategoryDtoSchema,
    VatEntryDto: VatEntryDtoSchema,
    VatRateDto: VatRateDtoSchema,
    VatRatesByVatCategoryDto: VatRatesByVatCategoryDtoSchema,
    VatTypeDto: VatTypeDtoSchema,
  })
  .get('/v1/accounts', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PageResultAccountDto' },
    detail: {
      tags: ['Accounts'],
      summary:
        'Returns a list of company\'s Accounts. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" and "code" fields.',
      operationId: 'Accounts_Get',
    },
  })
  .get('/v1/analysisCategories', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PageResultAnalysisCategoryDto' },
    detail: {
      tags: ['AnalysisCategories'],
      summary:
        'Returns a list of company\'s Analysis Categories. Supports OData querying protocol.\r\nFiltering is allowed by "categoryTypeId" field.\r\nOrdering is allowed by "id" and "orderIndex" fields.',
      operationId: 'AnalysisCategories_Get',
    },
  })
  .get('/v1/bankAccounts', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PageResultBankAccountQueryDto' },
    detail: {
      tags: ['BankAccounts'],
      summary:
        'Returns a list of company\'s Bank Account. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" and "acCode" fields.',
      operationId: 'BankAccounts_Get',
    },
  })
  .post('/v1/bankAccounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BankAccountDto',
    response: { 200: V1Model.BankAccounts_PostResponse200 },
    detail: {
      tags: ['BankAccounts'],
      summary: 'Creates a new Bank Account.',
      operationId: 'BankAccounts_Post',
    },
  })
  .put('/v1/bankAccounts/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.BankAccounts_ProcessBatchBody,
    response: { 200: V1Model.BankAccounts_ProcessBatchResponse200 },
    detail: {
      tags: ['BankAccounts'],
      summary: 'Processes a batch of Bank Accounts.',
      operationId: 'BankAccounts_ProcessBatch',
    },
  })
  .get('/v1/bankAccounts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1BankAccountsByIdParams,
    response: { 200: 'BankAccountDto' },
    detail: {
      tags: ['BankAccounts'],
      summary: 'Returns information about a single Bank Account.',
      operationId: 'getV1BankAccountsById',
    },
  })
  .put('/v1/bankAccounts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.BankAccounts_PutParams,
    body: 'BankAccountDto',
    response: { 200: V1Model.BankAccounts_PutResponse200 },
    detail: {
      tags: ['BankAccounts'],
      summary: 'Updates an existing Bank Account.',
      operationId: 'BankAccounts_Put',
    },
  })
  .delete('/v1/bankAccounts/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.BankAccounts_DeleteParams,
    query: V1Model.BankAccounts_DeleteQuery,
    response: { 200: V1Model.BankAccounts_DeleteResponse200 },
    detail: {
      tags: ['BankAccounts'],
      summary: 'Removes an existing Bank Account.',
      operationId: 'BankAccounts_Delete',
    },
  })
  .get('/v1/bookTranTypes', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PageResultBookTranTypeDto' },
    detail: {
      tags: ['BookTranTypes'],
      summary:
        'Returns a list of global Book Transactions\' Types. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" field.',
      operationId: 'BookTranTypes_Get',
    },
  })
  .get('/v1/cashPayments', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PageResultCashPaymentQueryDto' },
    detail: {
      tags: ['CashPayments'],
      summary:
        'Returns a list of company\'s Cash Payments. Supports OData querying protocol.\r\nFiltering is allowed by "entryDate" field.\r\nOrdering is allowed by "id" field.',
      operationId: 'CashPayments_Get',
    },
  })
  .post('/v1/cashPayments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CashPaymentDto',
    response: { 200: V1Model.CashPayments_PostResponse200 },
    detail: {
      tags: ['CashPayments'],
      summary: 'Creates a new Cash Payment.',
      operationId: 'CashPayments_Post',
    },
  })
  .put('/v1/cashPayments/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.CashPayments_ProcessBatchBody,
    response: { 200: V1Model.CashPayments_ProcessBatchResponse200 },
    detail: {
      tags: ['CashPayments'],
      summary: 'Processes a batch of Cash Payments.',
      operationId: 'CashPayments_ProcessBatch',
    },
  })
  .get('/v1/cashPayments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1CashPaymentsByIdParams,
    response: { 200: 'CashPaymentDto' },
    detail: {
      tags: ['CashPayments'],
      summary: 'Returns information about a single Cash Payment.',
      operationId: 'getV1CashPaymentsById',
    },
  })
  .put('/v1/cashPayments/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.CashPayments_PutParams,
    body: 'CashPaymentDto',
    response: { 200: V1Model.CashPayments_PutResponse200 },
    detail: {
      tags: ['CashPayments'],
      summary: 'Updates an existing Cash Payment.',
      operationId: 'CashPayments_Put',
    },
  })
  .delete('/v1/cashPayments/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.CashPayments_DeleteParams,
    query: V1Model.CashPayments_DeleteQuery,
    response: { 200: V1Model.CashPayments_DeleteResponse200 },
    detail: {
      tags: ['CashPayments'],
      summary: 'Removes an existing Cash Payment.',
      operationId: 'CashPayments_Delete',
    },
  })
  .get('/v1/cashReceipts', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PageResultCashReceiptQueryDto' },
    detail: {
      tags: ['CashReceipts'],
      summary:
        'Returns a list of company\'s Cash Receipts. Supports OData querying protocol.\r\nFiltering is allowed by "entryDate" field.\r\nOrdering is allowed by "id" field.',
      operationId: 'CashReceipts_Get',
    },
  })
  .post('/v1/cashReceipts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CashReceiptDto',
    response: { 200: V1Model.CashReceipts_PostResponse200 },
    detail: {
      tags: ['CashReceipts'],
      summary: 'Creates a new Cash Receipt.',
      operationId: 'CashReceipts_Post',
    },
  })
  .put('/v1/cashReceipts/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.CashReceipts_ProcessBatchBody,
    response: { 200: V1Model.CashReceipts_ProcessBatchResponse200 },
    detail: {
      tags: ['CashReceipts'],
      summary: 'Processes a batch of Cash Receipts.',
      operationId: 'CashReceipts_ProcessBatch',
    },
  })
  .get('/v1/cashReceipts/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1CashReceiptsByIdParams,
    response: { 200: 'CashReceiptDto' },
    detail: {
      tags: ['CashReceipts'],
      summary: 'Returns information about a single Cash Receipt.',
      operationId: 'getV1CashReceiptsById',
    },
  })
  .put('/v1/cashReceipts/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.CashReceipts_PutParams,
    body: 'CashReceiptDto',
    response: { 200: V1Model.CashReceipts_PutResponse200 },
    detail: {
      tags: ['CashReceipts'],
      summary: 'Updates an existing Cash Receipt.',
      operationId: 'CashReceipts_Put',
    },
  })
  .delete('/v1/cashReceipts/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.CashReceipts_DeleteParams,
    query: V1Model.CashReceipts_DeleteQuery,
    response: { 200: V1Model.CashReceipts_DeleteResponse200 },
    detail: {
      tags: ['CashReceipts'],
      summary: 'Removes an existing Cash Receipt.',
      operationId: 'CashReceipts_Delete',
    },
  })
  .get('/v1/categoryTypes', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PageResultCategoryTypeDto' },
    detail: {
      tags: ['CategoryTypes'],
      summary:
        'Returns a list of company\'s Category Types. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" field.',
      operationId: 'CategoryTypes_Get',
    },
  })
  .get('/v1/companySettings', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PageResultCompanySettingDto' },
    detail: {
      tags: ['CompanySettings'],
      summary:
        'Returns a list of company settings. Supports OData querying protocol.\r\nFiltering is forbidden.',
      operationId: 'CompanySettings_Get',
    },
  })
  .get('/v1/companySetupConfig', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CompanySetupConfigViewModel' },
    detail: {
      tags: ['CompanySetupConfig'],
      summary: 'Returns the company configuration settings.',
      operationId: 'CompanySetupConfig_Get',
    },
  })
  .get('/v1/companySetupConfig/getCompanyOptions', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CompanyOptionDto' },
    detail: {
      tags: ['CompanySetupConfig'],
      summary: 'Returns the company option setting.',
      operationId: 'CompanySetupConfig_GetCompanyOptions',
    },
  })
  .get('/v1/companySetupConfig/getFinancialYear', () => { throw new Error('Not implemented') }, {
    response: { 200: 'FinancialYearDto' },
    detail: {
      tags: ['CompanySetupConfig'],
      summary: 'Returns the financial year.',
      operationId: 'CompanySetupConfig_GetFinancialYear',
    },
  })
  .get('/v1/customers', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PageResultCustomerQueryDto' },
    detail: {
      tags: ['Customers'],
      summary:
        'Returns a list of company\'s Customers. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" and "code" fields.',
      operationId: 'Customers_Get',
    },
  })
  .post('/v1/customers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CustomerDto',
    response: { 200: V1Model.Customers_PostResponse200 },
    detail: {
      tags: ['Customers'],
      summary: 'Creates a new Customer.',
      operationId: 'Customers_Post',
    },
  })
  .put('/v1/customers/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.Customers_ProcessBatchBody,
    response: { 200: V1Model.Customers_ProcessBatchResponse200 },
    detail: {
      tags: ['Customers'],
      summary: 'Processes a batch of Customers.',
      operationId: 'Customers_ProcessBatch',
    },
  })
  .get('/v1/customers/:itemId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1CustomersByItemIdParams,
    query: V1Model.getV1CustomersByItemIdQuery,
    response: { 200: 'CustomerDto' },
    detail: {
      tags: ['Customers'],
      summary:
        "Returns information about a single Customer. You may specify that Customer's ledger balance should be calculated.",
      operationId: 'getV1CustomersByItemId',
    },
  })
  .put('/v1/customers/:itemId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.Customers_PutParams,
    body: 'CustomerDto',
    response: { 200: V1Model.Customers_PutResponse200 },
    detail: {
      tags: ['Customers'],
      summary: 'Updates an existing Customer.',
      operationId: 'Customers_Put',
    },
  })
  .delete('/v1/customers/:itemId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.Customers_DeleteParams,
    query: V1Model.Customers_DeleteQuery,
    response: { 200: V1Model.Customers_DeleteResponse200 },
    detail: {
      tags: ['Customers'],
      summary: 'Removes an existing Customer.',
      operationId: 'Customers_Delete',
    },
  })
  .get('/v1/customers/:itemId/accountTrans', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.Customers_GetAccountTransParams,
    response: { 200: V1Model.Customers_GetAccountTransResponse200 },
    detail: {
      tags: ['Customers'],
      summary: "Returns a list of Customer's account transactions.",
      operationId: 'Customers_GetAccountTrans',
    },
  })
  .get('/v1/customers/:itemId/openingBalance', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.Customers_GetOpeningBalanceParams,
    response: { 200: 'OwnerOpeningBalanceInPeriodsDto' },
    detail: {
      tags: ['Customers'],
      summary:
        "Returns a Customer's opening balances, calculated for the next periods: current month, one month old, two months old, three and more months old.",
      operationId: 'Customers_GetOpeningBalance',
    },
  })
  .get('/v1/customers/:itemId/openingBalanceList', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.Customers_GetOpeningBalanceListParams,
    response: { 200: V1Model.Customers_GetOpeningBalanceListResponse200 },
    detail: {
      tags: ['Customers'],
      summary: "Returns a list of Customer's opening balance transactions.",
      operationId: 'Customers_GetOpeningBalanceList',
    },
  })
  .get('/v1/customers/:itemId/quotes', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.Customers_GetQuotesParams,
    response: { 200: V1Model.Customers_GetQuotesResponse200 },
    detail: {
      tags: ['Customers'],
      summary: "Returns a list of Customer's quotes.",
      operationId: 'Customers_GetQuotes',
    },
  })
  .post('/v1/email/sendEmailStatement', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EmailStatementDto',
    response: { 200: V1Model.Email_SendEmailStatementResponse200 },
    detail: {
      tags: ['Email'],
      summary:
        'Sends a Statement email.\r\nIf "toAddress" is not empty then email will be sent to this address. Otherwise email will be sent to Statement Customer\'s address.',
      operationId: 'Email_SendEmailStatement',
    },
  })
  .post('/v1/email/sendQuote', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EmailQuoteDto',
    response: { 200: V1Model.Email_SendQuoteResponse200 },
    detail: {
      tags: ['Email'],
      summary:
        'Sends a Quote email.\r\nIf "toAddress" is not empty then email will be sent to this address. Otherwise email will be sent to Statement Customer\'s address.',
      operationId: 'Email_SendQuote',
    },
  })
  .post('/v1/email/sendSalesInvoice', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SalesInvoiceEmailInfoDto',
    response: { 200: V1Model.Email_SendSalesInvoiceResponse200 },
    detail: {
      tags: ['Email'],
      summary:
        'Sends a Sales Invoice email.\r\nIf "toAddress" is not empty then email will be sent to this address. Otherwise email will be sent to Sales Invoice Customer\'s address.',
      operationId: 'Email_SendSalesInvoice',
    },
  })
  .get('/v1/ownerTypeGroups', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PageResultOwnerTypeGroupDto' },
    detail: {
      tags: ['OwnerTypeGroups'],
      summary:
        'Returns a list of global Owner Type Groups. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" field.',
      operationId: 'OwnerTypeGroups_Get',
    },
  })
  .get('/v1/ownerTypes', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PageResultOwnerTypeDto' },
    detail: {
      tags: ['OwnerTypes'],
      summary:
        'Returns a list of global Owner Types. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" field.',
      operationId: 'OwnerTypes_Get',
    },
  })
  .get('/v1/payments', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PageResultPaymentQueryDto' },
    detail: {
      tags: ['Payments'],
      summary:
        'Returns a list of company\'s Payments. Supports OData querying protocol.\r\nFiltering is allowed by "entryDate" field.\r\nOrdering is allowed by "id" field.',
      operationId: 'Payments_Get',
    },
  })
  .post('/v1/payments', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PaymentDto',
    response: { 200: V1Model.Payments_PostResponse200 },
    detail: { tags: ['Payments'], summary: 'Creates a new Payment.', operationId: 'Payments_Post' },
  })
  .put('/v1/payments/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.Payments_ProcessBatchBody,
    response: { 200: V1Model.Payments_ProcessBatchResponse200 },
    detail: {
      tags: ['Payments'],
      summary: 'Processes a batch of Payments.',
      operationId: 'Payments_ProcessBatch',
    },
  })
  .get('/v1/payments/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1PaymentsByIdParams,
    response: { 200: 'PaymentDto' },
    detail: {
      tags: ['Payments'],
      summary: 'Returns information about a single Payments.',
      operationId: 'getV1PaymentsById',
    },
  })
  .put('/v1/payments/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.Payments_PutParams,
    body: 'PaymentDto',
    response: { 200: V1Model.Payments_PutResponse200 },
    detail: {
      tags: ['Payments'],
      summary: 'Updates an existing Payment.',
      operationId: 'Payments_Put',
    },
  })
  .delete('/v1/payments/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.Payments_DeleteParams,
    query: V1Model.Payments_DeleteQuery,
    response: { 200: V1Model.Payments_DeleteResponse200 },
    detail: {
      tags: ['Payments'],
      summary: 'Removes an existing Payment.',
      operationId: 'Payments_Delete',
    },
  })
  .get('/v1/productTypes', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PageResultOwnerTypeDto' },
    detail: {
      tags: ['ProductTypes'],
      summary:
        'Returns a list of global Product Types. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" field.',
      operationId: 'ProductTypes_Get',
    },
  })
  .get('/v1/products', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PageResultProductDto' },
    detail: {
      tags: ['Products'],
      summary:
        'Returns a list of company\'s Products. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" and "stockCode" fields.',
      operationId: 'Products_Get',
    },
  })
  .post('/v1/products', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ProductDto',
    response: { 200: V1Model.Products_PostResponse200 },
    detail: { tags: ['Products'], summary: 'Creates a new Product.', operationId: 'Products_Post' },
  })
  .put('/v1/products/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.Products_ProcessBatchBody,
    response: { 200: V1Model.Products_ProcessBatchResponse200 },
    detail: {
      tags: ['Products'],
      summary: 'Processes a batch of Products.',
      operationId: 'Products_ProcessBatch',
    },
  })
  .get('/v1/products/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1ProductsByIdParams,
    response: { 200: 'ProductDto' },
    detail: {
      tags: ['Products'],
      summary: 'Returns information about a single Product.',
      operationId: 'getV1ProductsById',
    },
  })
  .put('/v1/products/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.Products_PutParams,
    body: 'ProductDto',
    response: { 200: V1Model.Products_PutResponse200 },
    detail: {
      tags: ['Products'],
      summary: 'Updates an existing Product.',
      operationId: 'Products_Put',
    },
  })
  .delete('/v1/products/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.Products_DeleteParams,
    query: V1Model.Products_DeleteQuery,
    response: { 200: V1Model.Products_DeleteResponse200 },
    detail: {
      tags: ['Products'],
      summary: 'Removes an existing Product.',
      operationId: 'Products_Delete',
    },
  })
  .get('/v1/purchases', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PageResultPurchaseQueryDto' },
    detail: {
      tags: ['Purchases'],
      summary:
        'Returns a list of company\'s Purchases. Supports OData querying protocol.\r\nFiltering is allowed by "entryDate" field.\r\nOrdering is allowed by "id" field.',
      operationId: 'Purchases_Get',
    },
  })
  .post('/v1/purchases', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PurchaseDto',
    response: { 200: V1Model.Purchases_PostResponse200 },
    detail: {
      tags: ['Purchases'],
      summary: 'Creates a new Purchase.',
      operationId: 'Purchases_Post',
    },
  })
  .put('/v1/purchases/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.Purchases_ProcessBatchBody,
    response: { 200: V1Model.Purchases_ProcessBatchResponse200 },
    detail: {
      tags: ['Purchases'],
      summary: 'Processes a batch of Purchases.',
      operationId: 'Purchases_ProcessBatch',
    },
  })
  .get('/v1/purchases/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1PurchasesByIdParams,
    response: { 200: 'PurchaseDto' },
    detail: {
      tags: ['Purchases'],
      summary: 'Returns information about a single Purchases.',
      operationId: 'getV1PurchasesById',
    },
  })
  .put('/v1/purchases/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.Purchases_PutParams,
    body: 'PurchaseDto',
    response: { 200: V1Model.Purchases_PutResponse200 },
    detail: {
      tags: ['Purchases'],
      summary: 'Updates an existing Purchase.',
      operationId: 'Purchases_Put',
    },
  })
  .delete('/v1/purchases/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.Purchases_DeleteParams,
    query: V1Model.Purchases_DeleteQuery,
    response: { 200: V1Model.Purchases_DeleteResponse200 },
    detail: {
      tags: ['Purchases'],
      summary: 'Removes an existing Purchase.',
      operationId: 'Purchases_Delete',
    },
  })
  .get('/v1/quotes', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PageResultQuoteDto' },
    detail: {
      tags: ['Quote'],
      summary:
        'Returns a list of company\'s Quotes.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id".',
      operationId: 'Quote_Get',
    },
  })
  .post('/v1/quotes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'QuoteDto',
    response: { 200: V1Model.Quote_PostResponse200 },
    detail: { tags: ['Quote'], summary: 'Creates a new Quote.', operationId: 'Quote_Post' },
  })
  .put('/v1/quotes/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.Quote_ProcessBatchBody,
    response: { 200: V1Model.Quote_ProcessBatchResponse200 },
    detail: {
      tags: ['Quote'],
      summary: 'Processes a batch of Quote.',
      operationId: 'Quote_ProcessBatch',
    },
  })
  .put('/v1/quotes/close/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.Quote_CloseParams,
    response: { 200: V1Model.Quote_CloseResponse200 },
    detail: { tags: ['Quote'], summary: 'Close a Quote.', operationId: 'Quote_Close' },
  })
  .post('/v1/quotes/createQuoteWithGeneratingReference', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'QuoteDto',
    response: { 200: V1Model.Quote_Post_CreateQuoteWithGeneratingReferenceResponse200 },
    detail: {
      tags: ['Quote'],
      summary: 'Creates a new Quote with auto generating reference.',
      operationId: 'Quote_Post_CreateQuoteWithGeneratingReference',
    },
  })
  .post('/v1/quotes/generateSaleInvoice', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'QuoteGeneratingInvoiceDto',
    response: { 200: V1Model.Quote_Post_GenerateSaleInvoiceResponse200 },
    detail: {
      tags: ['Quote'],
      summary:
        'Generate a sale invoice from a Quote.\r\nWhen sale invoice is empty, new sale invoice will be generated from Quote.',
      operationId: 'Quote_Post_GenerateSaleInvoice',
    },
  })
  .put('/v1/quotes/reopen/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.Quote_ReopenParams,
    response: { 200: V1Model.Quote_ReopenResponse200 },
    detail: { tags: ['Quote'], summary: 'Reopen a Quote.', operationId: 'Quote_Reopen' },
  })
  .get('/v1/quotes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1QuotesByIdParams,
    response: { 200: 'QuoteDto' },
    detail: {
      tags: ['Quote'],
      summary: 'Returns information about a single Quote.',
      operationId: 'getV1QuotesById',
    },
  })
  .put('/v1/quotes/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.Quote_PutParams,
    body: 'QuoteDto',
    response: { 200: V1Model.Quote_PutResponse200 },
    detail: { tags: ['Quote'], summary: 'Updates an existing Quote.', operationId: 'Quote_Put' },
  })
  .delete('/v1/quotes/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.Quote_DeleteParams,
    query: V1Model.Quote_DeleteQuery,
    response: { 200: V1Model.Quote_DeleteResponse200 },
    detail: { tags: ['Quote'], summary: 'Removes an existing Quote.', operationId: 'Quote_Delete' },
  })
  .get('/v1/sales', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PageResultSalesQueryDto' },
    detail: {
      tags: ['Sales'],
      summary:
        'Returns a list of company\'s Sales Entries, Sales Invoices and Sales Credit Notes. Supports OData querying protocol.\r\nFiltering is allowed by "entryDate" field.\r\nOrdering is allowed by "id" field.',
      operationId: 'Sales_Get',
    },
  })
  .get('/v1/salesCreditNotes', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PageResultSalesCreditNoteQueryDto' },
    detail: {
      tags: ['SalesCreditNotes'],
      summary:
        'Returns a list of company\'s Sales Credit Notes. Supports OData querying protocol.\r\nFiltering is allowed by "entryDate" field.\r\nOrdering is allowed by "id" field.',
      operationId: 'SalesCreditNotes_Get',
    },
  })
  .post('/v1/salesCreditNotes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SalesInvoiceCreditNoteDto',
    response: { 200: V1Model.SalesCreditNotes_PostResponse200 },
    detail: {
      tags: ['SalesCreditNotes'],
      summary: 'Creates a new Sales Credit Note.',
      operationId: 'SalesCreditNotes_Post',
    },
  })
  .put('/v1/salesCreditNotes/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.SalesCreditNotes_ProcessBatchBody,
    response: { 200: V1Model.SalesCreditNotes_ProcessBatchResponse200 },
    detail: {
      tags: ['SalesCreditNotes'],
      summary: 'Processes a batch of Sales Credit Notes.',
      operationId: 'SalesCreditNotes_ProcessBatch',
    },
  })
  .get('/v1/salesCreditNotes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1SalesCreditNotesByIdParams,
    response: { 200: 'SalesInvoiceCreditNoteDto' },
    detail: {
      tags: ['SalesCreditNotes'],
      summary: 'Returns information about a single Sales Credit Note.',
      operationId: 'getV1SalesCreditNotesById',
    },
  })
  .put('/v1/salesCreditNotes/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.SalesCreditNotes_PutParams,
    body: 'SalesInvoiceCreditNoteDto',
    response: { 200: V1Model.SalesCreditNotes_PutResponse200 },
    detail: {
      tags: ['SalesCreditNotes'],
      summary: 'Updates an existing Sales Credit Note.',
      operationId: 'SalesCreditNotes_Put',
    },
  })
  .delete('/v1/salesCreditNotes/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.SalesCreditNotes_DeleteParams,
    query: V1Model.SalesCreditNotes_DeleteQuery,
    response: { 200: V1Model.SalesCreditNotes_DeleteResponse200 },
    detail: {
      tags: ['SalesCreditNotes'],
      summary: 'Removes an existing Sales Credit Note.',
      operationId: 'SalesCreditNotes_Delete',
    },
  })
  .get('/v1/salesEntries', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PageResultSalesEntryQueryDto' },
    detail: {
      tags: ['SalesEntries'],
      summary:
        'Returns a list of company\'s Sales Entries. Supports OData querying protocol.\r\nFiltering is allowed by "entryDate" field.\r\nOrdering is allowed by "id" field.',
      operationId: 'SalesEntries_Get',
    },
  })
  .post('/v1/salesEntries', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SalesEntryDto',
    response: { 200: V1Model.SalesEntries_PostResponse200 },
    detail: {
      tags: ['SalesEntries'],
      summary: 'Creates a new Sales Entry.',
      operationId: 'SalesEntries_Post',
    },
  })
  .put('/v1/salesEntries/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.SalesEntries_ProcessBatchBody,
    response: { 200: V1Model.SalesEntries_ProcessBatchResponse200 },
    detail: {
      tags: ['SalesEntries'],
      summary: 'Processes a batch of Sales Entries.',
      operationId: 'SalesEntries_ProcessBatch',
    },
  })
  .get('/v1/salesEntries/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1SalesEntriesByIdParams,
    response: { 200: 'SalesEntryDto' },
    detail: {
      tags: ['SalesEntries'],
      summary: 'Returns information about a single Sales Entry.',
      operationId: 'getV1SalesEntriesById',
    },
  })
  .put('/v1/salesEntries/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.SalesEntries_PutParams,
    body: 'SalesEntryDto',
    response: { 200: V1Model.SalesEntries_PutResponse200 },
    detail: {
      tags: ['SalesEntries'],
      summary: 'Updates an existing Sales Entry.',
      operationId: 'SalesEntries_Put',
    },
  })
  .delete('/v1/salesEntries/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.SalesEntries_DeleteParams,
    query: V1Model.SalesEntries_DeleteQuery,
    response: { 200: V1Model.SalesEntries_DeleteResponse200 },
    detail: {
      tags: ['SalesEntries'],
      summary: 'Removes an existing Sales Entry.',
      operationId: 'SalesEntries_Delete',
    },
  })
  .get('/v1/salesInvoices', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PageResultSalesInvoiceQueryDto' },
    detail: {
      tags: ['SalesInvoices'],
      summary:
        'Returns a list of company\'s Sales Invoices. Supports OData querying protocol.\r\nFiltering is allowed by "entryDate" field.\r\nOrdering is allowed by "id" field.',
      operationId: 'SalesInvoices_Get',
    },
  })
  .post('/v1/salesInvoices', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SalesInvoiceCreditNoteDto',
    response: { 200: V1Model.SalesInvoices_PostResponse200 },
    detail: {
      tags: ['SalesInvoices'],
      summary: 'Creates a new Sales Invoice.',
      operationId: 'SalesInvoices_Post',
    },
  })
  .put('/v1/salesInvoices/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.SalesInvoices_ProcessBatchBody,
    response: { 200: V1Model.SalesInvoices_ProcessBatchResponse200 },
    detail: {
      tags: ['SalesInvoices'],
      summary: 'Processes a batch of Sales Invoices.',
      operationId: 'SalesInvoices_ProcessBatch',
    },
  })
  .post('/v1/salesInvoices/createSaleInvoiceWithGeneratingReference', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SalesInvoiceCreditNoteDto',
    response: {
      200: V1Model.SalesInvoices_Post_CreateSaleInvoiceWithGeneratingReferenceResponse200,
    },
    detail: {
      tags: ['SalesInvoices'],
      summary: 'Creates a new Sale Invoice with auto generating reference.',
      operationId: 'SalesInvoices_Post_CreateSaleInvoiceWithGeneratingReference',
    },
  })
  .get('/v1/salesInvoices/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1SalesInvoicesByIdParams,
    response: { 200: 'SalesInvoiceCreditNoteDto' },
    detail: {
      tags: ['SalesInvoices'],
      summary: 'Returns information about a single Sales Invoice.',
      operationId: 'getV1SalesInvoicesById',
    },
  })
  .put('/v1/salesInvoices/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.SalesInvoices_PutParams,
    body: 'SalesInvoiceCreditNoteDto',
    response: { 200: V1Model.SalesInvoices_PutResponse200 },
    detail: {
      tags: ['SalesInvoices'],
      summary: 'Updates an existing Sales Invoice.',
      operationId: 'SalesInvoices_Put',
    },
  })
  .delete('/v1/salesInvoices/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.SalesInvoices_DeleteParams,
    query: V1Model.SalesInvoices_DeleteQuery,
    response: { 200: V1Model.SalesInvoices_DeleteResponse200 },
    detail: {
      tags: ['SalesInvoices'],
      summary: 'Removes an existing Sales Invoice.',
      operationId: 'SalesInvoices_Delete',
    },
  })
  .get('/v1/salesReps', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PageResultSaleRepsDto' },
    detail: {
      tags: ['SalesRep'],
      summary:
        'Returns a list of company\'s SaleRep.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id".',
      operationId: 'SalesRep_Get',
    },
  })
  .post('/v1/salesReps', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SaleRepsDto',
    response: { 200: V1Model.SalesRep_PostResponse200 },
    detail: { tags: ['SalesRep'], summary: 'Creates a new SaleRep.', operationId: 'SalesRep_Post' },
  })
  .put('/v1/salesReps/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.SalesRep_ProcessBatchBody,
    response: { 200: V1Model.SalesRep_ProcessBatchResponse200 },
    detail: {
      tags: ['SalesRep'],
      summary: 'Processes a batch of Sale Rep.',
      operationId: 'SalesRep_ProcessBatch',
    },
  })
  .get('/v1/salesReps/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1SalesRepsByIdParams,
    response: { 200: 'SaleRepsDto' },
    detail: {
      tags: ['SalesRep'],
      summary: 'Returns information about a single SaleRep.',
      operationId: 'getV1SalesRepsById',
    },
  })
  .put('/v1/salesReps/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.SalesRep_PutParams,
    body: 'SaleRepsDto',
    response: { 200: V1Model.SalesRep_PutResponse200 },
    detail: {
      tags: ['SalesRep'],
      summary: 'Updates an existing Sale Rep.',
      operationId: 'SalesRep_Put',
    },
  })
  .delete('/v1/salesReps/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.SalesRep_DeleteParams,
    query: V1Model.SalesRep_DeleteQuery,
    response: { 200: V1Model.SalesRep_DeleteResponse200 },
    detail: {
      tags: ['SalesRep'],
      summary: 'Removes an existing Sale Rep.',
      operationId: 'SalesRep_Delete',
    },
  })
  .get('/v1/suppliers', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PageResultSupplierQueryDto' },
    detail: {
      tags: ['Suppliers'],
      summary:
        'Returns a list of company\'s Suppliers. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" and "code" fields.',
      operationId: 'Suppliers_Get',
    },
  })
  .post('/v1/suppliers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SupplierDto',
    response: { 200: V1Model.Suppliers_PostResponse200 },
    detail: {
      tags: ['Suppliers'],
      summary: 'Creates a new Supplier.',
      operationId: 'Suppliers_Post',
    },
  })
  .put('/v1/suppliers/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.Suppliers_ProcessBatchBody,
    response: { 200: V1Model.Suppliers_ProcessBatchResponse200 },
    detail: {
      tags: ['Suppliers'],
      summary: 'Processes a batch of Suppliers.',
      operationId: 'Suppliers_ProcessBatch',
    },
  })
  .get('/v1/suppliers/:itemId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.getV1SuppliersByItemIdParams,
    query: V1Model.getV1SuppliersByItemIdQuery,
    response: { 200: 'SupplierDto' },
    detail: {
      tags: ['Suppliers'],
      summary:
        "Returns information about a single Supplier. You may specify that Supplier's ledger balance should be calculated.",
      operationId: 'getV1SuppliersByItemId',
    },
  })
  .put('/v1/suppliers/:itemId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.Suppliers_PutParams,
    body: 'SupplierDto',
    response: { 200: V1Model.Suppliers_PutResponse200 },
    detail: {
      tags: ['Suppliers'],
      summary: 'Updates an existing Supplier.',
      operationId: 'Suppliers_Put',
    },
  })
  .delete('/v1/suppliers/:itemId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.Suppliers_DeleteParams,
    query: V1Model.Suppliers_DeleteQuery,
    response: { 200: V1Model.Suppliers_DeleteResponse200 },
    detail: {
      tags: ['Suppliers'],
      summary: 'Removes an existing Supplier.',
      operationId: 'Suppliers_Delete',
    },
  })
  .get('/v1/suppliers/:itemId/accountTrans', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.Suppliers_GetAccountTransParams,
    response: { 200: V1Model.Suppliers_GetAccountTransResponse200 },
    detail: {
      tags: ['Suppliers'],
      summary: "Returns a list of Supplier's account transactions.",
      operationId: 'Suppliers_GetAccountTrans',
    },
  })
  .get('/v1/suppliers/:itemId/openingBalance', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.Suppliers_GetOpeningBalanceParams,
    response: { 200: 'OwnerOpeningBalanceInPeriodsDto' },
    detail: {
      tags: ['Suppliers'],
      summary:
        "Returns a Supplier's opening balances, calculated for the next periods: current month, one month old, two months old, three and more months old.",
      operationId: 'Suppliers_GetOpeningBalance',
    },
  })
  .get('/v1/suppliers/:itemId/openingBalanceList', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.Suppliers_GetOpeningBalanceListParams,
    response: { 200: V1Model.Suppliers_GetOpeningBalanceListResponse200 },
    detail: {
      tags: ['Suppliers'],
      summary: "Returns a list of Supplier's opening balance transactions.",
      operationId: 'Suppliers_GetOpeningBalanceList',
    },
  })
  .get('/v1/userDefinedFields', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PageResultUserDefinedFieldDto' },
    detail: {
      tags: ['UserDefinedFields'],
      summary:
        'Returns a list of company\'s User Defined Fields. Supports OData querying protocol.\r\nFiltering is allowed by "categoryTypeId" field.\r\nOrdering is allowed by "id" and "orderIndex" fields.',
      operationId: 'UserDefinedFields_Get',
    },
  })
  .get('/v1/vatAnalysisTypes', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PageResultVatAnalysisTypeDto' },
    detail: {
      tags: ['VatAnalysisTypes'],
      summary:
        'Returns a list of global Vat Analysis Types. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" field.',
      operationId: 'VatAnalysisTypes_Get',
    },
  })
  .get('/v1/vatCategories', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PageResultVatCategoryDto' },
    detail: {
      tags: ['VatCategories'],
      summary:
        'Returns a list of global Vat Categories. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" field.',
      operationId: 'VatCategories_Get',
    },
  })
  .post('/v1/vatCategories/vatRates', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.VatCategories_ProcessVatRatesBody,
    response: { 200: V1Model.VatCategories_ProcessVatRatesResponse200 },
    detail: {
      tags: ['VatCategories'],
      summary: 'Process Vat Rates',
      operationId: 'VatCategories_ProcessVatRates',
    },
  })
  .get('/v1/vatRates', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PageResultVatRateDto' },
    detail: {
      tags: ['VatRates'],
      summary:
        'Returns a list of company\'s Vat Rates. Supports OData querying protocol.\r\nFiltering is allowed by "vatCategoryId" field.\r\nOrdering is allowed by "id" and "orderIndex" fields.',
      operationId: 'VatRates_Get',
    },
  })
  .get('/v1/vatTypes', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PageResultVatTypeDto' },
    detail: {
      tags: ['VatTypes'],
      summary:
        'Returns a list of global Vat Types. Supports OData querying protocol.\r\nFiltering is forbidden.\r\nOrdering is allowed by "id" field.',
      operationId: 'VatTypes_Get',
    },
  })
