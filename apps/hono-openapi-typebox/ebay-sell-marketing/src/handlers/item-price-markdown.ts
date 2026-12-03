import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ItemPriceMarkdownSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const itemPriceMarkdownHandler = new Hono()
  .post(
    '/item_price_markdown',
    describeRoute({
      description:
        'This method creates an <b>item price markdown promotion</b> (know simply as a "markdown promotion") where a discount amount is applied directly to the items included the promotion. Discounts can be specified as either a monetary amount or a percentage off the standard sales price. eBay highlights promoted items by placing teasers for the items throughout the online sales flows.  <p>Unlike an <a href="/api-docs/sell/marketing/resources/item_promotion/methods/createItemPromotion">item promotion</a>, a markdown promotion does not require the buyer meet a "threshold" before the offer takes effect. With markdown promotions, all the buyer needs to do is purchase the item to receive the promotion benefit.</p>  <p class="tablenote"><b>Important:</b> There are some restrictions for which listings are available for price markdown promotions. For details, see <a href="/api-docs/sell/marketing/static/overview.html#PM-requirements">Promotions Manager requirements and restrictions</a>. <br><br>In addition, we recommend you list items at competitive prices before including them in your markdown promotions. For an extensive list of pricing recommendations, see the <b>Growth</b> tab in Seller Hub.</p> <p>There are two ways to add items to markdown promotions:</p> <ul><li><b>Key-based promotions</b> select items using either the listing IDs or inventory reference IDs of the items you want to promote. Note that if you use inventory reference IDs, you must specify both the <b>inventoryReferenceId</b> and the associated <b>inventoryReferenceType</b> of the item(s) you want to include the promotion.</li>  <li><b>Rule-based promotions</b> select items using a list of eBay category IDs or seller Store category IDs. Rules can further constrain items in a promotion by minimum and maximum prices, brands, and item conditions.</li></ul>  <p>New promotions must be created in either a <code>DRAFT</code> or a <code>SCHEDULED</code> state. Use the DRAFT state when you are initially creating a promotion and you want to be sure it\'s correctly configured before scheduling it to run. When you create a promotion, the promotion ID is returned in the <b>Location</b> response header. Use this ID to reference the promotion in subsequent requests (such as to schedule a promotion that\'s in a DRAFT state).</p>  <p class="tablenote"><b>Tip:</b> Refer to <a href="/api-docs/sell/static/marketing/promotions-manager.html">Promotions Manager</a> in the <i>Selling Integration Guide</i> for details and examples showing how to create and manage seller promotions.</p>  <p>Markdown promotions are available on all eBay marketplaces. For more information, see <a href="/api-docs/sell/marketing/static/overview.html#PM-requirements">Promotions Manager requirements and restrictions</a>.</p>',
      operationId: 'createItemPriceMarkdownPromotion',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'Created',
          headers: {
            Location: {
              schema: {
                description:
                  'The <b>location</b> response header contains the URL to the newly created item price markdown promotion. The URL includes the eBay-assigned <code>promotionId</code>, which you can use to reference the promotion.',
                type: 'string',
              },
            },
          },
          'x-response-codes': {
            errors: {
              '38226': {
                category: 'REQUEST',
                description: "The listing ID must be numeric if you're using listingIds.",
                domain: 'API_MARKETING',
              },
              '38227': {
                category: 'REQUEST',
                description: 'The listing ID is invalid.',
                domain: 'API_MARKETING',
              },
              '38263': {
                category: 'REQUEST',
                description:
                  'The SKU or custom label used in inventoryReferenceId exceeds the maximum length, which is {skuLength}.',
                domain: 'API_MARKETING',
              },
              '38272': {
                category: 'BUSINESS',
                description:
                  "This listing is not eligible for a promotion because it's an auction-style listing.",
                domain: 'API_MARKETING',
              },
              '38273': {
                category: 'BUSINESS',
                description:
                  "This listing is not eligible for a promotion because it's a minimum advertised price (MAP) listing.",
                domain: 'API_MARKETING',
              },
              '38274': {
                category: 'BUSINESS',
                description:
                  "You haven't included electronic payment method as a payment method. In order to make this listing eligible, update it to include electronic payment method.",
                domain: 'API_MARKETING',
              },
              '38275': {
                category: 'BUSINESS',
                description:
                  'This SKU used in inventoryReferenceId matches an item that is part of a listing with variations. This SKU is only eligible if we add all of the listing variations. To add this listing, use the parent, or main, SKU (custom label).',
                domain: 'API_MARKETING',
              },
              '345112': {
                category: 'REQUEST',
                description:
                  'Invalid Store category. Please refer to API documentation to source allowed values.',
                domain: 'API_MARKETING',
              },
              '345113': {
                category: 'REQUEST',
                description:
                  'Invalid marketplace category ID. Please refer to API documentation for the supported values.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '38204': {
                category: 'REQUEST',
                description:
                  'The seller is not eligible for promotions because they do not have an eBay Store or they have not accepted the terms and conditions for creating a promotion on this Marketplace, see the documentation for this call.',
                domain: 'API_MARKETING',
              },
              '38218': {
                category: 'REQUEST',
                description: 'A valid entry is required for {fieldName}.',
                domain: 'API_MARKETING',
              },
              '38219': {
                category: 'REQUEST',
                description: 'The start date and time must be earlier than the end date and time.',
                domain: 'API_MARKETING',
              },
              '38220': {
                category: 'REQUEST',
                description: 'The end date and time must be later than the current date and time.',
                domain: 'API_MARKETING',
              },
              '38228': {
                category: 'REQUEST',
                description:
                  "The amount value of '{fieldName}' contains decimals, only integers are supported.",
                domain: 'API_MARKETING',
              },
              '38229': {
                category: 'REQUEST',
                description:
                  'The start date and time should be later than the current date and time.',
                domain: 'API_MARKETING',
              },
              '38234': {
                category: 'REQUEST',
                description: "HTML is not allowed in the '{fieldName}' field.",
                domain: 'API_MARKETING',
              },
              '38235': {
                category: 'REQUEST',
                description:
                  "Invalid input for the '{fieldName}' field. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '38238': {
                category: 'REQUEST',
                description:
                  "The 'discountBenefit' data is missing, which is required by this call. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '38240': {
                category: 'REQUEST',
                description:
                  "Invalid input for the 'promotionStatus' field. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '38242': {
                category: 'REQUEST',
                description:
                  "The request can have only one of these fields: 'inventoryCriterion.inventoryItems' or 'inventoryCriterion.listingIds'.",
                domain: 'API_MARKETING',
              },
              '38255': {
                category: 'REQUEST',
                description:
                  'The promotion description exceeds the maximum length, which is {promoDescriptionLength}.',
                domain: 'API_MARKETING',
              },
              '38256': {
                category: 'REQUEST',
                description:
                  'The promotion name exceeds the maximum length, which is {promoNameLength}.',
                domain: 'API_MARKETING',
              },
              '38261': {
                category: 'REQUEST',
                description:
                  'Promotions are currently limited to a maximum of {maxListingInclLimit} parent items, when entering item IDs or choosing from live inventory.',
                domain: 'API_MARKETING',
              },
              '38262': {
                category: 'REQUEST',
                description:
                  'You can only include up to {maxSkuInclLimit} SKUs or custom labels in inventoryItems.',
                domain: 'API_MARKETING',
              },
              '38270': {
                category: 'REQUEST',
                description:
                  'The currency type does not match what is used for the Marketplace ID submitted.',
                domain: 'API_MARKETING',
              },
              '345056': {
                category: 'REQUEST',
                description:
                  "The request can have only one of these field types: 'inventoryItems' or 'listingIds'.",
                domain: 'API_MARKETING',
              },
              '345057': {
                category: 'REQUEST',
                description:
                  "The request can have only one of these fields: 'percentageOffItem', or 'amountOffItem' in 'discountBenefit'. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345058': {
                category: 'REQUEST',
                description:
                  'When using multiple selectedInventoryDiscounts containers, each must have a unique percentageoffitems value. For help, see the documentation for this call.',
                domain: 'API_MARKETING',
              },
              '345059': {
                category: 'REQUEST',
                description:
                  'If using percentageoffitems you can have between 1 and 10 selectedInventoryDiscounts containers. For help, see the documentation for this call.',
                domain: 'API_MARKETING',
              },
              '345060': {
                category: 'REQUEST',
                description:
                  'If using amountoffitems you can only have selectedInventoryDiscounts container. For help, see the documentation for this call.',
                domain: 'API_MARKETING',
              },
              '345061': {
                category: 'REQUEST',
                description: 'The discount ID value is a read only value.',
                domain: 'API_MARKETING',
              },
              '345063': {
                category: 'REQUEST',
                description: 'Priority is not supported for the item_price_markdown calls.',
                domain: 'API_MARKETING',
              },
              '345110': {
                category: 'REQUEST',
                description:
                  'You can specify only one of Inventory Items, Listing IDs or Rules in the Inventory Criterion.',
                domain: 'API_MARKETING',
              },
              '345111': {
                category: 'REQUEST',
                description:
                  'You cannot specify Rules when using the Inventory by Value Criterion.',
                domain: 'API_MARKETING',
              },
              '345114': {
                category: 'REQUEST',
                description:
                  'A Category scope is required for the Rule. Please refer to API documentation for allowed values.',
                domain: 'API_MARKETING',
              },
              '345115': {
                category: 'REQUEST',
                description:
                  'At least one Category is required. Please provide a valid input for this field and try again.',
                domain: 'API_MARKETING',
              },
              '345116': {
                category: 'REQUEST',
                description:
                  'You can specify only Marketplace categories or Store categories when creating Rules.',
                domain: 'API_MARKETING',
              },
              '345120': {
                category: 'REQUEST',
                description:
                  'Invalid Item condition. Please refer to API documentation for allowed values.',
                domain: 'API_MARKETING',
              },
              '345121': {
                category: 'REQUEST',
                description:
                  'You can specify only one of Inventory Items or Listing IDs in the Exclusion Criterion.',
                domain: 'API_MARKETING',
              },
              '345122': {
                category: 'REQUEST',
                description: 'category ids cannot be specified with the inventory of type any.',
                domain: 'API_MARKETING',
              },
              '345123': {
                category: 'REQUEST',
                description: 'brands cannot be specified with inventory of type any or Store.',
                domain: 'API_MARKETING',
              },
              '345125': {
                category: 'REQUEST',
                description:
                  'You cannot specify a child Marketplace Category ID when the parent Marketplace Category ID is already specified. Please refer to the API documentation to source allowed values.',
                domain: 'API_MARKETING',
              },
              '345126': {
                category: 'REQUEST',
                description:
                  'You cannot specify a child Store Category ID when the parent Store Category ID is already specified. Please refer to the API documentation to source allowed values.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '38248': {
                category: 'BUSINESS',
                description:
                  "The 'percentOffItem' value is invalid. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '38250': {
                category: 'BUSINESS',
                description:
                  "The 'amountOffItem' value is invalid. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '38201': {
                category: 'APPLICATION',
                description:
                  'Internal server error encountered. If this problem persists, contact the eBay Developers Program for support.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['item_price_markdown'],
    }),
    validator('json', toStandardSchemaV1(ItemPriceMarkdownSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/item_price_markdown/:promotion_id',
    describeRoute({
      description:
        'This method returns the complete details of the item price markdown promotion that\'s indicated by the <b>promotion_id</b> path parameter. <br><br>Call <a href="/api-docs/sell/marketing/resources/promotion/methods/getPromotions">getPromotions</a> to retrieve the IDs of a seller\'s promotions.',
      operationId: 'getItemPriceMarkdownPromotion',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ItemPriceMarkdownSchema)) },
          },
          description: 'Success',
        },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '38203': {
                category: 'REQUEST',
                description: 'Resource not found. Check the ID and try the call again.',
                domain: 'API_MARKETING',
              },
              '38204': {
                category: 'REQUEST',
                description:
                  'The seller is not eligible for promotions because they do not have an eBay Store or they have not accepted the terms and conditions for creating a promotion on this Marketplace, see the documentation for this call.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '38201': {
                category: 'APPLICATION',
                description:
                  'Internal server error encountered. If this problem persists, contact the eBay Developers Program for support.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['item_price_markdown'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ promotion_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/item_price_markdown/:promotion_id',
    describeRoute({
      description:
        "This method updates the specified item price markdown promotion with the new configuration that you supply in the payload of the request. Specify the promotion you want to update using the <b>promotion_id</b> path parameter. Call <a href=\"/api-docs/sell/marketing/resources/promotion/methods/getPromotions\">getPromotions</a> to retrieve the IDs of a seller's promotions.  <br><br>When updating a promotion, supply all the fields that you used to configure the original promotion (and not just the fields you are updating). eBay replaces the specified promotion with the values you supply in the update request and if you don't pass a field that currently has a value, the update request fails.  <br><br>The parameters you are allowed to update with this request depend on the status of the promotion you're updating:  <ul><li>DRAFT or SCHEDULED promotions: You can update any of the parameters in these promotions that have not yet started to run, including the <b>discountRules</b>.</li> <li>RUNNING promotions: You can change the <b>endDate</b> and the item's inventory but you cannot change the promotional discount or the promotion's start date.</li> <li>ENDED promotions: Nothing can be changed.</li></ul>",
      operationId: 'updateItemPriceMarkdownPromotion',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
          description: 'Success',
          'x-response-codes': {
            errors: {
              '38226': {
                category: 'REQUEST',
                description: "The listing ID must be numeric if you're using listingIds.",
                domain: 'API_MARKETING',
              },
              '38227': {
                category: 'REQUEST',
                description: 'The listing ID is invalid.',
                domain: 'API_MARKETING',
              },
              '38263': {
                category: 'REQUEST',
                description:
                  'The SKU or custom label used in inventoryReferenceId exceeds the maximum length, which is {skuLength}.',
                domain: 'API_MARKETING',
              },
              '38272': {
                category: 'BUSINESS',
                description:
                  "This listing is not eligible for a promotion because it's an auction-style listing.",
                domain: 'API_MARKETING',
              },
              '38273': {
                category: 'BUSINESS',
                description:
                  "This listing is not eligible for a promotion because it's a minimum advertised price (MAP) listing.",
                domain: 'API_MARKETING',
              },
              '38274': {
                category: 'BUSINESS',
                description:
                  "You haven't included electronic payment method as a payment method. In order to make this listing eligible, update it to include electronic payment method.",
                domain: 'API_MARKETING',
              },
              '38275': {
                category: 'BUSINESS',
                description:
                  'This SKU used in inventoryReferenceId matches an item that is part of a listing with variations. This SKU is only eligible if we add all of the listing variations. To add this listing, use the parent, or main, SKU (custom label).',
                domain: 'API_MARKETING',
              },
              '345064': {
                category: 'REQUEST',
                description:
                  'You have moved inventory between discountBenefit containers or have the same inventory in multiple discountBenefit containers. For help, see the documentation for this call.',
                domain: 'API_MARKETING',
              },
              '345112': {
                category: 'REQUEST',
                description:
                  'Invalid Store category. Please refer to API documentation to source allowed values.',
                domain: 'API_MARKETING',
              },
              '345113': {
                category: 'REQUEST',
                description:
                  'Invalid marketplace category ID. Please refer to API documentation for the supported values.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '204': { description: 'Success' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '38203': {
                category: 'REQUEST',
                description: 'Resource not found. Check the ID and try the call again.',
                domain: 'API_MARKETING',
              },
              '38204': {
                category: 'REQUEST',
                description:
                  'The seller is not eligible for promotions because they do not have an eBay Store or they have not accepted the terms and conditions for creating a promotion on this Marketplace, see the documentation for this call.',
                domain: 'API_MARKETING',
              },
              '38218': {
                category: 'REQUEST',
                description: 'A valid entry is required for {fieldName}.',
                domain: 'API_MARKETING',
              },
              '38219': {
                category: 'REQUEST',
                description: 'The start date and time must be earlier than the end date and time.',
                domain: 'API_MARKETING',
              },
              '38220': {
                category: 'REQUEST',
                description: 'The end date and time must be later than the current date and time.',
                domain: 'API_MARKETING',
              },
              '38225': {
                category: 'REQUEST',
                description: 'You cannot update a promotion that has ended.',
                domain: 'API_MARKETING',
              },
              '38228': {
                category: 'REQUEST',
                description:
                  "The amount value of '{fieldName}' contains decimals, only integers are supported.",
                domain: 'API_MARKETING',
              },
              '38229': {
                category: 'REQUEST',
                description:
                  'The start date and time should be later than the current date and time.',
                domain: 'API_MARKETING',
              },
              '38232': {
                category: 'REQUEST',
                description: 'You cannot update the promotion discount for an active promotion.',
                domain: 'API_MARKETING',
              },
              '38234': {
                category: 'REQUEST',
                description: "HTML is not allowed in the '{fieldName}' field.",
                domain: 'API_MARKETING',
              },
              '38235': {
                category: 'REQUEST',
                description:
                  "Invalid input for the '{fieldName}' field. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '38238': {
                category: 'REQUEST',
                description:
                  "The 'discountBenefit' data is missing, which is required by this call. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '38240': {
                category: 'REQUEST',
                description:
                  "Invalid input for the 'promotionStatus' field. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '38242': {
                category: 'REQUEST',
                description:
                  "The request can have only one of these fields: 'inventoryCriterion.inventoryItems' or 'inventoryCriterion.listingIds'.",
                domain: 'API_MARKETING',
              },
              '38255': {
                category: 'REQUEST',
                description:
                  'The promotion description exceeds the maximum length, which is {promoDescriptionLength}.',
                domain: 'API_MARKETING',
              },
              '38256': {
                category: 'REQUEST',
                description:
                  'The promotion name exceeds the maximum length, which is {promoNameLength}.',
                domain: 'API_MARKETING',
              },
              '38260': {
                category: 'REQUEST',
                description:
                  'To update the start date of a promotion, the promotion must be in draft or scheduled state.',
                domain: 'API_MARKETING',
              },
              '38261': {
                category: 'REQUEST',
                description:
                  'Promotions are currently limited to a maximum of {maxListingInclLimit} parent items, when entering item IDs or choosing from live inventory.',
                domain: 'API_MARKETING',
              },
              '38262': {
                category: 'REQUEST',
                description:
                  'You can only include up to {maxSkuInclLimit} SKUs or custom labels in inventoryItems.',
                domain: 'API_MARKETING',
              },
              '38269': {
                category: 'REQUEST',
                description: "The promotion ID does not match any of the seller's promotions.",
                domain: 'API_MARKETING',
              },
              '38270': {
                category: 'REQUEST',
                description:
                  'The currency type does not match what is used for the Marketplace ID submitted.',
                domain: 'API_MARKETING',
              },
              '345056': {
                category: 'REQUEST',
                description:
                  "The request can have only one of these field types: 'inventoryItems' or 'listingIds'.",
                domain: 'API_MARKETING',
              },
              '345057': {
                category: 'REQUEST',
                description:
                  "The request can have only one of these fields: 'percentageOffItem', or 'amountOffItem' in 'discountBenefit'. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345058': {
                category: 'REQUEST',
                description:
                  'When using multiple selectedInventoryDiscounts containers, each must have a unique percentageoffitems value. For help, see the documentation for this call.',
                domain: 'API_MARKETING',
              },
              '345059': {
                category: 'REQUEST',
                description:
                  'If using percentageoffitems you can have between 1 and 10 selectedInventoryDiscounts containers. For help, see the documentation for this call.',
                domain: 'API_MARKETING',
              },
              '345060': {
                category: 'REQUEST',
                description:
                  'If using amountoffitems you can only have selectedInventoryDiscounts container. For help, see the documentation for this call.',
                domain: 'API_MARKETING',
              },
              '345061': {
                category: 'REQUEST',
                description: 'The discount ID value is a read only value.',
                domain: 'API_MARKETING',
              },
              '345063': {
                category: 'REQUEST',
                description: 'Priority is not supported for the item_price_markdown calls.',
                domain: 'API_MARKETING',
              },
              '345065': {
                category: 'REQUEST',
                description:
                  'You cannot change the status of aa SCHEDULED promotion to DRAFT. For help, see the documentation for this call.',
                domain: 'API_MARKETING',
              },
              '345070': {
                category: 'REQUEST',
                description:
                  'The giving discount ID does not exist in the promotion. For help, see the documentation for this call.',
                domain: 'API_MARKETING',
              },
              '345071': {
                category: 'REQUEST',
                description:
                  'The giving discount type is not consistent with existing active promotion. For help, see the documentation for this call.',
                domain: 'API_MARKETING',
              },
              '345072': {
                category: 'REQUEST',
                description:
                  'The giving inventory criterion type is not consistent with existing active promotion. For help, see the documentation for this call.',
                domain: 'API_MARKETING',
              },
              '345110': {
                category: 'REQUEST',
                description:
                  'You can specify only one of Inventory Items, Listing IDs or Rules in the Inventory Criterion.',
                domain: 'API_MARKETING',
              },
              '345111': {
                category: 'REQUEST',
                description:
                  'You cannot specify Rules when using the Inventory by Value Criterion.',
                domain: 'API_MARKETING',
              },
              '345114': {
                category: 'REQUEST',
                description:
                  'A Category scope is required for the Rule. Please refer to API documentation for allowed values.',
                domain: 'API_MARKETING',
              },
              '345115': {
                category: 'REQUEST',
                description:
                  'At least one Category is required. Please provide a valid input for this field and try again.',
                domain: 'API_MARKETING',
              },
              '345116': {
                category: 'REQUEST',
                description:
                  'You can specify only Marketplace categories or Store categories when creating Rules.',
                domain: 'API_MARKETING',
              },
              '345120': {
                category: 'REQUEST',
                description:
                  'Invalid Item condition. Please refer to API documentation for allowed values.',
                domain: 'API_MARKETING',
              },
              '345121': {
                category: 'REQUEST',
                description:
                  'You cannot specify Rules or inventory items when using the Inventory by ALL Criterion.',
                domain: 'API_MARKETING',
              },
              '345122': {
                category: 'REQUEST',
                description: 'category ids cannot be specified with the inventory of type any.',
                domain: 'API_MARKETING',
              },
              '345123': {
                category: 'REQUEST',
                description: 'brands cannot be specified with inventory of type any or Store.',
                domain: 'API_MARKETING',
              },
              '345125': {
                category: 'REQUEST',
                description:
                  'You cannot specify a child Marketplace Category ID when the parent Marketplace Category ID is already specified. Please refer to the API documentation to source allowed values.',
                domain: 'API_MARKETING',
              },
              '345126': {
                category: 'REQUEST',
                description:
                  'You cannot specify a child Store Category ID when the parent Store Category ID is already specified. Please refer to the API documentation to source allowed values.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '409': {
          description: 'Conflict',
          'x-response-codes': {
            errors: {
              '38248': {
                category: 'BUSINESS',
                description:
                  "The 'percentOffItem' value is invalid. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '38250': {
                category: 'BUSINESS',
                description:
                  "The 'amountOffItem' value is invalid. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '38201': {
                category: 'APPLICATION',
                description:
                  'Internal server error encountered. If this problem persists, please contact support.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['item_price_markdown'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ promotion_id: Type.String() }))),
    validator('json', toStandardSchemaV1(ItemPriceMarkdownSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/item_price_markdown/:promotion_id',
    describeRoute({
      description:
        'This method deletes the item price markdown promotion specified by the <b>promotion_id</b> path parameter. Call <a href="/api-docs/sell/marketing/resources/promotion/methods/getPromotions">getPromotions</a> to retrieve the IDs of a seller\'s promotions.  <br><br>You can delete any promotion with the exception of those that are currently active (RUNNING). To end a running promotion, call <a href="/api-docs/sell/marketing/resources/item_price_markdown/methods/updateItemPriceMarkdownPromotion">updateItemPriceMarkdownPromotion</a> and adjust the <b>endDate</b> field as appropriate.',
      operationId: 'deleteItemPriceMarkdownPromotion',
      responses: {
        '204': { description: 'No Content' },
        '400': {
          description: 'Bad Request',
          'x-response-codes': {
            errors: {
              '38203': {
                category: 'REQUEST',
                description: 'Resource not found. Check the ID and try the call again.',
                domain: 'API_MARKETING',
              },
              '38204': {
                category: 'REQUEST',
                description:
                  'The seller is not eligible for promotions because they do not have an eBay Store or they have not accepted the terms and conditions for creating a promotion on this Marketplace, see the documentation for this call.',
                domain: 'API_MARKETING',
              },
              '345067': {
                category: 'REQUEST',
                description: 'A promotion can only be deleted if it is ended.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '404': { description: 'Not Found' },
        '500': {
          description: 'Internal Server Error',
          'x-response-codes': {
            errors: {
              '38201': {
                category: 'APPLICATION',
                description:
                  'Internal server error encountered. If this problem persists, please contact support.',
                domain: 'API_MARKETING',
              },
            },
          },
        },
      },
      security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.marketing'] }],
      tags: ['item_price_markdown'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ promotion_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
