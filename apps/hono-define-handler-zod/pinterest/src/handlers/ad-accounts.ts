import { Hono } from 'hono'
import {
  getAdAccountsHandler,
  postAdAccountsHandler,
  getAdAccountsEntityHistoryHandler,
  getAdAccountsAdAccountIdHandler,
  getAdAccountsAdAccountIdAbTestsHandler,
  postAdAccountsAdAccountIdAbTestsHandler,
  patchAdAccountsAdAccountIdAbTestsHandler,
  getAdAccountsAdAccountIdAbTestsAbTestIdHandler,
  getAdAccountsAdAccountIdAdGroupsHandler,
  postAdAccountsAdAccountIdAdGroupsHandler,
  patchAdAccountsAdAccountIdAdGroupsHandler,
  getAdAccountsAdAccountIdAdGroupsAnalyticsHandler,
  postAdAccountsAdAccountIdAdGroupsAudienceSizingHandler,
  getAdAccountsAdAccountIdAdGroupsTargetingAnalyticsHandler,
  getAdAccountsAdAccountIdAdGroupsAdGroupIdHandler,
  postAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesHandler,
  getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesCsvHandler,
  getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesStatusHandler,
  getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesUploadsHandler,
  getAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklistsHandler,
  patchAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklistsHandler,
  postAdAccountsAdAccountIdAdPreviewsHandler,
  getAdAccountsAdAccountIdAdsHandler,
  postAdAccountsAdAccountIdAdsHandler,
  patchAdAccountsAdAccountIdAdsHandler,
  getAdAccountsAdAccountIdAdsAnalyticsHandler,
  getAdAccountsAdAccountIdAdsTargetingAnalyticsHandler,
  getAdAccountsAdAccountIdAdsAdIdHandler,
  getAdAccountsAdAccountIdAdsCreditDiscountsHandler,
  postAdAccountsAdAccountIdAdsCreditRedeemHandler,
  getAdAccountsAdAccountIdAdvertiserDefinedEventsHandler,
  postAdAccountsAdAccountIdAdvertiserDefinedEventsHandler,
  deleteAdAccountsAdAccountIdAdvertiserDefinedEventsHandler,
  patchAdAccountsAdAccountIdAdvertiserDefinedEventsHandler,
  getAdAccountsAdAccountIdAllowedDomainsHandler,
  getAdAccountsAdAccountIdAnalyticsHandler,
  getAdAccountsAdAccountIdAudienceInsightsHandler,
  getAdAccountsAdAccountIdAudiencesHandler,
  postAdAccountsAdAccountIdAudiencesHandler,
  patchAdAccountsAdAccountIdAudiencesAdAccountsSharedHandler,
  patchAdAccountsAdAccountIdAudiencesBusinessesSharedHandler,
  getAdAccountsAdAccountIdAudiencesSharedAccountsHandler,
  getAdAccountsAdAccountIdAudiencesAudienceIdHandler,
  patchAdAccountsAdAccountIdAudiencesAudienceIdHandler,
  postAdAccountsAdAccountIdBidFloorHandler,
  getAdAccountsAdAccountIdBillingInvoiceBillingInvoiceIdDownloadHandler,
  getAdAccountsAdAccountIdBillingInvoicesHandler,
  getAdAccountsAdAccountIdBillingProfilesHandler,
  postAdAccountsAdAccountIdBulkDownloadHandler,
  postAdAccountsAdAccountIdBulkUpsertHandler,
  getAdAccountsAdAccountIdBulkBulkRequestIdHandler,
  getAdAccountsAdAccountIdCampaignAdPreviewHandler,
  postAdAccountsAdAccountIdCampaignAdPreviewHandler,
  deleteAdAccountsAdAccountIdCampaignAdPreviewHandler,
  getAdAccountsAdAccountIdCampaignsHandler,
  postAdAccountsAdAccountIdCampaignsHandler,
  patchAdAccountsAdAccountIdCampaignsHandler,
  getAdAccountsAdAccountIdCampaignsAnalyticsHandler,
  postAdAccountsAdAccountIdCampaignsDeliveryEstimatesHandler,
  getAdAccountsAdAccountIdCampaignsTargetingAnalyticsHandler,
  getAdAccountsAdAccountIdCampaignsCampaignIdHandler,
  getAdAccountsAdAccountIdConversionDeletionRequestsHandler,
  postAdAccountsAdAccountIdConversionDeletionRequestsHandler,
  getAdAccountsAdAccountIdConversionDeletionRequestsRequestIdHandler,
  deleteAdAccountsAdAccountIdConversionDeletionRequestsRequestIdHandler,
  getAdAccountsAdAccountIdConversionEqsHandler,
  postAdAccountsAdAccountIdConversionSegmentsHandler,
  deleteAdAccountsAdAccountIdConversionSegmentsConversionSegmentIdHandler,
  patchAdAccountsAdAccountIdConversionSegmentsConversionSegmentIdHandler,
  getAdAccountsAdAccountIdConversionTagsHandler,
  postAdAccountsAdAccountIdConversionTagsHandler,
  getAdAccountsAdAccountIdConversionTagsOcpmEligibleHandler,
  getAdAccountsAdAccountIdConversionTagsPageVisitHandler,
  getAdAccountsAdAccountIdConversionTagsConversionTagIdHandler,
  getAdAccountsAdAccountIdCustomerListsHandler,
  postAdAccountsAdAccountIdCustomerListsHandler,
  getAdAccountsAdAccountIdCustomerListsCustomerListIdHandler,
  patchAdAccountsAdAccountIdCustomerListsCustomerListIdHandler,
  postAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsHandler,
  getAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadIdHandler,
  postAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadIdRunHandler,
  getAdAccountsAdAccountIdCustomerSegmentsHandler,
  postAdAccountsAdAccountIdCustomerSegmentsHandler,
  patchAdAccountsAdAccountIdCustomerSegmentsHandler,
  postAdAccountsAdAccountIdEventsHandler,
  getAdAccountsAdAccountIdInsightsAudiencesHandler,
  getAdAccountsAdAccountIdKeywordsHandler,
  postAdAccountsAdAccountIdKeywordsHandler,
  patchAdAccountsAdAccountIdKeywordsHandler,
  getAdAccountsAdAccountIdKeywordsMetricsHandler,
  getAdAccountsAdAccountIdLabelsHandler,
  postAdAccountsAdAccountIdLabelsHandler,
  patchAdAccountsAdAccountIdLabelsHandler,
  postAdAccountsAdAccountIdLabelsLabelIdApplyHandler,
  postAdAccountsAdAccountIdLabelsLabelIdRemoveHandler,
  getAdAccountsAdAccountIdLeadFormsHandler,
  postAdAccountsAdAccountIdLeadFormsHandler,
  patchAdAccountsAdAccountIdLeadFormsHandler,
  getAdAccountsAdAccountIdLeadFormsLeadFormIdHandler,
  postAdAccountsAdAccountIdLeadFormsLeadFormIdTestHandler,
  getAdAccountsAdAccountIdLeadsSubscriptionsHandler,
  postAdAccountsAdAccountIdLeadsSubscriptionsHandler,
  getAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionIdHandler,
  deleteAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionIdHandler,
  postAdAccountsAdAccountIdLeadsExportHandler,
  getAdAccountsAdAccountIdLeadsExportLeadsExportIdHandler,
  getAdAccountsAdAccountIdMmmReportsHandler,
  postAdAccountsAdAccountIdMmmReportsHandler,
  postAdAccountsAdAccountIdMsotEventsHandler,
  getAdAccountsAdAccountIdOrderLinesHandler,
  getAdAccountsAdAccountIdOrderLinesOrderLineIdHandler,
  getAdAccountsAdAccountIdPinsAnalyticsHandler,
  getAdAccountsAdAccountIdProductGroupPromotionsHandler,
  postAdAccountsAdAccountIdProductGroupPromotionsHandler,
  patchAdAccountsAdAccountIdProductGroupPromotionsHandler,
  getAdAccountsAdAccountIdProductGroupPromotionsProductGroupPromotionIdHandler,
  getAdAccountsAdAccountIdProductGroupsAnalyticsHandler,
  getAdAccountsAdAccountIdPromotionAppliedEntitiesHandler,
  getAdAccountsAdAccountIdPromotionsHandler,
  postAdAccountsAdAccountIdPromotionsHandler,
  patchAdAccountsAdAccountIdPromotionsHandler,
  getAdAccountsAdAccountIdPromotionsPromotionIdHandler,
  deleteAdAccountsAdAccountIdPromotionsPromotionIdHandler,
  getAdAccountsAdAccountIdPublisherBlocklistsHandler,
  patchAdAccountsAdAccountIdPublisherBlocklistsHandler,
  getAdAccountsAdAccountIdReportsHandler,
  postAdAccountsAdAccountIdReportsHandler,
  getAdAccountsAdAccountIdReportsBrandCategorySkuHandler,
  postAdAccountsAdAccountIdReportsBrandCategorySkuHandler,
  deleteAdAccountsAdAccountIdSandboxHandler,
  getAdAccountsAdAccountIdSchedulesHandler,
  postAdAccountsAdAccountIdSchedulesHandler,
  patchAdAccountsAdAccountIdSchedulesHandler,
  getAdAccountsAdAccountIdSsioAccountsHandler,
  postAdAccountsAdAccountIdSsioInsertionOrdersHandler,
  patchAdAccountsAdAccountIdSsioInsertionOrdersHandler,
  getAdAccountsAdAccountIdSsioInsertionOrdersStatusHandler,
  getAdAccountsAdAccountIdSsioInsertionOrdersPinOrderIdStatusHandler,
  getAdAccountsAdAccountIdSsioOrderLinesHandler,
  getAdAccountsAdAccountIdTargetingAnalyticsHandler,
  getAdAccountsAdAccountIdTargetingTemplatesHandler,
  postAdAccountsAdAccountIdTargetingTemplatesHandler,
  patchAdAccountsAdAccountIdTargetingTemplatesHandler,
  getAdAccountsAdAccountIdTemplatesHandler,
  postAdAccountsAdAccountIdTemplatesTemplateIdReportsHandler,
  getAdAccountsAdAccountIdTermsOfServiceHandler,
} from '../routes'

export const adAccountsHandler = new Hono()
  .get(
    '/ad_accounts',
    getAdAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts',
    postAdAccountsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/entity_history',
    getAdAccountsEntityHistoryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id',
    getAdAccountsAdAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/ab_tests',
    getAdAccountsAdAccountIdAbTestsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/ab_tests',
    postAdAccountsAdAccountIdAbTestsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ad_accounts/:ad_account_id/ab_tests',
    patchAdAccountsAdAccountIdAbTestsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/ab_tests/:ab_test_id',
    getAdAccountsAdAccountIdAbTestsAbTestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups',
    getAdAccountsAdAccountIdAdGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/ad_groups',
    postAdAccountsAdAccountIdAdGroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ad_accounts/:ad_account_id/ad_groups',
    patchAdAccountsAdAccountIdAdGroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/analytics',
    getAdAccountsAdAccountIdAdGroupsAnalyticsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/ad_groups/audience_sizing',
    postAdAccountsAdAccountIdAdGroupsAudienceSizingHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/targeting_analytics',
    getAdAccountsAdAccountIdAdGroupsTargetingAnalyticsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id',
    getAdAccountsAdAccountIdAdGroupsAdGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id/dynamic_titles',
    postAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id/dynamic_titles/csv',
    getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesCsvHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id/dynamic_titles/status',
    getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id/dynamic_titles/uploads',
    getAdAccountsAdAccountIdAdGroupsAdGroupIdDynamicTitlesUploadsHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id/publisher_blocklists',
    getAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklistsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ad_accounts/:ad_account_id/ad_groups/:ad_group_id/publisher_blocklists',
    patchAdAccountsAdAccountIdAdGroupsAdGroupIdPublisherBlocklistsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ad_accounts/:ad_account_id/ad_previews',
    postAdAccountsAdAccountIdAdPreviewsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/ads',
    getAdAccountsAdAccountIdAdsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/ads',
    postAdAccountsAdAccountIdAdsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ad_accounts/:ad_account_id/ads',
    patchAdAccountsAdAccountIdAdsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/ads/analytics',
    getAdAccountsAdAccountIdAdsAnalyticsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/ads/targeting_analytics',
    getAdAccountsAdAccountIdAdsTargetingAnalyticsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/ads/:ad_id',
    getAdAccountsAdAccountIdAdsAdIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/ads_credit/discounts',
    getAdAccountsAdAccountIdAdsCreditDiscountsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/ads_credit/redeem',
    postAdAccountsAdAccountIdAdsCreditRedeemHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/advertiser_defined_events',
    getAdAccountsAdAccountIdAdvertiserDefinedEventsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/advertiser_defined_events',
    postAdAccountsAdAccountIdAdvertiserDefinedEventsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ad_accounts/:ad_account_id/advertiser_defined_events',
    deleteAdAccountsAdAccountIdAdvertiserDefinedEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ad_accounts/:ad_account_id/advertiser_defined_events',
    patchAdAccountsAdAccountIdAdvertiserDefinedEventsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/allowed_domains',
    getAdAccountsAdAccountIdAllowedDomainsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/analytics',
    getAdAccountsAdAccountIdAnalyticsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/audience_insights',
    getAdAccountsAdAccountIdAudienceInsightsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/audiences',
    getAdAccountsAdAccountIdAudiencesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/audiences',
    postAdAccountsAdAccountIdAudiencesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ad_accounts/:ad_account_id/audiences/ad_accounts/shared',
    patchAdAccountsAdAccountIdAudiencesAdAccountsSharedHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ad_accounts/:ad_account_id/audiences/businesses/shared',
    patchAdAccountsAdAccountIdAudiencesBusinessesSharedHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/audiences/shared/accounts',
    getAdAccountsAdAccountIdAudiencesSharedAccountsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/audiences/:audience_id',
    getAdAccountsAdAccountIdAudiencesAudienceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ad_accounts/:ad_account_id/audiences/:audience_id',
    patchAdAccountsAdAccountIdAudiencesAudienceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/bid_floor',
    postAdAccountsAdAccountIdBidFloorHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/billing_invoice/:billing_invoice_id/download',
    getAdAccountsAdAccountIdBillingInvoiceBillingInvoiceIdDownloadHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ad_accounts/:ad_account_id/billing_invoices',
    getAdAccountsAdAccountIdBillingInvoicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/billing_profiles',
    getAdAccountsAdAccountIdBillingProfilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/bulk/download',
    postAdAccountsAdAccountIdBulkDownloadHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/bulk/upsert',
    postAdAccountsAdAccountIdBulkUpsertHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/bulk/:bulk_request_id',
    getAdAccountsAdAccountIdBulkBulkRequestIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/campaign_ad_preview',
    getAdAccountsAdAccountIdCampaignAdPreviewHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/campaign_ad_preview',
    postAdAccountsAdAccountIdCampaignAdPreviewHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ad_accounts/:ad_account_id/campaign_ad_preview',
    deleteAdAccountsAdAccountIdCampaignAdPreviewHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/campaigns',
    getAdAccountsAdAccountIdCampaignsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/campaigns',
    postAdAccountsAdAccountIdCampaignsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ad_accounts/:ad_account_id/campaigns',
    patchAdAccountsAdAccountIdCampaignsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/campaigns/analytics',
    getAdAccountsAdAccountIdCampaignsAnalyticsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/campaigns/delivery_estimates',
    postAdAccountsAdAccountIdCampaignsDeliveryEstimatesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/campaigns/targeting_analytics',
    getAdAccountsAdAccountIdCampaignsTargetingAnalyticsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/campaigns/:campaign_id',
    getAdAccountsAdAccountIdCampaignsCampaignIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_deletion_requests',
    getAdAccountsAdAccountIdConversionDeletionRequestsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/conversion_deletion_requests',
    postAdAccountsAdAccountIdConversionDeletionRequestsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_deletion_requests/:request_id',
    getAdAccountsAdAccountIdConversionDeletionRequestsRequestIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ad_accounts/:ad_account_id/conversion_deletion_requests/:request_id',
    deleteAdAccountsAdAccountIdConversionDeletionRequestsRequestIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_eqs',
    getAdAccountsAdAccountIdConversionEqsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/conversion_segments',
    postAdAccountsAdAccountIdConversionSegmentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ad_accounts/:ad_account_id/conversion_segments/:conversion_segment_id',
    deleteAdAccountsAdAccountIdConversionSegmentsConversionSegmentIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/ad_accounts/:ad_account_id/conversion_segments/:conversion_segment_id',
    patchAdAccountsAdAccountIdConversionSegmentsConversionSegmentIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_tags',
    getAdAccountsAdAccountIdConversionTagsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/conversion_tags',
    postAdAccountsAdAccountIdConversionTagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_tags/ocpm_eligible',
    getAdAccountsAdAccountIdConversionTagsOcpmEligibleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_tags/page_visit',
    getAdAccountsAdAccountIdConversionTagsPageVisitHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/conversion_tags/:conversion_tag_id',
    getAdAccountsAdAccountIdConversionTagsConversionTagIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/customer_lists',
    getAdAccountsAdAccountIdCustomerListsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/customer_lists',
    postAdAccountsAdAccountIdCustomerListsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/customer_lists/:customer_list_id',
    getAdAccountsAdAccountIdCustomerListsCustomerListIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ad_accounts/:ad_account_id/customer_lists/:customer_list_id',
    patchAdAccountsAdAccountIdCustomerListsCustomerListIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/customer_lists/:customer_list_id/uploads',
    postAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ad_accounts/:ad_account_id/customer_lists/:customer_list_id/uploads/:customer_list_upload_id',
    getAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ad_accounts/:ad_account_id/customer_lists/:customer_list_id/uploads/:customer_list_upload_id/run',
    postAdAccountsAdAccountIdCustomerListsCustomerListIdUploadsCustomerListUploadIdRunHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ad_accounts/:ad_account_id/customer_segments',
    getAdAccountsAdAccountIdCustomerSegmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/customer_segments',
    postAdAccountsAdAccountIdCustomerSegmentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ad_accounts/:ad_account_id/customer_segments',
    patchAdAccountsAdAccountIdCustomerSegmentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/events',
    postAdAccountsAdAccountIdEventsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/insights/audiences',
    getAdAccountsAdAccountIdInsightsAudiencesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/keywords',
    getAdAccountsAdAccountIdKeywordsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/keywords',
    postAdAccountsAdAccountIdKeywordsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ad_accounts/:ad_account_id/keywords',
    patchAdAccountsAdAccountIdKeywordsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/keywords/metrics',
    getAdAccountsAdAccountIdKeywordsMetricsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/labels',
    getAdAccountsAdAccountIdLabelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/labels',
    postAdAccountsAdAccountIdLabelsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ad_accounts/:ad_account_id/labels',
    patchAdAccountsAdAccountIdLabelsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/labels/:label_id/apply',
    postAdAccountsAdAccountIdLabelsLabelIdApplyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/labels/:label_id/remove',
    postAdAccountsAdAccountIdLabelsLabelIdRemoveHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/lead_forms',
    getAdAccountsAdAccountIdLeadFormsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/lead_forms',
    postAdAccountsAdAccountIdLeadFormsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ad_accounts/:ad_account_id/lead_forms',
    patchAdAccountsAdAccountIdLeadFormsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/lead_forms/:lead_form_id',
    getAdAccountsAdAccountIdLeadFormsLeadFormIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/lead_forms/:lead_form_id/test',
    postAdAccountsAdAccountIdLeadFormsLeadFormIdTestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/leads/subscriptions',
    getAdAccountsAdAccountIdLeadsSubscriptionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/leads/subscriptions',
    postAdAccountsAdAccountIdLeadsSubscriptionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/leads/subscriptions/:subscription_id',
    getAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ad_accounts/:ad_account_id/leads/subscriptions/:subscription_id',
    deleteAdAccountsAdAccountIdLeadsSubscriptionsSubscriptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/leads_export',
    postAdAccountsAdAccountIdLeadsExportHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/leads_export/:leads_export_id',
    getAdAccountsAdAccountIdLeadsExportLeadsExportIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/mmm_reports',
    getAdAccountsAdAccountIdMmmReportsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/mmm_reports',
    postAdAccountsAdAccountIdMmmReportsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/msot/events',
    postAdAccountsAdAccountIdMsotEventsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/order_lines',
    getAdAccountsAdAccountIdOrderLinesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/order_lines/:order_line_id',
    getAdAccountsAdAccountIdOrderLinesOrderLineIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/pins/analytics',
    getAdAccountsAdAccountIdPinsAnalyticsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/product_group_promotions',
    getAdAccountsAdAccountIdProductGroupPromotionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/product_group_promotions',
    postAdAccountsAdAccountIdProductGroupPromotionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ad_accounts/:ad_account_id/product_group_promotions',
    patchAdAccountsAdAccountIdProductGroupPromotionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/product_group_promotions/:product_group_promotion_id',
    getAdAccountsAdAccountIdProductGroupPromotionsProductGroupPromotionIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/ad_accounts/:ad_account_id/product_groups/analytics',
    getAdAccountsAdAccountIdProductGroupsAnalyticsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/promotion_applied_entities',
    getAdAccountsAdAccountIdPromotionAppliedEntitiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/promotions',
    getAdAccountsAdAccountIdPromotionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/promotions',
    postAdAccountsAdAccountIdPromotionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ad_accounts/:ad_account_id/promotions',
    patchAdAccountsAdAccountIdPromotionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/promotions/:promotion_id',
    getAdAccountsAdAccountIdPromotionsPromotionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ad_accounts/:ad_account_id/promotions/:promotion_id',
    deleteAdAccountsAdAccountIdPromotionsPromotionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/publisher_blocklists',
    getAdAccountsAdAccountIdPublisherBlocklistsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ad_accounts/:ad_account_id/publisher_blocklists',
    patchAdAccountsAdAccountIdPublisherBlocklistsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/reports',
    getAdAccountsAdAccountIdReportsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/reports',
    postAdAccountsAdAccountIdReportsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/reports/brand_category_sku',
    getAdAccountsAdAccountIdReportsBrandCategorySkuHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/reports/brand_category_sku',
    postAdAccountsAdAccountIdReportsBrandCategorySkuHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ad_accounts/:ad_account_id/sandbox',
    deleteAdAccountsAdAccountIdSandboxHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/schedules',
    getAdAccountsAdAccountIdSchedulesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/schedules',
    postAdAccountsAdAccountIdSchedulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ad_accounts/:ad_account_id/schedules',
    patchAdAccountsAdAccountIdSchedulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/ssio/accounts',
    getAdAccountsAdAccountIdSsioAccountsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/ssio/insertion_orders',
    postAdAccountsAdAccountIdSsioInsertionOrdersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ad_accounts/:ad_account_id/ssio/insertion_orders',
    patchAdAccountsAdAccountIdSsioInsertionOrdersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/ssio/insertion_orders/status',
    getAdAccountsAdAccountIdSsioInsertionOrdersStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/ssio/insertion_orders/:pin_order_id/status',
    getAdAccountsAdAccountIdSsioInsertionOrdersPinOrderIdStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/ssio/order_lines',
    getAdAccountsAdAccountIdSsioOrderLinesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/targeting_analytics',
    getAdAccountsAdAccountIdTargetingAnalyticsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/targeting_templates',
    getAdAccountsAdAccountIdTargetingTemplatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/targeting_templates',
    postAdAccountsAdAccountIdTargetingTemplatesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/ad_accounts/:ad_account_id/targeting_templates',
    patchAdAccountsAdAccountIdTargetingTemplatesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/templates',
    getAdAccountsAdAccountIdTemplatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_accounts/:ad_account_id/templates/:template_id/reports',
    postAdAccountsAdAccountIdTemplatesTemplateIdReportsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_accounts/:ad_account_id/terms_of_service',
    getAdAccountsAdAccountIdTermsOfServiceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
