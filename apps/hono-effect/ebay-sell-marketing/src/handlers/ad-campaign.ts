import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaign_name: Schema.optionalKey(Schema.String),
          campaign_status: Schema.optionalKey(Schema.String),
          end_date_range: Schema.optionalKey(Schema.String),
          funding_strategy: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
          start_date_range: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        CreateCampaignRequestSchema.annotate({
          description: 'This type defines the fields for the create campaign request.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/find_campaign_by_ad_reference',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inventory_reference_id: Schema.optionalKey(Schema.String),
          inventory_reference_type: Schema.optionalKey(Schema.String),
          listing_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/get_campaign_by_name',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ campaign_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_campaign/:campaign_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/ad',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_group_ids: Schema.optionalKey(Schema.String),
          ad_status: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
          listing_ids: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/ad',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        CreateAdRequestSchema.annotate({
          description:
            'This request object defines the fields used in the <b>createAdByListingId</b> request.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/ad/:ad_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ad_id: Schema.String, campaign_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_campaign/:campaign_id/ad/:ad_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ad_id: Schema.String, campaign_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/ad/:ad_id/update_bid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ad_id: Schema.String, campaign_id: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        UpdateBidPercentageRequestSchema.annotate({
          description: 'This type defines the fields for the <b>updateBid</b> request.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/ad_group',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_group_status: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/ad_group',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        CreateAdGroupRequestSchema.annotate({
          description: 'This type defines the fields for the <b>createAdGroup</b> request.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/ad_group/:ad_group_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ad_group_id: Schema.String, campaign_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ad_campaign/:campaign_id/ad_group/:ad_group_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ad_group_id: Schema.String, campaign_id: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        UpdateAdGroupRequestSchema.annotate({
          description: 'This type defines the fields for the <b>UpdateAdGroup</b> request.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/ad_group/:ad_group_id/suggest_bids',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ad_group_id: Schema.String, campaign_id: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        TargetedBidRequestSchema.annotate({
          description: 'The data requested to retrieve the suggested bids.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/ad_group/:ad_group_id/suggest_keywords',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ad_group_id: Schema.String, campaign_id: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        TargetedKeywordRequestSchema.annotate({
          description: 'The required data to retrieve suggested keywords.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_create_ads_by_inventory_reference',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        BulkCreateAdsByInventoryReferenceRequestSchema.annotate({
          description:
            'The container for the bulk request to create ads for eBay inventory reference IDs. eBay inventory reference IDs are seller-defined IDs used by theInventory API.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_create_ads_by_listing_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        BulkCreateAdRequestSchema.annotate({
          description:
            'The container for the bulk request to create ads for eBay listing IDs. eBay listing IDs are generated by the Trading API and Inventory API when the listing is created on eBay.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_create_keyword',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        BulkCreateKeywordRequestSchema.annotate({
          description: 'A type that defines the fields for the bulk request to create keywords.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_delete_ads_by_inventory_reference',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        BulkDeleteAdsByInventoryReferenceRequestSchema.annotate({
          description:
            'This request works with listings created via the <a href="/api-docs/sell/inventory/resources/methods">Inventory API</a>.<br /><br />The request is to delete a set of ads in bulk, as specified by a list of inventory reference IDs from the specified campaign.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_delete_ads_by_listing_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        BulkDeleteAdRequestSchema.annotate({
          description:
            'This request object defines the fields for the <b>bulkDeleteAdsByListingId</b> request.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_update_ads_bid_by_inventory_reference',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        BulkCreateAdsByInventoryReferenceRequestSchema.annotate({
          description:
            'This request object defines the fields for the <b>BulkCreateAdsByInventoryReference</b> request.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_update_ads_bid_by_listing_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        BulkCreateAdRequestSchema.annotate({
          description:
            'This request object defines the fields for the <b>BulkCreateAdsByListingId</b> request.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_update_ads_status',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        BulkUpdateAdStatusRequestSchema.annotate({
          description: 'The bulk request to update the ads.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_update_ads_status_by_listing_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        BulkUpdateAdStatusByListingIdRequestSchema.annotate({
          description: 'The bulk request to update ads.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_update_keyword',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        BulkUpdateKeywordRequestSchema.annotate({
          description: 'A type that defines the fields for the bulk request to update keywords.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/clone',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        CloneCampaignRequestSchema.annotate({
          description: 'This type defines the fields for a clone campaign request.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/create_ads_by_inventory_reference',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        CreateAdsByInventoryReferenceRequestSchema.annotate({
          description:
            'This request object defines the fields used in the <b>createAdsByInventoryReference</b> request.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/delete_ads_by_inventory_reference',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        DeleteAdsByInventoryReferenceRequestSchema.annotate({
          description:
            'This request object defines the fields for the <b>deleteAdsByInventoryReference</b> request.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/end',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/get_ads_by_inventory_reference',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inventory_reference_id: Schema.String,
          inventory_reference_type: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/keyword',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ad_group_ids: Schema.optionalKey(Schema.String),
          keyword_status: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/keyword',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        CreateKeywordRequestSchema.annotate({
          description: 'A type that defines the fields for the request to create a keyword.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/keyword/:keyword_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ campaign_id: Schema.String, keyword_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ad_campaign/:campaign_id/keyword/:keyword_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ campaign_id: Schema.String, keyword_id: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        UpdateKeywordRequestSchema.annotate({
          description: 'A type that defines the fields for the request to update a keyword.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/pause',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/resume',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/suggest_items',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category_ids: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/update_ad_rate_strategy',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        UpdateAdrateStrategyRequestSchema.annotate({
          description:
            'This type defines the request fields for the ad rate strategy that shall be updated.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/update_campaign_budget',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        UpdateCampaignBudgetRequestSchema.annotate({
          description:
            'This type defines the request fields for the budget details that shall be updated.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/update_campaign_identification',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ campaign_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        UpdateCampaignIdentificationRequestSchema.annotate({
          description:
            'This type defines the fields to update the campaign name and start and end dates.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
