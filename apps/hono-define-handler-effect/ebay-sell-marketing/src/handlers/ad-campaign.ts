import { Hono } from 'hono'
import {
  getAdCampaignHandler,
  postAdCampaignHandler,
  getAdCampaignFindCampaignByAdReferenceHandler,
  getAdCampaignGetCampaignByNameHandler,
  getAdCampaignCampaignIdHandler,
  deleteAdCampaignCampaignIdHandler,
  getAdCampaignCampaignIdAdHandler,
  postAdCampaignCampaignIdAdHandler,
  getAdCampaignCampaignIdAdAdIdHandler,
  deleteAdCampaignCampaignIdAdAdIdHandler,
  postAdCampaignCampaignIdAdAdIdUpdateBidHandler,
  getAdCampaignCampaignIdAdGroupHandler,
  postAdCampaignCampaignIdAdGroupHandler,
  getAdCampaignCampaignIdAdGroupAdGroupIdHandler,
  putAdCampaignCampaignIdAdGroupAdGroupIdHandler,
  postAdCampaignCampaignIdAdGroupAdGroupIdSuggestBidsHandler,
  postAdCampaignCampaignIdAdGroupAdGroupIdSuggestKeywordsHandler,
  postAdCampaignCampaignIdBulkCreateAdsByInventoryReferenceHandler,
  postAdCampaignCampaignIdBulkCreateAdsByListingIdHandler,
  postAdCampaignCampaignIdBulkCreateKeywordHandler,
  postAdCampaignCampaignIdBulkDeleteAdsByInventoryReferenceHandler,
  postAdCampaignCampaignIdBulkDeleteAdsByListingIdHandler,
  postAdCampaignCampaignIdBulkUpdateAdsBidByInventoryReferenceHandler,
  postAdCampaignCampaignIdBulkUpdateAdsBidByListingIdHandler,
  postAdCampaignCampaignIdBulkUpdateAdsStatusHandler,
  postAdCampaignCampaignIdBulkUpdateAdsStatusByListingIdHandler,
  postAdCampaignCampaignIdBulkUpdateKeywordHandler,
  postAdCampaignCampaignIdCloneHandler,
  postAdCampaignCampaignIdCreateAdsByInventoryReferenceHandler,
  postAdCampaignCampaignIdDeleteAdsByInventoryReferenceHandler,
  postAdCampaignCampaignIdEndHandler,
  getAdCampaignCampaignIdGetAdsByInventoryReferenceHandler,
  getAdCampaignCampaignIdKeywordHandler,
  postAdCampaignCampaignIdKeywordHandler,
  getAdCampaignCampaignIdKeywordKeywordIdHandler,
  putAdCampaignCampaignIdKeywordKeywordIdHandler,
  postAdCampaignCampaignIdPauseHandler,
  postAdCampaignCampaignIdResumeHandler,
  getAdCampaignCampaignIdSuggestItemsHandler,
  postAdCampaignCampaignIdUpdateAdRateStrategyHandler,
  postAdCampaignCampaignIdUpdateCampaignBudgetHandler,
  postAdCampaignCampaignIdUpdateCampaignIdentificationHandler,
} from '../routes'

export const adCampaignHandler = new Hono()
  .get(
    '/ad_campaign',
    getAdCampaignHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_campaign',
    postAdCampaignHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_campaign/find_campaign_by_ad_reference',
    getAdCampaignFindCampaignByAdReferenceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_campaign/get_campaign_by_name',
    getAdCampaignGetCampaignByNameHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_campaign/:campaign_id',
    getAdCampaignCampaignIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ad_campaign/:campaign_id',
    deleteAdCampaignCampaignIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_campaign/:campaign_id/ad',
    getAdCampaignCampaignIdAdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_campaign/:campaign_id/ad',
    postAdCampaignCampaignIdAdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_campaign/:campaign_id/ad/:ad_id',
    getAdCampaignCampaignIdAdAdIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ad_campaign/:campaign_id/ad/:ad_id',
    deleteAdCampaignCampaignIdAdAdIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_campaign/:campaign_id/ad/:ad_id/update_bid',
    postAdCampaignCampaignIdAdAdIdUpdateBidHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_campaign/:campaign_id/ad_group',
    getAdCampaignCampaignIdAdGroupHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_campaign/:campaign_id/ad_group',
    postAdCampaignCampaignIdAdGroupHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_campaign/:campaign_id/ad_group/:ad_group_id',
    getAdCampaignCampaignIdAdGroupAdGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ad_campaign/:campaign_id/ad_group/:ad_group_id',
    putAdCampaignCampaignIdAdGroupAdGroupIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_campaign/:campaign_id/ad_group/:ad_group_id/suggest_bids',
    postAdCampaignCampaignIdAdGroupAdGroupIdSuggestBidsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_campaign/:campaign_id/ad_group/:ad_group_id/suggest_keywords',
    postAdCampaignCampaignIdAdGroupAdGroupIdSuggestKeywordsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_create_ads_by_inventory_reference',
    postAdCampaignCampaignIdBulkCreateAdsByInventoryReferenceHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_create_ads_by_listing_id',
    postAdCampaignCampaignIdBulkCreateAdsByListingIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_create_keyword',
    postAdCampaignCampaignIdBulkCreateKeywordHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_delete_ads_by_inventory_reference',
    postAdCampaignCampaignIdBulkDeleteAdsByInventoryReferenceHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_delete_ads_by_listing_id',
    postAdCampaignCampaignIdBulkDeleteAdsByListingIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_update_ads_bid_by_inventory_reference',
    postAdCampaignCampaignIdBulkUpdateAdsBidByInventoryReferenceHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_update_ads_bid_by_listing_id',
    postAdCampaignCampaignIdBulkUpdateAdsBidByListingIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_update_ads_status',
    postAdCampaignCampaignIdBulkUpdateAdsStatusHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_update_ads_status_by_listing_id',
    postAdCampaignCampaignIdBulkUpdateAdsStatusByListingIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_update_keyword',
    postAdCampaignCampaignIdBulkUpdateKeywordHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_campaign/:campaign_id/clone',
    postAdCampaignCampaignIdCloneHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_campaign/:campaign_id/create_ads_by_inventory_reference',
    postAdCampaignCampaignIdCreateAdsByInventoryReferenceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_campaign/:campaign_id/delete_ads_by_inventory_reference',
    postAdCampaignCampaignIdDeleteAdsByInventoryReferenceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_campaign/:campaign_id/end',
    postAdCampaignCampaignIdEndHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_campaign/:campaign_id/get_ads_by_inventory_reference',
    getAdCampaignCampaignIdGetAdsByInventoryReferenceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_campaign/:campaign_id/keyword',
    getAdCampaignCampaignIdKeywordHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_campaign/:campaign_id/keyword',
    postAdCampaignCampaignIdKeywordHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_campaign/:campaign_id/keyword/:keyword_id',
    getAdCampaignCampaignIdKeywordKeywordIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ad_campaign/:campaign_id/keyword/:keyword_id',
    putAdCampaignCampaignIdKeywordKeywordIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_campaign/:campaign_id/pause',
    postAdCampaignCampaignIdPauseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_campaign/:campaign_id/resume',
    postAdCampaignCampaignIdResumeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ad_campaign/:campaign_id/suggest_items',
    getAdCampaignCampaignIdSuggestItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_campaign/:campaign_id/update_ad_rate_strategy',
    postAdCampaignCampaignIdUpdateAdRateStrategyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_campaign/:campaign_id/update_campaign_budget',
    postAdCampaignCampaignIdUpdateCampaignBudgetHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ad_campaign/:campaign_id/update_campaign_identification',
    postAdCampaignCampaignIdUpdateCampaignIdentificationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
