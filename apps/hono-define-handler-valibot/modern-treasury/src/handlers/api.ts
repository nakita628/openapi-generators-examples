import { Hono } from 'hono'
import {
  getApiAccountCollectionFlowsHandler,
  postApiAccountCollectionFlowsHandler,
  getApiAccountCollectionFlowsIdHandler,
  patchApiAccountCollectionFlowsIdHandler,
  getApiBulkRequestsHandler,
  postApiBulkRequestsHandler,
  getApiBulkRequestsIdHandler,
  getApiBulkResultsHandler,
  getApiBulkResultsIdHandler,
  getApiCasesHandler,
  getApiCasesIdHandler,
  getApiConnectionLegalEntitiesHandler,
  postApiConnectionLegalEntitiesHandler,
  getApiConnectionLegalEntitiesIdHandler,
  patchApiConnectionLegalEntitiesIdHandler,
  getApiConnectionsHandler,
  getApiCounterpartiesHandler,
  postApiCounterpartiesHandler,
  getApiCounterpartiesIdHandler,
  deleteApiCounterpartiesIdHandler,
  patchApiCounterpartiesIdHandler,
  postApiCounterpartiesIdCollectAccountHandler,
  getApiDocumentsHandler,
  postApiDocumentsHandler,
  getApiDocumentsIdHandler,
  getApiDocumentsIdDownloadHandler,
  getApiEmbeddableFlowsHandler,
  postApiEmbeddableFlowsHandler,
  getApiEmbeddableFlowsIdHandler,
  patchApiEmbeddableFlowsIdHandler,
  getApiEventsHandler,
  getApiEventsIdHandler,
  getApiExpectedPaymentsHandler,
  postApiExpectedPaymentsHandler,
  getApiExpectedPaymentsIdHandler,
  deleteApiExpectedPaymentsIdHandler,
  patchApiExpectedPaymentsIdHandler,
  getApiExternalAccountsHandler,
  postApiExternalAccountsHandler,
  getApiExternalAccountsIdHandler,
  deleteApiExternalAccountsIdHandler,
  patchApiExternalAccountsIdHandler,
  postApiExternalAccountsIdCompleteVerificationHandler,
  postApiExternalAccountsIdVerifyHandler,
  getApiForeignExchangeQuotesHandler,
  postApiForeignExchangeQuotesHandler,
  getApiForeignExchangeQuotesIdHandler,
  getApiHoldsHandler,
  postApiHoldsHandler,
  getApiHoldsIdHandler,
  patchApiHoldsIdHandler,
  postApiIdentificationsHandler,
  getApiIdentificationsIdHandler,
  patchApiIdentificationsIdHandler,
  getApiIncomingPaymentDetailsHandler,
  getApiIncomingPaymentDetailsIdHandler,
  patchApiIncomingPaymentDetailsIdHandler,
  getApiInternalAccountsHandler,
  postApiInternalAccountsHandler,
  getApiInternalAccountsIdHandler,
  patchApiInternalAccountsIdHandler,
  postApiInternalAccountsIdRequestClosureHandler,
  patchApiInternalAccountsInternalAccountIdAccountCapabilitiesIdHandler,
  getApiInternalAccountsInternalAccountIdBalanceReportsHandler,
  postApiInternalAccountsInternalAccountIdBalanceReportsHandler,
  getApiInternalAccountsInternalAccountIdBalanceReportsIdHandler,
  deleteApiInternalAccountsInternalAccountIdBalanceReportsIdHandler,
  getApiInvoicesHandler,
  postApiInvoicesHandler,
  getApiInvoicesIdHandler,
  patchApiInvoicesIdHandler,
  putApiInvoicesIdPaymentOrdersPaymentOrderIdHandler,
  getApiInvoicesInvoiceIdInvoiceLineItemsHandler,
  postApiInvoicesInvoiceIdInvoiceLineItemsHandler,
  getApiInvoicesInvoiceIdInvoiceLineItemsIdHandler,
  deleteApiInvoicesInvoiceIdInvoiceLineItemsIdHandler,
  patchApiInvoicesInvoiceIdInvoiceLineItemsIdHandler,
  getApiJournalEntriesHandler,
  getApiJournalEntriesIdHandler,
  getApiJournalReportsHandler,
  getApiJournalReportsIdHandler,
  patchApiJournalReportsIdHandler,
  getApiJournalSourcesHandler,
  getApiJournalSourcesIdHandler,
  getApiLedgerAccountBalanceMonitorsHandler,
  postApiLedgerAccountBalanceMonitorsHandler,
  getApiLedgerAccountBalanceMonitorsIdHandler,
  deleteApiLedgerAccountBalanceMonitorsIdHandler,
  patchApiLedgerAccountBalanceMonitorsIdHandler,
  getApiLedgerAccountCategoriesHandler,
  postApiLedgerAccountCategoriesHandler,
  getApiLedgerAccountCategoriesIdHandler,
  deleteApiLedgerAccountCategoriesIdHandler,
  patchApiLedgerAccountCategoriesIdHandler,
  putApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryIdHandler,
  deleteApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryIdHandler,
  putApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountIdHandler,
  deleteApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountIdHandler,
  getApiLedgerAccountSettlementsHandler,
  postApiLedgerAccountSettlementsHandler,
  getApiLedgerAccountSettlementsIdHandler,
  patchApiLedgerAccountSettlementsIdHandler,
  deleteApiLedgerAccountSettlementsIdLedgerEntriesHandler,
  patchApiLedgerAccountSettlementsIdLedgerEntriesHandler,
  postApiLedgerAccountStatementsHandler,
  getApiLedgerAccountStatementsIdHandler,
  getApiLedgerAccountsHandler,
  postApiLedgerAccountsHandler,
  getApiLedgerAccountsIdHandler,
  deleteApiLedgerAccountsIdHandler,
  patchApiLedgerAccountsIdHandler,
  getApiLedgerEntriesHandler,
  getApiLedgerEntriesIdHandler,
  patchApiLedgerEntriesIdHandler,
  getApiLedgerTransactionVersionsHandler,
  getApiLedgerTransactionsHandler,
  postApiLedgerTransactionsHandler,
  getApiLedgerTransactionsIdHandler,
  patchApiLedgerTransactionsIdHandler,
  postApiLedgerTransactionsIdPartialPostHandler,
  postApiLedgerTransactionsIdReversalHandler,
  getApiLedgerTransactionsIdVersionsHandler,
  getApiLedgersHandler,
  postApiLedgersHandler,
  getApiLedgersIdHandler,
  deleteApiLedgersIdHandler,
  patchApiLedgersIdHandler,
  getApiLegalEntitiesHandler,
  postApiLegalEntitiesHandler,
  getApiLegalEntitiesIdHandler,
  patchApiLegalEntitiesIdHandler,
  postApiLegalEntityAssociationsHandler,
  deleteApiLegalEntityAssociationsIdHandler,
  getApiPaymentActionsHandler,
  postApiPaymentActionsHandler,
  getApiPaymentActionsIdHandler,
  patchApiPaymentActionsIdHandler,
  getApiPaymentFlowsHandler,
  postApiPaymentFlowsHandler,
  getApiPaymentFlowsIdHandler,
  patchApiPaymentFlowsIdHandler,
  getApiPaymentOrdersHandler,
  postApiPaymentOrdersHandler,
  postApiPaymentOrdersCreateAsyncHandler,
  getApiPaymentOrdersIdHandler,
  patchApiPaymentOrdersIdHandler,
  getApiPaymentOrdersPaymentOrderIdReversalsHandler,
  postApiPaymentOrdersPaymentOrderIdReversalsHandler,
  getApiPaymentOrdersPaymentOrderIdReversalsReversalIdHandler,
  getApiPaymentReferencesHandler,
  getApiPaymentReferencesIdHandler,
  getApiPingHandler,
  getApiReturnsHandler,
  postApiReturnsHandler,
  getApiReturnsIdHandler,
  patchApiSimulationsCasesIdResolveHandler,
  postApiSimulationsIncomingPaymentDetailsCreateAsyncHandler,
  patchApiSimulationsLegalEntitiesIdUpdateStatusHandler,
  getApiTransactionLineItemsHandler,
  postApiTransactionLineItemsHandler,
  getApiTransactionLineItemsIdHandler,
  deleteApiTransactionLineItemsIdHandler,
  getApiTransactionsHandler,
  postApiTransactionsHandler,
  getApiTransactionsIdHandler,
  deleteApiTransactionsIdHandler,
  patchApiTransactionsIdHandler,
  getApiTransactionsTransactionIdLineItemsHandler,
  getApiValidationsRoutingNumbersHandler,
  getApiVirtualAccountSettingsHandler,
  postApiVirtualAccountSettingsHandler,
  getApiVirtualAccountsHandler,
  postApiVirtualAccountsHandler,
  getApiVirtualAccountsIdHandler,
  deleteApiVirtualAccountsIdHandler,
  patchApiVirtualAccountsIdHandler,
  getApiAccountsTypeAccountIdAccountDetailsHandler,
  postApiAccountsTypeAccountIdAccountDetailsHandler,
  getApiAccountsTypeAccountIdAccountDetailsIdHandler,
  deleteApiAccountsTypeAccountIdAccountDetailsIdHandler,
  getApiAccountsTypeAccountIdRoutingDetailsHandler,
  postApiAccountsTypeAccountIdRoutingDetailsHandler,
  getApiAccountsTypeAccountIdRoutingDetailsIdHandler,
  deleteApiAccountsTypeAccountIdRoutingDetailsIdHandler,
  getApiDocumentableTypeDocumentableIdDocumentsHandler,
  postApiDocumentableTypeDocumentableIdDocumentsHandler,
  getApiDocumentableTypeDocumentableIdDocumentsIdHandler,
  getApiDocumentableTypeDocumentableIdDocumentsIdDownloadHandler,
  getApiItemizableTypeItemizableIdLineItemsHandler,
  getApiItemizableTypeItemizableIdLineItemsIdHandler,
  patchApiItemizableTypeItemizableIdLineItemsIdHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/account_collection_flows',
    getApiAccountCollectionFlowsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/account_collection_flows',
    postApiAccountCollectionFlowsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/account_collection_flows/:id',
    getApiAccountCollectionFlowsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/account_collection_flows/:id',
    patchApiAccountCollectionFlowsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/bulk_requests',
    getApiBulkRequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/bulk_requests',
    postApiBulkRequestsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/bulk_requests/:id',
    getApiBulkRequestsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/bulk_results',
    getApiBulkResultsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/bulk_results/:id',
    getApiBulkResultsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cases',
    getApiCasesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/cases/:id',
    getApiCasesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/connection_legal_entities',
    getApiConnectionLegalEntitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/connection_legal_entities',
    postApiConnectionLegalEntitiesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/connection_legal_entities/:id',
    getApiConnectionLegalEntitiesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/connection_legal_entities/:id',
    patchApiConnectionLegalEntitiesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/connections',
    getApiConnectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/counterparties',
    getApiCounterpartiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/counterparties',
    postApiCounterpartiesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/counterparties/:id',
    getApiCounterpartiesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/counterparties/:id',
    deleteApiCounterpartiesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/counterparties/:id',
    patchApiCounterpartiesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/counterparties/:id/collect_account',
    postApiCounterpartiesIdCollectAccountHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/documents',
    getApiDocumentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/documents',
    postApiDocumentsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/documents/:id',
    getApiDocumentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/documents/:id/download',
    getApiDocumentsIdDownloadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/embeddable_flows',
    getApiEmbeddableFlowsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/embeddable_flows',
    postApiEmbeddableFlowsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/embeddable_flows/:id',
    getApiEmbeddableFlowsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/embeddable_flows/:id',
    patchApiEmbeddableFlowsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/events',
    getApiEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/events/:id',
    getApiEventsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/expected_payments',
    getApiExpectedPaymentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/expected_payments',
    postApiExpectedPaymentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/expected_payments/:id',
    getApiExpectedPaymentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/expected_payments/:id',
    deleteApiExpectedPaymentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/expected_payments/:id',
    patchApiExpectedPaymentsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/external_accounts',
    getApiExternalAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/external_accounts',
    postApiExternalAccountsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/external_accounts/:id',
    getApiExternalAccountsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/external_accounts/:id',
    deleteApiExternalAccountsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/external_accounts/:id',
    patchApiExternalAccountsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/external_accounts/:id/complete_verification',
    postApiExternalAccountsIdCompleteVerificationHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/external_accounts/:id/verify',
    postApiExternalAccountsIdVerifyHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/foreign_exchange_quotes',
    getApiForeignExchangeQuotesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/foreign_exchange_quotes',
    postApiForeignExchangeQuotesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/foreign_exchange_quotes/:id',
    getApiForeignExchangeQuotesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/holds',
    getApiHoldsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/holds',
    postApiHoldsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/holds/:id',
    getApiHoldsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/holds/:id',
    patchApiHoldsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/identifications',
    postApiIdentificationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/identifications/:id',
    getApiIdentificationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/identifications/:id',
    patchApiIdentificationsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/incoming_payment_details',
    getApiIncomingPaymentDetailsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/incoming_payment_details/:id',
    getApiIncomingPaymentDetailsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/incoming_payment_details/:id',
    patchApiIncomingPaymentDetailsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/internal_accounts',
    getApiInternalAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/internal_accounts',
    postApiInternalAccountsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/internal_accounts/:id',
    getApiInternalAccountsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/internal_accounts/:id',
    patchApiInternalAccountsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/internal_accounts/:id/request_closure',
    postApiInternalAccountsIdRequestClosureHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/internal_accounts/:internal_account_id/account_capabilities/:id',
    patchApiInternalAccountsInternalAccountIdAccountCapabilitiesIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/internal_accounts/:internal_account_id/balance_reports',
    getApiInternalAccountsInternalAccountIdBalanceReportsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/internal_accounts/:internal_account_id/balance_reports',
    postApiInternalAccountsInternalAccountIdBalanceReportsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/internal_accounts/:internal_account_id/balance_reports/:id',
    getApiInternalAccountsInternalAccountIdBalanceReportsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/internal_accounts/:internal_account_id/balance_reports/:id',
    deleteApiInternalAccountsInternalAccountIdBalanceReportsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/invoices',
    getApiInvoicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/invoices',
    postApiInvoicesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/invoices/:id',
    getApiInvoicesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/invoices/:id',
    patchApiInvoicesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/invoices/:id/payment_orders/:payment_order_id',
    putApiInvoicesIdPaymentOrdersPaymentOrderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/invoices/:invoice_id/invoice_line_items',
    getApiInvoicesInvoiceIdInvoiceLineItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/invoices/:invoice_id/invoice_line_items',
    postApiInvoicesInvoiceIdInvoiceLineItemsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/invoices/:invoice_id/invoice_line_items/:id',
    getApiInvoicesInvoiceIdInvoiceLineItemsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/invoices/:invoice_id/invoice_line_items/:id',
    deleteApiInvoicesInvoiceIdInvoiceLineItemsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/invoices/:invoice_id/invoice_line_items/:id',
    patchApiInvoicesInvoiceIdInvoiceLineItemsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/journal_entries',
    getApiJournalEntriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/journal_entries/:id',
    getApiJournalEntriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/journal_reports',
    getApiJournalReportsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/journal_reports/:id',
    getApiJournalReportsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/journal_reports/:id',
    patchApiJournalReportsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/journal_sources',
    getApiJournalSourcesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/journal_sources/:id',
    getApiJournalSourcesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ledger_account_balance_monitors',
    getApiLedgerAccountBalanceMonitorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/ledger_account_balance_monitors',
    postApiLedgerAccountBalanceMonitorsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ledger_account_balance_monitors/:id',
    getApiLedgerAccountBalanceMonitorsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/ledger_account_balance_monitors/:id',
    deleteApiLedgerAccountBalanceMonitorsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/ledger_account_balance_monitors/:id',
    patchApiLedgerAccountBalanceMonitorsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ledger_account_categories',
    getApiLedgerAccountCategoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/ledger_account_categories',
    postApiLedgerAccountCategoriesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ledger_account_categories/:id',
    getApiLedgerAccountCategoriesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/ledger_account_categories/:id',
    deleteApiLedgerAccountCategoriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/ledger_account_categories/:id',
    patchApiLedgerAccountCategoriesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/ledger_account_categories/:id/ledger_account_categories/:sub_category_id',
    putApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/api/ledger_account_categories/:id/ledger_account_categories/:sub_category_id',
    deleteApiLedgerAccountCategoriesIdLedgerAccountCategoriesSubCategoryIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/ledger_account_categories/:id/ledger_accounts/:ledger_account_id',
    putApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/ledger_account_categories/:id/ledger_accounts/:ledger_account_id',
    deleteApiLedgerAccountCategoriesIdLedgerAccountsLedgerAccountIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/ledger_account_settlements',
    getApiLedgerAccountSettlementsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/ledger_account_settlements',
    postApiLedgerAccountSettlementsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ledger_account_settlements/:id',
    getApiLedgerAccountSettlementsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/ledger_account_settlements/:id',
    patchApiLedgerAccountSettlementsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/ledger_account_settlements/:id/ledger_entries',
    deleteApiLedgerAccountSettlementsIdLedgerEntriesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/ledger_account_settlements/:id/ledger_entries',
    patchApiLedgerAccountSettlementsIdLedgerEntriesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/ledger_account_statements',
    postApiLedgerAccountStatementsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ledger_account_statements/:id',
    getApiLedgerAccountStatementsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ledger_accounts',
    getApiLedgerAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/ledger_accounts',
    postApiLedgerAccountsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ledger_accounts/:id',
    getApiLedgerAccountsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/ledger_accounts/:id',
    deleteApiLedgerAccountsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/ledger_accounts/:id',
    patchApiLedgerAccountsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ledger_entries',
    getApiLedgerEntriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ledger_entries/:id',
    getApiLedgerEntriesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/ledger_entries/:id',
    patchApiLedgerEntriesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ledger_transaction_versions',
    getApiLedgerTransactionVersionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ledger_transactions',
    getApiLedgerTransactionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/ledger_transactions',
    postApiLedgerTransactionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ledger_transactions/:id',
    getApiLedgerTransactionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/ledger_transactions/:id',
    patchApiLedgerTransactionsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/ledger_transactions/:id/partial_post',
    postApiLedgerTransactionsIdPartialPostHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/ledger_transactions/:id/reversal',
    postApiLedgerTransactionsIdReversalHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ledger_transactions/:id/versions',
    getApiLedgerTransactionsIdVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ledgers',
    getApiLedgersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/ledgers',
    postApiLedgersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ledgers/:id',
    getApiLedgersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/ledgers/:id',
    deleteApiLedgersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/ledgers/:id',
    patchApiLedgersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/legal_entities',
    getApiLegalEntitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/legal_entities',
    postApiLegalEntitiesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/legal_entities/:id',
    getApiLegalEntitiesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/legal_entities/:id',
    patchApiLegalEntitiesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/legal_entity_associations',
    postApiLegalEntityAssociationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/legal_entity_associations/:id',
    deleteApiLegalEntityAssociationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/payment_actions',
    getApiPaymentActionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/payment_actions',
    postApiPaymentActionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/payment_actions/:id',
    getApiPaymentActionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/payment_actions/:id',
    patchApiPaymentActionsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/payment_flows',
    getApiPaymentFlowsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/payment_flows',
    postApiPaymentFlowsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/payment_flows/:id',
    getApiPaymentFlowsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/payment_flows/:id',
    patchApiPaymentFlowsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/payment_orders',
    getApiPaymentOrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/payment_orders',
    postApiPaymentOrdersHandler(async (c, { header, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/payment_orders/create_async',
    postApiPaymentOrdersCreateAsyncHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/payment_orders/:id',
    getApiPaymentOrdersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/payment_orders/:id',
    patchApiPaymentOrdersIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/payment_orders/:payment_order_id/reversals',
    getApiPaymentOrdersPaymentOrderIdReversalsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/payment_orders/:payment_order_id/reversals',
    postApiPaymentOrdersPaymentOrderIdReversalsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/payment_orders/:payment_order_id/reversals/:reversal_id',
    getApiPaymentOrdersPaymentOrderIdReversalsReversalIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/payment_references',
    getApiPaymentReferencesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/payment_references/:id',
    getApiPaymentReferencesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ping',
    getApiPingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/returns',
    getApiReturnsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/returns',
    postApiReturnsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/returns/:id',
    getApiReturnsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/simulations/cases/:id/resolve',
    patchApiSimulationsCasesIdResolveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/simulations/incoming_payment_details/create_async',
    postApiSimulationsIncomingPaymentDetailsCreateAsyncHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/simulations/legal_entities/:id/update_status',
    patchApiSimulationsLegalEntitiesIdUpdateStatusHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transaction_line_items',
    getApiTransactionLineItemsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transaction_line_items',
    postApiTransactionLineItemsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transaction_line_items/:id',
    getApiTransactionLineItemsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transaction_line_items/:id',
    deleteApiTransactionLineItemsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transactions',
    getApiTransactionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/transactions',
    postApiTransactionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transactions/:id',
    getApiTransactionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/transactions/:id',
    deleteApiTransactionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/transactions/:id',
    patchApiTransactionsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/transactions/:transaction_id/line_items',
    getApiTransactionsTransactionIdLineItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/validations/routing_numbers',
    getApiValidationsRoutingNumbersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/virtual_account_settings',
    getApiVirtualAccountSettingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/virtual_account_settings',
    postApiVirtualAccountSettingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/virtual_accounts',
    getApiVirtualAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/virtual_accounts',
    postApiVirtualAccountsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/virtual_accounts/:id',
    getApiVirtualAccountsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/virtual_accounts/:id',
    deleteApiVirtualAccountsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/virtual_accounts/:id',
    patchApiVirtualAccountsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/:accounts_type/:account_id/account_details',
    getApiAccountsTypeAccountIdAccountDetailsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/:accounts_type/:account_id/account_details',
    postApiAccountsTypeAccountIdAccountDetailsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/:accounts_type/:account_id/account_details/:id',
    getApiAccountsTypeAccountIdAccountDetailsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/:accounts_type/:account_id/account_details/:id',
    deleteApiAccountsTypeAccountIdAccountDetailsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/:accounts_type/:account_id/routing_details',
    getApiAccountsTypeAccountIdRoutingDetailsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/:accounts_type/:account_id/routing_details',
    postApiAccountsTypeAccountIdRoutingDetailsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/:accounts_type/:account_id/routing_details/:id',
    getApiAccountsTypeAccountIdRoutingDetailsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/:accounts_type/:account_id/routing_details/:id',
    deleteApiAccountsTypeAccountIdRoutingDetailsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/:documentable_type/:documentable_id/documents',
    getApiDocumentableTypeDocumentableIdDocumentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/:documentable_type/:documentable_id/documents',
    postApiDocumentableTypeDocumentableIdDocumentsHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/:documentable_type/:documentable_id/documents/:id',
    getApiDocumentableTypeDocumentableIdDocumentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/:documentable_type/:documentable_id/documents/:id/download',
    getApiDocumentableTypeDocumentableIdDocumentsIdDownloadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/:itemizable_type/:itemizable_id/line_items',
    getApiItemizableTypeItemizableIdLineItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/:itemizable_type/:itemizable_id/line_items/:id',
    getApiItemizableTypeItemizableIdLineItemsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/:itemizable_type/:itemizable_id/line_items/:id',
    patchApiItemizableTypeItemizableIdLineItemsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
