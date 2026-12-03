import { Hono } from 'hono'
import {
  getV1AccountsHandler,
  getV1AnalysisCategoriesHandler,
  getV1BankAccountsHandler,
  postV1BankAccountsHandler,
  putV1BankAccountsBatchHandler,
  getV1BankAccountsIdHandler,
  putV1BankAccountsIdHandler,
  deleteV1BankAccountsIdHandler,
  getV1BookTranTypesHandler,
  getV1CashPaymentsHandler,
  postV1CashPaymentsHandler,
  putV1CashPaymentsBatchHandler,
  getV1CashPaymentsIdHandler,
  putV1CashPaymentsIdHandler,
  deleteV1CashPaymentsIdHandler,
  getV1CashReceiptsHandler,
  postV1CashReceiptsHandler,
  putV1CashReceiptsBatchHandler,
  getV1CashReceiptsIdHandler,
  putV1CashReceiptsIdHandler,
  deleteV1CashReceiptsIdHandler,
  getV1CategoryTypesHandler,
  getV1CompanySettingsHandler,
  getV1CompanySetupConfigHandler,
  getV1CompanySetupConfigGetCompanyOptionsHandler,
  getV1CompanySetupConfigGetFinancialYearHandler,
  getV1CustomersHandler,
  postV1CustomersHandler,
  putV1CustomersBatchHandler,
  getV1CustomersIdHandler,
  putV1CustomersIdHandler,
  deleteV1CustomersIdHandler,
  getV1CustomersItemIdAccountTransHandler,
  getV1CustomersItemIdOpeningBalanceHandler,
  getV1CustomersItemIdOpeningBalanceListHandler,
  getV1CustomersItemIdQuotesHandler,
  postV1EmailSendEmailStatementHandler,
  postV1EmailSendQuoteHandler,
  postV1EmailSendSalesInvoiceHandler,
  getV1OwnerTypeGroupsHandler,
  getV1OwnerTypesHandler,
  getV1PaymentsHandler,
  postV1PaymentsHandler,
  putV1PaymentsBatchHandler,
  getV1PaymentsIdHandler,
  putV1PaymentsIdHandler,
  deleteV1PaymentsIdHandler,
  getV1ProductTypesHandler,
  getV1ProductsHandler,
  postV1ProductsHandler,
  putV1ProductsBatchHandler,
  getV1ProductsIdHandler,
  putV1ProductsIdHandler,
  deleteV1ProductsIdHandler,
  getV1PurchasesHandler,
  postV1PurchasesHandler,
  putV1PurchasesBatchHandler,
  getV1PurchasesIdHandler,
  putV1PurchasesIdHandler,
  deleteV1PurchasesIdHandler,
  getV1QuotesHandler,
  postV1QuotesHandler,
  putV1QuotesBatchHandler,
  putV1QuotesCloseIdHandler,
  postV1QuotesCreateQuoteWithGeneratingReferenceHandler,
  postV1QuotesGenerateSaleInvoiceHandler,
  putV1QuotesReopenIdHandler,
  getV1QuotesIdHandler,
  putV1QuotesIdHandler,
  deleteV1QuotesIdHandler,
  getV1SalesHandler,
  getV1SalesCreditNotesHandler,
  postV1SalesCreditNotesHandler,
  putV1SalesCreditNotesBatchHandler,
  getV1SalesCreditNotesIdHandler,
  putV1SalesCreditNotesIdHandler,
  deleteV1SalesCreditNotesIdHandler,
  getV1SalesEntriesHandler,
  postV1SalesEntriesHandler,
  putV1SalesEntriesBatchHandler,
  getV1SalesEntriesIdHandler,
  putV1SalesEntriesIdHandler,
  deleteV1SalesEntriesIdHandler,
  getV1SalesInvoicesHandler,
  postV1SalesInvoicesHandler,
  putV1SalesInvoicesBatchHandler,
  postV1SalesInvoicesCreateSaleInvoiceWithGeneratingReferenceHandler,
  getV1SalesInvoicesIdHandler,
  putV1SalesInvoicesIdHandler,
  deleteV1SalesInvoicesIdHandler,
  getV1SalesRepsHandler,
  postV1SalesRepsHandler,
  putV1SalesRepsBatchHandler,
  getV1SalesRepsIdHandler,
  putV1SalesRepsIdHandler,
  deleteV1SalesRepsIdHandler,
  getV1SuppliersHandler,
  postV1SuppliersHandler,
  putV1SuppliersBatchHandler,
  getV1SuppliersIdHandler,
  putV1SuppliersIdHandler,
  deleteV1SuppliersIdHandler,
  getV1SuppliersItemIdAccountTransHandler,
  getV1SuppliersItemIdOpeningBalanceHandler,
  getV1SuppliersItemIdOpeningBalanceListHandler,
  getV1UserDefinedFieldsHandler,
  getV1VatAnalysisTypesHandler,
  getV1VatCategoriesHandler,
  postV1VatCategoriesVatRatesHandler,
  getV1VatRatesHandler,
  getV1VatTypesHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/accounts',
    getV1AccountsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/analysisCategories',
    getV1AnalysisCategoriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/bankAccounts',
    getV1BankAccountsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/bankAccounts',
    postV1BankAccountsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/bankAccounts/batch',
    putV1BankAccountsBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/bankAccounts/:id',
    getV1BankAccountsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/bankAccounts/:id',
    putV1BankAccountsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/bankAccounts/:id',
    deleteV1BankAccountsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/bookTranTypes',
    getV1BookTranTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/cashPayments',
    getV1CashPaymentsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/cashPayments',
    postV1CashPaymentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/cashPayments/batch',
    putV1CashPaymentsBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/cashPayments/:id',
    getV1CashPaymentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/cashPayments/:id',
    putV1CashPaymentsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/cashPayments/:id',
    deleteV1CashPaymentsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/cashReceipts',
    getV1CashReceiptsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/cashReceipts',
    postV1CashReceiptsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/cashReceipts/batch',
    putV1CashReceiptsBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/cashReceipts/:id',
    getV1CashReceiptsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/cashReceipts/:id',
    putV1CashReceiptsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/cashReceipts/:id',
    deleteV1CashReceiptsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/categoryTypes',
    getV1CategoryTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/companySettings',
    getV1CompanySettingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/companySetupConfig',
    getV1CompanySetupConfigHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/companySetupConfig/getCompanyOptions',
    getV1CompanySetupConfigGetCompanyOptionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/companySetupConfig/getFinancialYear',
    getV1CompanySetupConfigGetFinancialYearHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/customers',
    getV1CustomersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/customers',
    postV1CustomersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/customers/batch',
    putV1CustomersBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/customers/:id',
    getV1CustomersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/customers/:id',
    putV1CustomersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/customers/:id',
    deleteV1CustomersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/customers/:itemId/accountTrans',
    getV1CustomersItemIdAccountTransHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/customers/:itemId/openingBalance',
    getV1CustomersItemIdOpeningBalanceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/customers/:itemId/openingBalanceList',
    getV1CustomersItemIdOpeningBalanceListHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/customers/:itemId/quotes',
    getV1CustomersItemIdQuotesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/email/sendEmailStatement',
    postV1EmailSendEmailStatementHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/email/sendQuote',
    postV1EmailSendQuoteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/email/sendSalesInvoice',
    postV1EmailSendSalesInvoiceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/ownerTypeGroups',
    getV1OwnerTypeGroupsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/ownerTypes',
    getV1OwnerTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/payments',
    getV1PaymentsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/payments',
    postV1PaymentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/payments/batch',
    putV1PaymentsBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/payments/:id',
    getV1PaymentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/payments/:id',
    putV1PaymentsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/payments/:id',
    deleteV1PaymentsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/productTypes',
    getV1ProductTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/products',
    getV1ProductsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/products',
    postV1ProductsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/products/batch',
    putV1ProductsBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/products/:id',
    getV1ProductsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/products/:id',
    putV1ProductsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/products/:id',
    deleteV1ProductsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/purchases',
    getV1PurchasesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/purchases',
    postV1PurchasesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/purchases/batch',
    putV1PurchasesBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/purchases/:id',
    getV1PurchasesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/purchases/:id',
    putV1PurchasesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/purchases/:id',
    deleteV1PurchasesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/quotes',
    getV1QuotesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/quotes',
    postV1QuotesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/quotes/batch',
    putV1QuotesBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/quotes/close/:id',
    putV1QuotesCloseIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/quotes/createQuoteWithGeneratingReference',
    postV1QuotesCreateQuoteWithGeneratingReferenceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/quotes/generateSaleInvoice',
    postV1QuotesGenerateSaleInvoiceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/quotes/reopen/:id',
    putV1QuotesReopenIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/quotes/:id',
    getV1QuotesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/quotes/:id',
    putV1QuotesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/quotes/:id',
    deleteV1QuotesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/sales',
    getV1SalesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/salesCreditNotes',
    getV1SalesCreditNotesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/salesCreditNotes',
    postV1SalesCreditNotesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/salesCreditNotes/batch',
    putV1SalesCreditNotesBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/salesCreditNotes/:id',
    getV1SalesCreditNotesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/salesCreditNotes/:id',
    putV1SalesCreditNotesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/salesCreditNotes/:id',
    deleteV1SalesCreditNotesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/salesEntries',
    getV1SalesEntriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/salesEntries',
    postV1SalesEntriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/salesEntries/batch',
    putV1SalesEntriesBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/salesEntries/:id',
    getV1SalesEntriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/salesEntries/:id',
    putV1SalesEntriesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/salesEntries/:id',
    deleteV1SalesEntriesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/salesInvoices',
    getV1SalesInvoicesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/salesInvoices',
    postV1SalesInvoicesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/salesInvoices/batch',
    putV1SalesInvoicesBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/salesInvoices/createSaleInvoiceWithGeneratingReference',
    postV1SalesInvoicesCreateSaleInvoiceWithGeneratingReferenceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/salesInvoices/:id',
    getV1SalesInvoicesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/salesInvoices/:id',
    putV1SalesInvoicesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/salesInvoices/:id',
    deleteV1SalesInvoicesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/salesReps',
    getV1SalesRepsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/salesReps',
    postV1SalesRepsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/salesReps/batch',
    putV1SalesRepsBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/salesReps/:id',
    getV1SalesRepsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/salesReps/:id',
    putV1SalesRepsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/salesReps/:id',
    deleteV1SalesRepsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/suppliers',
    getV1SuppliersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/suppliers',
    postV1SuppliersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/suppliers/batch',
    putV1SuppliersBatchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/suppliers/:id',
    getV1SuppliersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/suppliers/:id',
    putV1SuppliersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/suppliers/:id',
    deleteV1SuppliersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/suppliers/:itemId/accountTrans',
    getV1SuppliersItemIdAccountTransHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/suppliers/:itemId/openingBalance',
    getV1SuppliersItemIdOpeningBalanceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/suppliers/:itemId/openingBalanceList',
    getV1SuppliersItemIdOpeningBalanceListHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/userDefinedFields',
    getV1UserDefinedFieldsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/vatAnalysisTypes',
    getV1VatAnalysisTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/vatCategories',
    getV1VatCategoriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/vatCategories/vatRates',
    postV1VatCategoriesVatRatesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/vatRates',
    getV1VatRatesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/vatTypes',
    getV1VatTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
