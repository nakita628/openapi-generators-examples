import { Hono } from 'hono'
import {
  getV1AccountingCodesHandler,
  postV1AccountingCodesHandler,
  getV1AccountingCodesAcIdHandler,
  putV1AccountingCodesAcIdHandler,
  deleteV1AccountingCodesAcIdHandler,
  putV1AccountingCodesAcIdActivateHandler,
  putV1AccountingCodesAcIdDeactivateHandler,
  getV1AccountingPeriodsHandler,
  postV1AccountingPeriodsHandler,
  getV1AccountingPeriodsApIdHandler,
  putV1AccountingPeriodsApIdHandler,
  deleteV1AccountingPeriodsApIdHandler,
  putV1AccountingPeriodsApIdCloseHandler,
  putV1AccountingPeriodsApIdPendingCloseHandler,
  putV1AccountingPeriodsApIdReopenHandler,
  putV1AccountingPeriodsApIdRunTrialBalanceHandler,
  postV1AccountsHandler,
  postV1AccountsBillingDocumentsFilesDeletionJobsHandler,
  getV1AccountsBillingDocumentsFilesDeletionJobsJobIdHandler,
  getV1AccountsAccountKeyHandler,
  putV1AccountsAccountKeyHandler,
  getV1AccountsAccountKeySummaryHandler,
  postV1AccountsIdBillingDocumentsGenerateHandler,
  postV1ActionAmendHandler,
  postV1ActionCreateHandler,
  postV1ActionDeleteHandler,
  postV1ActionExecuteHandler,
  postV1ActionGenerateHandler,
  postV1ActionQueryHandler,
  postV1ActionQueryMoreHandler,
  postV1ActionSubscribeHandler,
  postV1ActionUpdateHandler,
  getV1AmendmentsSubscriptionsSubscriptionIdHandler,
  getV1AmendmentsAmendmentKeyHandler,
  getV1AsyncJobsJobIdHandler,
  postV1AsyncOrdersHandler,
  postV1AsyncOrdersPreviewHandler,
  postV1AttachmentsHandler,
  getV1AttachmentsAttachmentIdHandler,
  putV1AttachmentsAttachmentIdHandler,
  deleteV1AttachmentsAttachmentIdHandler,
  getV1AttachmentsObjectTypeObjectKeyHandler,
  postV1BillRunsBillRunIdEmailsHandler,
  getV1BillingDocumentsHandler,
  postV1BillingPreviewRunsHandler,
  getV1BillingPreviewRunsBillingPreviewRunIdHandler,
  postV1BulkHandler,
  getV1BulkBulkKeyHandler,
  putV1BulkBulkKeyStopHandler,
  getV1CatalogProductProductIdHandler,
  getV1CatalogProductsHandler,
  postV1CatalogProductsProductIdShareHandler,
  getV1ChargeRevenueSummariesSubscriptionChargesChargeKeyHandler,
  getV1ChargeRevenueSummariesCrsNumberHandler,
  postV1ConnectionsHandler,
  putV1ContactsContactIdScrubHandler,
  getV1CreditmemosHandler,
  postV1CreditmemosHandler,
  getV1CreditmemosCreditMemoIdHandler,
  putV1CreditmemosCreditMemoIdHandler,
  deleteV1CreditmemosCreditMemoIdHandler,
  putV1CreditmemosCreditMemoIdApplyHandler,
  putV1CreditmemosCreditMemoIdCancelHandler,
  postV1CreditmemosCreditMemoIdEmailsHandler,
  postV1CreditmemosCreditMemoIdFilesHandler,
  getV1CreditmemosCreditMemoIdItemsHandler,
  getV1CreditmemosCreditMemoIdItemsCmitemidHandler,
  getV1CreditmemosCreditMemoIdItemsCmitemidTaxationItemsHandler,
  getV1CreditmemosCreditMemoIdPartsHandler,
  getV1CreditmemosCreditMemoIdPartsPartidHandler,
  getV1CreditmemosCreditMemoIdPartsPartidItempartsHandler,
  getV1CreditmemosCreditMemoIdPartsPartidItempartsItempartidHandler,
  postV1CreditmemosCreditMemoIdPdfsHandler,
  putV1CreditmemosCreditMemoIdPostHandler,
  postV1CreditmemosCreditMemoIdTaxationitemsHandler,
  putV1CreditmemosCreditMemoIdUnapplyHandler,
  putV1CreditmemosCreditMemoIdUnpostHandler,
  postV1CreditmemosCreditmemoIdRefundsHandler,
  getV1CustomExchangeRatesCurrencyHandler,
  getV1DebitmemosHandler,
  putV1DebitmemosHandler,
  postV1DebitmemosHandler,
  getV1DebitmemosDebitMemoIdHandler,
  putV1DebitmemosDebitMemoIdHandler,
  deleteV1DebitmemosDebitMemoIdHandler,
  getV1DebitmemosDebitMemoIdApplicationPartsHandler,
  putV1DebitmemosDebitMemoIdCancelHandler,
  postV1DebitmemosDebitMemoIdCollectHandler,
  postV1DebitmemosDebitMemoIdEmailsHandler,
  postV1DebitmemosDebitMemoIdFilesHandler,
  getV1DebitmemosDebitMemoIdItemsHandler,
  getV1DebitmemosDebitMemoIdItemsDmitemidHandler,
  getV1DebitmemosDebitMemoIdItemsDmitemidTaxationItemsHandler,
  postV1DebitmemosDebitMemoIdPdfsHandler,
  putV1DebitmemosDebitMemoIdPostHandler,
  postV1DebitmemosDebitMemoIdTaxationitemsHandler,
  putV1DebitmemosDebitMemoIdUnpostHandler,
  getV1DescribeObjectHandler,
  postV1DocumentPropertiesHandler,
  putV1DocumentPropertiesDocumentPropertiesIdHandler,
  deleteV1DocumentPropertiesDocumentPropertiesIdHandler,
  getV1DocumentPropertiesDocumentTypeDocumentIdHandler,
  getV1EntitiesHandler,
  postV1EntitiesHandler,
  getV1EntitiesIdHandler,
  putV1EntitiesIdHandler,
  deleteV1EntitiesIdHandler,
  putV1EntitiesIdProvisionHandler,
  getV1EntityConnectionsHandler,
  postV1EntityConnectionsHandler,
  putV1EntityConnectionsConnectionIdAcceptHandler,
  putV1EntityConnectionsConnectionIdDenyHandler,
  putV1EntityConnectionsConnectionIdDisconnectHandler,
  getV1FilesFileIdHandler,
  postV1GatewaySettlementPaymentsPaymentIdChargebackHandler,
  postV1GatewaySettlementPaymentsPaymentIdRejectHandler,
  postV1GatewaySettlementPaymentsPaymentIdSettleHandler,
  postV1HmacSignaturesHandler,
  getV1HostedpagesHandler,
  putV1InvoicesHandler,
  postV1InvoicesHandler,
  putV1InvoicesInvoiceIdHandler,
  getV1InvoicesInvoiceIdApplicationPartsHandler,
  postV1InvoicesInvoiceIdCreditmemosHandler,
  postV1InvoicesInvoiceIdDebitmemosHandler,
  postV1InvoicesInvoiceIdEmailsHandler,
  getV1InvoicesInvoiceIdFilesHandler,
  postV1InvoicesInvoiceIdFilesHandler,
  getV1InvoicesInvoiceIdItemsHandler,
  getV1InvoicesInvoiceIdItemsItemIdTaxationItemsHandler,
  putV1InvoicesInvoiceIdReverseHandler,
  putV1InvoicesInvoiceIdWriteOffHandler,
  postV1JournalEntriesHandler,
  getV1JournalEntriesJournalRunsJrNumberHandler,
  getV1JournalEntriesJeNumberHandler,
  deleteV1JournalEntriesJeNumberHandler,
  putV1JournalEntriesJeNumberBasicInformationHandler,
  putV1JournalEntriesJeNumberCancelHandler,
  postV1JournalRunsHandler,
  getV1JournalRunsJrNumberHandler,
  deleteV1JournalRunsJrNumberHandler,
  putV1JournalRunsJrNumberCancelHandler,
  getV1NotificationHistoryCalloutHandler,
  getV1NotificationHistoryEmailHandler,
  postV1ObjectAccountHandler,
  getV1ObjectAccountIdHandler,
  putV1ObjectAccountIdHandler,
  deleteV1ObjectAccountIdHandler,
  getV1ObjectAmendmentIdHandler,
  putV1ObjectAmendmentIdHandler,
  deleteV1ObjectAmendmentIdHandler,
  postV1ObjectBillRunHandler,
  getV1ObjectBillRunIdHandler,
  putV1ObjectBillRunIdHandler,
  deleteV1ObjectBillRunIdHandler,
  getV1ObjectCommunicationProfileIdHandler,
  postV1ObjectContactHandler,
  getV1ObjectContactIdHandler,
  putV1ObjectContactIdHandler,
  deleteV1ObjectContactIdHandler,
  postV1ObjectCreditBalanceAdjustmentHandler,
  getV1ObjectCreditBalanceAdjustmentIdHandler,
  putV1ObjectCreditBalanceAdjustmentIdHandler,
  postV1ObjectExportHandler,
  getV1ObjectExportIdHandler,
  postV1ObjectFeatureHandler,
  getV1ObjectFeatureIdHandler,
  putV1ObjectFeatureIdHandler,
  deleteV1ObjectFeatureIdHandler,
  postV1ObjectImportHandler,
  getV1ObjectImportIdHandler,
  postV1ObjectInvoiceAdjustmentHandler,
  getV1ObjectInvoiceAdjustmentIdHandler,
  putV1ObjectInvoiceAdjustmentIdHandler,
  deleteV1ObjectInvoiceAdjustmentIdHandler,
  getV1ObjectInvoiceItemAdjustmentIdHandler,
  deleteV1ObjectInvoiceItemAdjustmentIdHandler,
  getV1ObjectInvoiceItemIdHandler,
  postV1ObjectInvoicePaymentHandler,
  getV1ObjectInvoicePaymentIdHandler,
  putV1ObjectInvoicePaymentIdHandler,
  getV1ObjectInvoiceSplitItemIdHandler,
  getV1ObjectInvoiceSplitIdHandler,
  getV1ObjectInvoiceIdHandler,
  putV1ObjectInvoiceIdHandler,
  deleteV1ObjectInvoiceIdHandler,
  postV1ObjectPaymentHandler,
  postV1ObjectPaymentMethodHandler,
  getV1ObjectPaymentMethodSnapshotIdHandler,
  getV1ObjectPaymentMethodTransactionLogIdHandler,
  getV1ObjectPaymentMethodIdHandler,
  putV1ObjectPaymentMethodIdHandler,
  deleteV1ObjectPaymentMethodIdHandler,
  getV1ObjectPaymentTransactionLogIdHandler,
  getV1ObjectPaymentIdHandler,
  putV1ObjectPaymentIdHandler,
  deleteV1ObjectPaymentIdHandler,
  postV1ObjectProductHandler,
  getV1ObjectProductFeatureIdHandler,
  deleteV1ObjectProductFeatureIdHandler,
  postV1ObjectProductRatePlanHandler,
  postV1ObjectProductRatePlanChargeHandler,
  getV1ObjectProductRatePlanChargeTierIdHandler,
  putV1ObjectProductRatePlanChargeTierIdHandler,
  getV1ObjectProductRatePlanChargeIdHandler,
  putV1ObjectProductRatePlanChargeIdHandler,
  deleteV1ObjectProductRatePlanChargeIdHandler,
  getV1ObjectProductRatePlanIdHandler,
  putV1ObjectProductRatePlanIdHandler,
  deleteV1ObjectProductRatePlanIdHandler,
  getV1ObjectProductIdHandler,
  putV1ObjectProductIdHandler,
  deleteV1ObjectProductIdHandler,
  getV1ObjectRatePlanChargeTierIdHandler,
  getV1ObjectRatePlanChargeIdHandler,
  putV1ObjectRatePlanChargeIdHandler,
  getV1ObjectRatePlanIdHandler,
  postV1ObjectRefundHandler,
  getV1ObjectRefundInvoicePaymentIdHandler,
  getV1ObjectRefundTransactionLogIdHandler,
  getV1ObjectRefundIdHandler,
  putV1ObjectRefundIdHandler,
  deleteV1ObjectRefundIdHandler,
  getV1ObjectSubscriptionProductFeatureIdHandler,
  getV1ObjectSubscriptionIdHandler,
  putV1ObjectSubscriptionIdHandler,
  deleteV1ObjectSubscriptionIdHandler,
  postV1ObjectTaxationItemHandler,
  getV1ObjectTaxationItemIdHandler,
  putV1ObjectTaxationItemIdHandler,
  deleteV1ObjectTaxationItemIdHandler,
  postV1ObjectUnitOfMeasureHandler,
  getV1ObjectUnitOfMeasureIdHandler,
  putV1ObjectUnitOfMeasureIdHandler,
  deleteV1ObjectUnitOfMeasureIdHandler,
  postV1ObjectUsageHandler,
  getV1ObjectUsageIdHandler,
  putV1ObjectUsageIdHandler,
  deleteV1ObjectUsageIdHandler,
  postV1OperationsBillingPreviewHandler,
  postV1OperationsInvoiceCollectHandler,
  postV1OrderLineItemsBulkHandler,
  getV1OrderLineItemsItemIdHandler,
  putV1OrderLineItemsItemIdHandler,
  getV1OrdersHandler,
  postV1OrdersHandler,
  getV1OrdersInvoiceOwnerAccountNumberHandler,
  postV1OrdersPreviewHandler,
  getV1OrdersSubscriptionSubscriptionNumberHandler,
  getV1OrdersSubscriptionOwnerAccountNumberHandler,
  getV1OrdersTermSubscriptionNumberHandler,
  getV1OrdersOrderNumberHandler,
  deleteV1OrdersOrderNumberHandler,
  putV1OrdersOrderNumberCustomFieldsHandler,
  getV1OrdersOrderNumberEvergreenMetricsSubscriptionNumberHandler,
  getV1OrdersOrderNumberRampMetricsHandler,
  putV1OrdersOrderNumberTriggerDatesHandler,
  postV1PaymentMethodsHandler,
  postV1PaymentMethodsCreditCardsHandler,
  getV1PaymentMethodsCreditCardsAccountsAccountKeyHandler,
  putV1PaymentMethodsCreditCardsPaymentMethodIdHandler,
  postV1PaymentMethodsDecryptionHandler,
  getV1PaymentMethodsPaymentMethodIdHandler,
  putV1PaymentMethodsPaymentMethodIdHandler,
  deleteV1PaymentMethodsPaymentMethodIdHandler,
  postV1PaymentMethodsPaymentMethodIdAuthorizeHandler,
  getV1PaymentMethodsPaymentMethodIdProfilesHandler,
  postV1PaymentMethodsPaymentMethodIdProfilesHandler,
  postV1PaymentMethodsPaymentMethodIdProfilesProfileNumberCancelHandler,
  postV1PaymentMethodsPaymentMethodIdProfilesProfileNumberExpireHandler,
  putV1PaymentMethodsPaymentMethodIdScrubHandler,
  putV1PaymentMethodsPaymentMethodIdVerifyHandler,
  postV1PaymentMethodsPaymentMethodIdVoidAuthorizeHandler,
  getV1PaymentRunsHandler,
  postV1PaymentRunsHandler,
  getV1PaymentRunsPaymentRunIdHandler,
  putV1PaymentRunsPaymentRunIdHandler,
  deleteV1PaymentRunsPaymentRunIdHandler,
  getV1PaymentRunsPaymentRunIdDataHandler,
  getV1PaymentRunsPaymentRunIdSummaryHandler,
  getV1PaymentgatewaysHandler,
  getV1PaymentsHandler,
  postV1PaymentsHandler,
  getV1PaymentsPaymentIdHandler,
  putV1PaymentsPaymentIdHandler,
  deleteV1PaymentsPaymentIdHandler,
  putV1PaymentsPaymentIdApplyHandler,
  putV1PaymentsPaymentIdCancelHandler,
  getV1PaymentsPaymentIdPartsHandler,
  getV1PaymentsPaymentIdPartsPartidHandler,
  getV1PaymentsPaymentIdPartsPartidItempartsHandler,
  getV1PaymentsPaymentIdPartsPartidItempartsItempartidHandler,
  postV1PaymentsPaymentIdRefundsHandler,
  putV1PaymentsPaymentIdTransferHandler,
  putV1PaymentsPaymentIdUnapplyHandler,
  postV1QuotesDocumentHandler,
  getV1RampsRampNumberHandler,
  getV1RampsRampNumberRampMetricsHandler,
  getV1RateplanProductIdProductRatePlanHandler,
  getV1RefundsHandler,
  postV1RefundsRefundIdReconcileHandler,
  getV1RefundsRefundIdHandler,
  putV1RefundsRefundIdHandler,
  deleteV1RefundsRefundIdHandler,
  putV1RefundsRefundIdCancelHandler,
  getV1RefundsRefundIdPartsHandler,
  getV1RefundsRefundIdPartsRefundpartidHandler,
  getV1RefundsRefundIdPartsRefundpartidItempartsHandler,
  getV1RefundsRefundIdPartsRefundpartidItempartsItempartidHandler,
  getV1RevenueEventsRevenueSchedulesRsNumberHandler,
  getV1RevenueEventsEventNumberHandler,
  getV1RevenueItemsChargeRevenueSummariesCrsNumberHandler,
  getV1RevenueItemsRevenueEventsEventNumberHandler,
  putV1RevenueItemsRevenueEventsEventNumberHandler,
  getV1RevenueItemsRevenueSchedulesRsNumberHandler,
  putV1RevenueItemsRevenueSchedulesRsNumberHandler,
  getV1RevenueRecognitionRulesProductChargesChargeKeyHandler,
  getV1RevenueRecognitionRulesSubscriptionChargesChargeKeyHandler,
  getV1RevenueSchedulesCreditMemoItemsCmiIdHandler,
  postV1RevenueSchedulesCreditMemoItemsCmiIdHandler,
  postV1RevenueSchedulesCreditMemoItemsCmiIdDistributeRevenueWithDateRangeHandler,
  getV1RevenueSchedulesDebitMemoItemsDmiIdHandler,
  postV1RevenueSchedulesDebitMemoItemsDmiIdHandler,
  postV1RevenueSchedulesDebitMemoItemsDmiIdDistributeRevenueWithDateRangeHandler,
  getV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKeyHandler,
  postV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKeyHandler,
  postV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKeyDistributeRevenueWithDateRangeHandler,
  getV1RevenueSchedulesInvoiceItemsInvoiceItemIdHandler,
  postV1RevenueSchedulesInvoiceItemsInvoiceItemIdHandler,
  postV1RevenueSchedulesInvoiceItemsInvoiceItemIdDistributeRevenueWithDateRangeHandler,
  getV1RevenueSchedulesProductChargesChargeKeyAccountKeyHandler,
  getV1RevenueSchedulesSubscriptionChargesChargeKeyHandler,
  postV1RevenueSchedulesSubscriptionChargesChargeKeyHandler,
  getV1RevenueSchedulesRsNumberHandler,
  deleteV1RevenueSchedulesRsNumberHandler,
  putV1RevenueSchedulesRsNumberBasicInformationHandler,
  putV1RevenueSchedulesRsNumberDistributeRevenueAcrossAccountingPeriodsHandler,
  putV1RevenueSchedulesRsNumberDistributeRevenueOnSpecificDateHandler,
  putV1RevenueSchedulesRsNumberDistributeRevenueWithDateRangeHandler,
  putV1RevproAccountingCodesHandler,
  postV1RsaSignaturesHandler,
  postV1RsaSignaturesDecryptHandler,
  getV1SequenceSetsHandler,
  postV1SequenceSetsHandler,
  getV1SequenceSetsIdHandler,
  putV1SequenceSetsIdHandler,
  deleteV1SequenceSetsIdHandler,
  getV1SettingsFinanceRevenueAutomationStartDateHandler,
  postV1SubscriptionsHandler,
  getV1SubscriptionsAccountsAccountKeyHandler,
  postV1SubscriptionsPreviewHandler,
  getV1SubscriptionsSubscriptionKeyHandler,
  putV1SubscriptionsSubscriptionKeyHandler,
  putV1SubscriptionsSubscriptionKeyCancelHandler,
  putV1SubscriptionsSubscriptionKeyRenewHandler,
  putV1SubscriptionsSubscriptionKeyResumeHandler,
  putV1SubscriptionsSubscriptionKeySuspendHandler,
  getV1SubscriptionsSubscriptionKeyVersionsVersionHandler,
  getV1SubscriptionsSubscriptionKeyRampMetricsHandler,
  getV1SubscriptionsSubscriptionKeyRampsHandler,
  putV1SubscriptionsSubscriptionNumberCustomFieldsHandler,
  putV1SubscriptionsSubscriptionNumberVersionsVersionCustomFieldsHandler,
  getV1TaxationitemsIdHandler,
  putV1TaxationitemsIdHandler,
  deleteV1TaxationitemsIdHandler,
  getV1TransactionsInvoicesAccountsAccountKeyHandler,
  getV1TransactionsPaymentsAccountsAccountKeyHandler,
  postV1UsageHandler,
  getV1UsageAccountsAccountKeyHandler,
  putV1UsersUsernameAcceptAccessHandler,
  getV1UsersUsernameAccessibleEntitiesHandler,
  putV1UsersUsernameDenyAccessHandler,
  putV1UsersUsernameRequestAccessHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/accounting-codes',
    getV1AccountingCodesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/accounting-codes',
    postV1AccountingCodesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounting-codes/:ac-id',
    getV1AccountingCodesAcIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/accounting-codes/:ac-id',
    putV1AccountingCodesAcIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/accounting-codes/:ac-id',
    deleteV1AccountingCodesAcIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/accounting-codes/:ac-id/activate',
    putV1AccountingCodesAcIdActivateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/accounting-codes/:ac-id/deactivate',
    putV1AccountingCodesAcIdDeactivateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounting-periods',
    getV1AccountingPeriodsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/accounting-periods',
    postV1AccountingPeriodsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounting-periods/:ap-id',
    getV1AccountingPeriodsApIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/accounting-periods/:ap-id',
    putV1AccountingPeriodsApIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/accounting-periods/:ap-id',
    deleteV1AccountingPeriodsApIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/accounting-periods/:ap-id/close',
    putV1AccountingPeriodsApIdCloseHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/accounting-periods/:ap-id/pending-close',
    putV1AccountingPeriodsApIdPendingCloseHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/accounting-periods/:ap-id/reopen',
    putV1AccountingPeriodsApIdReopenHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/accounting-periods/:ap-id/run-trial-balance',
    putV1AccountingPeriodsApIdRunTrialBalanceHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/accounts',
    postV1AccountsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/accounts/billing-documents/files/deletion-jobs',
    postV1AccountsBillingDocumentsFilesDeletionJobsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/billing-documents/files/deletion-jobs/:jobId',
    getV1AccountsBillingDocumentsFilesDeletionJobsJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/:account-key',
    getV1AccountsAccountKeyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/accounts/:account-key',
    putV1AccountsAccountKeyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accounts/:account-key/summary',
    getV1AccountsAccountKeySummaryHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/accounts/:id/billing-documents/generate',
    postV1AccountsIdBillingDocumentsGenerateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/action/amend',
    postV1ActionAmendHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/action/create',
    postV1ActionCreateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/action/delete',
    postV1ActionDeleteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/action/execute',
    postV1ActionExecuteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/action/generate',
    postV1ActionGenerateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/action/query',
    postV1ActionQueryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/action/queryMore',
    postV1ActionQueryMoreHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/action/subscribe',
    postV1ActionSubscribeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/action/update',
    postV1ActionUpdateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/amendments/subscriptions/:subscription-id',
    getV1AmendmentsSubscriptionsSubscriptionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/amendments/:amendment-key',
    getV1AmendmentsAmendmentKeyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/async-jobs/:jobId',
    getV1AsyncJobsJobIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/async/orders',
    postV1AsyncOrdersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/async/orders/preview',
    postV1AsyncOrdersPreviewHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/attachments',
    postV1AttachmentsHandler(async (c, { query, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/attachments/:attachment-id',
    getV1AttachmentsAttachmentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/attachments/:attachment-id',
    putV1AttachmentsAttachmentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/attachments/:attachment-id',
    deleteV1AttachmentsAttachmentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/attachments/:object-type/:object-key',
    getV1AttachmentsObjectTypeObjectKeyHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/bill-runs/:billRunId/emails',
    postV1BillRunsBillRunIdEmailsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/billing-documents',
    getV1BillingDocumentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/billing-preview-runs',
    postV1BillingPreviewRunsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/billing-preview-runs/:billingPreviewRunId',
    getV1BillingPreviewRunsBillingPreviewRunIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/bulk',
    postV1BulkHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/bulk/:bulk-key',
    getV1BulkBulkKeyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/bulk/:bulk-key/stop',
    putV1BulkBulkKeyStopHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/catalog/product/:product-id',
    getV1CatalogProductProductIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/catalog/products',
    getV1CatalogProductsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/catalog/products/:product-id/share',
    postV1CatalogProductsProductIdShareHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/charge-revenue-summaries/subscription-charges/:charge-key',
    getV1ChargeRevenueSummariesSubscriptionChargesChargeKeyHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/charge-revenue-summaries/:crs-number',
    getV1ChargeRevenueSummariesCrsNumberHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/connections',
    postV1ConnectionsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/contacts/:contactId/scrub',
    putV1ContactsContactIdScrubHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/creditmemos',
    getV1CreditmemosHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/creditmemos',
    postV1CreditmemosHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/creditmemos/:creditMemoId',
    getV1CreditmemosCreditMemoIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/creditmemos/:creditMemoId',
    putV1CreditmemosCreditMemoIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/creditmemos/:creditMemoId',
    deleteV1CreditmemosCreditMemoIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/creditmemos/:creditMemoId/apply',
    putV1CreditmemosCreditMemoIdApplyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/creditmemos/:creditMemoId/cancel',
    putV1CreditmemosCreditMemoIdCancelHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/creditmemos/:creditMemoId/emails',
    postV1CreditmemosCreditMemoIdEmailsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/creditmemos/:creditMemoId/files',
    postV1CreditmemosCreditMemoIdFilesHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/creditmemos/:creditMemoId/items',
    getV1CreditmemosCreditMemoIdItemsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/creditmemos/:creditMemoId/items/:cmitemid',
    getV1CreditmemosCreditMemoIdItemsCmitemidHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/creditmemos/:creditMemoId/items/:cmitemid/taxation-items',
    getV1CreditmemosCreditMemoIdItemsCmitemidTaxationItemsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/creditmemos/:creditMemoId/parts',
    getV1CreditmemosCreditMemoIdPartsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/creditmemos/:creditMemoId/parts/:partid',
    getV1CreditmemosCreditMemoIdPartsPartidHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/creditmemos/:creditMemoId/parts/:partid/itemparts',
    getV1CreditmemosCreditMemoIdPartsPartidItempartsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/creditmemos/:creditMemoId/parts/:partid/itemparts/:itempartid',
    getV1CreditmemosCreditMemoIdPartsPartidItempartsItempartidHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/creditmemos/:creditMemoId/pdfs',
    postV1CreditmemosCreditMemoIdPdfsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/creditmemos/:creditMemoId/post',
    putV1CreditmemosCreditMemoIdPostHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/creditmemos/:creditMemoId/taxationitems',
    postV1CreditmemosCreditMemoIdTaxationitemsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/creditmemos/:creditMemoId/unapply',
    putV1CreditmemosCreditMemoIdUnapplyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/creditmemos/:creditMemoId/unpost',
    putV1CreditmemosCreditMemoIdUnpostHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/creditmemos/:creditmemoId/refunds',
    postV1CreditmemosCreditmemoIdRefundsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/custom-exchange-rates/:currency',
    getV1CustomExchangeRatesCurrencyHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/debitmemos',
    getV1DebitmemosHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/debitmemos',
    putV1DebitmemosHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/debitmemos',
    postV1DebitmemosHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/debitmemos/:debitMemoId',
    getV1DebitmemosDebitMemoIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/debitmemos/:debitMemoId',
    putV1DebitmemosDebitMemoIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/debitmemos/:debitMemoId',
    deleteV1DebitmemosDebitMemoIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/debitmemos/:debitMemoId/application-parts',
    getV1DebitmemosDebitMemoIdApplicationPartsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/debitmemos/:debitMemoId/cancel',
    putV1DebitmemosDebitMemoIdCancelHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/debitmemos/:debitMemoId/collect',
    postV1DebitmemosDebitMemoIdCollectHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/debitmemos/:debitMemoId/emails',
    postV1DebitmemosDebitMemoIdEmailsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/debitmemos/:debitMemoId/files',
    postV1DebitmemosDebitMemoIdFilesHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/debitmemos/:debitMemoId/items',
    getV1DebitmemosDebitMemoIdItemsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/debitmemos/:debitMemoId/items/:dmitemid',
    getV1DebitmemosDebitMemoIdItemsDmitemidHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/debitmemos/:debitMemoId/items/:dmitemid/taxation-items',
    getV1DebitmemosDebitMemoIdItemsDmitemidTaxationItemsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/debitmemos/:debitMemoId/pdfs',
    postV1DebitmemosDebitMemoIdPdfsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/debitmemos/:debitMemoId/post',
    putV1DebitmemosDebitMemoIdPostHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/debitmemos/:debitMemoId/taxationitems',
    postV1DebitmemosDebitMemoIdTaxationitemsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/debitmemos/:debitMemoId/unpost',
    putV1DebitmemosDebitMemoIdUnpostHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/describe/:object',
    getV1DescribeObjectHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/document-properties',
    postV1DocumentPropertiesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/document-properties/:documentPropertiesId',
    putV1DocumentPropertiesDocumentPropertiesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/document-properties/:documentPropertiesId',
    deleteV1DocumentPropertiesDocumentPropertiesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/document-properties/:documentType/:documentId',
    getV1DocumentPropertiesDocumentTypeDocumentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/entities',
    getV1EntitiesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/entities',
    postV1EntitiesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/entities/:id',
    getV1EntitiesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/entities/:id',
    putV1EntitiesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/entities/:id',
    deleteV1EntitiesIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/entities/:id/provision',
    putV1EntitiesIdProvisionHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/entity-connections',
    getV1EntityConnectionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/entity-connections',
    postV1EntityConnectionsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/entity-connections/:connection-id/accept',
    putV1EntityConnectionsConnectionIdAcceptHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/entity-connections/:connection-id/deny',
    putV1EntityConnectionsConnectionIdDenyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/entity-connections/:connection-id/disconnect',
    putV1EntityConnectionsConnectionIdDisconnectHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/files/:file-id',
    getV1FilesFileIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/gateway-settlement/payments/:payment-id/chargeback',
    postV1GatewaySettlementPaymentsPaymentIdChargebackHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/gateway-settlement/payments/:payment-id/reject',
    postV1GatewaySettlementPaymentsPaymentIdRejectHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/gateway-settlement/payments/:payment-id/settle',
    postV1GatewaySettlementPaymentsPaymentIdSettleHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/hmac-signatures',
    postV1HmacSignaturesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/hostedpages',
    getV1HostedpagesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/invoices',
    putV1InvoicesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/invoices',
    postV1InvoicesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/invoices/:invoiceId',
    putV1InvoicesInvoiceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/invoices/:invoiceId/application-parts',
    getV1InvoicesInvoiceIdApplicationPartsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/invoices/:invoiceId/creditmemos',
    postV1InvoicesInvoiceIdCreditmemosHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/invoices/:invoiceId/debitmemos',
    postV1InvoicesInvoiceIdDebitmemosHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/invoices/:invoiceId/emails',
    postV1InvoicesInvoiceIdEmailsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/invoices/:invoiceId/files',
    getV1InvoicesInvoiceIdFilesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/invoices/:invoiceId/files',
    postV1InvoicesInvoiceIdFilesHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/invoices/:invoiceId/items',
    getV1InvoicesInvoiceIdItemsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/invoices/:invoiceId/items/:itemId/taxation-items',
    getV1InvoicesInvoiceIdItemsItemIdTaxationItemsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/invoices/:invoiceId/reverse',
    putV1InvoicesInvoiceIdReverseHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/invoices/:invoiceId/write-off',
    putV1InvoicesInvoiceIdWriteOffHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/journal-entries',
    postV1JournalEntriesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/journal-entries/journal-runs/:jr-number',
    getV1JournalEntriesJournalRunsJrNumberHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/journal-entries/:je-number',
    getV1JournalEntriesJeNumberHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/journal-entries/:je-number',
    deleteV1JournalEntriesJeNumberHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/journal-entries/:je-number/basic-information',
    putV1JournalEntriesJeNumberBasicInformationHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/journal-entries/:je-number/cancel',
    putV1JournalEntriesJeNumberCancelHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/journal-runs',
    postV1JournalRunsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/journal-runs/:jr-number',
    getV1JournalRunsJrNumberHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/journal-runs/:jr-number',
    deleteV1JournalRunsJrNumberHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/journal-runs/:jr-number/cancel',
    putV1JournalRunsJrNumberCancelHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/notification-history/callout',
    getV1NotificationHistoryCalloutHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/notification-history/email',
    getV1NotificationHistoryEmailHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/object/account',
    postV1ObjectAccountHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/object/account/:id',
    getV1ObjectAccountIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/object/account/:id',
    putV1ObjectAccountIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/object/account/:id',
    deleteV1ObjectAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/object/amendment/:id',
    getV1ObjectAmendmentIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/object/amendment/:id',
    putV1ObjectAmendmentIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/object/amendment/:id',
    deleteV1ObjectAmendmentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/object/bill-run',
    postV1ObjectBillRunHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/object/bill-run/:id',
    getV1ObjectBillRunIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/object/bill-run/:id',
    putV1ObjectBillRunIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/object/bill-run/:id',
    deleteV1ObjectBillRunIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/object/communication-profile/:id',
    getV1ObjectCommunicationProfileIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/object/contact',
    postV1ObjectContactHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/object/contact/:id',
    getV1ObjectContactIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/object/contact/:id',
    putV1ObjectContactIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/object/contact/:id',
    deleteV1ObjectContactIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/object/credit-balance-adjustment',
    postV1ObjectCreditBalanceAdjustmentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/object/credit-balance-adjustment/:id',
    getV1ObjectCreditBalanceAdjustmentIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/object/credit-balance-adjustment/:id',
    putV1ObjectCreditBalanceAdjustmentIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/object/export',
    postV1ObjectExportHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/object/export/:id',
    getV1ObjectExportIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/object/feature',
    postV1ObjectFeatureHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/object/feature/:id',
    getV1ObjectFeatureIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/object/feature/:id',
    putV1ObjectFeatureIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/object/feature/:id',
    deleteV1ObjectFeatureIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/object/import',
    postV1ObjectImportHandler(async (c, { query, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/object/import/:id',
    getV1ObjectImportIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/object/invoice-adjustment',
    postV1ObjectInvoiceAdjustmentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/object/invoice-adjustment/:id',
    getV1ObjectInvoiceAdjustmentIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/object/invoice-adjustment/:id',
    putV1ObjectInvoiceAdjustmentIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/object/invoice-adjustment/:id',
    deleteV1ObjectInvoiceAdjustmentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/object/invoice-item-adjustment/:id',
    getV1ObjectInvoiceItemAdjustmentIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/object/invoice-item-adjustment/:id',
    deleteV1ObjectInvoiceItemAdjustmentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/object/invoice-item/:id',
    getV1ObjectInvoiceItemIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/object/invoice-payment',
    postV1ObjectInvoicePaymentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/object/invoice-payment/:id',
    getV1ObjectInvoicePaymentIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/object/invoice-payment/:id',
    putV1ObjectInvoicePaymentIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/object/invoice-split-item/:id',
    getV1ObjectInvoiceSplitItemIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/object/invoice-split/:id',
    getV1ObjectInvoiceSplitIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/object/invoice/:id',
    getV1ObjectInvoiceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/object/invoice/:id',
    putV1ObjectInvoiceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/object/invoice/:id',
    deleteV1ObjectInvoiceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/object/payment',
    postV1ObjectPaymentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/object/payment-method',
    postV1ObjectPaymentMethodHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/object/payment-method-snapshot/:id',
    getV1ObjectPaymentMethodSnapshotIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/object/payment-method-transaction-log/:id',
    getV1ObjectPaymentMethodTransactionLogIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/object/payment-method/:id',
    getV1ObjectPaymentMethodIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/object/payment-method/:id',
    putV1ObjectPaymentMethodIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/object/payment-method/:id',
    deleteV1ObjectPaymentMethodIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/object/payment-transaction-log/:id',
    getV1ObjectPaymentTransactionLogIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/object/payment/:id',
    getV1ObjectPaymentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/object/payment/:id',
    putV1ObjectPaymentIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/object/payment/:id',
    deleteV1ObjectPaymentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/object/product',
    postV1ObjectProductHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/object/product-feature/:id',
    getV1ObjectProductFeatureIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/object/product-feature/:id',
    deleteV1ObjectProductFeatureIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/object/product-rate-plan',
    postV1ObjectProductRatePlanHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/object/product-rate-plan-charge',
    postV1ObjectProductRatePlanChargeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/object/product-rate-plan-charge-tier/:id',
    getV1ObjectProductRatePlanChargeTierIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/object/product-rate-plan-charge-tier/:id',
    putV1ObjectProductRatePlanChargeTierIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/object/product-rate-plan-charge/:id',
    getV1ObjectProductRatePlanChargeIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/object/product-rate-plan-charge/:id',
    putV1ObjectProductRatePlanChargeIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/object/product-rate-plan-charge/:id',
    deleteV1ObjectProductRatePlanChargeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/object/product-rate-plan/:id',
    getV1ObjectProductRatePlanIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/object/product-rate-plan/:id',
    putV1ObjectProductRatePlanIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/object/product-rate-plan/:id',
    deleteV1ObjectProductRatePlanIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/object/product/:id',
    getV1ObjectProductIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/object/product/:id',
    putV1ObjectProductIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/object/product/:id',
    deleteV1ObjectProductIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/object/rate-plan-charge-tier/:id',
    getV1ObjectRatePlanChargeTierIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/object/rate-plan-charge/:id',
    getV1ObjectRatePlanChargeIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/object/rate-plan-charge/:id',
    putV1ObjectRatePlanChargeIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/object/rate-plan/:id',
    getV1ObjectRatePlanIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/object/refund',
    postV1ObjectRefundHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/object/refund-invoice-payment/:id',
    getV1ObjectRefundInvoicePaymentIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/object/refund-transaction-log/:id',
    getV1ObjectRefundTransactionLogIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/object/refund/:id',
    getV1ObjectRefundIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/object/refund/:id',
    putV1ObjectRefundIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/object/refund/:id',
    deleteV1ObjectRefundIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/object/subscription-product-feature/:id',
    getV1ObjectSubscriptionProductFeatureIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/object/subscription/:id',
    getV1ObjectSubscriptionIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/object/subscription/:id',
    putV1ObjectSubscriptionIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/object/subscription/:id',
    deleteV1ObjectSubscriptionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/object/taxation-item',
    postV1ObjectTaxationItemHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/object/taxation-item/:id',
    getV1ObjectTaxationItemIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/object/taxation-item/:id',
    putV1ObjectTaxationItemIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/object/taxation-item/:id',
    deleteV1ObjectTaxationItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/object/unit-of-measure',
    postV1ObjectUnitOfMeasureHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/object/unit-of-measure/:id',
    getV1ObjectUnitOfMeasureIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/object/unit-of-measure/:id',
    putV1ObjectUnitOfMeasureIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/object/unit-of-measure/:id',
    deleteV1ObjectUnitOfMeasureIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/object/usage',
    postV1ObjectUsageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/object/usage/:id',
    getV1ObjectUsageIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/object/usage/:id',
    putV1ObjectUsageIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/object/usage/:id',
    deleteV1ObjectUsageIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/operations/billing-preview',
    postV1OperationsBillingPreviewHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/operations/invoice-collect',
    postV1OperationsInvoiceCollectHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/order-line-items/bulk',
    postV1OrderLineItemsBulkHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/order-line-items/:itemId',
    getV1OrderLineItemsItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/order-line-items/:itemId',
    putV1OrderLineItemsItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/orders',
    getV1OrdersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/orders',
    postV1OrdersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/orders/invoiceOwner/:accountNumber',
    getV1OrdersInvoiceOwnerAccountNumberHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/orders/preview',
    postV1OrdersPreviewHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/orders/subscription/:subscriptionNumber',
    getV1OrdersSubscriptionSubscriptionNumberHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/orders/subscriptionOwner/:accountNumber',
    getV1OrdersSubscriptionOwnerAccountNumberHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/orders/term/:subscriptionNumber',
    getV1OrdersTermSubscriptionNumberHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/orders/:orderNumber',
    getV1OrdersOrderNumberHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/orders/:orderNumber',
    deleteV1OrdersOrderNumberHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/orders/:orderNumber/customFields',
    putV1OrdersOrderNumberCustomFieldsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/orders/:orderNumber/evergreenMetrics/:subscriptionNumber',
    getV1OrdersOrderNumberEvergreenMetricsSubscriptionNumberHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/orders/:orderNumber/ramp-metrics',
    getV1OrdersOrderNumberRampMetricsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/orders/:orderNumber/triggerDates',
    putV1OrdersOrderNumberTriggerDatesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/payment-methods',
    postV1PaymentMethodsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/payment-methods/credit-cards',
    postV1PaymentMethodsCreditCardsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/payment-methods/credit-cards/accounts/:account-key',
    getV1PaymentMethodsCreditCardsAccountsAccountKeyHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/payment-methods/credit-cards/:payment-method-id',
    putV1PaymentMethodsCreditCardsPaymentMethodIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/payment-methods/decryption',
    postV1PaymentMethodsDecryptionHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/payment-methods/:payment-method-id',
    getV1PaymentMethodsPaymentMethodIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/payment-methods/:payment-method-id',
    putV1PaymentMethodsPaymentMethodIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/payment-methods/:payment-method-id',
    deleteV1PaymentMethodsPaymentMethodIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/payment-methods/:payment-method-id/authorize',
    postV1PaymentMethodsPaymentMethodIdAuthorizeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/payment-methods/:payment-method-id/profiles',
    getV1PaymentMethodsPaymentMethodIdProfilesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/payment-methods/:payment-method-id/profiles',
    postV1PaymentMethodsPaymentMethodIdProfilesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/payment-methods/:payment-method-id/profiles/:profile-number/cancel',
    postV1PaymentMethodsPaymentMethodIdProfilesProfileNumberCancelHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/payment-methods/:payment-method-id/profiles/:profile-number/expire',
    postV1PaymentMethodsPaymentMethodIdProfilesProfileNumberExpireHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/payment-methods/:payment-method-id/scrub',
    putV1PaymentMethodsPaymentMethodIdScrubHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/payment-methods/:payment-method-id/verify',
    putV1PaymentMethodsPaymentMethodIdVerifyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/payment-methods/:payment-method-id/voidAuthorize',
    postV1PaymentMethodsPaymentMethodIdVoidAuthorizeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/payment-runs',
    getV1PaymentRunsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/payment-runs',
    postV1PaymentRunsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/payment-runs/:paymentRunId',
    getV1PaymentRunsPaymentRunIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/payment-runs/:paymentRunId',
    putV1PaymentRunsPaymentRunIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/payment-runs/:paymentRunId',
    deleteV1PaymentRunsPaymentRunIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/payment-runs/:paymentRunId/data',
    getV1PaymentRunsPaymentRunIdDataHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/payment-runs/:paymentRunId/summary',
    getV1PaymentRunsPaymentRunIdSummaryHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/paymentgateways',
    getV1PaymentgatewaysHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/payments',
    getV1PaymentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/payments',
    postV1PaymentsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/payments/:paymentId',
    getV1PaymentsPaymentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/payments/:paymentId',
    putV1PaymentsPaymentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/payments/:paymentId',
    deleteV1PaymentsPaymentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/payments/:paymentId/apply',
    putV1PaymentsPaymentIdApplyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/payments/:paymentId/cancel',
    putV1PaymentsPaymentIdCancelHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/payments/:paymentId/parts',
    getV1PaymentsPaymentIdPartsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/payments/:paymentId/parts/:partid',
    getV1PaymentsPaymentIdPartsPartidHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/payments/:paymentId/parts/:partid/itemparts',
    getV1PaymentsPaymentIdPartsPartidItempartsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/payments/:paymentId/parts/:partid/itemparts/:itempartid',
    getV1PaymentsPaymentIdPartsPartidItempartsItempartidHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/payments/:paymentId/refunds',
    postV1PaymentsPaymentIdRefundsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/payments/:paymentId/transfer',
    putV1PaymentsPaymentIdTransferHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/payments/:paymentId/unapply',
    putV1PaymentsPaymentIdUnapplyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/quotes/document',
    postV1QuotesDocumentHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/ramps/:rampNumber',
    getV1RampsRampNumberHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/ramps/:rampNumber/ramp-metrics',
    getV1RampsRampNumberRampMetricsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/rateplan/:product_id/productRatePlan',
    getV1RateplanProductIdProductRatePlanHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/refunds',
    getV1RefundsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/refunds/:refund-id/reconcile',
    postV1RefundsRefundIdReconcileHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/refunds/:refundId',
    getV1RefundsRefundIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/refunds/:refundId',
    putV1RefundsRefundIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/refunds/:refundId',
    deleteV1RefundsRefundIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/refunds/:refundId/cancel',
    putV1RefundsRefundIdCancelHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/refunds/:refundId/parts',
    getV1RefundsRefundIdPartsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/refunds/:refundId/parts/:refundpartid',
    getV1RefundsRefundIdPartsRefundpartidHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/refunds/:refundId/parts/:refundpartid/itemparts',
    getV1RefundsRefundIdPartsRefundpartidItempartsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/refunds/:refundId/parts/:refundpartid/itemparts/:itempartid',
    getV1RefundsRefundIdPartsRefundpartidItempartsItempartidHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/revenue-events/revenue-schedules/:rs-number',
    getV1RevenueEventsRevenueSchedulesRsNumberHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/revenue-events/:event-number',
    getV1RevenueEventsEventNumberHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/revenue-items/charge-revenue-summaries/:crs-number',
    getV1RevenueItemsChargeRevenueSummariesCrsNumberHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/revenue-items/revenue-events/:event-number',
    getV1RevenueItemsRevenueEventsEventNumberHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/revenue-items/revenue-events/:event-number',
    putV1RevenueItemsRevenueEventsEventNumberHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/revenue-items/revenue-schedules/:rs-number',
    getV1RevenueItemsRevenueSchedulesRsNumberHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/revenue-items/revenue-schedules/:rs-number',
    putV1RevenueItemsRevenueSchedulesRsNumberHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/revenue-recognition-rules/product-charges/:charge-key',
    getV1RevenueRecognitionRulesProductChargesChargeKeyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/revenue-recognition-rules/subscription-charges/:charge-key',
    getV1RevenueRecognitionRulesSubscriptionChargesChargeKeyHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/revenue-schedules/credit-memo-items/:cmi-id',
    getV1RevenueSchedulesCreditMemoItemsCmiIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/revenue-schedules/credit-memo-items/:cmi-id',
    postV1RevenueSchedulesCreditMemoItemsCmiIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/revenue-schedules/credit-memo-items/:cmi-id/distribute-revenue-with-date-range',
    postV1RevenueSchedulesCreditMemoItemsCmiIdDistributeRevenueWithDateRangeHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/revenue-schedules/debit-memo-items/:dmi-id',
    getV1RevenueSchedulesDebitMemoItemsDmiIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/revenue-schedules/debit-memo-items/:dmi-id',
    postV1RevenueSchedulesDebitMemoItemsDmiIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/revenue-schedules/debit-memo-items/:dmi-id/distribute-revenue-with-date-range',
    postV1RevenueSchedulesDebitMemoItemsDmiIdDistributeRevenueWithDateRangeHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/revenue-schedules/invoice-item-adjustments/:invoice-item-adj-key',
    getV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKeyHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/revenue-schedules/invoice-item-adjustments/:invoice-item-adj-key',
    postV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKeyHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/revenue-schedules/invoice-item-adjustments/:invoice-item-adj-key/distribute-revenue-with-date-range',
    postV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKeyDistributeRevenueWithDateRangeHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/revenue-schedules/invoice-items/:invoice-item-id',
    getV1RevenueSchedulesInvoiceItemsInvoiceItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/revenue-schedules/invoice-items/:invoice-item-id',
    postV1RevenueSchedulesInvoiceItemsInvoiceItemIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/revenue-schedules/invoice-items/:invoice-item-id/distribute-revenue-with-date-range',
    postV1RevenueSchedulesInvoiceItemsInvoiceItemIdDistributeRevenueWithDateRangeHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/revenue-schedules/product-charges/:charge-key/:account-key',
    getV1RevenueSchedulesProductChargesChargeKeyAccountKeyHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/revenue-schedules/subscription-charges/:charge-key',
    getV1RevenueSchedulesSubscriptionChargesChargeKeyHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/revenue-schedules/subscription-charges/:charge-key',
    postV1RevenueSchedulesSubscriptionChargesChargeKeyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/revenue-schedules/:rs-number',
    getV1RevenueSchedulesRsNumberHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/revenue-schedules/:rs-number',
    deleteV1RevenueSchedulesRsNumberHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/revenue-schedules/:rs-number/basic-information',
    putV1RevenueSchedulesRsNumberBasicInformationHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/revenue-schedules/:rs-number/distribute-revenue-across-accounting-periods',
    putV1RevenueSchedulesRsNumberDistributeRevenueAcrossAccountingPeriodsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/revenue-schedules/:rs-number/distribute-revenue-on-specific-date',
    putV1RevenueSchedulesRsNumberDistributeRevenueOnSpecificDateHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/revenue-schedules/:rs-number/distribute-revenue-with-date-range',
    putV1RevenueSchedulesRsNumberDistributeRevenueWithDateRangeHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v1/revpro-accounting-codes',
    putV1RevproAccountingCodesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/rsa-signatures',
    postV1RsaSignaturesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/rsa-signatures/decrypt',
    postV1RsaSignaturesDecryptHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/sequence-sets',
    getV1SequenceSetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/sequence-sets',
    postV1SequenceSetsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/sequence-sets/:id',
    getV1SequenceSetsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/sequence-sets/:id',
    putV1SequenceSetsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/sequence-sets/:id',
    deleteV1SequenceSetsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/settings/finance/revenue-automation-start-date',
    getV1SettingsFinanceRevenueAutomationStartDateHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/subscriptions',
    postV1SubscriptionsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/subscriptions/accounts/:account-key',
    getV1SubscriptionsAccountsAccountKeyHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/subscriptions/preview',
    postV1SubscriptionsPreviewHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/subscriptions/:subscription-key',
    getV1SubscriptionsSubscriptionKeyHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/subscriptions/:subscription-key',
    putV1SubscriptionsSubscriptionKeyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/subscriptions/:subscription-key/cancel',
    putV1SubscriptionsSubscriptionKeyCancelHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/subscriptions/:subscription-key/renew',
    putV1SubscriptionsSubscriptionKeyRenewHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/subscriptions/:subscription-key/resume',
    putV1SubscriptionsSubscriptionKeyResumeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/subscriptions/:subscription-key/suspend',
    putV1SubscriptionsSubscriptionKeySuspendHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/subscriptions/:subscription-key/versions/:version',
    getV1SubscriptionsSubscriptionKeyVersionsVersionHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/subscriptions/:subscriptionKey/ramp-metrics',
    getV1SubscriptionsSubscriptionKeyRampMetricsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/subscriptions/:subscriptionKey/ramps',
    getV1SubscriptionsSubscriptionKeyRampsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/subscriptions/:subscriptionNumber/customFields',
    putV1SubscriptionsSubscriptionNumberCustomFieldsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/subscriptions/:subscriptionNumber/versions/:version/customFields',
    putV1SubscriptionsSubscriptionNumberVersionsVersionCustomFieldsHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v1/taxationitems/:id',
    getV1TaxationitemsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/taxationitems/:id',
    putV1TaxationitemsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/taxationitems/:id',
    deleteV1TaxationitemsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/transactions/invoices/accounts/:account-key',
    getV1TransactionsInvoicesAccountsAccountKeyHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/transactions/payments/accounts/:account-key',
    getV1TransactionsPaymentsAccountsAccountKeyHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/usage',
    postV1UsageHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/usage/accounts/:account-key',
    getV1UsageAccountsAccountKeyHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/users/:username/accept-access',
    putV1UsersUsernameAcceptAccessHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/users/:username/accessible-entities',
    getV1UsersUsernameAccessibleEntitiesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/users/:username/deny-access',
    putV1UsersUsernameDenyAccessHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/users/:username/request-access',
    putV1UsersUsernameRequestAccessHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
