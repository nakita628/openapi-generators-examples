import { Hono } from 'hono'
import {
  getAppsHandler,
  postAppsHandler,
  getAppsAccessInviteAccessTokenHandler,
  deleteAppsAccessInviteAccessTokenHandler,
  postAppsAccessInviteAccessTokenRegisterHandler,
  getAppsAppIdHandler,
  getAppsAppIdAccessHandler,
  getAppsAppIdAccessInviteHandler,
  postAppsAppIdAccessInviteHandler,
  deleteAppsAppIdAccessInviteIdHandler,
  getAppsAppIdAccessProfilesHandler,
  getAppsAppIdAccessUserIdHandler,
  postAppsAppIdAccessUserIdHandler,
  deleteAppsAppIdAccessUserIdHandler,
  getAppsAppIdAccountcategoriesIndexHandler,
  postAppsAppIdAccountcategoriesIndexHandler,
  getAppsAppIdAccountcategoriesIdHandler,
  postAppsAppIdAccountcategoriesIdHandler,
  deleteAppsAppIdAccountcategoriesIdHandler,
  getAppsAppIdAccountingEntriesIndexHandler,
  getAppsAppIdAccountsIndexHandler,
  postAppsAppIdAccountsIndexHandler,
  postAppsAppIdAccountsBatchHandler,
  getAppsAppIdAccountsIdHandler,
  postAppsAppIdAccountsIdHandler,
  deleteAppsAppIdAccountsIdHandler,
  getAppsAppIdApikeysHandler,
  postAppsAppIdApikeysHandler,
  deleteAppsAppIdApikeysIdHandler,
  getAppsAppIdApipartnersHandler,
  getAppsAppIdAttachmentsHandler,
  putAppsAppIdAttachmentsHandler,
  postAppsAppIdAttachmentsHandler,
  getAppsAppIdAttachmentsDownloadHandler,
  getAppsAppIdAttachmentsSapDownloadHandler,
  getAppsAppIdAttachmentsIdHandler,
  deleteAppsAppIdAttachmentsIdHandler,
  getAppsAppIdAttachmentsIdPdfHandler,
  getAppsAppIdBankdetailsHandler,
  postAppsAppIdBankdetailsHandler,
  getAppsAppIdBankdetailsIdHandler,
  postAppsAppIdBankdetailsIdHandler,
  deleteAppsAppIdBankdetailsIdHandler,
  getAppsAppIdBanksIndexHandler,
  deleteAppsAppIdBanksIndexHandler,
  getAppsAppIdBanksConnectHandler,
  postAppsAppIdBanksSynchronizeHandler,
  getAppsAppIdBanksIdFunnelEditHandler,
  getAppsAppIdBanksIdFunnelSyncHandler,
  getAppsAppIdBanksIdFunnelValidateHandler,
  postAppsAppIdBanksIdSelectAccountsHandler,
  getAppsAppIdCashflowsourcesIndexHandler,
  postAppsAppIdCashflowsourcesIndexHandler,
  getAppsAppIdCashflowsourcesIdHandler,
  postAppsAppIdCashflowsourcesIdHandler,
  deleteAppsAppIdCashflowsourcesIdHandler,
  postAppsAppIdContactsMergeHandler,
  postAppsAppIdEmailBatchHandler,
  postAppsAppIdEmailDocumentHandler,
  getAppsAppIdEstablishmentsIdHandler,
  postAppsAppIdEstablishmentsIdHandler,
  deleteAppsAppIdEstablishmentsIdHandler,
  getAppsAppIdExportsHandler,
  postAppsAppIdExportsHandler,
  getAppsAppIdExportsAcdComptaHandler,
  postAppsAppIdExportsAcdComptaHandler,
  getAppsAppIdExportsDownloadHandler,
  getAppsAppIdExportsMonthsHandler,
  getAppsAppIdExportsIdHandler,
  deleteAppsAppIdExportsIdHandler,
  getAppsAppIdInvoicesHandler,
  postAppsAppIdInvoicesHandler,
  postAppsAppIdInvoicesBatchHandler,
  deleteAppsAppIdInvoicesBatchHandler,
  getAppsAppIdInvoicesDownloadHandler,
  postAppsAppIdInvoicesFreshHandler,
  getAppsAppIdInvoicesNextnumberHandler,
  getAppsAppIdInvoicesStatisticsHandler,
  getAppsAppIdInvoicesIdHandler,
  postAppsAppIdInvoicesIdHandler,
  deleteAppsAppIdInvoicesIdHandler,
  postAppsAppIdInvoicesIdAttachHandler,
  deleteAppsAppIdInvoicesIdAttachHandler,
  postAppsAppIdInvoicesIdAvoidHandler,
  postAppsAppIdInvoicesIdDuplicateHandler,
  postAppsAppIdInvoicesIdFinalizeHandler,
  getAppsAppIdInvoicesIdPdfHandler,
  getAppsAppIdInvoicesIdPreviewJpgHandler,
  postAppsAppIdInvoicesIdTagHandler,
  deleteAppsAppIdInvoicesIdTagHandler,
  postAppsAppIdInvoicesIdUpdatestatusHandler,
  getAppsAppIdLogsAutoreconcileIndexHandler,
  postAppsAppIdLogsAutoreconcileIndexHandler,
  deleteAppsAppIdLogsAutoreconcileIndexHandler,
  getAppsAppIdOrganizationHandler,
  postAppsAppIdOrganizationHandler,
  getAppsAppIdOrganizationsHandler,
  postAppsAppIdOrganizationsHandler,
  postAppsAppIdOrganizationsBatchHandler,
  getAppsAppIdOrganizationsIdHandler,
  postAppsAppIdOrganizationsIdHandler,
  deleteAppsAppIdOrganizationsIdHandler,
  getAppsAppIdOrganizationsIdRestoreHandler,
  getAppsAppIdPaymentsHandler,
  getAppsAppIdPaymentsRecipeBookHandler,
  getAppsAppIdPaymentsIdHandler,
  deleteAppsAppIdPaymentsIdHandler,
  getAppsAppIdPersonsHandler,
  postAppsAppIdPersonsHandler,
  postAppsAppIdPersonsBatchHandler,
  getAppsAppIdPersonsIdHandler,
  postAppsAppIdPersonsIdHandler,
  deleteAppsAppIdPersonsIdHandler,
  getAppsAppIdPersonsIdRestoreHandler,
  getAppsAppIdPingHandler,
  getAppsAppIdProductcategoryHandler,
  postAppsAppIdProductcategoryHandler,
  getAppsAppIdProductcategoryIdHandler,
  postAppsAppIdProductcategoryIdHandler,
  deleteAppsAppIdProductcategoryIdHandler,
  getAppsAppIdProductsHandler,
  postAppsAppIdProductsHandler,
  postAppsAppIdProductsBatchHandler,
  getAppsAppIdProductsIdHandler,
  postAppsAppIdProductsIdHandler,
  deleteAppsAppIdProductsIdHandler,
  postAppsAppIdProductsIdAttachHandler,
  deleteAppsAppIdProductsIdAttachHandler,
  getAppsAppIdProductstocksHandler,
  postAppsAppIdProductstocksHandler,
  getAppsAppIdProductstocksIdHandler,
  postAppsAppIdProductstocksIdHandler,
  deleteAppsAppIdProductstocksIdHandler,
  postAppsAppIdProductstocksIdDestructHandler,
  postAppsAppIdProductstocksIdRentalBackHandler,
  postAppsAppIdProductstocksIdRentalExitHandler,
  getAppsAppIdPurchasesHandler,
  postAppsAppIdPurchasesHandler,
  postAppsAppIdPurchasesBatchHandler,
  deleteAppsAppIdPurchasesBatchHandler,
  getAppsAppIdPurchasesDownloadHandler,
  getAppsAppIdPurchasesStatisticsHandler,
  getAppsAppIdPurchasesIdHandler,
  postAppsAppIdPurchasesIdHandler,
  deleteAppsAppIdPurchasesIdHandler,
  postAppsAppIdPurchasesIdAttachHandler,
  deleteAppsAppIdPurchasesIdAttachHandler,
  getAppsAppIdPurchasesIdOriginalHandler,
  getAppsAppIdPurchasesIdPreviewJpgHandler,
  postAppsAppIdPurchasesIdTagHandler,
  deleteAppsAppIdPurchasesIdTagHandler,
  getAppsAppIdPurchasesIdThumbnailJpgHandler,
  postAppsAppIdPurchasesIdUpdatestatusHandler,
  getAppsAppIdQuotesHandler,
  postAppsAppIdQuotesHandler,
  postAppsAppIdQuotesBatchHandler,
  deleteAppsAppIdQuotesBatchHandler,
  getAppsAppIdQuotesDownloadHandler,
  postAppsAppIdQuotesFreshHandler,
  postAppsAppIdQuotesInvoiceHandler,
  getAppsAppIdQuotesNextnumberHandler,
  getAppsAppIdQuotesStatisticsHandler,
  getAppsAppIdQuotesIdHandler,
  postAppsAppIdQuotesIdHandler,
  deleteAppsAppIdQuotesIdHandler,
  postAppsAppIdQuotesIdAttachHandler,
  deleteAppsAppIdQuotesIdAttachHandler,
  postAppsAppIdQuotesIdDownpaymentHandler,
  postAppsAppIdQuotesIdDuplicateHandler,
  postAppsAppIdQuotesIdFinalizeHandler,
  postAppsAppIdQuotesIdInvoiceHandler,
  getAppsAppIdQuotesIdPdfHandler,
  getAppsAppIdQuotesIdPreviewJpgHandler,
  postAppsAppIdQuotesIdSituationInvoiceHandler,
  postAppsAppIdQuotesIdTagHandler,
  deleteAppsAppIdQuotesIdTagHandler,
  postAppsAppIdQuotesIdUpdatestatusHandler,
  getAppsAppIdQuotesIdYousignPreviewJpgHandler,
  postAppsAppIdReconcileHandler,
  deleteAppsAppIdReconcileHandler,
  postAppsAppIdReconcileBatchHandler,
  getAppsAppIdRecurringinvoicesHandler,
  postAppsAppIdRecurringinvoicesHandler,
  postAppsAppIdRecurringinvoicesBatchHandler,
  deleteAppsAppIdRecurringinvoicesBatchHandler,
  getAppsAppIdRecurringinvoicesPeriodsHandler,
  getAppsAppIdRecurringinvoicesIdHandler,
  postAppsAppIdRecurringinvoicesIdHandler,
  deleteAppsAppIdRecurringinvoicesIdHandler,
  getAppsAppIdRecurringinvoicesIdPlanHandler,
  getAppsAppIdRelationshipsHandler,
  getAppsAppIdRelationshipsIdHandler,
  postAppsAppIdRelationshipsIdHandler,
  postAppsAppIdRelationshipsIdAttachHandler,
  deleteAppsAppIdRelationshipsIdAttachHandler,
  postAppsAppIdResetHandler,
  getAppsAppIdRulesIndexHandler,
  postAppsAppIdRulesIndexHandler,
  postAppsAppIdRulesExecuteOnHandler,
  getAppsAppIdRulesIdHandler,
  postAppsAppIdRulesIdHandler,
  deleteAppsAppIdRulesIdHandler,
  getAppsAppIdSalesdocumentmodelsHandler,
  postAppsAppIdSalesdocumentmodelsHandler,
  getAppsAppIdSalesdocumentmodelsIdHandler,
  postAppsAppIdSalesdocumentmodelsIdHandler,
  deleteAppsAppIdSalesdocumentmodelsIdHandler,
  getAppsAppIdSepamandatesIndexHandler,
  postAppsAppIdSepamandatesIndexHandler,
  getAppsAppIdSepamandatesCredittransferHandler,
  postAppsAppIdSepamandatesCredittransferHandler,
  getAppsAppIdSepamandatesDirectdebitHandler,
  postAppsAppIdSepamandatesDirectdebitHandler,
  getAppsAppIdSepamandatesIdHandler,
  postAppsAppIdSepamandatesIdHandler,
  deleteAppsAppIdSepamandatesIdHandler,
  getAppsAppIdServicesStripeWebhookHandler,
  postAppsAppIdServicesStripeWebhookHandler,
  postAppsAppIdServicesYousignWebhookHandler,
  getAppsAppIdSettingsHandler,
  postAppsAppIdSettingsHandler,
  postAppsAppIdSignatureHandler,
  getAppsAppIdStatisticsChartsTypeHandler,
  getAppsAppIdStatisticsTimetablePurchasesHandler,
  getAppsAppIdStatisticsTimetableSalesHandler,
  getAppsAppIdStatisticsVatHandler,
  postAppsAppIdSubscriptionAnchordateHandler,
  getAppsAppIdSubscriptionCheckoutAddSourceHandler,
  postAppsAppIdSubscriptionCouponHandler,
  postAppsAppIdSubscriptionExtendTrialHandler,
  postAppsAppIdSubscriptionExtraStripePlanHandler,
  postAppsAppIdSubscriptionPayAllHandler,
  getAppsAppIdSubscriptionPlanHandler,
  deleteAppsAppIdSubscriptionPlanHandler,
  getAppsAppIdSubscriptionPlansHandler,
  getAppsAppIdSubscriptionPlansStripePlanHandler,
  postAppsAppIdSubscriptionPlansStripePlanHandler,
  getAppsAppIdSubscriptionPlansStripePlanCheckoutHandler,
  postAppsAppIdSubscriptionSourceHandler,
  deleteAppsAppIdSubscriptionSourceHandler,
  postAppsAppIdSubscriptionSourceDefaultHandler,
  getAppsAppIdTagsHandler,
  getAppsAppIdTemplatesHandler,
  postAppsAppIdTemplatesHandler,
  postAppsAppIdTemplatesBatchHandler,
  getAppsAppIdTemplatesDefaultHandler,
  getAppsAppIdTemplatesIdHandler,
  postAppsAppIdTemplatesIdHandler,
  getAppsAppIdTransactionsIndexHandler,
  postAppsAppIdTransactionsIndexHandler,
  postAppsAppIdTransactionsBatchHandler,
  getAppsAppIdTransactionsIdHandler,
  postAppsAppIdTransactionsIdHandler,
  deleteAppsAppIdTransactionsIdHandler,
  postAppsAppIdTransactionsIdAttachHandler,
  deleteAppsAppIdTransactionsIdAttachHandler,
  postAppsAppIdUrssafAuthHandler,
  getAppsAppIdUrssafPaymentHandler,
  postAppsAppIdUrssafPaymentHandler,
  getAppsAppIdUrssafPreviewHandler,
  postAppsAppIdUrssafRegisterCustomerHandler,
} from '../routes'

export const appsHandler = new Hono()
  .get(
    '/apps',
    getAppsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps',
    postAppsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/access/invite/:accessToken',
    getAppsAccessInviteAccessTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/access/invite/:accessToken',
    deleteAppsAccessInviteAccessTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/access/invite/:accessToken/register',
    postAppsAccessInviteAccessTokenRegisterHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId',
    getAppsAppIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/access',
    getAppsAppIdAccessHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/access/invite',
    getAppsAppIdAccessInviteHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/access/invite',
    postAppsAppIdAccessInviteHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/access/invite/:id',
    deleteAppsAppIdAccessInviteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/access/profiles',
    getAppsAppIdAccessProfilesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/access/:userId',
    getAppsAppIdAccessUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/access/:userId',
    postAppsAppIdAccessUserIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/access/:userId',
    deleteAppsAppIdAccessUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/accountcategories/',
    getAppsAppIdAccountcategoriesIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/accountcategories/',
    postAppsAppIdAccountcategoriesIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/accountcategories/:id',
    getAppsAppIdAccountcategoriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/accountcategories/:id',
    postAppsAppIdAccountcategoriesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/accountcategories/:id',
    deleteAppsAppIdAccountcategoriesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/accounting_entries/',
    getAppsAppIdAccountingEntriesIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/accounts/',
    getAppsAppIdAccountsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/accounts/',
    postAppsAppIdAccountsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/accounts/batch',
    postAppsAppIdAccountsBatchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/accounts/:id',
    getAppsAppIdAccountsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/accounts/:id',
    postAppsAppIdAccountsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/accounts/:id',
    deleteAppsAppIdAccountsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/apikeys',
    getAppsAppIdApikeysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/apikeys',
    postAppsAppIdApikeysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/apikeys/:id',
    deleteAppsAppIdApikeysIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/apipartners',
    getAppsAppIdApipartnersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/attachments',
    getAppsAppIdAttachmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apps/:appId/attachments',
    putAppsAppIdAttachmentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/attachments',
    postAppsAppIdAttachmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/attachments/download',
    getAppsAppIdAttachmentsDownloadHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/attachments/sap-download',
    getAppsAppIdAttachmentsSapDownloadHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/attachments/:id',
    getAppsAppIdAttachmentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/attachments/:id',
    deleteAppsAppIdAttachmentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/attachments/:id/pdf',
    getAppsAppIdAttachmentsIdPdfHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/bankdetails',
    getAppsAppIdBankdetailsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/bankdetails',
    postAppsAppIdBankdetailsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/bankdetails/:id',
    getAppsAppIdBankdetailsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/bankdetails/:id',
    postAppsAppIdBankdetailsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/bankdetails/:id',
    deleteAppsAppIdBankdetailsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/banks/',
    getAppsAppIdBanksIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/banks/',
    deleteAppsAppIdBanksIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/banks/connect',
    getAppsAppIdBanksConnectHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/banks/synchronize',
    postAppsAppIdBanksSynchronizeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/banks/:id/funnel/edit',
    getAppsAppIdBanksIdFunnelEditHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/banks/:id/funnel/sync',
    getAppsAppIdBanksIdFunnelSyncHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/banks/:id/funnel/validate',
    getAppsAppIdBanksIdFunnelValidateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/banks/:id/select_accounts',
    postAppsAppIdBanksIdSelectAccountsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/cashflowsources/',
    getAppsAppIdCashflowsourcesIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/cashflowsources/',
    postAppsAppIdCashflowsourcesIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/cashflowsources/:id',
    getAppsAppIdCashflowsourcesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/cashflowsources/:id',
    postAppsAppIdCashflowsourcesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/cashflowsources/:id',
    deleteAppsAppIdCashflowsourcesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/contacts/merge',
    postAppsAppIdContactsMergeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/email/batch',
    postAppsAppIdEmailBatchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/email/document',
    postAppsAppIdEmailDocumentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/establishments/:id',
    getAppsAppIdEstablishmentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/establishments/:id',
    postAppsAppIdEstablishmentsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/establishments/:id',
    deleteAppsAppIdEstablishmentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/exports',
    getAppsAppIdExportsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/exports',
    postAppsAppIdExportsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/exports/acd_compta',
    getAppsAppIdExportsAcdComptaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/exports/acd_compta',
    postAppsAppIdExportsAcdComptaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/exports/download',
    getAppsAppIdExportsDownloadHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/exports/months',
    getAppsAppIdExportsMonthsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/exports/:id',
    getAppsAppIdExportsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/exports/:id',
    deleteAppsAppIdExportsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/invoices',
    getAppsAppIdInvoicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/invoices',
    postAppsAppIdInvoicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/invoices/batch',
    postAppsAppIdInvoicesBatchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/invoices/batch',
    deleteAppsAppIdInvoicesBatchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/invoices/download',
    getAppsAppIdInvoicesDownloadHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/invoices/fresh',
    postAppsAppIdInvoicesFreshHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/invoices/nextnumber',
    getAppsAppIdInvoicesNextnumberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/invoices/statistics',
    getAppsAppIdInvoicesStatisticsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/invoices/:id',
    getAppsAppIdInvoicesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/invoices/:id',
    postAppsAppIdInvoicesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/invoices/:id',
    deleteAppsAppIdInvoicesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/invoices/:id/attach',
    postAppsAppIdInvoicesIdAttachHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/invoices/:id/attach',
    deleteAppsAppIdInvoicesIdAttachHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/invoices/:id/avoid',
    postAppsAppIdInvoicesIdAvoidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/invoices/:id/duplicate',
    postAppsAppIdInvoicesIdDuplicateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/invoices/:id/finalize',
    postAppsAppIdInvoicesIdFinalizeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/invoices/:id/pdf',
    getAppsAppIdInvoicesIdPdfHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/invoices/:id/preview.jpg',
    getAppsAppIdInvoicesIdPreviewJpgHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/invoices/:id/tag',
    postAppsAppIdInvoicesIdTagHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/invoices/:id/tag',
    deleteAppsAppIdInvoicesIdTagHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/invoices/:id/updatestatus',
    postAppsAppIdInvoicesIdUpdatestatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/logs/autoreconcile/',
    getAppsAppIdLogsAutoreconcileIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/logs/autoreconcile/',
    postAppsAppIdLogsAutoreconcileIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/logs/autoreconcile/',
    deleteAppsAppIdLogsAutoreconcileIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/organization',
    getAppsAppIdOrganizationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/organization',
    postAppsAppIdOrganizationHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/organizations',
    getAppsAppIdOrganizationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/organizations',
    postAppsAppIdOrganizationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/organizations/batch',
    postAppsAppIdOrganizationsBatchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/organizations/:id',
    getAppsAppIdOrganizationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/organizations/:id',
    postAppsAppIdOrganizationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/organizations/:id',
    deleteAppsAppIdOrganizationsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/organizations/:id/restore',
    getAppsAppIdOrganizationsIdRestoreHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/payments',
    getAppsAppIdPaymentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/payments/recipe_book',
    getAppsAppIdPaymentsRecipeBookHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/payments/:id',
    getAppsAppIdPaymentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/payments/:id',
    deleteAppsAppIdPaymentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/persons',
    getAppsAppIdPersonsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/persons',
    postAppsAppIdPersonsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/persons/batch',
    postAppsAppIdPersonsBatchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/persons/:id',
    getAppsAppIdPersonsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/persons/:id',
    postAppsAppIdPersonsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/persons/:id',
    deleteAppsAppIdPersonsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/persons/:id/restore',
    getAppsAppIdPersonsIdRestoreHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/ping',
    getAppsAppIdPingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/productcategory',
    getAppsAppIdProductcategoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/productcategory',
    postAppsAppIdProductcategoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/productcategory/:id',
    getAppsAppIdProductcategoryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/productcategory/:id',
    postAppsAppIdProductcategoryIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/productcategory/:id',
    deleteAppsAppIdProductcategoryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/products',
    getAppsAppIdProductsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/products',
    postAppsAppIdProductsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/products/batch',
    postAppsAppIdProductsBatchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/products/:id',
    getAppsAppIdProductsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/products/:id',
    postAppsAppIdProductsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/products/:id',
    deleteAppsAppIdProductsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/products/:id/attach',
    postAppsAppIdProductsIdAttachHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/products/:id/attach',
    deleteAppsAppIdProductsIdAttachHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/productstocks',
    getAppsAppIdProductstocksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/productstocks',
    postAppsAppIdProductstocksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/productstocks/:id',
    getAppsAppIdProductstocksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/productstocks/:id',
    postAppsAppIdProductstocksIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/productstocks/:id',
    deleteAppsAppIdProductstocksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/productstocks/:id/destruct',
    postAppsAppIdProductstocksIdDestructHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/productstocks/:id/rental/back',
    postAppsAppIdProductstocksIdRentalBackHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/productstocks/:id/rental/exit',
    postAppsAppIdProductstocksIdRentalExitHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/purchases',
    getAppsAppIdPurchasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/purchases',
    postAppsAppIdPurchasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/purchases/batch',
    postAppsAppIdPurchasesBatchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/purchases/batch',
    deleteAppsAppIdPurchasesBatchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/purchases/download',
    getAppsAppIdPurchasesDownloadHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/purchases/statistics',
    getAppsAppIdPurchasesStatisticsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/purchases/:id',
    getAppsAppIdPurchasesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/purchases/:id',
    postAppsAppIdPurchasesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/purchases/:id',
    deleteAppsAppIdPurchasesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/purchases/:id/attach',
    postAppsAppIdPurchasesIdAttachHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/purchases/:id/attach',
    deleteAppsAppIdPurchasesIdAttachHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/purchases/:id/original',
    getAppsAppIdPurchasesIdOriginalHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/purchases/:id/preview.jpg',
    getAppsAppIdPurchasesIdPreviewJpgHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/purchases/:id/tag',
    postAppsAppIdPurchasesIdTagHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/purchases/:id/tag',
    deleteAppsAppIdPurchasesIdTagHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/purchases/:id/thumbnail.jpg',
    getAppsAppIdPurchasesIdThumbnailJpgHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/purchases/:id/updatestatus',
    postAppsAppIdPurchasesIdUpdatestatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/quotes',
    getAppsAppIdQuotesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/quotes',
    postAppsAppIdQuotesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/quotes/batch',
    postAppsAppIdQuotesBatchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/quotes/batch',
    deleteAppsAppIdQuotesBatchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/quotes/download',
    getAppsAppIdQuotesDownloadHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/quotes/fresh',
    postAppsAppIdQuotesFreshHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/quotes/invoice',
    postAppsAppIdQuotesInvoiceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/quotes/nextnumber',
    getAppsAppIdQuotesNextnumberHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/quotes/statistics',
    getAppsAppIdQuotesStatisticsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/quotes/:id',
    getAppsAppIdQuotesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/quotes/:id',
    postAppsAppIdQuotesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/quotes/:id',
    deleteAppsAppIdQuotesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/quotes/:id/attach',
    postAppsAppIdQuotesIdAttachHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/quotes/:id/attach',
    deleteAppsAppIdQuotesIdAttachHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/quotes/:id/downpayment',
    postAppsAppIdQuotesIdDownpaymentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/quotes/:id/duplicate',
    postAppsAppIdQuotesIdDuplicateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/quotes/:id/finalize',
    postAppsAppIdQuotesIdFinalizeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/quotes/:id/invoice',
    postAppsAppIdQuotesIdInvoiceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/quotes/:id/pdf',
    getAppsAppIdQuotesIdPdfHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/quotes/:id/preview.jpg',
    getAppsAppIdQuotesIdPreviewJpgHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/quotes/:id/situation_invoice',
    postAppsAppIdQuotesIdSituationInvoiceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/quotes/:id/tag',
    postAppsAppIdQuotesIdTagHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/quotes/:id/tag',
    deleteAppsAppIdQuotesIdTagHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/quotes/:id/updatestatus',
    postAppsAppIdQuotesIdUpdatestatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/quotes/:id/yousign/preview.jpg',
    getAppsAppIdQuotesIdYousignPreviewJpgHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/reconcile',
    postAppsAppIdReconcileHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/reconcile',
    deleteAppsAppIdReconcileHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/reconcile/batch',
    postAppsAppIdReconcileBatchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/recurringinvoices',
    getAppsAppIdRecurringinvoicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/recurringinvoices',
    postAppsAppIdRecurringinvoicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/recurringinvoices/batch',
    postAppsAppIdRecurringinvoicesBatchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/recurringinvoices/batch',
    deleteAppsAppIdRecurringinvoicesBatchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/recurringinvoices/periods',
    getAppsAppIdRecurringinvoicesPeriodsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/recurringinvoices/:id',
    getAppsAppIdRecurringinvoicesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/recurringinvoices/:id',
    postAppsAppIdRecurringinvoicesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/recurringinvoices/:id',
    deleteAppsAppIdRecurringinvoicesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/recurringinvoices/:id/plan',
    getAppsAppIdRecurringinvoicesIdPlanHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/relationships',
    getAppsAppIdRelationshipsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/relationships/:id',
    getAppsAppIdRelationshipsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/relationships/:id',
    postAppsAppIdRelationshipsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/relationships/:id/attach',
    postAppsAppIdRelationshipsIdAttachHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/relationships/:id/attach',
    deleteAppsAppIdRelationshipsIdAttachHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/reset',
    postAppsAppIdResetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/rules/',
    getAppsAppIdRulesIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/rules/',
    postAppsAppIdRulesIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/rules/execute_on',
    postAppsAppIdRulesExecuteOnHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/rules/:id',
    getAppsAppIdRulesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/rules/:id',
    postAppsAppIdRulesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/rules/:id',
    deleteAppsAppIdRulesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/salesdocumentmodels',
    getAppsAppIdSalesdocumentmodelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/salesdocumentmodels',
    postAppsAppIdSalesdocumentmodelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/salesdocumentmodels/:id',
    getAppsAppIdSalesdocumentmodelsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/salesdocumentmodels/:id',
    postAppsAppIdSalesdocumentmodelsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/salesdocumentmodels/:id',
    deleteAppsAppIdSalesdocumentmodelsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/sepamandates/',
    getAppsAppIdSepamandatesIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/sepamandates/',
    postAppsAppIdSepamandatesIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/sepamandates/credittransfer',
    getAppsAppIdSepamandatesCredittransferHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/sepamandates/credittransfer',
    postAppsAppIdSepamandatesCredittransferHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/sepamandates/directdebit',
    getAppsAppIdSepamandatesDirectdebitHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/sepamandates/directdebit',
    postAppsAppIdSepamandatesDirectdebitHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/sepamandates/:id',
    getAppsAppIdSepamandatesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/sepamandates/:id',
    postAppsAppIdSepamandatesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/sepamandates/:id',
    deleteAppsAppIdSepamandatesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/services/stripe/webhook',
    getAppsAppIdServicesStripeWebhookHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/services/stripe/webhook',
    postAppsAppIdServicesStripeWebhookHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/services/yousign/webhook',
    postAppsAppIdServicesYousignWebhookHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/settings',
    getAppsAppIdSettingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/settings',
    postAppsAppIdSettingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/signature',
    postAppsAppIdSignatureHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/statistics/charts/:type',
    getAppsAppIdStatisticsChartsTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/statistics/timetable/purchases',
    getAppsAppIdStatisticsTimetablePurchasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/statistics/timetable/sales',
    getAppsAppIdStatisticsTimetableSalesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/statistics/vat',
    getAppsAppIdStatisticsVatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/subscription/anchordate',
    postAppsAppIdSubscriptionAnchordateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/subscription/checkout_add_source',
    getAppsAppIdSubscriptionCheckoutAddSourceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/subscription/coupon',
    postAppsAppIdSubscriptionCouponHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/subscription/extend_trial',
    postAppsAppIdSubscriptionExtendTrialHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/subscription/extra/:stripe_plan',
    postAppsAppIdSubscriptionExtraStripePlanHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/subscription/pay_all',
    postAppsAppIdSubscriptionPayAllHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/subscription/plan',
    getAppsAppIdSubscriptionPlanHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/subscription/plan',
    deleteAppsAppIdSubscriptionPlanHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/subscription/plans',
    getAppsAppIdSubscriptionPlansHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/subscription/plans/:stripe_plan',
    getAppsAppIdSubscriptionPlansStripePlanHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/subscription/plans/:stripe_plan',
    postAppsAppIdSubscriptionPlansStripePlanHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/subscription/plans/:stripe_plan/checkout',
    getAppsAppIdSubscriptionPlansStripePlanCheckoutHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/subscription/source',
    postAppsAppIdSubscriptionSourceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/subscription/source',
    deleteAppsAppIdSubscriptionSourceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/subscription/source/default',
    postAppsAppIdSubscriptionSourceDefaultHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/tags',
    getAppsAppIdTagsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/templates',
    getAppsAppIdTemplatesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/templates',
    postAppsAppIdTemplatesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/templates/batch',
    postAppsAppIdTemplatesBatchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/templates/default',
    getAppsAppIdTemplatesDefaultHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/templates/:id',
    getAppsAppIdTemplatesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/templates/:id',
    postAppsAppIdTemplatesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/transactions/',
    getAppsAppIdTransactionsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/transactions/',
    postAppsAppIdTransactionsIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/transactions/batch',
    postAppsAppIdTransactionsBatchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/transactions/:id',
    getAppsAppIdTransactionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/transactions/:id',
    postAppsAppIdTransactionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/transactions/:id',
    deleteAppsAppIdTransactionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/transactions/:id/attach',
    postAppsAppIdTransactionsIdAttachHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apps/:appId/transactions/:id/attach',
    deleteAppsAppIdTransactionsIdAttachHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/urssaf/auth',
    postAppsAppIdUrssafAuthHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/urssaf/payment',
    getAppsAppIdUrssafPaymentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/urssaf/payment',
    postAppsAppIdUrssafPaymentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apps/:appId/urssaf/preview',
    getAppsAppIdUrssafPreviewHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apps/:appId/urssaf/register_customer',
    postAppsAppIdUrssafRegisterCustomerHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
