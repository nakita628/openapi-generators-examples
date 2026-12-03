import { Elysia } from 'elysia'
import {
  AdvancedAuctionBidOptionsSchema,
  AdvancedAuctionItemSchema,
  AdvancedAuctionItemsSchema,
  AdvancedAuctionItemsGetRequestSchema,
  AdvancedAuctionItemsSubmitDeleteRecordSchema,
  AdvancedAuctionItemsSubmitRecordSchema,
  AdvancedAuctionItemsSubmitRequestSchema,
  AdvancedAuctionItemsSubmitUpsertRecordSchema,
  AdvancedAuctionKeySchema,
  AdvancedAuctionOperationErrorSchema,
  AdvancedAuctionProcessedItemsSchema,
  AppTypeMultipliersSchema,
  CountrySchema,
  LanguageSchema,
  PinterestLibErrorSchema,
  PinterestLibIntegerFormatTypeSchema,
  PlacementMultipliersSchema,
  PlacementTypeSchema,
  TargetingSpecAppTypeSchema,
  UpdateMaskBidOptionFieldSchema,
} from '../../components/schemas'
import { AdvancedAuctionModel } from './model'

export const advancedAuction = new Elysia()
  .model({
    AdvancedAuctionBidOptions: AdvancedAuctionBidOptionsSchema,
    AdvancedAuctionItem: AdvancedAuctionItemSchema,
    AdvancedAuctionItems: AdvancedAuctionItemsSchema,
    AdvancedAuctionItemsGetRequest: AdvancedAuctionItemsGetRequestSchema,
    AdvancedAuctionItemsSubmitDeleteRecord: AdvancedAuctionItemsSubmitDeleteRecordSchema,
    AdvancedAuctionItemsSubmitRecord: AdvancedAuctionItemsSubmitRecordSchema,
    AdvancedAuctionItemsSubmitRequest: AdvancedAuctionItemsSubmitRequestSchema,
    AdvancedAuctionItemsSubmitUpsertRecord: AdvancedAuctionItemsSubmitUpsertRecordSchema,
    AdvancedAuctionKey: AdvancedAuctionKeySchema,
    AdvancedAuctionOperationError: AdvancedAuctionOperationErrorSchema,
    AdvancedAuctionProcessedItems: AdvancedAuctionProcessedItemsSchema,
    AppTypeMultipliers: AppTypeMultipliersSchema,
    Country: CountrySchema,
    Language: LanguageSchema,
    PinterestLibError: PinterestLibErrorSchema,
    PinterestLibIntegerFormatType: PinterestLibIntegerFormatTypeSchema,
    PlacementMultipliers: PlacementMultipliersSchema,
    PlacementType: PlacementTypeSchema,
    TargetingSpecAppType: TargetingSpecAppTypeSchema,
    UpdateMaskBidOptionField: UpdateMaskBidOptionFieldSchema,
  })
  .post('/advanced_auction/items/get', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdvancedAuctionModel.advancedAuctionItemsGetPostQuery,
    body: 'AdvancedAuctionItemsGetRequest',
    response: {
      200: 'AdvancedAuctionItems',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      500: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['advanced_auction'],
      summary: 'Get item bid options (POST)',
      description:
        'Get the bid options for a batch of retail catalog items.\n\nThe catalog must be owned by the "operation user_account". [See detailed documentation here.](/docs/api-features/shopping-overview/#Update%20items%20in%20batch) By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: `Owner`, `Admin`.\n\nThis endpoint is not available to all users.',
      operationId: 'advanced_auction_items_get/post',
      security: [{ pinterest_oauth2: ['ads:read', 'catalogs:read'] }],
    },
  })
  .post('/advanced_auction/items/submit', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: AdvancedAuctionModel.advancedAuctionItemsSubmitPostQuery,
    body: 'AdvancedAuctionItemsSubmitRequest',
    response: {
      200: 'AdvancedAuctionProcessedItems',
      206: 'AdvancedAuctionProcessedItems',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      500: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['advanced_auction'],
      summary: 'Operate on item level bid options',
      description:
        'This endpoint supports multiple operations on a set of one or more bid options (bid price and bid adjustments for targeting categories) for retail catalog items. These advanced auction settings are applied in campaigns using objective_type `CATALOG_SALES` and ad groups using bid_strategy_type `MAX_BID`.\n\nThe catalog must be owned by the "operation user_account". [See detailed documentation here.](/docs/api-features/modify-items-in-batch/) By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an `ad_account_id` (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: `Owner`, `Admin`.\n\nThis endpoint is not available to all users.',
      operationId: 'advanced_auction_items_submit/post',
      security: [{ pinterest_oauth2: ['ads:write', 'catalogs:read'] }],
    },
  })
