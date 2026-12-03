import { Hono } from 'hono'
import {
  postApiV1LoginHandler,
  getApiV1ActivitiesHandler,
  getApiV1ActivitiesDownloadEntityActivityIdHandler,
  postApiV1ActivitiesEntityHandler,
  postApiV1ActivitiesNotesHandler,
  postApiV1PasskeysLoginOptionsHandler,
  getApiV1SettingsPasskeysHandler,
  postApiV1SettingsPasskeysHandler,
  postApiV1SettingsPasskeysOptionsHandler,
  deleteApiV1SettingsPasskeysPasskeyHandler,
  postApiV1RefreshHandler,
  postApiV1YodleeRefreshHandler,
  getApiV1BankIntegrationsHandler,
  postApiV1BankIntegrationsHandler,
  getApiV1BankIntegrationsIdHandler,
  putApiV1BankIntegrationsIdHandler,
  deleteApiV1BankIntegrationsIdHandler,
  getApiV1BankIntegrationsIdEditHandler,
  getApiV1BankIntegrationsCreateHandler,
  postApiV1BankIntegrationsBulkHandler,
  postApiV1BankIntegrationsRefreshAccountsHandler,
  postApiV1BankIntegrationsRemoveAccountAccIdHandler,
  postApiV1BankIntegrationsGetTransactionsAccIdHandler,
  getApiV1BankTransactionsHandler,
  postApiV1BankTransactionsHandler,
  getApiV1BankTransactionsIdHandler,
  putApiV1BankTransactionsIdHandler,
  deleteApiV1BankTransactionsIdHandler,
  getApiV1BankTransactionsIdEditHandler,
  getApiV1BankTransactionsCreateHandler,
  postApiV1BankTransactionsBulkHandler,
  postApiV1BankTransactionsMatchHandler,
  getApiV1BankTransactionRulesHandler,
  postApiV1BankTransactionRulesHandler,
  getApiV1BankTransactionRulesIdHandler,
  putApiV1BankTransactionRulesIdHandler,
  deleteApiV1BankTransactionRulesIdHandler,
  getApiV1BankTransactionRulesIdEditHandler,
  getApiV1BankTransactionRulesCreateHandler,
  postApiV1BankTransactionRulesBulkHandler,
  postApiV1ChartsTotalsHandler,
  postApiV1ChartsTotalsV2Handler,
  postApiV1ChartsChartSummaryV2Handler,
  postApiV1ChartsCalculatedFieldsHandler,
  getApiV1ClientGatewayTokensHandler,
  postApiV1ClientGatewayTokensHandler,
  getApiV1ClientGatewayTokensIdHandler,
  putApiV1ClientGatewayTokensIdHandler,
  deleteApiV1ClientGatewayTokensIdHandler,
  getApiV1ClientGatewayTokensIdEditHandler,
  getApiV1ClientGatewayTokensCreateHandler,
  getApiV1CompaniesHandler,
  postApiV1CompaniesHandler,
  getApiV1CompaniesCreateHandler,
  getApiV1CompaniesIdHandler,
  putApiV1CompaniesIdHandler,
  deleteApiV1CompaniesIdHandler,
  getApiV1CompaniesIdEditHandler,
  postApiV1CompaniesIdUploadHandler,
  postApiV1CompaniesCompanyDefaultHandler,
  postApiV1CompaniesCurrentHandler,
  getApiV1CompanyGatewaysHandler,
  postApiV1CompanyGatewaysHandler,
  getApiV1CompanyGatewaysCreateHandler,
  getApiV1CompanyGatewaysIdHandler,
  putApiV1CompanyGatewaysIdHandler,
  deleteApiV1CompanyGatewaysIdHandler,
  getApiV1CompanyGatewaysIdEditHandler,
  postApiV1CompanyGatewaysBulkHandler,
  getApiV1CompanyLedgerHandler,
  postApiV1ConnectedAccountHandler,
  getApiV1DesignsHandler,
  postApiV1DesignsHandler,
  getApiV1DesignsIdHandler,
  putApiV1DesignsIdHandler,
  deleteApiV1DesignsIdHandler,
  getApiV1DesignsIdEditHandler,
  getApiV1DesignsCreateHandler,
  postApiV1DesignsBulkHandler,
  getApiV1DocumentsHandler,
  postApiV1EmailsHandler,
  getApiV1ExpenseCategoriesHandler,
  postApiV1ExpenseCategoriesHandler,
  getApiV1ExpenseCategoriesCreateHandler,
  getApiV1ExpenseCategoriesIdHandler,
  putApiV1ExpenseCategoriesIdHandler,
  deleteApiV1ExpenseCategoriesIdHandler,
  getApiV1ExpenseCategoriesIdEditHandler,
  postApiV1ExpenseCategoriesBulkHandler,
  getApiV1ExpensesHandler,
  postApiV1ExpensesHandler,
  getApiV1ExpensesIdHandler,
  putApiV1ExpensesIdHandler,
  deleteApiV1ExpensesIdHandler,
  getApiV1ExpensesIdEditHandler,
  getApiV1ExpensesCreateHandler,
  postApiV1ExpensesBulkHandler,
  postApiV1ExpensesIdUploadHandler,
  postApiV1ExportHandler,
  getApiV1GroupSettingsHandler,
  postApiV1GroupSettingsHandler,
  getApiV1GroupSettingsCreateHandler,
  getApiV1GroupSettingsIdHandler,
  putApiV1GroupSettingsIdHandler,
  deleteApiV1GroupSettingsIdHandler,
  getApiV1GroupSettingsIdEditHandler,
  postApiV1GroupSettingsBulkHandler,
  postApiV1GroupSettingsIdUploadHandler,
  postApiV1PreimportHandler,
  postApiV1ImportHandler,
  postApiV1ImportJsonHandler,
  postApiV1ConfirmPurchaseHandler,
  postApiV1ProcessWebhookHandler,
  postApiV1ClaimLicenseHandler,
  postApiV1LogoutHandler,
  postApiV1CompaniesPurgeCompanyHandler,
  postApiV1CompaniesPurgeSaveSettingsCompanyHandler,
  postApiV1OneTimeTokenHandler,
  getApiV1PaymentTermsHandler,
  postApiV1PaymentTermsHandler,
  getApiV1PaymentTermsCreateHandler,
  getApiV1PaymentTermsIdHandler,
  putApiV1PaymentTermsIdHandler,
  deleteApiV1PaymentTermsIdHandler,
  getApiV1PaymentTermsIdEditHandler,
  postApiV1PaymentTermsBulkHandler,
  getApiV1PingHandler,
  getApiV1HealthCheckHandler,
  getApiV1LastErrorHandler,
  postApiV1PostmarkWebhookHandler,
  postApiV1PreviewHandler,
  postApiV1PreviewPurchaseOrderHandler,
  getApiV1RecurringExpensesHandler,
  postApiV1RecurringExpensesHandler,
  getApiV1RecurringExpensesIdHandler,
  putApiV1RecurringExpensesIdHandler,
  deleteApiV1RecurringExpensesIdHandler,
  getApiV1RecurringExpensesIdEditHandler,
  getApiV1RecurringExpensesCreateHandler,
  postApiV1RecurringExpensesBulkHandler,
  postApiV1RecurringExpensesIdUploadHandler,
  getApiV1RecurringQuotesHandler,
  postApiV1RecurringQuotesHandler,
  getApiV1RecurringQuotesCreateHandler,
  getApiV1RecurringQuotesIdHandler,
  putApiV1RecurringQuotesIdHandler,
  deleteApiV1RecurringQuotesIdHandler,
  getApiV1RecurringQuotesIdEditHandler,
  postApiV1RecurringQuotesIdUploadHandler,
  postApiV1RecurringQuotesBulkHandler,
  postApiV1ReportsContactsHandler,
  postApiV1ReportsClientsHandler,
  postApiV1ReportsCreditsHandler,
  postApiV1ReportsDocumentsHandler,
  postApiV1ReportsExpensesHandler,
  postApiV1ReportsInvoiceItemsHandler,
  postApiV1ReportsInvoicesHandler,
  postApiV1ReportsPaymentsHandler,
  postApiV1ReportsProductsHandler,
  postApiV1ReportsProductSalesHandler,
  postApiV1ReportsProfitlossHandler,
  postApiV1ReportsQuoteItemsHandler,
  postApiV1ReportsQuotesHandler,
  postApiV1ReportsRecurringInvoicesHandler,
  postApiV1ReportsTasksHandler,
  postApiV1ReportsActivitiesHandler,
  postApiV1ReportsClientContactsHandler,
  postApiV1ReportsArDetailReportHandler,
  postApiV1ReportsArSummaryReportHandler,
  postApiV1ReportsClientBalanceReportHandler,
  postApiV1ReportsClientSalesReportHandler,
  postApiV1ReportsTaxSummaryReportHandler,
  postApiV1ReportsTaxPeriodReportHandler,
  postApiV1ReportsUserSalesReportHandler,
  postApiV1ReportsProjectsHandler,
  postApiV1ReportsPreviewHashHandler,
  postApiV1ExportsPreviewHashHandler,
  postApiV1SelfUpdateHandler,
  postApiV1SelfUpdateCheckVersionHandler,
  getApiV1StaticsHandler,
  getApiV1SubscriptionsHandler,
  postApiV1SubscriptionsHandler,
  getApiV1SubscriptionsCreateHandler,
  getApiV1SubscriptionsIdHandler,
  putApiV1SubscriptionsIdHandler,
  deleteApiV1SubscriptionsIdHandler,
  getApiV1SubscriptionsIdEditHandler,
  postApiV1SubscriptionsBulkHandler,
  getApiV1SchedulerHandler,
  postApiV1SupportMessagesSendHandler,
  getApiV1SystemLogsHandler,
  getApiV1SystemLogsIdHandler,
  getApiV1TaskSchedulersHandler,
  postApiV1TaskSchedulersHandler,
  getApiV1TaskSchedulersCreateHandler,
  getApiV1TaskSchedulersIdHandler,
  putApiV1TaskSchedulersIdHandler,
  deleteApiV1TaskSchedulersIdHandler,
  getApiV1TaskSchedulersIdEditHandler,
  postApiV1TaskSchedulersBulkHandler,
  getApiV1TaskStatusesHandler,
  postApiV1TaskStatusesHandler,
  getApiV1TaskStatusesCreateHandler,
  getApiV1TaskStatusesIdHandler,
  putApiV1TaskStatusesIdHandler,
  deleteApiV1TaskStatusesIdHandler,
  getApiV1TaskStatusesIdEditHandler,
  postApiV1TaskStatusesBulkHandler,
  getApiV1TaxRatesHandler,
  postApiV1TaxRatesHandler,
  getApiV1TaxRatesCreateHandler,
  getApiV1TaxRatesIdHandler,
  putApiV1TaxRatesIdHandler,
  deleteApiV1TaxRatesIdHandler,
  getApiV1TaxRatesIdEditHandler,
  postApiV1TaxRatesBulkHandler,
  postApiV1TemplatesHandler,
  postApiV1TemplatesPreviewHashHandler,
  postApiV1SearchHandler,
  getApiV1TokensHandler,
  postApiV1TokensHandler,
  getApiV1TokensIdHandler,
  putApiV1TokensIdHandler,
  deleteApiV1TokensIdHandler,
  getApiV1TokensIdEditHandler,
  getApiV1TokensCreateHandler,
  postApiV1TokensBulkHandler,
  getApiV1UsersHandler,
  postApiV1UsersHandler,
  getApiV1UsersCreateHandler,
  getApiV1UsersIdHandler,
  putApiV1UsersIdHandler,
  postApiV1UsersBulkHandler,
  deleteApiV1UsersUserDetachFromCompanyHandler,
  postApiV1UsersUserInviteHandler,
  postApiV1UserUserReconfirmHandler,
  getApiV1WebhooksHandler,
  postApiV1WebhooksHandler,
  getApiV1WebhooksIdHandler,
  putApiV1WebhooksIdHandler,
  deleteApiV1WebhooksIdHandler,
  getApiV1WebhooksIdEditHandler,
  getApiV1WebhooksCreateHandler,
  postApiV1WebhooksBulkHandler,
  postApiV1ReportsVendorsHandler,
  postApiV1ReportsPurchaseOrdersHandler,
  postApiV1ReportsPurchaseOrderItemsHandler,
  postApiV1ReportsRecurringInvoiceItemsHandler,
  postApiV1ReportsLocationsHandler,
  postApiV1ReportsClientLocationsHandler,
  getApiV1SubscriptionsStepsHandler,
  postApiV1RefreshReactHandler,
  postApiV1LoginPrecheckHandler,
  postApiV1CompanyGatewaysCompanyGatewayCloneHandler,
  postApiV1WebhooksWebhookRetryHandler,
  postApiV1FiltersEntityHandler,
  postApiV1LivePreviewHandler,
  getApiV1CompaniesCompanyLogoHandler,
  getApiV1DocumentsDocumentDownloadHandler,
  putApiV1CompanyUsersUserHandler,
  putApiV1CompanyUsersUserFlutterSettingsHandler,
  getApiV1CreditsHandler,
  postApiV1CreditsHandler,
  getApiV1CreditsIdHandler,
  putApiV1CreditsIdHandler,
  deleteApiV1CreditsIdHandler,
  getApiV1CreditsIdEditHandler,
  getApiV1CreditsCreateHandler,
  postApiV1CreditsBulkHandler,
  getApiV1CreditInvitationKeyDownloadHandler,
  postApiV1CreditsIdUploadHandler,
  getApiV1CreditsCreditActionHandler,
  getApiV1DocumentsDocumentHandler,
  putApiV1DocumentsDocumentHandler,
  deleteApiV1DocumentsDocumentHandler,
  getApiV1DocumentsDocumentEditHandler,
  postApiV1DocumentsBulkHandler,
  getApiV1TagsHandler,
  postApiV1TagsHandler,
  getApiV1TagsCreateHandler,
  getApiV1TagsIdHandler,
  putApiV1TagsIdHandler,
  deleteApiV1TagsIdHandler,
  getApiV1TagsIdEditHandler,
  postApiV1TagsBulkHandler,
  getApiV1LocationsHandler,
  postApiV1LocationsHandler,
  getApiV1LocationsIdHandler,
  putApiV1LocationsIdHandler,
  deleteApiV1LocationsIdHandler,
  getApiV1LocationsIdEditHandler,
  getApiV1LocationsCreateHandler,
  postApiV1LocationsBulkHandler,
  getApiV1RecurringInvoicesHandler,
  postApiV1RecurringInvoicesHandler,
  getApiV1RecurringInvoicesIdHandler,
  putApiV1RecurringInvoicesIdHandler,
  deleteApiV1RecurringInvoicesIdHandler,
  getApiV1RecurringInvoicesIdEditHandler,
  getApiV1RecurringInvoicesCreateHandler,
  postApiV1RecurringInvoicesBulkHandler,
  postApiV1RecurringInvoicesIdUploadHandler,
  getApiV1TasksHandler,
  postApiV1TasksHandler,
  getApiV1TasksIdHandler,
  putApiV1TasksIdHandler,
  deleteApiV1TasksIdHandler,
  getApiV1TasksIdEditHandler,
  getApiV1TasksCreateHandler,
  postApiV1TasksBulkHandler,
  postApiV1TasksIdUploadHandler,
  postApiV1TasksSortHandler,
  postApiV1DesignsSetDefaultHandler,
  getApiV1QuotesHandler,
  postApiV1QuotesHandler,
  getApiV1QuotesIdHandler,
  putApiV1QuotesIdHandler,
  deleteApiV1QuotesIdHandler,
  getApiV1QuotesIdEditHandler,
  getApiV1QuotesCreateHandler,
  postApiV1QuotesBulkHandler,
  getApiV1QuotesIdActionHandler,
  getApiV1QuoteInvitationKeyDownloadHandler,
  postApiV1QuotesIdUploadHandler,
  getApiV1InvoicesHandler,
  postApiV1InvoicesHandler,
  getApiV1InvoicesIdHandler,
  putApiV1InvoicesIdHandler,
  deleteApiV1InvoicesIdHandler,
  getApiV1InvoicesIdEditHandler,
  getApiV1InvoicesCreateHandler,
  postApiV1InvoicesBulkHandler,
  getApiV1InvoicesIdActionHandler,
  getApiV1InvoiceInvitationKeyDownloadHandler,
  getApiV1InvoicesIdDownloadHandler,
  getApiV1InvoicesIdDeliveryNoteHandler,
  postApiV1InvoicesIdUploadHandler,
  postApiV1InvoicesInvoicePaymentScheduleHandler,
  deleteApiV1InvoicesInvoicePaymentScheduleHandler,
  postApiV1InvoicesUpdateRemindersHandler,
  getApiV1ProjectsHandler,
  postApiV1ProjectsHandler,
  getApiV1ProjectsIdHandler,
  putApiV1ProjectsIdHandler,
  deleteApiV1ProjectsIdHandler,
  getApiV1ProjectsIdEditHandler,
  getApiV1ProjectsCreateHandler,
  postApiV1ProjectsBulkHandler,
  postApiV1ProjectsIdUploadHandler,
  getApiV1VendorsHandler,
  postApiV1VendorsHandler,
  getApiV1VendorsIdHandler,
  putApiV1VendorsIdHandler,
  deleteApiV1VendorsIdHandler,
  getApiV1VendorsIdEditHandler,
  getApiV1VendorsCreateHandler,
  postApiV1VendorsBulkHandler,
  postApiV1VendorsIdUploadHandler,
  getApiV1PaymentsHandler,
  postApiV1PaymentsHandler,
  getApiV1PaymentsIdHandler,
  putApiV1PaymentsIdHandler,
  deleteApiV1PaymentsIdHandler,
  getApiV1PaymentsIdEditHandler,
  getApiV1PaymentsCreateHandler,
  postApiV1PaymentsRefundHandler,
  postApiV1PaymentsBulkHandler,
  postApiV1PaymentsIdUploadHandler,
  postApiV1EmailsClientHistoryClientHandler,
  postApiV1EmailsEntityHistoryHandler,
  getApiV1ClientsHandler,
  postApiV1ClientsHandler,
  getApiV1ClientsIdHandler,
  putApiV1ClientsIdHandler,
  deleteApiV1ClientsIdHandler,
  getApiV1ClientsIdEditHandler,
  getApiV1ClientsCreateHandler,
  postApiV1ClientsBulkHandler,
  postApiV1ClientsIdUploadHandler,
  postApiV1ClientsIdPurgeHandler,
  postApiV1ClientsIdMergeableClientHashedIdMergeHandler,
  postApiV1ClientStatementHandler,
  postApiV1ReactivateEmailBounceIdHandler,
  postApiV1ClientsClientUpdateTaxDataHandler,
  postApiV1ClientsClientDocumentsHandler,
  postApiV1ClientsClientShowSettingsHandler,
  getApiV1ClientsClientVatStatusHandler,
  getApiV1PurchaseOrdersHandler,
  postApiV1PurchaseOrdersHandler,
  getApiV1PurchaseOrdersIdHandler,
  putApiV1PurchaseOrdersIdHandler,
  deleteApiV1PurchaseOrdersIdHandler,
  getApiV1PurchaseOrdersIdEditHandler,
  getApiV1PurchaseOrdersCreateHandler,
  postApiV1PurchaseOrdersBulkHandler,
  getApiV1PurchaseOrdersIdActionHandler,
  postApiV1PurchaseOrdersIdUploadHandler,
  getApiV1PurchaseOrderInvitationKeyDownloadHandler,
  postApiV1ChartsChartSummaryHandler,
  postApiV1ChartsEntityTotalsHandler,
  postApiV1ChartsAnalyticsSummaryHandler,
  postApiV1ChartsAnalyticsTotalsHandler,
  postApiV1ChartsCashflowForecastHandler,
  postApiV1ChartsClientPaymentAnalyticsHandler,
  postApiV1ChartsProjectAnalyticsProjectHandler,
  postApiV1ChartsProjectBurnupProjectHandler,
  getApiV1ProductsHandler,
  postApiV1ProductsHandler,
  getApiV1ProductsIdHandler,
  putApiV1ProductsIdHandler,
  deleteApiV1ProductsIdHandler,
  getApiV1ProductsIdEditHandler,
  getApiV1ProductsCreateHandler,
  postApiV1ProductsBulkHandler,
  postApiV1ProductsIdUploadHandler,
} from '../routes'

export const apiHandler = new Hono()
  .post(
    '/api/v1/login',
    postApiV1LoginHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/activities',
    getApiV1ActivitiesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/activities/download_entity/:activity_id',
    getApiV1ActivitiesDownloadEntityActivityIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/activities/entity',
    postApiV1ActivitiesEntityHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/activities/notes',
    postApiV1ActivitiesNotesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/passkeys/login/options',
    postApiV1PasskeysLoginOptionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/settings/passkeys',
    getApiV1SettingsPasskeysHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/settings/passkeys',
    postApiV1SettingsPasskeysHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/settings/passkeys/options',
    postApiV1SettingsPasskeysOptionsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/settings/passkeys/:passkey',
    deleteApiV1SettingsPasskeysPasskeyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/refresh',
    postApiV1RefreshHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/yodlee/refresh',
    postApiV1YodleeRefreshHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/bank_integrations',
    getApiV1BankIntegrationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/bank_integrations',
    postApiV1BankIntegrationsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/bank_integrations/:id',
    getApiV1BankIntegrationsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/bank_integrations/:id',
    putApiV1BankIntegrationsIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/bank_integrations/:id',
    deleteApiV1BankIntegrationsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/bank_integrations/:id/edit',
    getApiV1BankIntegrationsIdEditHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/bank_integrations/create',
    getApiV1BankIntegrationsCreateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/bank_integrations/bulk',
    postApiV1BankIntegrationsBulkHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/bank_integrations/refresh_accounts',
    postApiV1BankIntegrationsRefreshAccountsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/bank_integrations/remove_account/:acc_id',
    postApiV1BankIntegrationsRemoveAccountAccIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/bank_integrations/get_transactions/:acc_id',
    postApiV1BankIntegrationsGetTransactionsAccIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/bank_transactions',
    getApiV1BankTransactionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/bank_transactions',
    postApiV1BankTransactionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/bank_transactions/:id',
    getApiV1BankTransactionsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/bank_transactions/:id',
    putApiV1BankTransactionsIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/bank_transactions/:id',
    deleteApiV1BankTransactionsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/bank_transactions/:id/edit',
    getApiV1BankTransactionsIdEditHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/bank_transactions/create',
    getApiV1BankTransactionsCreateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/bank_transactions/bulk',
    postApiV1BankTransactionsBulkHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/bank_transactions/match',
    postApiV1BankTransactionsMatchHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/bank_transaction_rules',
    getApiV1BankTransactionRulesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/bank_transaction_rules',
    postApiV1BankTransactionRulesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/bank_transaction_rules/:id',
    getApiV1BankTransactionRulesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/bank_transaction_rules/:id',
    putApiV1BankTransactionRulesIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/bank_transaction_rules/:id',
    deleteApiV1BankTransactionRulesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/bank_transaction_rules/:id/edit',
    getApiV1BankTransactionRulesIdEditHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/bank_transaction_rules/create',
    getApiV1BankTransactionRulesCreateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/bank_transaction_rules/bulk',
    postApiV1BankTransactionRulesBulkHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/charts/totals',
    postApiV1ChartsTotalsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/charts/totals_v2',
    postApiV1ChartsTotalsV2Handler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/charts/chart_summary_v2',
    postApiV1ChartsChartSummaryV2Handler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/charts/calculated_fields',
    postApiV1ChartsCalculatedFieldsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/client_gateway_tokens',
    getApiV1ClientGatewayTokensHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/client_gateway_tokens',
    postApiV1ClientGatewayTokensHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/client_gateway_tokens/:id',
    getApiV1ClientGatewayTokensIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/client_gateway_tokens/:id',
    putApiV1ClientGatewayTokensIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/client_gateway_tokens/:id',
    deleteApiV1ClientGatewayTokensIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/client_gateway_tokens/:id/edit',
    getApiV1ClientGatewayTokensIdEditHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/client_gateway_tokens/create',
    getApiV1ClientGatewayTokensCreateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/companies',
    getApiV1CompaniesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/companies',
    postApiV1CompaniesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/companies/create',
    getApiV1CompaniesCreateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/companies/:id',
    getApiV1CompaniesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/companies/:id',
    putApiV1CompaniesIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/companies/:id',
    deleteApiV1CompaniesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/companies/:id/edit',
    getApiV1CompaniesIdEditHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/companies/:id/upload',
    postApiV1CompaniesIdUploadHandler(async (c, { param, query, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/companies/:company/default',
    postApiV1CompaniesCompanyDefaultHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/companies/current',
    postApiV1CompaniesCurrentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/company_gateways',
    getApiV1CompanyGatewaysHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/company_gateways',
    postApiV1CompanyGatewaysHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/company_gateways/create',
    getApiV1CompanyGatewaysCreateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/company_gateways/:id',
    getApiV1CompanyGatewaysIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/company_gateways/:id',
    putApiV1CompanyGatewaysIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/company_gateways/:id',
    deleteApiV1CompanyGatewaysIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/company_gateways/:id/edit',
    getApiV1CompanyGatewaysIdEditHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/company_gateways/bulk',
    postApiV1CompanyGatewaysBulkHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/company_ledger',
    getApiV1CompanyLedgerHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/connected_account',
    postApiV1ConnectedAccountHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/designs',
    getApiV1DesignsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/designs',
    postApiV1DesignsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/designs/:id',
    getApiV1DesignsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/designs/:id',
    putApiV1DesignsIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/designs/:id',
    deleteApiV1DesignsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/designs/:id/edit',
    getApiV1DesignsIdEditHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/designs/create',
    getApiV1DesignsCreateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/designs/bulk',
    postApiV1DesignsBulkHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/documents',
    getApiV1DocumentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/emails',
    postApiV1EmailsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/expense_categories',
    getApiV1ExpenseCategoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/expense_categories',
    postApiV1ExpenseCategoriesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/expense_categories/create',
    getApiV1ExpenseCategoriesCreateHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/expense_categories/:id',
    getApiV1ExpenseCategoriesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/expense_categories/:id',
    putApiV1ExpenseCategoriesIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/expense_categories/:id',
    deleteApiV1ExpenseCategoriesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/expense_categories/:id/edit',
    getApiV1ExpenseCategoriesIdEditHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/expense_categories/bulk',
    postApiV1ExpenseCategoriesBulkHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/expenses',
    getApiV1ExpensesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/expenses',
    postApiV1ExpensesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/expenses/:id',
    getApiV1ExpensesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/expenses/:id',
    putApiV1ExpensesIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/expenses/:id',
    deleteApiV1ExpensesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/expenses/:id/edit',
    getApiV1ExpensesIdEditHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/expenses/create',
    getApiV1ExpensesCreateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/expenses/bulk',
    postApiV1ExpensesBulkHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/expenses/:id/upload',
    postApiV1ExpensesIdUploadHandler(async (c, { param, query, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/export',
    postApiV1ExportHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/group_settings',
    getApiV1GroupSettingsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/group_settings',
    postApiV1GroupSettingsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/group_settings/create',
    getApiV1GroupSettingsCreateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/group_settings/:id',
    getApiV1GroupSettingsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/group_settings/:id',
    putApiV1GroupSettingsIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/group_settings/:id',
    deleteApiV1GroupSettingsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/group_settings/:id/edit',
    getApiV1GroupSettingsIdEditHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/group_settings/bulk',
    postApiV1GroupSettingsBulkHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/group_settings/:id/upload',
    postApiV1GroupSettingsIdUploadHandler(async (c, { param, query, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/preimport',
    postApiV1PreimportHandler(async (c, { query, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/import',
    postApiV1ImportHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/import_json',
    postApiV1ImportJsonHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/confirm_purchase',
    postApiV1ConfirmPurchaseHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/process_webhook',
    postApiV1ProcessWebhookHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/claim_license',
    postApiV1ClaimLicenseHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/logout',
    postApiV1LogoutHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/companies/purge/:company',
    postApiV1CompaniesPurgeCompanyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/companies/purge_save_settings/:company',
    postApiV1CompaniesPurgeSaveSettingsCompanyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/one_time_token',
    postApiV1OneTimeTokenHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/payment_terms',
    getApiV1PaymentTermsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/payment_terms',
    postApiV1PaymentTermsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/payment_terms/create',
    getApiV1PaymentTermsCreateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/payment_terms/:id',
    getApiV1PaymentTermsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/payment_terms/:id',
    putApiV1PaymentTermsIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/payment_terms/:id',
    deleteApiV1PaymentTermsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/payment_terms/:id/edit',
    getApiV1PaymentTermsIdEditHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/payment_terms/bulk',
    postApiV1PaymentTermsBulkHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/ping',
    getApiV1PingHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/health_check',
    getApiV1HealthCheckHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/last_error',
    getApiV1LastErrorHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/postmark_webhook',
    postApiV1PostmarkWebhookHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/preview',
    postApiV1PreviewHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/preview/purchase_order',
    postApiV1PreviewPurchaseOrderHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/recurring_expenses',
    getApiV1RecurringExpensesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/recurring_expenses',
    postApiV1RecurringExpensesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/recurring_expenses/:id',
    getApiV1RecurringExpensesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/recurring_expenses/:id',
    putApiV1RecurringExpensesIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/recurring_expenses/:id',
    deleteApiV1RecurringExpensesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/recurring_expenses/:id/edit',
    getApiV1RecurringExpensesIdEditHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/recurring_expenses/create',
    getApiV1RecurringExpensesCreateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/recurring_expenses/bulk',
    postApiV1RecurringExpensesBulkHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/recurring_expenses/:id/upload',
    postApiV1RecurringExpensesIdUploadHandler(async (c, { param, query, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/recurring_quotes',
    getApiV1RecurringQuotesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/recurring_quotes',
    postApiV1RecurringQuotesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/recurring_quotes/create',
    getApiV1RecurringQuotesCreateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/recurring_quotes/:id',
    getApiV1RecurringQuotesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/recurring_quotes/:id',
    putApiV1RecurringQuotesIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/recurring_quotes/:id',
    deleteApiV1RecurringQuotesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/recurring_quotes/:id/edit',
    getApiV1RecurringQuotesIdEditHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/recurring_quotes/:id/upload',
    postApiV1RecurringQuotesIdUploadHandler(async (c, { param, query, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/recurring_quotes/bulk',
    postApiV1RecurringQuotesBulkHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/reports/contacts',
    postApiV1ReportsContactsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/reports/clients',
    postApiV1ReportsClientsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/reports/credits',
    postApiV1ReportsCreditsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/reports/documents',
    postApiV1ReportsDocumentsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/reports/expenses',
    postApiV1ReportsExpensesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/reports/invoice_items',
    postApiV1ReportsInvoiceItemsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/reports/invoices',
    postApiV1ReportsInvoicesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/reports/payments',
    postApiV1ReportsPaymentsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/reports/products',
    postApiV1ReportsProductsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/reports/product_sales',
    postApiV1ReportsProductSalesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/reports/profitloss',
    postApiV1ReportsProfitlossHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/reports/quote_items',
    postApiV1ReportsQuoteItemsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/reports/quotes',
    postApiV1ReportsQuotesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/reports/recurring_invoices',
    postApiV1ReportsRecurringInvoicesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/reports/tasks',
    postApiV1ReportsTasksHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/reports/activities',
    postApiV1ReportsActivitiesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/reports/client_contacts',
    postApiV1ReportsClientContactsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/reports/ar_detail_report',
    postApiV1ReportsArDetailReportHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/reports/ar_summary_report',
    postApiV1ReportsArSummaryReportHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/reports/client_balance_report',
    postApiV1ReportsClientBalanceReportHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/reports/client_sales_report',
    postApiV1ReportsClientSalesReportHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/reports/tax_summary_report',
    postApiV1ReportsTaxSummaryReportHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/reports/tax_period_report',
    postApiV1ReportsTaxPeriodReportHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/reports/user_sales_report',
    postApiV1ReportsUserSalesReportHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/reports/projects',
    postApiV1ReportsProjectsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/reports/preview/:hash',
    postApiV1ReportsPreviewHashHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/exports/preview/:hash',
    postApiV1ExportsPreviewHashHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/self-update',
    postApiV1SelfUpdateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/self-update/check_version',
    postApiV1SelfUpdateCheckVersionHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/statics',
    getApiV1StaticsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/subscriptions',
    getApiV1SubscriptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/subscriptions',
    postApiV1SubscriptionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/subscriptions/create',
    getApiV1SubscriptionsCreateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/subscriptions/:id',
    getApiV1SubscriptionsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/subscriptions/:id',
    putApiV1SubscriptionsIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/subscriptions/:id',
    deleteApiV1SubscriptionsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/subscriptions/:id/edit',
    getApiV1SubscriptionsIdEditHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/subscriptions/bulk',
    postApiV1SubscriptionsBulkHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/scheduler',
    getApiV1SchedulerHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/support/messages/send',
    postApiV1SupportMessagesSendHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/system_logs',
    getApiV1SystemLogsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/system_logs/:id',
    getApiV1SystemLogsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/task_schedulers',
    getApiV1TaskSchedulersHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/task_schedulers',
    postApiV1TaskSchedulersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/task_schedulers/create',
    getApiV1TaskSchedulersCreateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/task_schedulers/:id',
    getApiV1TaskSchedulersIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/task_schedulers/:id',
    putApiV1TaskSchedulersIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/task_schedulers/:id',
    deleteApiV1TaskSchedulersIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/task_schedulers/:id/edit',
    getApiV1TaskSchedulersIdEditHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/task_schedulers/bulk',
    postApiV1TaskSchedulersBulkHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/task_statuses',
    getApiV1TaskStatusesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/task_statuses',
    postApiV1TaskStatusesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/task_statuses/create',
    getApiV1TaskStatusesCreateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/task_statuses/:id',
    getApiV1TaskStatusesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/task_statuses/:id',
    putApiV1TaskStatusesIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/task_statuses/:id',
    deleteApiV1TaskStatusesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/task_statuses/:id/edit',
    getApiV1TaskStatusesIdEditHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/task_statuses/bulk',
    postApiV1TaskStatusesBulkHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/tax_rates',
    getApiV1TaxRatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/tax_rates',
    postApiV1TaxRatesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/tax_rates/create',
    getApiV1TaxRatesCreateHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/tax_rates/:id',
    getApiV1TaxRatesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/tax_rates/:id',
    putApiV1TaxRatesIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/tax_rates/:id',
    deleteApiV1TaxRatesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/tax_rates/:id/edit',
    getApiV1TaxRatesIdEditHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/tax_rates/bulk',
    postApiV1TaxRatesBulkHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/templates',
    postApiV1TemplatesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/templates/preview/:hash',
    postApiV1TemplatesPreviewHashHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/search',
    postApiV1SearchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/tokens',
    getApiV1TokensHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/tokens',
    postApiV1TokensHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/tokens/:id',
    getApiV1TokensIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/tokens/:id',
    putApiV1TokensIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/tokens/:id',
    deleteApiV1TokensIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/tokens/:id/edit',
    getApiV1TokensIdEditHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/tokens/create',
    getApiV1TokensCreateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/tokens/bulk',
    postApiV1TokensBulkHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users',
    getApiV1UsersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users',
    postApiV1UsersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users/create',
    getApiV1UsersCreateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/users/:id',
    getApiV1UsersIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/users/:id',
    putApiV1UsersIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/bulk',
    postApiV1UsersBulkHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/users/:user/detach_from_company',
    deleteApiV1UsersUserDetachFromCompanyHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/users/:user/invite',
    postApiV1UsersUserInviteHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/user/:user/reconfirm',
    postApiV1UserUserReconfirmHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/webhooks',
    getApiV1WebhooksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/webhooks',
    postApiV1WebhooksHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/webhooks/:id',
    getApiV1WebhooksIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/webhooks/:id',
    putApiV1WebhooksIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/webhooks/:id',
    deleteApiV1WebhooksIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/webhooks/:id/edit',
    getApiV1WebhooksIdEditHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/webhooks/create',
    getApiV1WebhooksCreateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/webhooks/bulk',
    postApiV1WebhooksBulkHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/reports/vendors',
    postApiV1ReportsVendorsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/reports/purchase_orders',
    postApiV1ReportsPurchaseOrdersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/reports/purchase_order_items',
    postApiV1ReportsPurchaseOrderItemsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/reports/recurring_invoice_items',
    postApiV1ReportsRecurringInvoiceItemsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/reports/locations',
    postApiV1ReportsLocationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/reports/client_locations',
    postApiV1ReportsClientLocationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/subscriptions/steps',
    getApiV1SubscriptionsStepsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/refresh_react',
    postApiV1RefreshReactHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/login/precheck',
    postApiV1LoginPrecheckHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/company_gateways/:company_gateway/clone',
    postApiV1CompanyGatewaysCompanyGatewayCloneHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/webhooks/:webhook/retry',
    postApiV1WebhooksWebhookRetryHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/filters/:entity',
    postApiV1FiltersEntityHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/live_preview',
    postApiV1LivePreviewHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/companies/:company/logo',
    getApiV1CompaniesCompanyLogoHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/documents/:document/download',
    getApiV1DocumentsDocumentDownloadHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/company_users/:user',
    putApiV1CompanyUsersUserHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/company_users/:user/flutter_settings',
    putApiV1CompanyUsersUserFlutterSettingsHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/credits',
    getApiV1CreditsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/credits',
    postApiV1CreditsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/credits/:id',
    getApiV1CreditsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/credits/:id',
    putApiV1CreditsIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/credits/:id',
    deleteApiV1CreditsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/credits/:id/edit',
    getApiV1CreditsIdEditHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/credits/create',
    getApiV1CreditsCreateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/credits/bulk',
    postApiV1CreditsBulkHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/credit/:invitation_key/download',
    getApiV1CreditInvitationKeyDownloadHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/credits/:id/upload',
    postApiV1CreditsIdUploadHandler(async (c, { param, query, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/credits/:credit/:action',
    getApiV1CreditsCreditActionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/documents/:document',
    getApiV1DocumentsDocumentHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/documents/:document',
    putApiV1DocumentsDocumentHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/documents/:document',
    deleteApiV1DocumentsDocumentHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/documents/:document/edit',
    getApiV1DocumentsDocumentEditHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/documents/bulk',
    postApiV1DocumentsBulkHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/tags',
    getApiV1TagsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/tags',
    postApiV1TagsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/tags/create',
    getApiV1TagsCreateHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/tags/:id',
    getApiV1TagsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/tags/:id',
    putApiV1TagsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/tags/:id',
    deleteApiV1TagsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/tags/:id/edit',
    getApiV1TagsIdEditHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/tags/bulk',
    postApiV1TagsBulkHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/locations',
    getApiV1LocationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/locations',
    postApiV1LocationsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/locations/:id',
    getApiV1LocationsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/locations/:id',
    putApiV1LocationsIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/locations/:id',
    deleteApiV1LocationsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/locations/:id/edit',
    getApiV1LocationsIdEditHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/locations/create',
    getApiV1LocationsCreateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/locations/bulk',
    postApiV1LocationsBulkHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/recurring_invoices',
    getApiV1RecurringInvoicesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/recurring_invoices',
    postApiV1RecurringInvoicesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/recurring_invoices/:id',
    getApiV1RecurringInvoicesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/recurring_invoices/:id',
    putApiV1RecurringInvoicesIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/recurring_invoices/:id',
    deleteApiV1RecurringInvoicesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/recurring_invoices/:id/edit',
    getApiV1RecurringInvoicesIdEditHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/recurring_invoices/create',
    getApiV1RecurringInvoicesCreateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/recurring_invoices/bulk',
    postApiV1RecurringInvoicesBulkHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/recurring_invoices/:id/upload',
    postApiV1RecurringInvoicesIdUploadHandler(async (c, { param, query, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/tasks',
    getApiV1TasksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/tasks',
    postApiV1TasksHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/tasks/:id',
    getApiV1TasksIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/tasks/:id',
    putApiV1TasksIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/tasks/:id',
    deleteApiV1TasksIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/tasks/:id/edit',
    getApiV1TasksIdEditHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/tasks/create',
    getApiV1TasksCreateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/tasks/bulk',
    postApiV1TasksBulkHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/tasks/:id/upload',
    postApiV1TasksIdUploadHandler(async (c, { param, query, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/tasks/sort',
    postApiV1TasksSortHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/designs/set/default',
    postApiV1DesignsSetDefaultHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/quotes',
    getApiV1QuotesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/quotes',
    postApiV1QuotesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/quotes/:id',
    getApiV1QuotesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/quotes/:id',
    putApiV1QuotesIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/quotes/:id',
    deleteApiV1QuotesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/quotes/:id/edit',
    getApiV1QuotesIdEditHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/quotes/create',
    getApiV1QuotesCreateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/quotes/bulk',
    postApiV1QuotesBulkHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/quotes/:id/:action',
    getApiV1QuotesIdActionHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/quote/:invitation_key/download',
    getApiV1QuoteInvitationKeyDownloadHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/quotes/:id/upload',
    postApiV1QuotesIdUploadHandler(async (c, { param, query, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/invoices',
    getApiV1InvoicesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/invoices',
    postApiV1InvoicesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/invoices/:id',
    getApiV1InvoicesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/invoices/:id',
    putApiV1InvoicesIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/invoices/:id',
    deleteApiV1InvoicesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/invoices/:id/edit',
    getApiV1InvoicesIdEditHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/invoices/create',
    getApiV1InvoicesCreateHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/invoices/bulk',
    postApiV1InvoicesBulkHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/invoices/:id/:action',
    getApiV1InvoicesIdActionHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/invoice/:invitation_key/download',
    getApiV1InvoiceInvitationKeyDownloadHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/invoices/:id/download',
    getApiV1InvoicesIdDownloadHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/invoices/:id/delivery_note',
    getApiV1InvoicesIdDeliveryNoteHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/invoices/:id/upload',
    postApiV1InvoicesIdUploadHandler(async (c, { param, query, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/invoices/:invoice/payment_schedule',
    postApiV1InvoicesInvoicePaymentScheduleHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/invoices/:invoice/payment_schedule',
    deleteApiV1InvoicesInvoicePaymentScheduleHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/invoices/update_reminders',
    postApiV1InvoicesUpdateRemindersHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/projects',
    getApiV1ProjectsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/projects',
    postApiV1ProjectsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/projects/:id',
    getApiV1ProjectsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/projects/:id',
    putApiV1ProjectsIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/projects/:id',
    deleteApiV1ProjectsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/projects/:id/edit',
    getApiV1ProjectsIdEditHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/projects/create',
    getApiV1ProjectsCreateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/projects/bulk',
    postApiV1ProjectsBulkHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/projects/:id/upload',
    postApiV1ProjectsIdUploadHandler(async (c, { param, query, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/vendors',
    getApiV1VendorsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/vendors',
    postApiV1VendorsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/vendors/:id',
    getApiV1VendorsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/vendors/:id',
    putApiV1VendorsIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/vendors/:id',
    deleteApiV1VendorsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/vendors/:id/edit',
    getApiV1VendorsIdEditHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/vendors/create',
    getApiV1VendorsCreateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/vendors/bulk',
    postApiV1VendorsBulkHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/vendors/:id/upload',
    postApiV1VendorsIdUploadHandler(async (c, { param, query, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/payments',
    getApiV1PaymentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/payments',
    postApiV1PaymentsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/payments/:id',
    getApiV1PaymentsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/payments/:id',
    putApiV1PaymentsIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/payments/:id',
    deleteApiV1PaymentsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/payments/:id/edit',
    getApiV1PaymentsIdEditHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/payments/create',
    getApiV1PaymentsCreateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/payments/refund',
    postApiV1PaymentsRefundHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/payments/bulk',
    postApiV1PaymentsBulkHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/payments/:id/upload',
    postApiV1PaymentsIdUploadHandler(async (c, { param, query, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/emails/clientHistory/:client',
    postApiV1EmailsClientHistoryClientHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/emails/entityHistory',
    postApiV1EmailsEntityHistoryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/clients',
    getApiV1ClientsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/clients',
    postApiV1ClientsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/clients/:id',
    getApiV1ClientsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/clients/:id',
    putApiV1ClientsIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/clients/:id',
    deleteApiV1ClientsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/clients/:id/edit',
    getApiV1ClientsIdEditHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/clients/create',
    getApiV1ClientsCreateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/clients/bulk',
    postApiV1ClientsBulkHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/clients/:id/upload',
    postApiV1ClientsIdUploadHandler(async (c, { param, query, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/clients/:id/purge',
    postApiV1ClientsIdPurgeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/clients/:id/:mergeable_client_hashed_id/merge',
    postApiV1ClientsIdMergeableClientHashedIdMergeHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/client_statement',
    postApiV1ClientStatementHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/reactivate_email/:bounce_id',
    postApiV1ReactivateEmailBounceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/clients/:client/updateTaxData',
    postApiV1ClientsClientUpdateTaxDataHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/clients/:client/documents',
    postApiV1ClientsClientDocumentsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/clients/:client/show_settings',
    postApiV1ClientsClientShowSettingsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/clients/:client/vat_status',
    getApiV1ClientsClientVatStatusHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/purchase_orders',
    getApiV1PurchaseOrdersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/purchase_orders',
    postApiV1PurchaseOrdersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/purchase_orders/:id',
    getApiV1PurchaseOrdersIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/purchase_orders/:id',
    putApiV1PurchaseOrdersIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/purchase_orders/:id',
    deleteApiV1PurchaseOrdersIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/purchase_orders/:id/edit',
    getApiV1PurchaseOrdersIdEditHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/purchase_orders/create',
    getApiV1PurchaseOrdersCreateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/purchase_orders/bulk',
    postApiV1PurchaseOrdersBulkHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/purchase_orders/:id/:action',
    getApiV1PurchaseOrdersIdActionHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/purchase_orders/:id/upload',
    postApiV1PurchaseOrdersIdUploadHandler(async (c, { param, query, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/purchase_order/:invitation_key/download',
    getApiV1PurchaseOrderInvitationKeyDownloadHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/charts/chart_summary',
    postApiV1ChartsChartSummaryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/charts/entity_totals',
    postApiV1ChartsEntityTotalsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/charts/analytics_summary',
    postApiV1ChartsAnalyticsSummaryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/charts/analytics_totals',
    postApiV1ChartsAnalyticsTotalsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/charts/cashflow_forecast',
    postApiV1ChartsCashflowForecastHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/charts/client_payment_analytics',
    postApiV1ChartsClientPaymentAnalyticsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/charts/project_analytics/:project',
    postApiV1ChartsProjectAnalyticsProjectHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/charts/project_burnup/:project',
    postApiV1ChartsProjectBurnupProjectHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/products',
    getApiV1ProductsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/products',
    postApiV1ProductsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/products/:id',
    getApiV1ProductsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/products/:id',
    putApiV1ProductsIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/products/:id',
    deleteApiV1ProductsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/products/:id/edit',
    getApiV1ProductsIdEditHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/products/create',
    getApiV1ProductsCreateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/products/bulk',
    postApiV1ProductsBulkHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/products/:id/upload',
    postApiV1ProductsIdUploadHandler(async (c, { param, query, header, form }) => { throw new Error('Not implemented') }),
  )
