import { Hono } from 'hono'
import {
  getV2AdvertisersHandler,
  postV2AdvertisersHandler,
  getV2AdvertisersAdvertiserIdHandler,
  deleteV2AdvertisersAdvertiserIdHandler,
  patchV2AdvertisersAdvertiserIdHandler,
  postV2AdvertisersAdvertiserIdAssetsHandler,
  getV2AdvertisersAdvertiserIdCampaignsHandler,
  postV2AdvertisersAdvertiserIdCampaignsHandler,
  getV2AdvertisersAdvertiserIdCampaignsCampaignIdHandler,
  deleteV2AdvertisersAdvertiserIdCampaignsCampaignIdHandler,
  patchV2AdvertisersAdvertiserIdCampaignsCampaignIdHandler,
  getV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler,
  getV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler,
  getV2AdvertisersAdvertiserIdCampaignsCampaignIdListAssignedTargetingOptionsHandler,
  getV2AdvertisersAdvertiserIdChannelsHandler,
  postV2AdvertisersAdvertiserIdChannelsHandler,
  patchV2AdvertisersAdvertiserIdChannelsChannelIdHandler,
  getV2AdvertisersAdvertiserIdChannelsChannelIdSitesHandler,
  deleteV2AdvertisersAdvertiserIdChannelsChannelIdSitesUrlOrAppIdHandler,
  postV2AdvertisersAdvertiserIdChannelsChannelIdSitesBulkEditHandler,
  postV2AdvertisersAdvertiserIdChannelsChannelIdSitesReplaceHandler,
  getV2AdvertisersAdvertiserIdCreativesHandler,
  postV2AdvertisersAdvertiserIdCreativesHandler,
  getV2AdvertisersAdvertiserIdCreativesCreativeIdHandler,
  deleteV2AdvertisersAdvertiserIdCreativesCreativeIdHandler,
  patchV2AdvertisersAdvertiserIdCreativesCreativeIdHandler,
  getV2AdvertisersAdvertiserIdInsertionOrdersHandler,
  postV2AdvertisersAdvertiserIdInsertionOrdersHandler,
  getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdHandler,
  deleteV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdHandler,
  patchV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdHandler,
  getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler,
  postV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler,
  getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler,
  deleteV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler,
  getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdListAssignedTargetingOptionsHandler,
  getV2AdvertisersAdvertiserIdInvoicesHandler,
  getV2AdvertisersAdvertiserIdInvoicesLookupInvoiceCurrencyHandler,
  getV2AdvertisersAdvertiserIdLineItemsHandler,
  postV2AdvertisersAdvertiserIdLineItemsHandler,
  getV2AdvertisersAdvertiserIdLineItemsLineItemIdHandler,
  deleteV2AdvertisersAdvertiserIdLineItemsLineItemIdHandler,
  patchV2AdvertisersAdvertiserIdLineItemsLineItemIdHandler,
  getV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler,
  postV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler,
  getV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler,
  deleteV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler,
  postV2AdvertisersAdvertiserIdLineItemsLineItemIdDuplicateHandler,
  postV2AdvertisersAdvertiserIdLineItemsBulkEditAssignedTargetingOptionsHandler,
  getV2AdvertisersAdvertiserIdLineItemsBulkListAssignedTargetingOptionsHandler,
  postV2AdvertisersAdvertiserIdLineItemsBulkUpdateHandler,
  postV2AdvertisersAdvertiserIdLineItemsGenerateDefaultHandler,
  getV2AdvertisersAdvertiserIdLocationListsHandler,
  postV2AdvertisersAdvertiserIdLocationListsHandler,
  patchV2AdvertisersAdvertiserIdLocationListsLocationListIdHandler,
  getV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsHandler,
  postV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsHandler,
  deleteV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsAssignedLocationIdHandler,
  postV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsBulkEditHandler,
  getV2AdvertisersAdvertiserIdManualTriggersHandler,
  postV2AdvertisersAdvertiserIdManualTriggersHandler,
  getV2AdvertisersAdvertiserIdManualTriggersTriggerIdHandler,
  patchV2AdvertisersAdvertiserIdManualTriggersTriggerIdHandler,
  postV2AdvertisersAdvertiserIdManualTriggersTriggerIdActivateHandler,
  postV2AdvertisersAdvertiserIdManualTriggersTriggerIdDeactivateHandler,
  getV2AdvertisersAdvertiserIdNegativeKeywordListsHandler,
  postV2AdvertisersAdvertiserIdNegativeKeywordListsHandler,
  patchV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdHandler,
  getV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsHandler,
  deleteV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsKeywordValueHandler,
  postV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsBulkEditHandler,
  postV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsReplaceHandler,
  getV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler,
  postV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler,
  getV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler,
  deleteV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler,
  getV2AdvertisersAdvertiserIdYoutubeAdGroupAdsHandler,
  getV2AdvertisersAdvertiserIdYoutubeAdGroupAdsYoutubeAdGroupAdIdHandler,
  getV2AdvertisersAdvertiserIdYoutubeAdGroupsHandler,
  getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdHandler,
  getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler,
  getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler,
  getV2AdvertisersAdvertiserIdYoutubeAdGroupsBulkListAdGroupAssignedTargetingOptionsHandler,
  getV2AdvertisersAdvertiserIdAuditHandler,
  postV2AdvertisersAdvertiserIdEditAssignedTargetingOptionsHandler,
  getV2AdvertisersAdvertiserIdListAssignedTargetingOptionsHandler,
  getV2CombinedAudiencesHandler,
  getV2CombinedAudiencesCombinedAudienceIdHandler,
  getV2CustomBiddingAlgorithmsHandler,
  postV2CustomBiddingAlgorithmsHandler,
  getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdHandler,
  patchV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdHandler,
  getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsHandler,
  postV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsHandler,
  getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsCustomBiddingScriptIdHandler,
  getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdUploadScriptHandler,
  getV2CustomListsHandler,
  getV2CustomListsCustomListIdHandler,
  getV2FirstAndThirdPartyAudiencesHandler,
  postV2FirstAndThirdPartyAudiencesHandler,
  getV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceIdHandler,
  patchV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceIdHandler,
  postV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceIdEditCustomerMatchMembersHandler,
  getV2FloodlightGroupsFloodlightGroupIdHandler,
  getV2GoogleAudiencesHandler,
  getV2GoogleAudiencesGoogleAudienceIdHandler,
  getV2GuaranteedOrdersHandler,
  postV2GuaranteedOrdersHandler,
  getV2GuaranteedOrdersGuaranteedOrderIdHandler,
  patchV2GuaranteedOrdersGuaranteedOrderIdHandler,
  postV2GuaranteedOrdersGuaranteedOrderIdEditGuaranteedOrderReadAccessorsHandler,
  getV2InventorySourceGroupsHandler,
  postV2InventorySourceGroupsHandler,
  getV2InventorySourceGroupsInventorySourceGroupIdHandler,
  deleteV2InventorySourceGroupsInventorySourceGroupIdHandler,
  getV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesHandler,
  postV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesHandler,
  deleteV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesAssignedInventorySourceIdHandler,
  postV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesBulkEditHandler,
  getV2InventorySourcesHandler,
  postV2InventorySourcesHandler,
  getV2InventorySourcesInventorySourceIdHandler,
  patchV2InventorySourcesInventorySourceIdHandler,
  postV2InventorySourcesInventorySourceIdEditInventorySourceReadWriteAccessorsHandler,
  getV2PartnersHandler,
  getV2PartnersPartnerIdHandler,
  getV2PartnersPartnerIdChannelsHandler,
  postV2PartnersPartnerIdChannelsHandler,
  patchV2PartnersPartnerIdChannelsChannelIdHandler,
  getV2PartnersPartnerIdChannelsChannelIdSitesHandler,
  deleteV2PartnersPartnerIdChannelsChannelIdSitesUrlOrAppIdHandler,
  postV2PartnersPartnerIdChannelsChannelIdSitesBulkEditHandler,
  postV2PartnersPartnerIdChannelsChannelIdSitesReplaceHandler,
  getV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler,
  postV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler,
  getV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler,
  deleteV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler,
  postV2PartnersPartnerIdEditAssignedTargetingOptionsHandler,
  postV2SdfdownloadtasksHandler,
  getV2TargetingTypesTargetingTypeTargetingOptionsHandler,
  getV2TargetingTypesTargetingTypeTargetingOptionsTargetingOptionIdHandler,
  postV2TargetingTypesTargetingTypeTargetingOptionsSearchHandler,
  getV2UsersHandler,
  postV2UsersHandler,
  getV2UsersUserIdHandler,
  deleteV2UsersUserIdHandler,
  patchV2UsersUserIdHandler,
  postV2UsersUserIdBulkEditAssignedUserRolesHandler,
  getV2NameHandler,
} from '../routes'

export const v2Handler = new Hono()
  .get(
    '/v2/advertisers',
    getV2AdvertisersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/advertisers',
    postV2AdvertisersHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/advertisers/:advertiserId',
    getV2AdvertisersAdvertiserIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/advertisers/:advertiserId',
    deleteV2AdvertisersAdvertiserIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/advertisers/:advertiserId',
    patchV2AdvertisersAdvertiserIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/advertisers/:advertiserId/assets',
    postV2AdvertisersAdvertiserIdAssetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/advertisers/:advertiserId/campaigns',
    getV2AdvertisersAdvertiserIdCampaignsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/advertisers/:advertiserId/campaigns',
    postV2AdvertisersAdvertiserIdCampaignsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/advertisers/:advertiserId/campaigns/:campaignId',
    getV2AdvertisersAdvertiserIdCampaignsCampaignIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/advertisers/:advertiserId/campaigns/:campaignId',
    deleteV2AdvertisersAdvertiserIdCampaignsCampaignIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/advertisers/:advertiserId/campaigns/:campaignId',
    patchV2AdvertisersAdvertiserIdCampaignsCampaignIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/advertisers/:advertiserId/campaigns/:campaignId/targetingTypes/:targetingType/assignedTargetingOptions',
    getV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/advertisers/:advertiserId/campaigns/:campaignId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    getV2AdvertisersAdvertiserIdCampaignsCampaignIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/advertisers/:advertiserId/campaigns/:campaignId:listAssignedTargetingOptions',
    getV2AdvertisersAdvertiserIdCampaignsCampaignIdListAssignedTargetingOptionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/advertisers/:advertiserId/channels',
    getV2AdvertisersAdvertiserIdChannelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/advertisers/:advertiserId/channels',
    postV2AdvertisersAdvertiserIdChannelsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/advertisers/:advertiserId/channels/:channelId',
    patchV2AdvertisersAdvertiserIdChannelsChannelIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/advertisers/:advertiserId/channels/:channelId/sites',
    getV2AdvertisersAdvertiserIdChannelsChannelIdSitesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/advertisers/:advertiserId/channels/:channelId/sites/:urlOrAppId',
    deleteV2AdvertisersAdvertiserIdChannelsChannelIdSitesUrlOrAppIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/advertisers/:advertiserId/channels/:channelId/sites:bulkEdit',
    postV2AdvertisersAdvertiserIdChannelsChannelIdSitesBulkEditHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/advertisers/:advertiserId/channels/:channelId/sites:replace',
    postV2AdvertisersAdvertiserIdChannelsChannelIdSitesReplaceHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/advertisers/:advertiserId/creatives',
    getV2AdvertisersAdvertiserIdCreativesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/advertisers/:advertiserId/creatives',
    postV2AdvertisersAdvertiserIdCreativesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/advertisers/:advertiserId/creatives/:creativeId',
    getV2AdvertisersAdvertiserIdCreativesCreativeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/advertisers/:advertiserId/creatives/:creativeId',
    deleteV2AdvertisersAdvertiserIdCreativesCreativeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/advertisers/:advertiserId/creatives/:creativeId',
    patchV2AdvertisersAdvertiserIdCreativesCreativeIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/advertisers/:advertiserId/insertionOrders',
    getV2AdvertisersAdvertiserIdInsertionOrdersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/advertisers/:advertiserId/insertionOrders',
    postV2AdvertisersAdvertiserIdInsertionOrdersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/advertisers/:advertiserId/insertionOrders/:insertionOrderId',
    getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2/advertisers/:advertiserId/insertionOrders/:insertionOrderId',
    deleteV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v2/advertisers/:advertiserId/insertionOrders/:insertionOrderId',
    patchV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/advertisers/:advertiserId/insertionOrders/:insertionOrderId/targetingTypes/:targetingType/assignedTargetingOptions',
    getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/advertisers/:advertiserId/insertionOrders/:insertionOrderId/targetingTypes/:targetingType/assignedTargetingOptions',
    postV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/advertisers/:advertiserId/insertionOrders/:insertionOrderId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2/advertisers/:advertiserId/insertionOrders/:insertionOrderId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    deleteV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/advertisers/:advertiserId/insertionOrders/:insertionOrderId:listAssignedTargetingOptions',
    getV2AdvertisersAdvertiserIdInsertionOrdersInsertionOrderIdListAssignedTargetingOptionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/advertisers/:advertiserId/invoices',
    getV2AdvertisersAdvertiserIdInvoicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/advertisers/:advertiserId/invoices:lookupInvoiceCurrency',
    getV2AdvertisersAdvertiserIdInvoicesLookupInvoiceCurrencyHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/advertisers/:advertiserId/lineItems',
    getV2AdvertisersAdvertiserIdLineItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/advertisers/:advertiserId/lineItems',
    postV2AdvertisersAdvertiserIdLineItemsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/advertisers/:advertiserId/lineItems/:lineItemId',
    getV2AdvertisersAdvertiserIdLineItemsLineItemIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/advertisers/:advertiserId/lineItems/:lineItemId',
    deleteV2AdvertisersAdvertiserIdLineItemsLineItemIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/advertisers/:advertiserId/lineItems/:lineItemId',
    patchV2AdvertisersAdvertiserIdLineItemsLineItemIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/advertisers/:advertiserId/lineItems/:lineItemId/targetingTypes/:targetingType/assignedTargetingOptions',
    getV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/advertisers/:advertiserId/lineItems/:lineItemId/targetingTypes/:targetingType/assignedTargetingOptions',
    postV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/advertisers/:advertiserId/lineItems/:lineItemId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    getV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2/advertisers/:advertiserId/lineItems/:lineItemId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    deleteV2AdvertisersAdvertiserIdLineItemsLineItemIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/advertisers/:advertiserId/lineItems/:lineItemId:duplicate',
    postV2AdvertisersAdvertiserIdLineItemsLineItemIdDuplicateHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/advertisers/:advertiserId/lineItems:bulkEditAssignedTargetingOptions',
    postV2AdvertisersAdvertiserIdLineItemsBulkEditAssignedTargetingOptionsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/advertisers/:advertiserId/lineItems:bulkListAssignedTargetingOptions',
    getV2AdvertisersAdvertiserIdLineItemsBulkListAssignedTargetingOptionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/advertisers/:advertiserId/lineItems:bulkUpdate',
    postV2AdvertisersAdvertiserIdLineItemsBulkUpdateHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/advertisers/:advertiserId/lineItems:generateDefault',
    postV2AdvertisersAdvertiserIdLineItemsGenerateDefaultHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/advertisers/:advertiserId/locationLists',
    getV2AdvertisersAdvertiserIdLocationListsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/advertisers/:advertiserId/locationLists',
    postV2AdvertisersAdvertiserIdLocationListsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/advertisers/:advertiserId/locationLists/:locationListId',
    patchV2AdvertisersAdvertiserIdLocationListsLocationListIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/advertisers/:advertiserId/locationLists/:locationListId/assignedLocations',
    getV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/advertisers/:advertiserId/locationLists/:locationListId/assignedLocations',
    postV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2/advertisers/:advertiserId/locationLists/:locationListId/assignedLocations/:assignedLocationId',
    deleteV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsAssignedLocationIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/advertisers/:advertiserId/locationLists/:locationListId/assignedLocations:bulkEdit',
    postV2AdvertisersAdvertiserIdLocationListsLocationListIdAssignedLocationsBulkEditHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/advertisers/:advertiserId/manualTriggers',
    getV2AdvertisersAdvertiserIdManualTriggersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/advertisers/:advertiserId/manualTriggers',
    postV2AdvertisersAdvertiserIdManualTriggersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/advertisers/:advertiserId/manualTriggers/:triggerId',
    getV2AdvertisersAdvertiserIdManualTriggersTriggerIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/advertisers/:advertiserId/manualTriggers/:triggerId',
    patchV2AdvertisersAdvertiserIdManualTriggersTriggerIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/advertisers/:advertiserId/manualTriggers/:triggerId:activate',
    postV2AdvertisersAdvertiserIdManualTriggersTriggerIdActivateHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/advertisers/:advertiserId/manualTriggers/:triggerId:deactivate',
    postV2AdvertisersAdvertiserIdManualTriggersTriggerIdDeactivateHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/advertisers/:advertiserId/negativeKeywordLists',
    getV2AdvertisersAdvertiserIdNegativeKeywordListsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/advertisers/:advertiserId/negativeKeywordLists',
    postV2AdvertisersAdvertiserIdNegativeKeywordListsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v2/advertisers/:advertiserId/negativeKeywordLists/:negativeKeywordListId',
    patchV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/advertisers/:advertiserId/negativeKeywordLists/:negativeKeywordListId/negativeKeywords',
    getV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2/advertisers/:advertiserId/negativeKeywordLists/:negativeKeywordListId/negativeKeywords/:keywordValue',
    deleteV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsKeywordValueHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/advertisers/:advertiserId/negativeKeywordLists/:negativeKeywordListId/negativeKeywords:bulkEdit',
    postV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsBulkEditHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/advertisers/:advertiserId/negativeKeywordLists/:negativeKeywordListId/negativeKeywords:replace',
    postV2AdvertisersAdvertiserIdNegativeKeywordListsNegativeKeywordListIdNegativeKeywordsReplaceHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/advertisers/:advertiserId/targetingTypes/:targetingType/assignedTargetingOptions',
    getV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/advertisers/:advertiserId/targetingTypes/:targetingType/assignedTargetingOptions',
    postV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/advertisers/:advertiserId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    getV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2/advertisers/:advertiserId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    deleteV2AdvertisersAdvertiserIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/advertisers/:advertiserId/youtubeAdGroupAds',
    getV2AdvertisersAdvertiserIdYoutubeAdGroupAdsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/advertisers/:advertiserId/youtubeAdGroupAds/:youtubeAdGroupAdId',
    getV2AdvertisersAdvertiserIdYoutubeAdGroupAdsYoutubeAdGroupAdIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/advertisers/:advertiserId/youtubeAdGroups',
    getV2AdvertisersAdvertiserIdYoutubeAdGroupsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/advertisers/:advertiserId/youtubeAdGroups/:youtubeAdGroupId',
    getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/advertisers/:advertiserId/youtubeAdGroups/:youtubeAdGroupId/targetingTypes/:targetingType/assignedTargetingOptions',
    getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/advertisers/:advertiserId/youtubeAdGroups/:youtubeAdGroupId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    getV2AdvertisersAdvertiserIdYoutubeAdGroupsYoutubeAdGroupIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/advertisers/:advertiserId/youtubeAdGroups:bulkListAdGroupAssignedTargetingOptions',
    getV2AdvertisersAdvertiserIdYoutubeAdGroupsBulkListAdGroupAssignedTargetingOptionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/advertisers/:advertiserId:audit',
    getV2AdvertisersAdvertiserIdAuditHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/advertisers/:advertiserId:editAssignedTargetingOptions',
    postV2AdvertisersAdvertiserIdEditAssignedTargetingOptionsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/advertisers/:advertiserId:listAssignedTargetingOptions',
    getV2AdvertisersAdvertiserIdListAssignedTargetingOptionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/combinedAudiences',
    getV2CombinedAudiencesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/combinedAudiences/:combinedAudienceId',
    getV2CombinedAudiencesCombinedAudienceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customBiddingAlgorithms',
    getV2CustomBiddingAlgorithmsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/customBiddingAlgorithms',
    postV2CustomBiddingAlgorithmsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customBiddingAlgorithms/:customBiddingAlgorithmId',
    getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/customBiddingAlgorithms/:customBiddingAlgorithmId',
    patchV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/customBiddingAlgorithms/:customBiddingAlgorithmId/scripts',
    getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/customBiddingAlgorithms/:customBiddingAlgorithmId/scripts',
    postV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/customBiddingAlgorithms/:customBiddingAlgorithmId/scripts/:customBiddingScriptId',
    getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdScriptsCustomBiddingScriptIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/customBiddingAlgorithms/:customBiddingAlgorithmId:uploadScript',
    getV2CustomBiddingAlgorithmsCustomBiddingAlgorithmIdUploadScriptHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/customLists',
    getV2CustomListsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/customLists/:customListId',
    getV2CustomListsCustomListIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/firstAndThirdPartyAudiences',
    getV2FirstAndThirdPartyAudiencesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/firstAndThirdPartyAudiences',
    postV2FirstAndThirdPartyAudiencesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/firstAndThirdPartyAudiences/:firstAndThirdPartyAudienceId',
    getV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/v2/firstAndThirdPartyAudiences/:firstAndThirdPartyAudienceId',
    patchV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/firstAndThirdPartyAudiences/:firstAndThirdPartyAudienceId:editCustomerMatchMembers',
    postV2FirstAndThirdPartyAudiencesFirstAndThirdPartyAudienceIdEditCustomerMatchMembersHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/floodlightGroups/:floodlightGroupId',
    getV2FloodlightGroupsFloodlightGroupIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/googleAudiences',
    getV2GoogleAudiencesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/googleAudiences/:googleAudienceId',
    getV2GoogleAudiencesGoogleAudienceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/guaranteedOrders',
    getV2GuaranteedOrdersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/guaranteedOrders',
    postV2GuaranteedOrdersHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/guaranteedOrders/:guaranteedOrderId',
    getV2GuaranteedOrdersGuaranteedOrderIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/guaranteedOrders/:guaranteedOrderId',
    patchV2GuaranteedOrdersGuaranteedOrderIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/guaranteedOrders/:guaranteedOrderId:editGuaranteedOrderReadAccessors',
    postV2GuaranteedOrdersGuaranteedOrderIdEditGuaranteedOrderReadAccessorsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/inventorySourceGroups',
    getV2InventorySourceGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/inventorySourceGroups',
    postV2InventorySourceGroupsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/inventorySourceGroups/:inventorySourceGroupId',
    getV2InventorySourceGroupsInventorySourceGroupIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/inventorySourceGroups/:inventorySourceGroupId',
    deleteV2InventorySourceGroupsInventorySourceGroupIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/inventorySourceGroups/:inventorySourceGroupId/assignedInventorySources',
    getV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/inventorySourceGroups/:inventorySourceGroupId/assignedInventorySources',
    postV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2/inventorySourceGroups/:inventorySourceGroupId/assignedInventorySources/:assignedInventorySourceId',
    deleteV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesAssignedInventorySourceIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/inventorySourceGroups/:inventorySourceGroupId/assignedInventorySources:bulkEdit',
    postV2InventorySourceGroupsInventorySourceGroupIdAssignedInventorySourcesBulkEditHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/inventorySources',
    getV2InventorySourcesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/inventorySources',
    postV2InventorySourcesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/inventorySources/:inventorySourceId',
    getV2InventorySourcesInventorySourceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/inventorySources/:inventorySourceId',
    patchV2InventorySourcesInventorySourceIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/inventorySources/:inventorySourceId:editInventorySourceReadWriteAccessors',
    postV2InventorySourcesInventorySourceIdEditInventorySourceReadWriteAccessorsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/partners',
    getV2PartnersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/partners/:partnerId',
    getV2PartnersPartnerIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/partners/:partnerId/channels',
    getV2PartnersPartnerIdChannelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/partners/:partnerId/channels',
    postV2PartnersPartnerIdChannelsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/partners/:partnerId/channels/:channelId',
    patchV2PartnersPartnerIdChannelsChannelIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/partners/:partnerId/channels/:channelId/sites',
    getV2PartnersPartnerIdChannelsChannelIdSitesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/partners/:partnerId/channels/:channelId/sites/:urlOrAppId',
    deleteV2PartnersPartnerIdChannelsChannelIdSitesUrlOrAppIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/partners/:partnerId/channels/:channelId/sites:bulkEdit',
    postV2PartnersPartnerIdChannelsChannelIdSitesBulkEditHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/partners/:partnerId/channels/:channelId/sites:replace',
    postV2PartnersPartnerIdChannelsChannelIdSitesReplaceHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/partners/:partnerId/targetingTypes/:targetingType/assignedTargetingOptions',
    getV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/partners/:partnerId/targetingTypes/:targetingType/assignedTargetingOptions',
    postV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/partners/:partnerId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    getV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v2/partners/:partnerId/targetingTypes/:targetingType/assignedTargetingOptions/:assignedTargetingOptionId',
    deleteV2PartnersPartnerIdTargetingTypesTargetingTypeAssignedTargetingOptionsAssignedTargetingOptionIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/partners/:partnerId:editAssignedTargetingOptions',
    postV2PartnersPartnerIdEditAssignedTargetingOptionsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/sdfdownloadtasks',
    postV2SdfdownloadtasksHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/targetingTypes/:targetingType/targetingOptions',
    getV2TargetingTypesTargetingTypeTargetingOptionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/targetingTypes/:targetingType/targetingOptions/:targetingOptionId',
    getV2TargetingTypesTargetingTypeTargetingOptionsTargetingOptionIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v2/targetingTypes/:targetingType/targetingOptions:search',
    postV2TargetingTypesTargetingTypeTargetingOptionsSearchHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/users',
    getV2UsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/users',
    postV2UsersHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/users/:userId',
    getV2UsersUserIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/users/:userId',
    deleteV2UsersUserIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/users/:userId',
    patchV2UsersUserIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/users/:userId:bulkEditAssignedUserRoles',
    postV2UsersUserIdBulkEditAssignedUserRolesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:name',
    getV2NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
