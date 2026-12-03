import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        campaign_name: Type.Optional(Type.String()),
        campaign_status: Type.Optional(Type.String()),
        end_date_range: Type.Optional(Type.String()),
        funding_strategy: Type.Optional(Type.String()),
        limit: Type.Optional(Type.String()),
        offset: Type.Optional(Type.String()),
        start_date_range: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/ad_campaign', tbValidator('json', CreateCampaignRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/ad_campaign/find_campaign_by_ad_reference',
    tbValidator(
      'query',
      Type.Object({
        inventory_reference_id: Type.Optional(Type.String()),
        inventory_reference_type: Type.Optional(Type.String()),
        listing_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/get_campaign_by_name',
    tbValidator('query', Type.Object({ campaign_name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_campaign/:campaign_id',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/ad',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        ad_group_ids: Type.Optional(Type.String()),
        ad_status: Type.Optional(Type.String()),
        limit: Type.Optional(Type.String()),
        listing_ids: Type.Optional(Type.String()),
        offset: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/ad',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    tbValidator('json', CreateAdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/ad/:ad_id',
    tbValidator('param', Type.Object({ ad_id: Type.String(), campaign_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ad_campaign/:campaign_id/ad/:ad_id',
    tbValidator('param', Type.Object({ ad_id: Type.String(), campaign_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/ad/:ad_id/update_bid',
    tbValidator('param', Type.Object({ ad_id: Type.String(), campaign_id: Type.String() })),
    tbValidator('json', UpdateBidPercentageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/ad_group',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        ad_group_status: Type.Optional(Type.String()),
        limit: Type.Optional(Type.String()),
        offset: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/ad_group',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    tbValidator('json', CreateAdGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/ad_group/:ad_group_id',
    tbValidator('param', Type.Object({ ad_group_id: Type.String(), campaign_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ad_campaign/:campaign_id/ad_group/:ad_group_id',
    tbValidator('param', Type.Object({ ad_group_id: Type.String(), campaign_id: Type.String() })),
    tbValidator('json', UpdateAdGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/ad_group/:ad_group_id/suggest_bids',
    tbValidator('param', Type.Object({ ad_group_id: Type.String(), campaign_id: Type.String() })),
    tbValidator('json', TargetedBidRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/ad_group/:ad_group_id/suggest_keywords',
    tbValidator('param', Type.Object({ ad_group_id: Type.String(), campaign_id: Type.String() })),
    tbValidator('json', TargetedKeywordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_create_ads_by_inventory_reference',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    tbValidator('json', BulkCreateAdsByInventoryReferenceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_create_ads_by_listing_id',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    tbValidator('json', BulkCreateAdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_create_keyword',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    tbValidator('json', BulkCreateKeywordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_delete_ads_by_inventory_reference',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    tbValidator('json', BulkDeleteAdsByInventoryReferenceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_delete_ads_by_listing_id',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    tbValidator('json', BulkDeleteAdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_update_ads_bid_by_inventory_reference',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    tbValidator('json', BulkCreateAdsByInventoryReferenceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_update_ads_bid_by_listing_id',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    tbValidator('json', BulkCreateAdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_update_ads_status',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    tbValidator('json', BulkUpdateAdStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_update_ads_status_by_listing_id',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    tbValidator('json', BulkUpdateAdStatusByListingIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/bulk_update_keyword',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    tbValidator('json', BulkUpdateKeywordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/clone',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    tbValidator('json', CloneCampaignRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/create_ads_by_inventory_reference',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    tbValidator('json', CreateAdsByInventoryReferenceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/delete_ads_by_inventory_reference',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    tbValidator('json', DeleteAdsByInventoryReferenceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/end',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/get_ads_by_inventory_reference',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        inventory_reference_id: Type.String(),
        inventory_reference_type: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/keyword',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        ad_group_ids: Type.Optional(Type.String()),
        keyword_status: Type.Optional(Type.String()),
        limit: Type.Optional(Type.String()),
        offset: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/keyword',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    tbValidator('json', CreateKeywordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/keyword/:keyword_id',
    tbValidator('param', Type.Object({ campaign_id: Type.String(), keyword_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ad_campaign/:campaign_id/keyword/:keyword_id',
    tbValidator('param', Type.Object({ campaign_id: Type.String(), keyword_id: Type.String() })),
    tbValidator('json', UpdateKeywordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/pause',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/resume',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ad_campaign/:campaign_id/suggest_items',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        category_ids: Type.Optional(Type.String()),
        limit: Type.Optional(Type.String()),
        offset: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/update_ad_rate_strategy',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    tbValidator('json', UpdateAdrateStrategyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/update_campaign_budget',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    tbValidator('json', UpdateCampaignBudgetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ad_campaign/:campaign_id/update_campaign_identification',
    tbValidator('param', Type.Object({ campaign_id: Type.String() })),
    tbValidator('json', UpdateCampaignIdentificationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
