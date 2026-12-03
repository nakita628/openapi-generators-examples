import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        campaign_name: z.string().exactOptional(),
        campaign_status: z.string().exactOptional(),
        end_date_range: z.string().exactOptional(),
        funding_strategy: z.string().exactOptional(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
        start_date_range: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign',
    sValidator(
      'json',
      CreateCampaignRequestSchema.meta({
        description: 'This type defines the fields for the create campaign request.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/find_campaign_by_ad_reference',
    sValidator(
      'query',
      z.object({
        inventory_reference_id: z.string().exactOptional(),
        inventory_reference_type: z.string().exactOptional(),
        listing_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/get_campaign_by_name',
    sValidator('query', z.object({ campaign_name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id',
    sValidator('param', z.object({ campaign_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_campaign/:campaign_id',
    sValidator('param', z.object({ campaign_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/ad',
    sValidator('param', z.object({ campaign_id: z.string() })),
    sValidator(
      'query',
      z.object({
        ad_group_ids: z.string().exactOptional(),
        ad_status: z.string().exactOptional(),
        limit: z.string().exactOptional(),
        listing_ids: z.string().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/ad',
    sValidator('param', z.object({ campaign_id: z.string() })),
    sValidator(
      'json',
      CreateAdRequestSchema.meta({
        description:
          'This request object defines the fields used in the <b>createAdByListingId</b> request.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/ad/:ad_id',
    sValidator('param', z.object({ ad_id: z.string(), campaign_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_campaign/:campaign_id/ad/:ad_id',
    sValidator('param', z.object({ ad_id: z.string(), campaign_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/ad/:ad_id/update_bid',
    sValidator('param', z.object({ ad_id: z.string(), campaign_id: z.string() })),
    sValidator(
      'json',
      UpdateBidPercentageRequestSchema.meta({
        description: 'This type defines the fields for the <b>updateBid</b> request.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/ad_group',
    sValidator('param', z.object({ campaign_id: z.string() })),
    sValidator(
      'query',
      z.object({
        ad_group_status: z.string().exactOptional(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/ad_group',
    sValidator('param', z.object({ campaign_id: z.string() })),
    sValidator(
      'json',
      CreateAdGroupRequestSchema.meta({
        description: 'This type defines the fields for the <b>createAdGroup</b> request.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/ad_group/:ad_group_id',
    sValidator('param', z.object({ ad_group_id: z.string(), campaign_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ad_campaign/:campaign_id/ad_group/:ad_group_id',
    sValidator('param', z.object({ ad_group_id: z.string(), campaign_id: z.string() })),
    sValidator(
      'json',
      UpdateAdGroupRequestSchema.meta({
        description: 'This type defines the fields for the <b>UpdateAdGroup</b> request.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/ad_group/:ad_group_id/suggest_bids',
    sValidator('param', z.object({ ad_group_id: z.string(), campaign_id: z.string() })),
    sValidator(
      'json',
      TargetedBidRequestSchema.meta({
        description: 'The data requested to retrieve the suggested bids.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/ad_group/:ad_group_id/suggest_keywords',
    sValidator('param', z.object({ ad_group_id: z.string(), campaign_id: z.string() })),
    sValidator(
      'json',
      TargetedKeywordRequestSchema.meta({
        description: 'The required data to retrieve suggested keywords.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_create_ads_by_inventory_reference',
    sValidator('param', z.object({ campaign_id: z.string() })),
    sValidator(
      'json',
      BulkCreateAdsByInventoryReferenceRequestSchema.meta({
        description:
          'The container for the bulk request to create ads for eBay inventory reference IDs. eBay inventory reference IDs are seller-defined IDs used by theInventory API.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_create_ads_by_listing_id',
    sValidator('param', z.object({ campaign_id: z.string() })),
    sValidator(
      'json',
      BulkCreateAdRequestSchema.meta({
        description:
          'The container for the bulk request to create ads for eBay listing IDs. eBay listing IDs are generated by the Trading API and Inventory API when the listing is created on eBay.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_create_keyword',
    sValidator('param', z.object({ campaign_id: z.string() })),
    sValidator(
      'json',
      BulkCreateKeywordRequestSchema.meta({
        description: 'A type that defines the fields for the bulk request to create keywords.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_delete_ads_by_inventory_reference',
    sValidator('param', z.object({ campaign_id: z.string() })),
    sValidator(
      'json',
      BulkDeleteAdsByInventoryReferenceRequestSchema.meta({
        description:
          'This request works with listings created via the <a href="/api-docs/sell/inventory/resources/methods">Inventory API</a>.<br /><br />The request is to delete a set of ads in bulk, as specified by a list of inventory reference IDs from the specified campaign.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_delete_ads_by_listing_id',
    sValidator('param', z.object({ campaign_id: z.string() })),
    sValidator(
      'json',
      BulkDeleteAdRequestSchema.meta({
        description:
          'This request object defines the fields for the <b>bulkDeleteAdsByListingId</b> request.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_update_ads_bid_by_inventory_reference',
    sValidator('param', z.object({ campaign_id: z.string() })),
    sValidator(
      'json',
      BulkCreateAdsByInventoryReferenceRequestSchema.meta({
        description:
          'This request object defines the fields for the <b>BulkCreateAdsByInventoryReference</b> request.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_update_ads_bid_by_listing_id',
    sValidator('param', z.object({ campaign_id: z.string() })),
    sValidator(
      'json',
      BulkCreateAdRequestSchema.meta({
        description:
          'This request object defines the fields for the <b>BulkCreateAdsByListingId</b> request.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_update_ads_status',
    sValidator('param', z.object({ campaign_id: z.string() })),
    sValidator(
      'json',
      BulkUpdateAdStatusRequestSchema.meta({ description: 'The bulk request to update the ads.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_update_ads_status_by_listing_id',
    sValidator('param', z.object({ campaign_id: z.string() })),
    sValidator(
      'json',
      BulkUpdateAdStatusByListingIdRequestSchema.meta({
        description: 'The bulk request to update ads.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_update_keyword',
    sValidator('param', z.object({ campaign_id: z.string() })),
    sValidator(
      'json',
      BulkUpdateKeywordRequestSchema.meta({
        description: 'A type that defines the fields for the bulk request to update keywords.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/clone',
    sValidator('param', z.object({ campaign_id: z.string() })),
    sValidator(
      'json',
      CloneCampaignRequestSchema.meta({
        description: 'This type defines the fields for a clone campaign request.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/create_ads_by_inventory_reference',
    sValidator('param', z.object({ campaign_id: z.string() })),
    sValidator(
      'json',
      CreateAdsByInventoryReferenceRequestSchema.meta({
        description:
          'This request object defines the fields used in the <b>createAdsByInventoryReference</b> request.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/delete_ads_by_inventory_reference',
    sValidator('param', z.object({ campaign_id: z.string() })),
    sValidator(
      'json',
      DeleteAdsByInventoryReferenceRequestSchema.meta({
        description:
          'This request object defines the fields for the <b>deleteAdsByInventoryReference</b> request.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/end',
    sValidator('param', z.object({ campaign_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/get_ads_by_inventory_reference',
    sValidator('param', z.object({ campaign_id: z.string() })),
    sValidator(
      'query',
      z.object({ inventory_reference_id: z.string(), inventory_reference_type: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/keyword',
    sValidator('param', z.object({ campaign_id: z.string() })),
    sValidator(
      'query',
      z.object({
        ad_group_ids: z.string().exactOptional(),
        keyword_status: z.string().exactOptional(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/keyword',
    sValidator('param', z.object({ campaign_id: z.string() })),
    sValidator(
      'json',
      CreateKeywordRequestSchema.meta({
        description: 'A type that defines the fields for the request to create a keyword.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/keyword/:keyword_id',
    sValidator('param', z.object({ campaign_id: z.string(), keyword_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ad_campaign/:campaign_id/keyword/:keyword_id',
    sValidator('param', z.object({ campaign_id: z.string(), keyword_id: z.string() })),
    sValidator(
      'json',
      UpdateKeywordRequestSchema.meta({
        description: 'A type that defines the fields for the request to update a keyword.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/pause',
    sValidator('param', z.object({ campaign_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/resume',
    sValidator('param', z.object({ campaign_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/suggest_items',
    sValidator('param', z.object({ campaign_id: z.string() })),
    sValidator(
      'query',
      z.object({
        category_ids: z.string().exactOptional(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/update_ad_rate_strategy',
    sValidator('param', z.object({ campaign_id: z.string() })),
    sValidator(
      'json',
      UpdateAdrateStrategyRequestSchema.meta({
        description:
          'This type defines the request fields for the ad rate strategy that shall be updated.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/update_campaign_budget',
    sValidator('param', z.object({ campaign_id: z.string() })),
    sValidator(
      'json',
      UpdateCampaignBudgetRequestSchema.meta({
        description:
          'This type defines the request fields for the budget details that shall be updated.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/update_campaign_identification',
    sValidator('param', z.object({ campaign_id: z.string() })),
    sValidator(
      'json',
      UpdateCampaignIdentificationRequestSchema.meta({
        description:
          'This type defines the fields to update the campaign name and start and end dates.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
