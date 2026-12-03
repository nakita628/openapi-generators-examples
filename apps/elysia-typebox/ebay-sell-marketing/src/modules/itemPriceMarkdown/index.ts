import { Elysia, t } from 'elysia'
import {
  AmountSchema,
  DiscountBenefitSchema,
  InventoryCriterionSchema,
  InventoryItemSchema,
  ItemPriceMarkdownSchema,
  RuleCriteriaSchema,
  SelectedInventoryDiscountSchema,
  SelectionRuleSchema,
} from '../../components/schemas'
import { ItemPriceMarkdownModel } from './model'

export const itemPriceMarkdown = new Elysia()
  .model({
    Amount: AmountSchema,
    DiscountBenefit: DiscountBenefitSchema,
    InventoryCriterion: InventoryCriterionSchema,
    InventoryItem: InventoryItemSchema,
    ItemPriceMarkdown: ItemPriceMarkdownSchema,
    RuleCriteria: RuleCriteriaSchema,
    SelectedInventoryDiscount: SelectedInventoryDiscountSchema,
    SelectionRule: SelectionRuleSchema,
  })
  .post('/item_price_markdown', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ItemPriceMarkdown',
    response: {
      201: ItemPriceMarkdownModel.createItemPriceMarkdownPromotionResponse201,
      400: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['item_price_markdown'],
      description:
        'This method creates an <b>item price markdown promotion</b> (know simply as a "markdown promotion") where a discount amount is applied directly to the items included the promotion. Discounts can be specified as either a monetary amount or a percentage off the standard sales price. eBay highlights promoted items by placing teasers for the items throughout the online sales flows.  <p>Unlike an <a href="/api-docs/sell/marketing/resources/item_promotion/methods/createItemPromotion">item promotion</a>, a markdown promotion does not require the buyer meet a "threshold" before the offer takes effect. With markdown promotions, all the buyer needs to do is purchase the item to receive the promotion benefit.</p>  <p class="tablenote"><b>Important:</b> There are some restrictions for which listings are available for price markdown promotions. For details, see <a href="/api-docs/sell/marketing/static/overview.html#PM-requirements">Promotions Manager requirements and restrictions</a>. <br><br>In addition, we recommend you list items at competitive prices before including them in your markdown promotions. For an extensive list of pricing recommendations, see the <b>Growth</b> tab in Seller Hub.</p> <p>There are two ways to add items to markdown promotions:</p> <ul><li><b>Key-based promotions</b> select items using either the listing IDs or inventory reference IDs of the items you want to promote. Note that if you use inventory reference IDs, you must specify both the <b>inventoryReferenceId</b> and the associated <b>inventoryReferenceType</b> of the item(s) you want to include the promotion.</li>  <li><b>Rule-based promotions</b> select items using a list of eBay category IDs or seller Store category IDs. Rules can further constrain items in a promotion by minimum and maximum prices, brands, and item conditions.</li></ul>  <p>New promotions must be created in either a <code>DRAFT</code> or a <code>SCHEDULED</code> state. Use the DRAFT state when you are initially creating a promotion and you want to be sure it\'s correctly configured before scheduling it to run. When you create a promotion, the promotion ID is returned in the <b>Location</b> response header. Use this ID to reference the promotion in subsequent requests (such as to schedule a promotion that\'s in a DRAFT state).</p>  <p class="tablenote"><b>Tip:</b> Refer to <a href="/api-docs/sell/static/marketing/promotions-manager.html">Promotions Manager</a> in the <i>Selling Integration Guide</i> for details and examples showing how to create and manage seller promotions.</p>  <p>Markdown promotions are available on all eBay marketplaces. For more information, see <a href="/api-docs/sell/marketing/static/overview.html#PM-requirements">Promotions Manager requirements and restrictions</a>.</p>',
      operationId: 'createItemPriceMarkdownPromotion',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
    },
  })
  .get('/item_price_markdown/:promotion_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ItemPriceMarkdownModel.getItemPriceMarkdownPromotionParams,
    response: { 200: 'ItemPriceMarkdown', 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['item_price_markdown'],
      description:
        'This method returns the complete details of the item price markdown promotion that\'s indicated by the <b>promotion_id</b> path parameter. <br><br>Call <a href="/api-docs/sell/marketing/resources/promotion/methods/getPromotions">getPromotions</a> to retrieve the IDs of a seller\'s promotions.',
      operationId: 'getItemPriceMarkdownPromotion',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
    },
  })
  .put('/item_price_markdown/:promotion_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ItemPriceMarkdownModel.updateItemPriceMarkdownPromotionParams,
    body: 'ItemPriceMarkdown',
    response: {
      200: ItemPriceMarkdownModel.updateItemPriceMarkdownPromotionResponse200,
      204: t.Void(),
      400: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['item_price_markdown'],
      description:
        "This method updates the specified item price markdown promotion with the new configuration that you supply in the payload of the request. Specify the promotion you want to update using the <b>promotion_id</b> path parameter. Call <a href=\"/api-docs/sell/marketing/resources/promotion/methods/getPromotions\">getPromotions</a> to retrieve the IDs of a seller's promotions.  <br><br>When updating a promotion, supply all the fields that you used to configure the original promotion (and not just the fields you are updating). eBay replaces the specified promotion with the values you supply in the update request and if you don't pass a field that currently has a value, the update request fails.  <br><br>The parameters you are allowed to update with this request depend on the status of the promotion you're updating:  <ul><li>DRAFT or SCHEDULED promotions: You can update any of the parameters in these promotions that have not yet started to run, including the <b>discountRules</b>.</li> <li>RUNNING promotions: You can change the <b>endDate</b> and the item's inventory but you cannot change the promotional discount or the promotion's start date.</li> <li>ENDED promotions: Nothing can be changed.</li></ul>",
      operationId: 'updateItemPriceMarkdownPromotion',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
    },
  })
  .delete('/item_price_markdown/:promotion_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ItemPriceMarkdownModel.deleteItemPriceMarkdownPromotionParams,
    response: { 204: t.Void(), 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['item_price_markdown'],
      description:
        'This method deletes the item price markdown promotion specified by the <b>promotion_id</b> path parameter. Call <a href="/api-docs/sell/marketing/resources/promotion/methods/getPromotions">getPromotions</a> to retrieve the IDs of a seller\'s promotions.  <br><br>You can delete any promotion with the exception of those that are currently active (RUNNING). To end a running promotion, call <a href="/api-docs/sell/marketing/resources/item_price_markdown/methods/updateItemPriceMarkdownPromotion">updateItemPriceMarkdownPromotion</a> and adjust the <b>endDate</b> field as appropriate.',
      operationId: 'deleteItemPriceMarkdownPromotion',
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
    },
  })
