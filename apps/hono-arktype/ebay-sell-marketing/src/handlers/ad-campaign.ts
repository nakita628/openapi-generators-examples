import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'campaign_name?': 'string',
        'campaign_status?': 'string',
        'end_date_range?': 'string',
        'funding_strategy?': 'string',
        'limit?': 'string',
        'offset?': 'string',
        'start_date_range?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign',
    sValidator(
      'json',
      CreateCampaignRequestSchema.describe(
        'This type defines the fields for the create campaign request.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/find_campaign_by_ad_reference',
    sValidator(
      'query',
      type({
        'inventory_reference_id?': 'string',
        'inventory_reference_type?': 'string',
        'listing_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/get_campaign_by_name',
    sValidator('query', type({ campaign_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/ad_campaign/:campaign_id', sValidator('param', type({ campaign_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/ad_campaign/:campaign_id',
    sValidator('param', type({ campaign_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/ad',
    sValidator('param', type({ campaign_id: 'string' })),
    sValidator(
      'query',
      type({
        'ad_group_ids?': 'string',
        'ad_status?': 'string',
        'limit?': 'string',
        'listing_ids?': 'string',
        'offset?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/ad',
    sValidator('param', type({ campaign_id: 'string' })),
    sValidator(
      'json',
      CreateAdRequestSchema.describe(
        'This request object defines the fields used in the <b>createAdByListingId</b> request.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/ad/:ad_id',
    sValidator('param', type({ ad_id: 'string', campaign_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_campaign/:campaign_id/ad/:ad_id',
    sValidator('param', type({ ad_id: 'string', campaign_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/ad/:ad_id/update_bid',
    sValidator('param', type({ ad_id: 'string', campaign_id: 'string' })),
    sValidator(
      'json',
      UpdateBidPercentageRequestSchema.describe(
        'This type defines the fields for the <b>updateBid</b> request.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/ad_group',
    sValidator('param', type({ campaign_id: 'string' })),
    sValidator(
      'query',
      type({ 'ad_group_status?': 'string', 'limit?': 'string', 'offset?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/ad_group',
    sValidator('param', type({ campaign_id: 'string' })),
    sValidator(
      'json',
      CreateAdGroupRequestSchema.describe(
        'This type defines the fields for the <b>createAdGroup</b> request.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/ad_group/:ad_group_id',
    sValidator('param', type({ ad_group_id: 'string', campaign_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ad_campaign/:campaign_id/ad_group/:ad_group_id',
    sValidator('param', type({ ad_group_id: 'string', campaign_id: 'string' })),
    sValidator(
      'json',
      UpdateAdGroupRequestSchema.describe(
        'This type defines the fields for the <b>UpdateAdGroup</b> request.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/ad_group/:ad_group_id/suggest_bids',
    sValidator('param', type({ ad_group_id: 'string', campaign_id: 'string' })),
    sValidator(
      'json',
      TargetedBidRequestSchema.describe('The data requested to retrieve the suggested bids.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/ad_group/:ad_group_id/suggest_keywords',
    sValidator('param', type({ ad_group_id: 'string', campaign_id: 'string' })),
    sValidator(
      'json',
      TargetedKeywordRequestSchema.describe('The required data to retrieve suggested keywords.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_create_ads_by_inventory_reference',
    sValidator('param', type({ campaign_id: 'string' })),
    sValidator(
      'json',
      BulkCreateAdsByInventoryReferenceRequestSchema.describe(
        'The container for the bulk request to create ads for eBay inventory reference IDs. eBay inventory reference IDs are seller-defined IDs used by theInventory API.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_create_ads_by_listing_id',
    sValidator('param', type({ campaign_id: 'string' })),
    sValidator(
      'json',
      BulkCreateAdRequestSchema.describe(
        'The container for the bulk request to create ads for eBay listing IDs. eBay listing IDs are generated by the Trading API and Inventory API when the listing is created on eBay.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_create_keyword',
    sValidator('param', type({ campaign_id: 'string' })),
    sValidator(
      'json',
      BulkCreateKeywordRequestSchema.describe(
        'A type that defines the fields for the bulk request to create keywords.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_delete_ads_by_inventory_reference',
    sValidator('param', type({ campaign_id: 'string' })),
    sValidator(
      'json',
      BulkDeleteAdsByInventoryReferenceRequestSchema.describe(
        'This request works with listings created via the <a href="/api-docs/sell/inventory/resources/methods">Inventory API</a>.<br /><br />The request is to delete a set of ads in bulk, as specified by a list of inventory reference IDs from the specified campaign.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_delete_ads_by_listing_id',
    sValidator('param', type({ campaign_id: 'string' })),
    sValidator(
      'json',
      BulkDeleteAdRequestSchema.describe(
        'This request object defines the fields for the <b>bulkDeleteAdsByListingId</b> request.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_update_ads_bid_by_inventory_reference',
    sValidator('param', type({ campaign_id: 'string' })),
    sValidator(
      'json',
      BulkCreateAdsByInventoryReferenceRequestSchema.describe(
        'This request object defines the fields for the <b>BulkCreateAdsByInventoryReference</b> request.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_update_ads_bid_by_listing_id',
    sValidator('param', type({ campaign_id: 'string' })),
    sValidator(
      'json',
      BulkCreateAdRequestSchema.describe(
        'This request object defines the fields for the <b>BulkCreateAdsByListingId</b> request.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_update_ads_status',
    sValidator('param', type({ campaign_id: 'string' })),
    sValidator(
      'json',
      BulkUpdateAdStatusRequestSchema.describe('The bulk request to update the ads.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_update_ads_status_by_listing_id',
    sValidator('param', type({ campaign_id: 'string' })),
    sValidator(
      'json',
      BulkUpdateAdStatusByListingIdRequestSchema.describe('The bulk request to update ads.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_update_keyword',
    sValidator('param', type({ campaign_id: 'string' })),
    sValidator(
      'json',
      BulkUpdateKeywordRequestSchema.describe(
        'A type that defines the fields for the bulk request to update keywords.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/clone',
    sValidator('param', type({ campaign_id: 'string' })),
    sValidator(
      'json',
      CloneCampaignRequestSchema.describe(
        'This type defines the fields for a clone campaign request.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/create_ads_by_inventory_reference',
    sValidator('param', type({ campaign_id: 'string' })),
    sValidator(
      'json',
      CreateAdsByInventoryReferenceRequestSchema.describe(
        'This request object defines the fields used in the <b>createAdsByInventoryReference</b> request.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/delete_ads_by_inventory_reference',
    sValidator('param', type({ campaign_id: 'string' })),
    sValidator(
      'json',
      DeleteAdsByInventoryReferenceRequestSchema.describe(
        'This request object defines the fields for the <b>deleteAdsByInventoryReference</b> request.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/end',
    sValidator('param', type({ campaign_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/get_ads_by_inventory_reference',
    sValidator('param', type({ campaign_id: 'string' })),
    sValidator(
      'query',
      type({ inventory_reference_id: 'string', inventory_reference_type: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/keyword',
    sValidator('param', type({ campaign_id: 'string' })),
    sValidator(
      'query',
      type({
        'ad_group_ids?': 'string',
        'keyword_status?': 'string',
        'limit?': 'string',
        'offset?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/keyword',
    sValidator('param', type({ campaign_id: 'string' })),
    sValidator(
      'json',
      CreateKeywordRequestSchema.describe(
        'A type that defines the fields for the request to create a keyword.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/keyword/:keyword_id',
    sValidator('param', type({ campaign_id: 'string', keyword_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ad_campaign/:campaign_id/keyword/:keyword_id',
    sValidator('param', type({ campaign_id: 'string', keyword_id: 'string' })),
    sValidator(
      'json',
      UpdateKeywordRequestSchema.describe(
        'A type that defines the fields for the request to update a keyword.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/pause',
    sValidator('param', type({ campaign_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/resume',
    sValidator('param', type({ campaign_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/suggest_items',
    sValidator('param', type({ campaign_id: 'string' })),
    sValidator(
      'query',
      type({ 'category_ids?': 'string', 'limit?': 'string', 'offset?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/update_ad_rate_strategy',
    sValidator('param', type({ campaign_id: 'string' })),
    sValidator(
      'json',
      UpdateAdrateStrategyRequestSchema.describe(
        'This type defines the request fields for the ad rate strategy that shall be updated.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/update_campaign_budget',
    sValidator('param', type({ campaign_id: 'string' })),
    sValidator(
      'json',
      UpdateCampaignBudgetRequestSchema.describe(
        'This type defines the request fields for the budget details that shall be updated.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/update_campaign_identification',
    sValidator('param', type({ campaign_id: 'string' })),
    sValidator(
      'json',
      UpdateCampaignIdentificationRequestSchema.describe(
        'This type defines the fields to update the campaign name and start and end dates.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
