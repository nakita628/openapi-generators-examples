import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  BulkCreateAdRequestSchema,
  BulkCreateAdsByInventoryReferenceRequestSchema,
  BulkCreateKeywordRequestSchema,
  BulkDeleteAdRequestSchema,
  BulkDeleteAdsByInventoryReferenceRequestSchema,
  BulkUpdateAdStatusByListingIdRequestSchema,
  BulkUpdateAdStatusRequestSchema,
  BulkUpdateKeywordRequestSchema,
  CloneCampaignRequestSchema,
  CreateAdGroupRequestSchema,
  CreateAdRequestSchema,
  CreateAdsByInventoryReferenceRequestSchema,
  CreateCampaignRequestSchema,
  CreateKeywordRequestSchema,
  DeleteAdsByInventoryReferenceRequestSchema,
  TargetedBidRequestSchema,
  TargetedKeywordRequestSchema,
  UpdateAdGroupRequestSchema,
  UpdateAdrateStrategyRequestSchema,
  UpdateBidPercentageRequestSchema,
  UpdateCampaignBudgetRequestSchema,
  UpdateCampaignIdentificationRequestSchema,
  UpdateKeywordRequestSchema,
} from '../components'

export const adCampaignHandler = new Hono()
  .get(
    '/ad_campaign',
    sValidator(
      'query',
      v.partial(
        v.object({
          campaign_name: v.string(),
          campaign_status: v.string(),
          end_date_range: v.string(),
          funding_strategy: v.string(),
          limit: v.string(),
          offset: v.string(),
          start_date_range: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign',
    sValidator(
      'json',
      v.pipe(
        CreateCampaignRequestSchema,
        v.description('This type defines the fields for the create campaign request.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/find_campaign_by_ad_reference',
    sValidator(
      'query',
      v.partial(
        v.object({
          inventory_reference_id: v.string(),
          inventory_reference_type: v.string(),
          listing_id: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/get_campaign_by_name',
    sValidator('query', v.object({ campaign_name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id',
    sValidator('param', v.object({ campaign_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_campaign/:campaign_id',
    sValidator('param', v.object({ campaign_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/ad',
    sValidator('param', v.object({ campaign_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          ad_group_ids: v.string(),
          ad_status: v.string(),
          limit: v.string(),
          listing_ids: v.string(),
          offset: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/ad',
    sValidator('param', v.object({ campaign_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        CreateAdRequestSchema,
        v.description(
          'This request object defines the fields used in the <b>createAdByListingId</b> request.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/ad/:ad_id',
    sValidator('param', v.object({ ad_id: v.string(), campaign_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_campaign/:campaign_id/ad/:ad_id',
    sValidator('param', v.object({ ad_id: v.string(), campaign_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/ad/:ad_id/update_bid',
    sValidator('param', v.object({ ad_id: v.string(), campaign_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        UpdateBidPercentageRequestSchema,
        v.description('This type defines the fields for the <b>updateBid</b> request.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/ad_group',
    sValidator('param', v.object({ campaign_id: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ ad_group_status: v.string(), limit: v.string(), offset: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/ad_group',
    sValidator('param', v.object({ campaign_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        CreateAdGroupRequestSchema,
        v.description('This type defines the fields for the <b>createAdGroup</b> request.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/ad_group/:ad_group_id',
    sValidator('param', v.object({ ad_group_id: v.string(), campaign_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ad_campaign/:campaign_id/ad_group/:ad_group_id',
    sValidator('param', v.object({ ad_group_id: v.string(), campaign_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        UpdateAdGroupRequestSchema,
        v.description('This type defines the fields for the <b>UpdateAdGroup</b> request.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/ad_group/:ad_group_id/suggest_bids',
    sValidator('param', v.object({ ad_group_id: v.string(), campaign_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        TargetedBidRequestSchema,
        v.description('The data requested to retrieve the suggested bids.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/ad_group/:ad_group_id/suggest_keywords',
    sValidator('param', v.object({ ad_group_id: v.string(), campaign_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        TargetedKeywordRequestSchema,
        v.description('The required data to retrieve suggested keywords.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_create_ads_by_inventory_reference',
    sValidator('param', v.object({ campaign_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        BulkCreateAdsByInventoryReferenceRequestSchema,
        v.description(
          'The container for the bulk request to create ads for eBay inventory reference IDs. eBay inventory reference IDs are seller-defined IDs used by theInventory API.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_create_ads_by_listing_id',
    sValidator('param', v.object({ campaign_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        BulkCreateAdRequestSchema,
        v.description(
          'The container for the bulk request to create ads for eBay listing IDs. eBay listing IDs are generated by the Trading API and Inventory API when the listing is created on eBay.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_create_keyword',
    sValidator('param', v.object({ campaign_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        BulkCreateKeywordRequestSchema,
        v.description('A type that defines the fields for the bulk request to create keywords.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_delete_ads_by_inventory_reference',
    sValidator('param', v.object({ campaign_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        BulkDeleteAdsByInventoryReferenceRequestSchema,
        v.description(
          'This request works with listings created via the <a href="/api-docs/sell/inventory/resources/methods">Inventory API</a>.<br /><br />The request is to delete a set of ads in bulk, as specified by a list of inventory reference IDs from the specified campaign.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_delete_ads_by_listing_id',
    sValidator('param', v.object({ campaign_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        BulkDeleteAdRequestSchema,
        v.description(
          'This request object defines the fields for the <b>bulkDeleteAdsByListingId</b> request.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_update_ads_bid_by_inventory_reference',
    sValidator('param', v.object({ campaign_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        BulkCreateAdsByInventoryReferenceRequestSchema,
        v.description(
          'This request object defines the fields for the <b>BulkCreateAdsByInventoryReference</b> request.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_update_ads_bid_by_listing_id',
    sValidator('param', v.object({ campaign_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        BulkCreateAdRequestSchema,
        v.description(
          'This request object defines the fields for the <b>BulkCreateAdsByListingId</b> request.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_update_ads_status',
    sValidator('param', v.object({ campaign_id: v.string() })),
    sValidator(
      'json',
      v.pipe(BulkUpdateAdStatusRequestSchema, v.description('The bulk request to update the ads.')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_update_ads_status_by_listing_id',
    sValidator('param', v.object({ campaign_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        BulkUpdateAdStatusByListingIdRequestSchema,
        v.description('The bulk request to update ads.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_update_keyword',
    sValidator('param', v.object({ campaign_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        BulkUpdateKeywordRequestSchema,
        v.description('A type that defines the fields for the bulk request to update keywords.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/clone',
    sValidator('param', v.object({ campaign_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        CloneCampaignRequestSchema,
        v.description('This type defines the fields for a clone campaign request.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/create_ads_by_inventory_reference',
    sValidator('param', v.object({ campaign_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        CreateAdsByInventoryReferenceRequestSchema,
        v.description(
          'This request object defines the fields used in the <b>createAdsByInventoryReference</b> request.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/delete_ads_by_inventory_reference',
    sValidator('param', v.object({ campaign_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        DeleteAdsByInventoryReferenceRequestSchema,
        v.description(
          'This request object defines the fields for the <b>deleteAdsByInventoryReference</b> request.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/end',
    sValidator('param', v.object({ campaign_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/get_ads_by_inventory_reference',
    sValidator('param', v.object({ campaign_id: v.string() })),
    sValidator(
      'query',
      v.object({ inventory_reference_id: v.string(), inventory_reference_type: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/keyword',
    sValidator('param', v.object({ campaign_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          ad_group_ids: v.string(),
          keyword_status: v.string(),
          limit: v.string(),
          offset: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/keyword',
    sValidator('param', v.object({ campaign_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        CreateKeywordRequestSchema,
        v.description('A type that defines the fields for the request to create a keyword.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/keyword/:keyword_id',
    sValidator('param', v.object({ campaign_id: v.string(), keyword_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ad_campaign/:campaign_id/keyword/:keyword_id',
    sValidator('param', v.object({ campaign_id: v.string(), keyword_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        UpdateKeywordRequestSchema,
        v.description('A type that defines the fields for the request to update a keyword.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/pause',
    sValidator('param', v.object({ campaign_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/resume',
    sValidator('param', v.object({ campaign_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/suggest_items',
    sValidator('param', v.object({ campaign_id: v.string() })),
    sValidator(
      'query',
      v.partial(v.object({ category_ids: v.string(), limit: v.string(), offset: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/update_ad_rate_strategy',
    sValidator('param', v.object({ campaign_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        UpdateAdrateStrategyRequestSchema,
        v.description(
          'This type defines the request fields for the ad rate strategy that shall be updated.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/update_campaign_budget',
    sValidator('param', v.object({ campaign_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        UpdateCampaignBudgetRequestSchema,
        v.description(
          'This type defines the request fields for the budget details that shall be updated.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/update_campaign_identification',
    sValidator('param', v.object({ campaign_id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        UpdateCampaignIdentificationRequestSchema,
        v.description(
          'This type defines the fields to update the campaign name and start and end dates.',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
