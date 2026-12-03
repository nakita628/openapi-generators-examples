import { Hono } from 'hono'
import {
  postV2ApplePayDomainsHandler,
  getV2BankAccountsHandler,
  getV2BankAccountsByV1IdV1BankAccountIdHandler,
  getV2BankAccountsBankAccountIdHandler,
  postV2BookingsHandler,
  postV2BookingsAvailabilitySearchHandler,
  getV2BookingsBusinessBookingProfileHandler,
  getV2BookingsTeamMemberBookingProfilesHandler,
  getV2BookingsTeamMemberBookingProfilesTeamMemberIdHandler,
  getV2BookingsBookingIdHandler,
  putV2BookingsBookingIdHandler,
  postV2BookingsBookingIdCancelHandler,
  getV2CardsHandler,
  postV2CardsHandler,
  getV2CardsCardIdHandler,
  postV2CardsCardIdDisableHandler,
  getV2CashDrawersShiftsHandler,
  getV2CashDrawersShiftsShiftIdHandler,
  getV2CashDrawersShiftsShiftIdEventsHandler,
  postV2CatalogBatchDeleteHandler,
  postV2CatalogBatchRetrieveHandler,
  postV2CatalogBatchUpsertHandler,
  getV2CatalogInfoHandler,
  getV2CatalogListHandler,
  postV2CatalogObjectHandler,
  getV2CatalogObjectObjectIdHandler,
  deleteV2CatalogObjectObjectIdHandler,
  postV2CatalogSearchHandler,
  postV2CatalogSearchCatalogItemsHandler,
  postV2CatalogUpdateItemModifierListsHandler,
  postV2CatalogUpdateItemTaxesHandler,
  getV2CustomersHandler,
  postV2CustomersHandler,
  getV2CustomersGroupsHandler,
  postV2CustomersGroupsHandler,
  getV2CustomersGroupsGroupIdHandler,
  putV2CustomersGroupsGroupIdHandler,
  deleteV2CustomersGroupsGroupIdHandler,
  postV2CustomersSearchHandler,
  getV2CustomersSegmentsHandler,
  getV2CustomersSegmentsSegmentIdHandler,
  getV2CustomersCustomerIdHandler,
  putV2CustomersCustomerIdHandler,
  deleteV2CustomersCustomerIdHandler,
  postV2CustomersCustomerIdCardsHandler,
  deleteV2CustomersCustomerIdCardsCardIdHandler,
  putV2CustomersCustomerIdGroupsGroupIdHandler,
  deleteV2CustomersCustomerIdGroupsGroupIdHandler,
  getV2DevicesCodesHandler,
  postV2DevicesCodesHandler,
  getV2DevicesCodesIdHandler,
  getV2DisputesHandler,
  getV2DisputesDisputeIdHandler,
  postV2DisputesDisputeIdAcceptHandler,
  getV2DisputesDisputeIdEvidenceHandler,
  postV2DisputesDisputeIdEvidenceTextHandler,
  getV2DisputesDisputeIdEvidenceEvidenceIdHandler,
  deleteV2DisputesDisputeIdEvidenceEvidenceIdHandler,
  postV2DisputesDisputeIdSubmitEvidenceHandler,
  getV2EmployeesHandler,
  getV2EmployeesIdHandler,
  getV2GiftCardsHandler,
  postV2GiftCardsHandler,
  getV2GiftCardsActivitiesHandler,
  postV2GiftCardsActivitiesHandler,
  postV2GiftCardsFromGanHandler,
  postV2GiftCardsFromNonceHandler,
  postV2GiftCardsGiftCardIdLinkCustomerHandler,
  postV2GiftCardsGiftCardIdUnlinkCustomerHandler,
  getV2GiftCardsIdHandler,
  getV2InventoryAdjustmentAdjustmentIdHandler,
  getV2InventoryAdjustmentsAdjustmentIdHandler,
  postV2InventoryBatchChangeHandler,
  postV2InventoryBatchRetrieveChangesHandler,
  postV2InventoryBatchRetrieveCountsHandler,
  postV2InventoryChangesBatchCreateHandler,
  postV2InventoryChangesBatchRetrieveHandler,
  postV2InventoryCountsBatchRetrieveHandler,
  getV2InventoryPhysicalCountPhysicalCountIdHandler,
  getV2InventoryPhysicalCountsPhysicalCountIdHandler,
  getV2InventoryTransfersTransferIdHandler,
  getV2InventoryCatalogObjectIdHandler,
  getV2InventoryCatalogObjectIdChangesHandler,
  getV2InvoicesHandler,
  postV2InvoicesHandler,
  postV2InvoicesSearchHandler,
  getV2InvoicesInvoiceIdHandler,
  putV2InvoicesInvoiceIdHandler,
  deleteV2InvoicesInvoiceIdHandler,
  postV2InvoicesInvoiceIdCancelHandler,
  postV2InvoicesInvoiceIdPublishHandler,
  getV2LaborBreakTypesHandler,
  postV2LaborBreakTypesHandler,
  getV2LaborBreakTypesIdHandler,
  putV2LaborBreakTypesIdHandler,
  deleteV2LaborBreakTypesIdHandler,
  getV2LaborEmployeeWagesHandler,
  getV2LaborEmployeeWagesIdHandler,
  postV2LaborShiftsHandler,
  postV2LaborShiftsSearchHandler,
  getV2LaborShiftsIdHandler,
  putV2LaborShiftsIdHandler,
  deleteV2LaborShiftsIdHandler,
  getV2LaborTeamMemberWagesHandler,
  getV2LaborTeamMemberWagesIdHandler,
  getV2LaborWorkweekConfigsHandler,
  putV2LaborWorkweekConfigsIdHandler,
  getV2LocationsHandler,
  postV2LocationsHandler,
  getV2LocationsLocationIdHandler,
  putV2LocationsLocationIdHandler,
  postV2LocationsLocationIdCheckoutsHandler,
  getV2LocationsLocationIdRefundsHandler,
  getV2LocationsLocationIdTransactionsHandler,
  postV2LocationsLocationIdTransactionsHandler,
  getV2LocationsLocationIdTransactionsTransactionIdHandler,
  postV2LocationsLocationIdTransactionsTransactionIdCaptureHandler,
  postV2LocationsLocationIdTransactionsTransactionIdRefundHandler,
  postV2LocationsLocationIdTransactionsTransactionIdVoidHandler,
  postV2LoyaltyAccountsHandler,
  postV2LoyaltyAccountsSearchHandler,
  getV2LoyaltyAccountsAccountIdHandler,
  postV2LoyaltyAccountsAccountIdAccumulateHandler,
  postV2LoyaltyAccountsAccountIdAdjustHandler,
  postV2LoyaltyEventsSearchHandler,
  getV2LoyaltyProgramsHandler,
  getV2LoyaltyProgramsProgramIdHandler,
  postV2LoyaltyProgramsProgramIdCalculateHandler,
  postV2LoyaltyRewardsHandler,
  postV2LoyaltyRewardsSearchHandler,
  getV2LoyaltyRewardsRewardIdHandler,
  deleteV2LoyaltyRewardsRewardIdHandler,
  postV2LoyaltyRewardsRewardIdRedeemHandler,
  getV2MerchantsHandler,
  getV2MerchantsMerchantIdHandler,
  postV2OrdersHandler,
  postV2OrdersBatchRetrieveHandler,
  postV2OrdersCalculateHandler,
  postV2OrdersSearchHandler,
  getV2OrdersOrderIdHandler,
  putV2OrdersOrderIdHandler,
  postV2OrdersOrderIdPayHandler,
  getV2PaymentsHandler,
  postV2PaymentsHandler,
  postV2PaymentsCancelHandler,
  getV2PaymentsPaymentIdHandler,
  putV2PaymentsPaymentIdHandler,
  postV2PaymentsPaymentIdCancelHandler,
  postV2PaymentsPaymentIdCompleteHandler,
  getV2RefundsHandler,
  postV2RefundsHandler,
  getV2RefundsRefundIdHandler,
  getV2SitesHandler,
  getV2SitesSiteIdSnippetHandler,
  postV2SitesSiteIdSnippetHandler,
  deleteV2SitesSiteIdSnippetHandler,
  postV2SubscriptionsHandler,
  postV2SubscriptionsSearchHandler,
  getV2SubscriptionsSubscriptionIdHandler,
  putV2SubscriptionsSubscriptionIdHandler,
  postV2SubscriptionsSubscriptionIdCancelHandler,
  getV2SubscriptionsSubscriptionIdEventsHandler,
  postV2SubscriptionsSubscriptionIdResumeHandler,
  postV2TeamMembersHandler,
  postV2TeamMembersBulkCreateHandler,
  postV2TeamMembersBulkUpdateHandler,
  postV2TeamMembersSearchHandler,
  getV2TeamMembersTeamMemberIdHandler,
  putV2TeamMembersTeamMemberIdHandler,
  getV2TeamMembersTeamMemberIdWageSettingHandler,
  putV2TeamMembersTeamMemberIdWageSettingHandler,
  postV2TerminalsCheckoutsHandler,
  postV2TerminalsCheckoutsSearchHandler,
  getV2TerminalsCheckoutsCheckoutIdHandler,
  postV2TerminalsCheckoutsCheckoutIdCancelHandler,
  postV2TerminalsRefundsHandler,
  postV2TerminalsRefundsSearchHandler,
  getV2TerminalsRefundsTerminalRefundIdHandler,
  postV2TerminalsRefundsTerminalRefundIdCancelHandler,
} from '../routes'

export const v2Handler = new Hono()
  .post(
    '/v2/apple-pay/domains',
    postV2ApplePayDomainsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/bank-accounts',
    getV2BankAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/bank-accounts/by-v1-id/:v1_bank_account_id',
    getV2BankAccountsByV1IdV1BankAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/bank-accounts/:bank_account_id',
    getV2BankAccountsBankAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/bookings',
    postV2BookingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/bookings/availability/search',
    postV2BookingsAvailabilitySearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/bookings/business-booking-profile',
    getV2BookingsBusinessBookingProfileHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/bookings/team-member-booking-profiles',
    getV2BookingsTeamMemberBookingProfilesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/bookings/team-member-booking-profiles/:team_member_id',
    getV2BookingsTeamMemberBookingProfilesTeamMemberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/bookings/:booking_id',
    getV2BookingsBookingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/bookings/:booking_id',
    putV2BookingsBookingIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/bookings/:booking_id/cancel',
    postV2BookingsBookingIdCancelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/cards',
    getV2CardsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/cards',
    postV2CardsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/cards/:card_id',
    getV2CardsCardIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/cards/:card_id/disable',
    postV2CardsCardIdDisableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/cash-drawers/shifts',
    getV2CashDrawersShiftsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/cash-drawers/shifts/:shift_id',
    getV2CashDrawersShiftsShiftIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/cash-drawers/shifts/:shift_id/events',
    getV2CashDrawersShiftsShiftIdEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/catalog/batch-delete',
    postV2CatalogBatchDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/catalog/batch-retrieve',
    postV2CatalogBatchRetrieveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/catalog/batch-upsert',
    postV2CatalogBatchUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/catalog/info',
    getV2CatalogInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/catalog/list',
    getV2CatalogListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/catalog/object',
    postV2CatalogObjectHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/catalog/object/:object_id',
    getV2CatalogObjectObjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/catalog/object/:object_id',
    deleteV2CatalogObjectObjectIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/catalog/search',
    postV2CatalogSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/catalog/search-catalog-items',
    postV2CatalogSearchCatalogItemsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/catalog/update-item-modifier-lists',
    postV2CatalogUpdateItemModifierListsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/catalog/update-item-taxes',
    postV2CatalogUpdateItemTaxesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customers',
    getV2CustomersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/customers',
    postV2CustomersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customers/groups',
    getV2CustomersGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/customers/groups',
    postV2CustomersGroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customers/groups/:group_id',
    getV2CustomersGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/customers/groups/:group_id',
    putV2CustomersGroupsGroupIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/customers/groups/:group_id',
    deleteV2CustomersGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/customers/search',
    postV2CustomersSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customers/segments',
    getV2CustomersSegmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customers/segments/:segment_id',
    getV2CustomersSegmentsSegmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customers/:customer_id',
    getV2CustomersCustomerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/customers/:customer_id',
    putV2CustomersCustomerIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/customers/:customer_id',
    deleteV2CustomersCustomerIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/customers/:customer_id/cards',
    postV2CustomersCustomerIdCardsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/customers/:customer_id/cards/:card_id',
    deleteV2CustomersCustomerIdCardsCardIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/customers/:customer_id/groups/:group_id',
    putV2CustomersCustomerIdGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/customers/:customer_id/groups/:group_id',
    deleteV2CustomersCustomerIdGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/devices/codes',
    getV2DevicesCodesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/devices/codes',
    postV2DevicesCodesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/devices/codes/:id',
    getV2DevicesCodesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/disputes',
    getV2DisputesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/disputes/:dispute_id',
    getV2DisputesDisputeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/disputes/:dispute_id/accept',
    postV2DisputesDisputeIdAcceptHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/disputes/:dispute_id/evidence',
    getV2DisputesDisputeIdEvidenceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/disputes/:dispute_id/evidence-text',
    postV2DisputesDisputeIdEvidenceTextHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/disputes/:dispute_id/evidence/:evidence_id',
    getV2DisputesDisputeIdEvidenceEvidenceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/disputes/:dispute_id/evidence/:evidence_id',
    deleteV2DisputesDisputeIdEvidenceEvidenceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/disputes/:dispute_id/submit-evidence',
    postV2DisputesDisputeIdSubmitEvidenceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/employees',
    getV2EmployeesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/employees/:id',
    getV2EmployeesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/gift-cards',
    getV2GiftCardsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/gift-cards',
    postV2GiftCardsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/gift-cards/activities',
    getV2GiftCardsActivitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/gift-cards/activities',
    postV2GiftCardsActivitiesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/gift-cards/from-gan',
    postV2GiftCardsFromGanHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/gift-cards/from-nonce',
    postV2GiftCardsFromNonceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/gift-cards/:gift_card_id/link-customer',
    postV2GiftCardsGiftCardIdLinkCustomerHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/gift-cards/:gift_card_id/unlink-customer',
    postV2GiftCardsGiftCardIdUnlinkCustomerHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/gift-cards/:id',
    getV2GiftCardsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/inventory/adjustment/:adjustment_id',
    getV2InventoryAdjustmentAdjustmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/inventory/adjustments/:adjustment_id',
    getV2InventoryAdjustmentsAdjustmentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/inventory/batch-change',
    postV2InventoryBatchChangeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/inventory/batch-retrieve-changes',
    postV2InventoryBatchRetrieveChangesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/inventory/batch-retrieve-counts',
    postV2InventoryBatchRetrieveCountsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/inventory/changes/batch-create',
    postV2InventoryChangesBatchCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/inventory/changes/batch-retrieve',
    postV2InventoryChangesBatchRetrieveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/inventory/counts/batch-retrieve',
    postV2InventoryCountsBatchRetrieveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/inventory/physical-count/:physical_count_id',
    getV2InventoryPhysicalCountPhysicalCountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/inventory/physical-counts/:physical_count_id',
    getV2InventoryPhysicalCountsPhysicalCountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/inventory/transfers/:transfer_id',
    getV2InventoryTransfersTransferIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/inventory/:catalog_object_id',
    getV2InventoryCatalogObjectIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/inventory/:catalog_object_id/changes',
    getV2InventoryCatalogObjectIdChangesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/invoices',
    getV2InvoicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/invoices',
    postV2InvoicesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/invoices/search',
    postV2InvoicesSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/invoices/:invoice_id',
    getV2InvoicesInvoiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/invoices/:invoice_id',
    putV2InvoicesInvoiceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/invoices/:invoice_id',
    deleteV2InvoicesInvoiceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/invoices/:invoice_id/cancel',
    postV2InvoicesInvoiceIdCancelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/invoices/:invoice_id/publish',
    postV2InvoicesInvoiceIdPublishHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/labor/break-types',
    getV2LaborBreakTypesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/labor/break-types',
    postV2LaborBreakTypesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/labor/break-types/:id',
    getV2LaborBreakTypesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/labor/break-types/:id',
    putV2LaborBreakTypesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/labor/break-types/:id',
    deleteV2LaborBreakTypesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/labor/employee-wages',
    getV2LaborEmployeeWagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/labor/employee-wages/:id',
    getV2LaborEmployeeWagesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/labor/shifts',
    postV2LaborShiftsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/labor/shifts/search',
    postV2LaborShiftsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/labor/shifts/:id',
    getV2LaborShiftsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/labor/shifts/:id',
    putV2LaborShiftsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/labor/shifts/:id',
    deleteV2LaborShiftsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/labor/team-member-wages',
    getV2LaborTeamMemberWagesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/labor/team-member-wages/:id',
    getV2LaborTeamMemberWagesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/labor/workweek-configs',
    getV2LaborWorkweekConfigsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/labor/workweek-configs/:id',
    putV2LaborWorkweekConfigsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/locations',
    getV2LocationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/locations',
    postV2LocationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/locations/:location_id',
    getV2LocationsLocationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/locations/:location_id',
    putV2LocationsLocationIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/locations/:location_id/checkouts',
    postV2LocationsLocationIdCheckoutsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/locations/:location_id/refunds',
    getV2LocationsLocationIdRefundsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/locations/:location_id/transactions',
    getV2LocationsLocationIdTransactionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/locations/:location_id/transactions',
    postV2LocationsLocationIdTransactionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/locations/:location_id/transactions/:transaction_id',
    getV2LocationsLocationIdTransactionsTransactionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/locations/:location_id/transactions/:transaction_id/capture',
    postV2LocationsLocationIdTransactionsTransactionIdCaptureHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/locations/:location_id/transactions/:transaction_id/refund',
    postV2LocationsLocationIdTransactionsTransactionIdRefundHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/locations/:location_id/transactions/:transaction_id/void',
    postV2LocationsLocationIdTransactionsTransactionIdVoidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/loyalty/accounts',
    postV2LoyaltyAccountsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/loyalty/accounts/search',
    postV2LoyaltyAccountsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/loyalty/accounts/:account_id',
    getV2LoyaltyAccountsAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/loyalty/accounts/:account_id/accumulate',
    postV2LoyaltyAccountsAccountIdAccumulateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/loyalty/accounts/:account_id/adjust',
    postV2LoyaltyAccountsAccountIdAdjustHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/loyalty/events/search',
    postV2LoyaltyEventsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/loyalty/programs',
    getV2LoyaltyProgramsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/loyalty/programs/:program_id',
    getV2LoyaltyProgramsProgramIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/loyalty/programs/:program_id/calculate',
    postV2LoyaltyProgramsProgramIdCalculateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/loyalty/rewards',
    postV2LoyaltyRewardsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/loyalty/rewards/search',
    postV2LoyaltyRewardsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/loyalty/rewards/:reward_id',
    getV2LoyaltyRewardsRewardIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/loyalty/rewards/:reward_id',
    deleteV2LoyaltyRewardsRewardIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/loyalty/rewards/:reward_id/redeem',
    postV2LoyaltyRewardsRewardIdRedeemHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/merchants',
    getV2MerchantsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/merchants/:merchant_id',
    getV2MerchantsMerchantIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/orders',
    postV2OrdersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/orders/batch-retrieve',
    postV2OrdersBatchRetrieveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/orders/calculate',
    postV2OrdersCalculateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/orders/search',
    postV2OrdersSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/orders/:order_id',
    getV2OrdersOrderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/orders/:order_id',
    putV2OrdersOrderIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/orders/:order_id/pay',
    postV2OrdersOrderIdPayHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/payments',
    getV2PaymentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/payments',
    postV2PaymentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/payments/cancel',
    postV2PaymentsCancelHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/payments/:payment_id',
    getV2PaymentsPaymentIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/payments/:payment_id',
    putV2PaymentsPaymentIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/payments/:payment_id/cancel',
    postV2PaymentsPaymentIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/payments/:payment_id/complete',
    postV2PaymentsPaymentIdCompleteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/refunds',
    getV2RefundsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/refunds',
    postV2RefundsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/refunds/:refund_id',
    getV2RefundsRefundIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/sites',
    getV2SitesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/sites/:site_id/snippet',
    getV2SitesSiteIdSnippetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/sites/:site_id/snippet',
    postV2SitesSiteIdSnippetHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/sites/:site_id/snippet',
    deleteV2SitesSiteIdSnippetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/subscriptions',
    postV2SubscriptionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/subscriptions/search',
    postV2SubscriptionsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/subscriptions/:subscription_id',
    getV2SubscriptionsSubscriptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/subscriptions/:subscription_id',
    putV2SubscriptionsSubscriptionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/subscriptions/:subscription_id/cancel',
    postV2SubscriptionsSubscriptionIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/subscriptions/:subscription_id/events',
    getV2SubscriptionsSubscriptionIdEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/subscriptions/:subscription_id/resume',
    postV2SubscriptionsSubscriptionIdResumeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/team-members',
    postV2TeamMembersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/team-members/bulk-create',
    postV2TeamMembersBulkCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/team-members/bulk-update',
    postV2TeamMembersBulkUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/team-members/search',
    postV2TeamMembersSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/team-members/:team_member_id',
    getV2TeamMembersTeamMemberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/team-members/:team_member_id',
    putV2TeamMembersTeamMemberIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/team-members/:team_member_id/wage-setting',
    getV2TeamMembersTeamMemberIdWageSettingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v2/team-members/:team_member_id/wage-setting',
    putV2TeamMembersTeamMemberIdWageSettingHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/terminals/checkouts',
    postV2TerminalsCheckoutsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/terminals/checkouts/search',
    postV2TerminalsCheckoutsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/terminals/checkouts/:checkout_id',
    getV2TerminalsCheckoutsCheckoutIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/terminals/checkouts/:checkout_id/cancel',
    postV2TerminalsCheckoutsCheckoutIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/terminals/refunds',
    postV2TerminalsRefundsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/terminals/refunds/search',
    postV2TerminalsRefundsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/terminals/refunds/:terminal_refund_id',
    getV2TerminalsRefundsTerminalRefundIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/terminals/refunds/:terminal_refund_id/cancel',
    postV2TerminalsRefundsTerminalRefundIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
