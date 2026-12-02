import { Hono } from 'hono'
import {
  getApi1PartnersHandler,
  postApi1PartnersHandler,
  getApi1PartnersIdHandler,
  putApi1PartnersIdHandler,
  deleteApi1PartnersIdHandler,
  putApi1PartnersCodeCodeHandler,
  putApi1PartnersUpsertByCodeHandler,
  getApi1FormsSelectablesHandler,
  getApi1AccountItemsIdHandler,
  putApi1AccountItemsIdHandler,
  deleteApi1AccountItemsIdHandler,
  getApi1AccountItemsHandler,
  postApi1AccountItemsHandler,
  putApi1AccountItemsCodeUpsertHandler,
  getApi1TagsHandler,
  postApi1TagsHandler,
  getApi1TagsIdHandler,
  putApi1TagsIdHandler,
  deleteApi1TagsIdHandler,
  getApi1SectionsHandler,
  postApi1SectionsHandler,
  getApi1SectionsIdHandler,
  putApi1SectionsIdHandler,
  deleteApi1SectionsIdHandler,
  putApi1SectionsCodeUpsertHandler,
  getApi1InvoicesHandler,
  getApi1InvoicesIdHandler,
  getApi1QuotationsHandler,
  getApi1QuotationsIdHandler,
  getApi1DealsHandler,
  postApi1DealsHandler,
  getApi1DealsIdHandler,
  putApi1DealsIdHandler,
  deleteApi1DealsIdHandler,
  postApi1DealsIdRenewsHandler,
  putApi1DealsIdRenewsRenewIdHandler,
  deleteApi1DealsIdRenewsRenewIdHandler,
  postApi1DealsIdPaymentsHandler,
  putApi1DealsIdPaymentsPaymentIdHandler,
  deleteApi1DealsIdPaymentsPaymentIdHandler,
  getApi1ManualJournalsHandler,
  postApi1ManualJournalsHandler,
  getApi1ManualJournalsIdHandler,
  putApi1ManualJournalsIdHandler,
  deleteApi1ManualJournalsIdHandler,
  getApi1UsersHandler,
  getApi1UsersMeHandler,
  putApi1UsersMeHandler,
  getApi1UsersCapabilitiesHandler,
  getApi1CompaniesHandler,
  getApi1CompaniesIdHandler,
  getApi1ItemsHandler,
  postApi1ItemsHandler,
  getApi1ItemsIdHandler,
  putApi1ItemsIdHandler,
  deleteApi1ItemsIdHandler,
  putApi1ItemsCodeUpsertHandler,
  getApi1TaxesCodesHandler,
  getApi1TaxesCodesCodeHandler,
  getApi1TaxesCompaniesCompanyIdHandler,
  getApi1WalletablesHandler,
  postApi1WalletablesHandler,
  getApi1WalletablesTypeIdHandler,
  putApi1WalletablesTypeIdHandler,
  deleteApi1WalletablesTypeIdHandler,
  getApi1BanksHandler,
  getApi1BanksIdHandler,
  getApi1TransfersHandler,
  postApi1TransfersHandler,
  getApi1TransfersIdHandler,
  putApi1TransfersIdHandler,
  deleteApi1TransfersIdHandler,
  getApi1WalletTxnsHandler,
  postApi1WalletTxnsHandler,
  getApi1WalletTxnsIdHandler,
  deleteApi1WalletTxnsIdHandler,
  postApi1WalletTxnsIdReconcileHandler,
  postApi1WalletTxnsIdCreateDealHandler,
  postApi1WalletTxnsIdCreateTransferHandler,
  postApi1WalletTxnsIdCreatePrivateDealHandler,
  postApi1WalletTxnsIdIgnoreHandler,
  postApi1WalletTxnsIdResetHandler,
  getApi1JournalsHandler,
  getApi1JournalsReportsIdStatusHandler,
  getApi1JournalsReportsIdDownloadHandler,
  postApi1JournalsSearchHandler,
  getApi1ReportsTrialBsHandler,
  getApi1ReportsTrialBsTwoYearsHandler,
  getApi1ReportsTrialBsThreeYearsHandler,
  getApi1ReportsTrialPlHandler,
  getApi1ReportsTrialPlTwoYearsHandler,
  getApi1ReportsTrialPlThreeYearsHandler,
  getApi1ReportsTrialPlSectionsHandler,
  getApi1ReportsTrialPlSegment1TagsHandler,
  getApi1ReportsTrialPlSegment2TagsHandler,
  getApi1ReportsTrialPlSegment3TagsHandler,
  getApi1ReportsTrialCrHandler,
  getApi1ReportsTrialCrTwoYearsHandler,
  getApi1ReportsTrialCrThreeYearsHandler,
  getApi1ReportsTrialCrSectionsHandler,
  getApi1ReportsTrialCrSegment1TagsHandler,
  getApi1ReportsTrialCrSegment2TagsHandler,
  getApi1ReportsTrialCrSegment3TagsHandler,
  getApi1ReportsGeneralLedgersHandler,
  getApi1ReceiptsHandler,
  postApi1ReceiptsHandler,
  getApi1ReceiptsIdHandler,
  putApi1ReceiptsIdHandler,
  deleteApi1ReceiptsIdHandler,
  getApi1ReceiptsIdDownloadHandler,
  getApi1ExpenseApplicationsHandler,
  postApi1ExpenseApplicationsHandler,
  getApi1ExpenseApplicationsIdHandler,
  putApi1ExpenseApplicationsIdHandler,
  deleteApi1ExpenseApplicationsIdHandler,
  postApi1ExpenseApplicationsIdActionsHandler,
  putApi1ExpenseApplicationsIdParentApprovableRequestsHandler,
  getApi1ExpenseApplicationsCurrenciesHandler,
  postApi1ExpenseApplicationsCurrenciesHandler,
  getApi1ExpenseApplicationsCurrenciesIdHandler,
  putApi1ExpenseApplicationsCurrenciesIdHandler,
  deleteApi1ExpenseApplicationsCurrenciesIdHandler,
  getApi1ExpenseApplicationsFormHandler,
  putApi1ExpenseApplicationsFormHandler,
  postApi1ExpenseApplicationsAmountCalculationsHandler,
  getApi1ExpenseApplicationLineTemplatesHandler,
  postApi1ExpenseApplicationLineTemplatesHandler,
  getApi1ExpenseApplicationLineTemplatesIdHandler,
  putApi1ExpenseApplicationLineTemplatesIdHandler,
  deleteApi1ExpenseApplicationLineTemplatesIdHandler,
  getApi1PaymentRequestsHandler,
  postApi1PaymentRequestsHandler,
  getApi1PaymentRequestsIdHandler,
  putApi1PaymentRequestsIdHandler,
  deleteApi1PaymentRequestsIdHandler,
  postApi1PaymentRequestsIdActionsHandler,
  getApi1ApprovalRequestsHandler,
  postApi1ApprovalRequestsHandler,
  getApi1ApprovalRequestsIdHandler,
  putApi1ApprovalRequestsIdHandler,
  deleteApi1ApprovalRequestsIdHandler,
  postApi1ApprovalRequestsIdActionsHandler,
  getApi1ApprovalRequestsFormsHandler,
  getApi1ApprovalRequestsFormsIdHandler,
  getApi1PurchaseRequestsHandler,
  postApi1PurchaseRequestsHandler,
  getApi1PurchaseRequestsIdHandler,
  putApi1PurchaseRequestsIdHandler,
  deleteApi1PurchaseRequestsIdHandler,
  getApi1PurchaseRequestsFormsHandler,
  getApi1PurchaseRequestsFormsIdHandler,
  postApi1PurchaseRequestsIdActionsHandler,
  getApi1PurchaseRequestsPurchaseRequestIdPurchaseBudgetHandler,
  getApi1ApprovalFlowRoutesHandler,
  getApi1ApprovalFlowRoutesIdHandler,
  getApi1SegmentsSegmentIdTagsHandler,
  postApi1SegmentsSegmentIdTagsHandler,
  putApi1SegmentsSegmentIdTagsIdHandler,
  deleteApi1SegmentsSegmentIdTagsIdHandler,
  putApi1SegmentsSegmentIdTagsCodeUpsertHandler,
  getApi1FixedAssetsHandler,
  postApi1AccountGroupsHandler,
  getApi1UserMatchersHandler,
  postApi1UserMatchersHandler,
  getApi1UserMatchersIdHandler,
  putApi1UserMatchersIdHandler,
  deleteApi1UserMatchersIdHandler,
  postApi1UserMatchersApplyHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/1/partners',
    getApi1PartnersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/1/partners',
    postApi1PartnersHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/partners/:id',
    getApi1PartnersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/1/partners/:id',
    putApi1PartnersIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/1/partners/:id',
    deleteApi1PartnersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/1/partners/code/:code',
    putApi1PartnersCodeCodeHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/1/partners/upsert_by_code',
    putApi1PartnersUpsertByCodeHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/forms/selectables',
    getApi1FormsSelectablesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/account_items/:id',
    getApi1AccountItemsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/1/account_items/:id',
    putApi1AccountItemsIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/1/account_items/:id',
    deleteApi1AccountItemsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/account_items',
    getApi1AccountItemsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/1/account_items',
    postApi1AccountItemsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/1/account_items/code/upsert',
    putApi1AccountItemsCodeUpsertHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/tags',
    getApi1TagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/1/tags',
    postApi1TagsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/tags/:id',
    getApi1TagsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/1/tags/:id',
    putApi1TagsIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/1/tags/:id',
    deleteApi1TagsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/sections',
    getApi1SectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/1/sections',
    postApi1SectionsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/sections/:id',
    getApi1SectionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/1/sections/:id',
    putApi1SectionsIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/1/sections/:id',
    deleteApi1SectionsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/1/sections/code/upsert',
    putApi1SectionsCodeUpsertHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/invoices',
    getApi1InvoicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/invoices/:id',
    getApi1InvoicesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/quotations',
    getApi1QuotationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/quotations/:id',
    getApi1QuotationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/deals',
    getApi1DealsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/1/deals',
    postApi1DealsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/deals/:id',
    getApi1DealsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/1/deals/:id',
    putApi1DealsIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/1/deals/:id',
    deleteApi1DealsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/1/deals/:id/renews',
    postApi1DealsIdRenewsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/1/deals/:id/renews/:renew_id',
    putApi1DealsIdRenewsRenewIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/1/deals/:id/renews/:renew_id',
    deleteApi1DealsIdRenewsRenewIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/1/deals/:id/payments',
    postApi1DealsIdPaymentsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/1/deals/:id/payments/:payment_id',
    putApi1DealsIdPaymentsPaymentIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/1/deals/:id/payments/:payment_id',
    deleteApi1DealsIdPaymentsPaymentIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/manual_journals',
    getApi1ManualJournalsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/1/manual_journals',
    postApi1ManualJournalsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/manual_journals/:id',
    getApi1ManualJournalsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/1/manual_journals/:id',
    putApi1ManualJournalsIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/1/manual_journals/:id',
    deleteApi1ManualJournalsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/users',
    getApi1UsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/users/me',
    getApi1UsersMeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/1/users/me',
    putApi1UsersMeHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/users/capabilities',
    getApi1UsersCapabilitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/companies',
    getApi1CompaniesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/companies/:id',
    getApi1CompaniesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/items',
    getApi1ItemsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/1/items',
    postApi1ItemsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/items/:id',
    getApi1ItemsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/1/items/:id',
    putApi1ItemsIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/1/items/:id',
    deleteApi1ItemsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/1/items/code/upsert',
    putApi1ItemsCodeUpsertHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/taxes/codes',
    getApi1TaxesCodesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/taxes/codes/:code',
    getApi1TaxesCodesCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/taxes/companies/:company_id',
    getApi1TaxesCompaniesCompanyIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/walletables',
    getApi1WalletablesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/1/walletables',
    postApi1WalletablesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/walletables/:type/:id',
    getApi1WalletablesTypeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/1/walletables/:type/:id',
    putApi1WalletablesTypeIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/1/walletables/:type/:id',
    deleteApi1WalletablesTypeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/banks',
    getApi1BanksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/banks/:id',
    getApi1BanksIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/transfers',
    getApi1TransfersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/1/transfers',
    postApi1TransfersHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/transfers/:id',
    getApi1TransfersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/1/transfers/:id',
    putApi1TransfersIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/1/transfers/:id',
    deleteApi1TransfersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/wallet_txns',
    getApi1WalletTxnsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/1/wallet_txns',
    postApi1WalletTxnsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/wallet_txns/:id',
    getApi1WalletTxnsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/1/wallet_txns/:id',
    deleteApi1WalletTxnsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/1/wallet_txns/:id/reconcile',
    postApi1WalletTxnsIdReconcileHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/1/wallet_txns/:id/create_deal',
    postApi1WalletTxnsIdCreateDealHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/1/wallet_txns/:id/create_transfer',
    postApi1WalletTxnsIdCreateTransferHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/1/wallet_txns/:id/create_private_deal',
    postApi1WalletTxnsIdCreatePrivateDealHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/1/wallet_txns/:id/ignore',
    postApi1WalletTxnsIdIgnoreHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/1/wallet_txns/:id/reset',
    postApi1WalletTxnsIdResetHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/journals',
    getApi1JournalsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/journals/reports/:id/status',
    getApi1JournalsReportsIdStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/journals/reports/:id/download',
    getApi1JournalsReportsIdDownloadHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/1/journals/search',
    postApi1JournalsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/reports/trial_bs',
    getApi1ReportsTrialBsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/reports/trial_bs_two_years',
    getApi1ReportsTrialBsTwoYearsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/reports/trial_bs_three_years',
    getApi1ReportsTrialBsThreeYearsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/reports/trial_pl',
    getApi1ReportsTrialPlHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/reports/trial_pl_two_years',
    getApi1ReportsTrialPlTwoYearsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/reports/trial_pl_three_years',
    getApi1ReportsTrialPlThreeYearsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/reports/trial_pl_sections',
    getApi1ReportsTrialPlSectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/reports/trial_pl_segment_1_tags',
    getApi1ReportsTrialPlSegment1TagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/reports/trial_pl_segment_2_tags',
    getApi1ReportsTrialPlSegment2TagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/reports/trial_pl_segment_3_tags',
    getApi1ReportsTrialPlSegment3TagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/reports/trial_cr',
    getApi1ReportsTrialCrHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/reports/trial_cr_two_years',
    getApi1ReportsTrialCrTwoYearsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/reports/trial_cr_three_years',
    getApi1ReportsTrialCrThreeYearsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/reports/trial_cr_sections',
    getApi1ReportsTrialCrSectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/reports/trial_cr_segment_1_tags',
    getApi1ReportsTrialCrSegment1TagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/reports/trial_cr_segment_2_tags',
    getApi1ReportsTrialCrSegment2TagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/reports/trial_cr_segment_3_tags',
    getApi1ReportsTrialCrSegment3TagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/reports/general_ledgers',
    getApi1ReportsGeneralLedgersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/receipts',
    getApi1ReceiptsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/1/receipts',
    postApi1ReceiptsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/receipts/:id',
    getApi1ReceiptsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/1/receipts/:id',
    putApi1ReceiptsIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/1/receipts/:id',
    deleteApi1ReceiptsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/receipts/:id/download',
    getApi1ReceiptsIdDownloadHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/expense_applications',
    getApi1ExpenseApplicationsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/1/expense_applications',
    postApi1ExpenseApplicationsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/expense_applications/:id',
    getApi1ExpenseApplicationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/1/expense_applications/:id',
    putApi1ExpenseApplicationsIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/1/expense_applications/:id',
    deleteApi1ExpenseApplicationsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/1/expense_applications/:id/actions',
    postApi1ExpenseApplicationsIdActionsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/1/expense_applications/:id/parent_approvable_requests',
    putApi1ExpenseApplicationsIdParentApprovableRequestsHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/1/expense_applications/currencies',
    getApi1ExpenseApplicationsCurrenciesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/1/expense_applications/currencies',
    postApi1ExpenseApplicationsCurrenciesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/expense_applications/currencies/:id',
    getApi1ExpenseApplicationsCurrenciesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/1/expense_applications/currencies/:id',
    putApi1ExpenseApplicationsCurrenciesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/1/expense_applications/currencies/:id',
    deleteApi1ExpenseApplicationsCurrenciesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/expense_applications/form',
    getApi1ExpenseApplicationsFormHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/1/expense_applications/form',
    putApi1ExpenseApplicationsFormHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/1/expense_applications/amount_calculations',
    postApi1ExpenseApplicationsAmountCalculationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/expense_application_line_templates',
    getApi1ExpenseApplicationLineTemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/1/expense_application_line_templates',
    postApi1ExpenseApplicationLineTemplatesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/expense_application_line_templates/:id',
    getApi1ExpenseApplicationLineTemplatesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/1/expense_application_line_templates/:id',
    putApi1ExpenseApplicationLineTemplatesIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/1/expense_application_line_templates/:id',
    deleteApi1ExpenseApplicationLineTemplatesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/payment_requests',
    getApi1PaymentRequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/1/payment_requests',
    postApi1PaymentRequestsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/payment_requests/:id',
    getApi1PaymentRequestsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/1/payment_requests/:id',
    putApi1PaymentRequestsIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/1/payment_requests/:id',
    deleteApi1PaymentRequestsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/1/payment_requests/:id/actions',
    postApi1PaymentRequestsIdActionsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/approval_requests',
    getApi1ApprovalRequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/1/approval_requests',
    postApi1ApprovalRequestsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/approval_requests/:id',
    getApi1ApprovalRequestsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/1/approval_requests/:id',
    putApi1ApprovalRequestsIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/1/approval_requests/:id',
    deleteApi1ApprovalRequestsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/1/approval_requests/:id/actions',
    postApi1ApprovalRequestsIdActionsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/approval_requests/forms',
    getApi1ApprovalRequestsFormsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/approval_requests/forms/:id',
    getApi1ApprovalRequestsFormsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/purchase_requests',
    getApi1PurchaseRequestsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/1/purchase_requests',
    postApi1PurchaseRequestsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/purchase_requests/:id',
    getApi1PurchaseRequestsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/1/purchase_requests/:id',
    putApi1PurchaseRequestsIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/1/purchase_requests/:id',
    deleteApi1PurchaseRequestsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/purchase_requests/forms',
    getApi1PurchaseRequestsFormsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/purchase_requests/forms/:id',
    getApi1PurchaseRequestsFormsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/1/purchase_requests/:id/actions',
    postApi1PurchaseRequestsIdActionsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/purchase_requests/:purchase_request_id/purchase_budget',
    getApi1PurchaseRequestsPurchaseRequestIdPurchaseBudgetHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/1/approval_flow_routes',
    getApi1ApprovalFlowRoutesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/approval_flow_routes/:id',
    getApi1ApprovalFlowRoutesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/segments/:segment_id/tags',
    getApi1SegmentsSegmentIdTagsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/1/segments/:segment_id/tags',
    postApi1SegmentsSegmentIdTagsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/1/segments/:segment_id/tags/:id',
    putApi1SegmentsSegmentIdTagsIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/1/segments/:segment_id/tags/:id',
    deleteApi1SegmentsSegmentIdTagsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/1/segments/:segment_id/tags/code/upsert',
    putApi1SegmentsSegmentIdTagsCodeUpsertHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/fixed_assets',
    getApi1FixedAssetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/1/account_groups',
    postApi1AccountGroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/user_matchers',
    getApi1UserMatchersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/1/user_matchers',
    postApi1UserMatchersHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/1/user_matchers/:id',
    getApi1UserMatchersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/1/user_matchers/:id',
    putApi1UserMatchersIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/1/user_matchers/:id',
    deleteApi1UserMatchersIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/1/user_matchers/apply',
    postApi1UserMatchersApplyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
