import { Elysia, t } from 'elysia'
import {
  AmountSchema,
  ErrorSchema,
  ErrorParameterSchema,
  ItemMarkdownStatusSchema,
  ItemsPagedCollectionSchema,
  ListingDetailSchema,
  PromotionDetailSchema,
  PromotionsPagedCollectionSchema,
} from '../../components/schemas'
import { PromotionModel } from './model'

export const promotion = new Elysia()
  .model({
    Amount: AmountSchema,
    Error: ErrorSchema,
    ErrorParameter: ErrorParameterSchema,
    ItemMarkdownStatus: ItemMarkdownStatusSchema,
    ItemsPagedCollection: ItemsPagedCollectionSchema,
    ListingDetail: ListingDetailSchema,
    PromotionDetail: PromotionDetailSchema,
    PromotionsPagedCollection: PromotionsPagedCollectionSchema,
  })
  .get('/promotion', ({ query }) => { throw new Error('Not implemented') }, {
    query: PromotionModel.getPromotionsQuery,
    response: { 200: 'PromotionsPagedCollection', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['promotion'],
      description:
        "This method returns a list of a seller's undeleted promotions. <p>The call returns up to 200 currently-available promotions on the specified marketplace. While the response body does not include the promotion's <b>discountRules</b> or <b>inventoryCriterion</b> containers, it does include the <b>promotionHref</b> (which you can use to retrieve the complete details of the promotion).</p>  <p>Use query parameters to sort and filter the results by the number of promotions to return, the promotion state or type, and the eBay marketplace. You can also supply keywords to limit the response to the promotions that contain that keywords in the title of the promotion.</p> <p><b>Maximum returned:</b> 200</p>",
      operationId: 'getPromotions',
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.marketing.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
          ],
        },
      ],
    },
  })
  .get('/promotion/:promotion_id/get_listing_set', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PromotionModel.getListingSetParams,
    query: PromotionModel.getListingSetQuery,
    response: { 200: 'ItemsPagedCollection', 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['promotion'],
      description:
        'This method returns the set of listings associated with the <b>promotion_id</b> specified in the path parameter. Call <a href="/api-docs/sell/marketing/resources/promotion/methods/getPromotions">getPromotions</a> to retrieve the IDs of a seller\'s promotions.  <p>The listing details are returned in a paginated set and you can control and results returned using the following query parameters: <b>limit</b>, <b>offset</b>, <b>q</b>, <b>sort</b>, and <b>status</b>.</p>  <ul><li><b>Maximum associated listings returned:</b> 200</li>  <li><b>Default number of listings returned:</b> 200</li></ul>',
      operationId: 'getListingSet',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
    },
  })
  .post('/promotion/:promotion_id/pause', ({ params }) => { throw new Error('Not implemented') }, {
    params: PromotionModel.pausePromotionParams,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['promotion'],
      description:
        'This method pauses a currently-active (RUNNING) threshold promotion and changes the state of the promotion from <code>RUNNING</code> to <code>PAUSED</code>. Pausing a promotion makes the promotion temporarily unavailable to buyers and any currently-incomplete transactions will not receive the promotional offer until the promotion is resumed. Also, promotion teasers are not displayed when a promotion is paused.  <br><br>Pass the ID of the promotion you want to pause using the <b>promotion_id</b> path parameter. Call <a href="/api-docs/sell/marketing/resources/promotion/methods/getPromotions">getPromotions</a> to retrieve the IDs of the seller\'s promotions. <br><br><b>Note:</b> You can only pause threshold promotions (you cannot pause markdown promotions).',
      operationId: 'pausePromotion',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
    },
  })
  .post('/promotion/:promotion_id/resume', ({ params }) => { throw new Error('Not implemented') }, {
    params: PromotionModel.resumePromotionParams,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['promotion'],
      description:
        'This method restarts a threshold promotion that was previously paused and changes the state of the promotion from <code>PAUSED</code> to <code>RUNNING</code>. Only promotions that have been previously paused can be resumed. Resuming a promotion reinstates the promotional teasers and any transactions that were in motion before the promotion was paused will again be eligible for the promotion.  <br><br>Pass the ID of the promotion you want to resume using the <b>promotion_id</b> path parameter. Call <a href="/api-docs/sell/marketing/resources/promotion/methods/getPromotions">getPromotions</a> to retrieve the IDs of the seller\'s promotions.',
      operationId: 'resumePromotion',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
    },
  })
