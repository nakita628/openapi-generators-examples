import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { BaseResponseSchema, ItemPromotionSchema, ItemPromotionResponseSchema } from '../components'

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

export const itemPromotionHandler = new Hono()
  .post(
    '/item_promotion',
    describeRoute({
      description:
        'This method creates an <b>item promotion</b>, where the buyer receives a discount when they meet the buying criteria that\'s set for the promotion. Known here as "threshold promotions", these promotions trigger when a threshold is met.  <p>eBay highlights promoted items by placing teasers for the promoted items throughout the online buyer flows.</p>  <p><i>Discounts</i> are specified as either a monetary amount or a percentage off the standard sales price of a listing, letting you offer deals such as "Buy 1 Get 1" and "Buy $50, get 20% off".</p> <p><i>Volume pricing</i> promotions increase the value of the discount as the buyer increases the quantity they purchase.</p> <p><i>Coded Coupons</i> provide unique codes that a buyer can use during checkout to receive a discount. The seller can specify the number of times a buyer can use the coupon and the maximum amount across all purchases that can be discounted using the coupon. The coupon code can also be made public (appearing on the seller\'s Offer page, search pages, the item listing, and the checkout page) or private (only on the seller\'s Offer page, but the seller can include the code in email and social media).</p> <p class="tablenote"><b>Note</b>: Coded Coupons are currently available in the US, UK, DE, FR, IT, ES, and AU marketplaces.</p><p>There are two ways to add items to a threshold promotion:</p>  <ul><li><b>Key-based promotions</b> select items using either the listing IDs or inventory reference IDs of the items you want to promote. Note that if you use inventory reference IDs, you must specify both the <b>inventoryReferenceId</b> and the associated <b>inventoryReferenceType</b> of the item(s) you want to include the promotion.</li> <li><b>Rule-based promotions</b> select items using a list of eBay category IDs or seller Store category IDs. Rules can further constrain items in a promotion by minimum and maximum prices, brands, and item conditions.</li></ul>  <p>You must create a new promotion in either a <code>DRAFT</code> or <code>SCHEDULED</code> state. Use the DRAFT state when you are initially creating a promotion and you want to be sure it\'s correctly configured before scheduling it to run. When you create a promotion, the promotion ID is returned in the <b>Location</b> response header. Use this ID to reference the promotion in subsequent requests.</p>  <p class="tablenote"><b>Tip:</b> Refer to the <a href="/api-docs/sell/static/marketing/promotions-manager.html">Selling Integration Guide</a> for details and examples showing how to create and manage threshold promotions using the Promotions Manager.</p>  <p>For information on the eBay marketplaces that support item promotions, see <a href="/api-docs/sell/marketing/static/overview.html#PM-requirements">Promotions Manager requirements and restrictions</a>.</p>',
      operationId: 'createItemPromotion',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseResponseSchema)) },
          },
          description: 'Created',
          headers: {
            Location: {
              schema: { description: 'URL location of new item promotion.', type: 'string' },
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
                  'This SKU used in inventoryReferenceId matches an item that is part of a listing with variations. This SKU is only eligible if you add all of the listing variations. To add this listing, use the parent, or main, SKU (custom label).',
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
              '345137': {
                category: 'REQUEST',
                description:
                  "'priority' can not be set for this promotion type. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345138': {
                category: 'REQUEST',
                description:
                  "'description' can not be set for this promotion type. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345139': {
                category: 'REQUEST',
                description:
                  "'applyDiscountToSingleItemOnly' can not be set for this promotion type. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345140': {
                category: 'REQUEST',
                description:
                  "'promotionImageUrl' can not be set for this promotion type. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345142': {
                category: 'REQUEST',
                description:
                  "'applyDiscountToSingleItemOnly' is currently not supported for this Marketplace ID. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345143': {
                category: 'REQUEST',
                description:
                  "'couponType' can not be set for this promotion type. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345144': {
                category: 'REQUEST',
                description:
                  "'maxCouponRedemptionPerUser' can not be set for this promotion type. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345145': {
                category: 'REQUEST',
                description:
                  "'maxDiscountAmount' can not be set for this promotion type. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345146': {
                category: 'REQUEST',
                description:
                  "'budget' can not be set for this promotion type. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345147': {
                category: 'REQUEST',
                description:
                  "'couponCode' can not be set for this promotion type. For help, see the documentation for this call.",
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
              '38205': {
                category: 'REQUEST',
                description:
                  'The Marketplace ID is not recognized or is not eligible for promotions.',
                domain: 'API_MARKETING',
              },
              '38207': {
                category: 'REQUEST',
                description:
                  'The promotion priority is invalid. Please check and try the call again.',
                domain: 'API_MARKETING',
              },
              '38218': {
                category: 'REQUEST',
                description: 'A valid entry is required for {fieldName}.',
                domain: 'API_MARKETING',
              },
              '38219': {
                category: 'REQUEST',
                description:
                  'Zonks! The start date and time must be earlier than the end date and time.',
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
              '38236': {
                category: 'REQUEST',
                description:
                  "The 'discountSpecification' data is missing, which is required by this call. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '38237': {
                category: 'REQUEST',
                description:
                  "The request can have only one of these fields: 'minQuantity', 'forEachQuantity', 'minAmount', or 'forEachAmount' in 'discountSpecification'. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '38238': {
                category: 'REQUEST',
                description:
                  "The 'discountBenefit' data is missing, which is required by this call. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '38239': {
                category: 'REQUEST',
                description:
                  "The request can have only one of these fields: 'percentageOffOrder', 'amountOffOrder', 'percentageOffItem', or 'amountOffItem' in 'discountBenefit'. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '38240': {
                category: 'REQUEST',
                description:
                  "Invalid input for the 'promotionStatus' field. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '38241': {
                category: 'REQUEST',
                description:
                  'This discount rule combination is currently not supported. For help, see the documentation for this call.',
                domain: 'API_MARKETING',
              },
              '38242': {
                category: 'REQUEST',
                description:
                  "The request can have only one of these fields: 'inventoryCriterion.inventoryItems' or 'inventoryCriterion.listingIds'.",
                domain: 'API_MARKETING',
              },
              '38253': {
                category: 'REQUEST',
                description:
                  "The data combination of 'DiscountSpecification' and 'DiscountBenefit' is not valid for this promotion type. For help, see the documentation for this call.",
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
              '38257': {
                category: 'REQUEST',
                description:
                  'This promotion type supports only one discount rule for the item promotion.',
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
              '38265': {
                category: 'REQUEST',
                description:
                  "Number of discount items is greater than the quantity specified in 'DiscountSpecification'.",
                domain: 'API_MARKETING',
              },
              '38267': {
                category: 'REQUEST',
                description:
                  "The 'DiscountBenefit.amountOffOrder' field cannot be used with the 'DiscountSpecification.numberOfDiscountedItems' field. This parameter is reserved for Buy x, Get x discounts. For help, see the documentation for this call.",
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
              '345118': {
                category: 'REQUEST',
                description:
                  'You can specify only one of Inventory Items or Listing IDs in the Exclusion Criterion.',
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
              '345124': {
                category: 'REQUEST',
                description:
                  'Exclusions are currently limited to a maximum of 100 parent items, when entering Inventory Items or Listing IDs, or choosing from live inventory.',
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
              '345127': {
                category: 'REQUEST',
                description: 'Category aspects are not supported in this version.',
                domain: 'API_MARKETING',
              },
              '345128': {
                category: 'REQUEST',
                description:
                  'The minimum discount rules required for volume discount promotions are {numOfDiscountRules}',
                domain: 'API_MARKETING',
              },
              '345129': {
                category: 'REQUEST',
                description:
                  "The 'discountRules.ruleOrder' is missing or invalid for one of the discount rules for volume discount promotions. see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345130': {
                category: 'REQUEST',
                description:
                  'You can include up to a maximum of {numOfDiscountRules} discount rules in a volume discount promotion.',
                domain: 'API_MARKETING',
              },
              '345131': {
                category: 'REQUEST',
                description:
                  "Each 'minQuantity' value should be one greater than the 'minQuantity' value of the previous discount rule.",
                domain: 'API_MARKETING',
              },
              '345132': {
                category: 'REQUEST',
                description:
                  'The discount value is invalid for one of the discount rules for volume discount promotions. see the documentation for this call.',
                domain: 'API_MARKETING',
              },
              '345133': {
                category: 'REQUEST',
                description:
                  "Each 'percentageOffOrder' or 'amountOffOrder' value should be greater than the 'percentageOffOrder' or 'amountOffOrder' value of the previous discount rule for volume discount promotions.",
                domain: 'API_MARKETING',
              },
              '345134': {
                category: 'REQUEST',
                description:
                  'This promotionType is currently not supported. For help, see the documentation for this call.',
                domain: 'API_MARKETING',
              },
              '345136': {
                category: 'REQUEST',
                description:
                  "The 'discountBenefit' specified is not supported for this promotion Type. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345137': {
                category: 'REQUEST',
                description:
                  "The 'couponCode' data is missing for coded coupon promotions. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345138': {
                category: 'REQUEST',
                description:
                  "The 'couponCode' value is invalid. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345139': {
                category: 'REQUEST',
                description:
                  "The 'couponType' data is missing for coded coupon promotions. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345140': {
                category: 'REQUEST',
                description:
                  "The 'couponType' value is invalid. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345141': {
                category: 'REQUEST',
                description:
                  "The 'maxDiscountAmount' data is missing for coded coupon promotions. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345142': {
                category: 'REQUEST',
                description:
                  "The 'maxDiscountAmount' value is invalid. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345143': {
                category: 'REQUEST',
                description:
                  "The 'maxCouponRedemptionPerUser' value is invalid. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345144': {
                category: 'REQUEST',
                description:
                  "The 'budget' value is invalid. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345145': {
                category: 'REQUEST',
                description:
                  "A coupon with this 'couponCode' already exists. Please try a different 'couponCode'.",
                domain: 'API_MARKETING',
              },
              '345146': {
                category: 'REQUEST',
                description:
                  "The 'currency' for 'maxDiscountAmount' and 'budget' has to be same. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345147': {
                category: 'REQUEST',
                description:
                  "'promotionType' CODED_COUPON is currently not supported for this Marketplace ID. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345148': {
                category: 'REQUEST',
                description:
                  "The 'discountBenefit' value cannot exceed the 'maxDiscountAmount' value.",
                domain: 'API_MARKETING',
              },
            },
          },
        },
        '409': {
          description: 'Business Error',
          'x-response-codes': {
            errors: {
              '38243': {
                category: 'BUSINESS',
                description: "The 'minQuantity' value is invalid. This value must be an integer.",
                domain: 'API_MARKETING',
              },
              '38244': {
                category: 'BUSINESS',
                description:
                  "The 'forEachQuantity' value is invalid. This value must be an integer.",
                domain: 'API_MARKETING',
              },
              '38245': {
                category: 'BUSINESS',
                description:
                  "The 'minAmount' value is invalid. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '38246': {
                category: 'BUSINESS',
                description:
                  "The 'forEachAmount' value is invalid. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '38247': {
                category: 'BUSINESS',
                description:
                  "The 'numberOfDiscountedItems' value is invalid. This value must be an integer.",
                domain: 'API_MARKETING',
              },
              '38248': {
                category: 'BUSINESS',
                description:
                  "The 'percentOffItem' value is invalid. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '38249': {
                category: 'BUSINESS',
                description:
                  "The 'percentOffOrder' value is invalid. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '38250': {
                category: 'BUSINESS',
                description:
                  "The 'amountOffItem' value is invalid. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '38251': {
                category: 'BUSINESS',
                description:
                  "The 'amountOffOrder' value is invalid. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '38266': {
                category: 'BUSINESS',
                description:
                  "The 'discountBenefit' value cannot exceed {maxDiscPercent}% of the 'discountSpecification.maxAmount' value.",
                domain: 'API_MARKETING',
              },
              '38268': {
                category: 'BUSINESS',
                description:
                  "The 'discountBenefit' value cannot exceed {maxDiscPercent}% of the 'discountSpecification'.",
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
      tags: ['item_promotion'],
    }),
    validator('json', toStandardSchemaV1(ItemPromotionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/item_promotion/:promotion_id',
    describeRoute({
      description:
        'This method returns the complete details of the threshold promotion specified by the <b>promotion_id</b> path parameter. Call <a href="/api-docs/sell/marketing/resources/promotion/methods/getPromotions">getPromotions</a> to retrieve the IDs of a seller\'s promotions.',
      operationId: 'getItemPromotion',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ItemPromotionResponseSchema)),
            },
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
              '345076': {
                category: 'REQUEST',
                description:
                  'You cannot get the details of a promotion that was not created through the API.',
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
      security: [
        {
          api_auth: [
            'https://api.ebay.com/oauth/api_scope/sell.marketing.readonly',
            'https://api.ebay.com/oauth/api_scope/sell.marketing',
          ],
        },
      ],
      tags: ['item_promotion'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ promotion_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/item_promotion/:promotion_id',
    describeRoute({
      description:
        "This method updates the specified threshold promotion with the new configuration that you supply in the request. Indicate the promotion you want to update using the <b>promotion_id</b> path parameter.  <p>Call <a href=\"/api-docs/sell/marketing/resources/promotion/methods/getPromotions\">getPromotions</a> to retrieve the IDs of a seller's promotions.</p>  <p>When updating a promotion, supply all the fields that you used to configure the original promotion (and not just the fields you are updating). eBay replaces the specified promotion with the values you supply in the update request and if you don't pass a field that currently has a value, the update request will fail.</p>  <p>The parameters you are allowed to update with this request depend on the status of the promotion you're updating:  <ul><li>DRAFT or SCHEDULED promotions: You can update any of the parameters in these promotions that have not yet started to run, including the <b>discountRules</b>.</li> <li>RUNNING or PAUSED promotions: You can change the <b>endDate</b> and the item's inventory but you cannot change the promotional discount or the promotion's start date.</li> <li>ENDED promotions: Nothing can be changed.</li></ul> <p class=\"tablenote\"><b>Tip:</b> When updating a <code>RUNNING</code> or <code>PAUSED</code> promotion, set the <b>status</b> field to <code>SCHEDULED</code> for the update request. When the promotion is updated, the previous status (either <code>RUNNING</code> or <code>PAUSED</code>) is retained.</p>",
      operationId: 'updateItemPromotion',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BaseResponseSchema)) },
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
                  "You haven't included electronic payment method  as a payment method. In order to make this listing eligible, update it to include electronic payment method .",
                domain: 'API_MARKETING',
              },
              '38275': {
                category: 'BUSINESS',
                description:
                  'This SKU used in inventoryReferenceId matches an item that is part of a listing with variations. This SKU is only eligible if you add all of the listing variations. To add this listing, use the parent, or main, SKU (custom label).',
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
              '345137': {
                category: 'REQUEST',
                description:
                  "'priority' can not be set for this promotion type. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345138': {
                category: 'REQUEST',
                description:
                  "'description' can not be set for this promotion type. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345139': {
                category: 'REQUEST',
                description:
                  "'applyDiscountToSingleItemOnly' can not be set for this promotion type. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345140': {
                category: 'REQUEST',
                description:
                  "'promotionImageUrl' can not be set for this promotion type. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345142': {
                category: 'REQUEST',
                description:
                  "'applyDiscountToSingleItemOnly' is currently not supported for this Marketplace ID. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345143': {
                category: 'REQUEST',
                description:
                  "'couponType' can not be set for this promotion type. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345144': {
                category: 'REQUEST',
                description:
                  "'maxCouponRedemptionPerUser' can not be set for this promotion type. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345145': {
                category: 'REQUEST',
                description:
                  "'maxDiscountAmount' can not be set for this promotion type. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345146': {
                category: 'REQUEST',
                description:
                  "'budget' can not be set for this promotion type. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345147': {
                category: 'REQUEST',
                description:
                  "'couponCode' can not be set for this promotion type. For help, see the documentation for this call.",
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
              '38207': {
                category: 'REQUEST',
                description:
                  'The promotion priority is invalid. Please check and try the call again.',
                domain: 'API_MARKETING',
              },
              '38210': {
                category: 'REQUEST',
                description:
                  'You cannot change the priority of a promotion that is ended or deleted.',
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
              '38236': {
                category: 'REQUEST',
                description:
                  "The 'discountSpecification' data is missing, which is required by this call. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '38237': {
                category: 'REQUEST',
                description:
                  "The request can have only one of these fields: 'minQuantity', 'forEachQuantity', 'minAmount', or 'forEachAmount' in 'discountSpecification'. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '38238': {
                category: 'REQUEST',
                description:
                  "The 'discountBenefit' data is missing, which is required by this call. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '38239': {
                category: 'REQUEST',
                description:
                  "The request can have only one of these fields: 'percentageOffOrder', 'amountOffOrder', 'percentageOffItem', or 'amountOffItem' in 'discountBenefit'. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '38240': {
                category: 'REQUEST',
                description:
                  "Invalid input for the 'promotionStatus' field. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '38241': {
                category: 'REQUEST',
                description:
                  'This discount rule combination is currently not supported. For help, see the documentation for this call.',
                domain: 'API_MARKETING',
              },
              '38242': {
                category: 'REQUEST',
                description:
                  "The request can have only one of these fields: 'inventoryCriterion.inventoryItems' or 'inventoryCriterion.listingIds'.",
                domain: 'API_MARKETING',
              },
              '38253': {
                category: 'REQUEST',
                description:
                  "The data combination of 'DiscountSpecification' and 'DiscountBenefit' is not valid for this promotion type. For help, see the documentation for this call.",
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
              '38257': {
                category: 'REQUEST',
                description:
                  'This promotion type supports only one discount rule for the item promotion.',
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
              '38265': {
                category: 'REQUEST',
                description:
                  "Number of discount items is greater than the quantity specified in 'DiscountSpecification'.",
                domain: 'API_MARKETING',
              },
              '38267': {
                category: 'REQUEST',
                description:
                  "The 'DiscountBenefit.amountOffOrder' field cannot be used with the 'DiscountSpecification.numberOfDiscountedItems' field. This parameter is reserved for Buy x, Get x discounts. For help, see the documentation for this call.",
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
              '38271': {
                category: 'REQUEST',
                description: 'Only new or scheduled promotions can be saved as a draft.',
                domain: 'API_MARKETING',
              },
              '345077': {
                category: 'REQUEST',
                description: 'You cannot update a promotion that was not created through the API.',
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
              '345118': {
                category: 'REQUEST',
                description:
                  'You can specify only one of Inventory Items or Listing IDs in the Exclusion Criterion.',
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
              '345124': {
                category: 'REQUEST',
                description:
                  'Exclusions are currently limited to a maximum of 100 parent items, when entering Inventory Items or Listing IDs, or choosing from live inventory.',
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
              '345127': {
                category: 'REQUEST',
                description: 'Category aspects are not supported in this version.',
                domain: 'API_MARKETING',
              },
              '345128': {
                category: 'REQUEST',
                description:
                  'The minimum discount rules required for volume discount promotions are {numOfDiscountRules}',
                domain: 'API_MARKETING',
              },
              '345129': {
                category: 'REQUEST',
                description:
                  "The 'discountRules.ruleOrder' is missing or invalid for one of the discount rules for volume discount promotions. see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345130': {
                category: 'REQUEST',
                description:
                  'You can include up to a maximum of {numOfDiscountRules} discount rules in a volume discount promotion.',
                domain: 'API_MARKETING',
              },
              '345131': {
                category: 'REQUEST',
                description:
                  "Each 'minQuantity' value should be one greater than the 'minQuantity' value of the previous discount rule.",
                domain: 'API_MARKETING',
              },
              '345132': {
                category: 'REQUEST',
                description:
                  'The discount value is invalid for one of the discount rules for volume discount promotions. see the documentation for this call.',
                domain: 'API_MARKETING',
              },
              '345133': {
                category: 'REQUEST',
                description:
                  "Each 'percentageOffOrder' or 'amountOffOrder' value should be greater than the 'percentageOffOrder' or 'amountOffOrder' value of the previous discount rule for volume discount promotions.",
                domain: 'API_MARKETING',
              },
              '345134': {
                category: 'REQUEST',
                description:
                  'This promotionType is currently not supported. For help, see the documentation for this call.',
                domain: 'API_MARKETING',
              },
              '345135': {
                category: 'REQUEST',
                description: 'You cannot update the promotion type for a promotion.',
                domain: 'API_MARKETING',
              },
              '345136': {
                category: 'REQUEST',
                description:
                  "The 'discountBenefit' specified is not supported for this promotion Type. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345137': {
                category: 'REQUEST',
                description:
                  "The 'couponCode' value is invalid. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345138': {
                category: 'REQUEST',
                description:
                  "You cannot update the 'couponCode' for an active or paused promotion.",
                domain: 'API_MARKETING',
              },
              '345139': {
                category: 'REQUEST',
                description:
                  "The 'couponType' data is invalid. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345140': {
                category: 'REQUEST',
                description:
                  "You cannot update the 'couponType' for an active or paused promotion.",
                domain: 'API_MARKETING',
              },
              '345141': {
                category: 'REQUEST',
                description:
                  "The 'maxCouponRedemptionPerUser' value is invalid. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345142': {
                category: 'REQUEST',
                description:
                  "You cannot update the 'maxCouponRedemptionPerUser' for an active or paused promotion.",
                domain: 'API_MARKETING',
              },
              '345143': {
                category: 'REQUEST',
                description:
                  "The 'maxDiscountAmount' value is invalid. For help, see the documentation for this call.\n",
                domain: 'API_MARKETING',
              },
              '345144': {
                category: 'REQUEST',
                description:
                  "You cannot update the 'maxDiscountAmount' for an active or paused promotion.",
                domain: 'API_MARKETING',
              },
              '345145': {
                category: 'REQUEST',
                description:
                  "You cannot apply a 'budget' to an active or paused promotion. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345146': {
                category: 'REQUEST',
                description:
                  "The 'budget' value is invalid. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345147': {
                category: 'REQUEST',
                description:
                  "The 'budget' value cannot be decreased. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345148': {
                category: 'REQUEST',
                description:
                  "A coupon with this 'couponCode' already exists. Please try a different 'couponCode'.",
                domain: 'API_MARKETING',
              },
              '345149': {
                category: 'REQUEST',
                description:
                  "The 'currency' for 'maxDiscountAmount' and 'budget' has to be same. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345150': {
                category: 'REQUEST',
                description:
                  "'promotionType' CODED_COUPON is currently not supported for this Marketplace ID. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '345151': {
                category: 'REQUEST',
                description:
                  "The 'discountBenefit' value cannot exceed the 'maxDiscountAmount' value.",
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
              '38243': {
                category: 'BUSINESS',
                description: "The 'minQuantity' value is invalid. This value must be an integer.",
                domain: 'API_MARKETING',
              },
              '38244': {
                category: 'BUSINESS',
                description:
                  "The 'forEachQuantity' value is invalid. This value must be an integer.",
                domain: 'API_MARKETING',
              },
              '38245': {
                category: 'BUSINESS',
                description:
                  "The 'minAmount' value is invalid. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '38246': {
                category: 'BUSINESS',
                description:
                  "The 'forEachAmount' value is invalid. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '38247': {
                category: 'BUSINESS',
                description:
                  "The 'numberOfDiscountedItems' value is invalid. This value must be an integer.",
                domain: 'API_MARKETING',
              },
              '38248': {
                category: 'BUSINESS',
                description:
                  "The 'percentOffItem' value is invalid. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '38249': {
                category: 'BUSINESS',
                description:
                  "The 'percentOffOrder' value is invalid. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '38250': {
                category: 'BUSINESS',
                description:
                  "The 'amountOffItem' value is invalid. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '38251': {
                category: 'BUSINESS',
                description:
                  "The 'amountOffOrder' value is invalid. For help, see the documentation for this call.",
                domain: 'API_MARKETING',
              },
              '38266': {
                category: 'BUSINESS',
                description:
                  "The 'discountBenefit' value cannot exceed {maxDiscPercent}% of the 'discountSpecification.maxAmount' value.",
                domain: 'API_MARKETING',
              },
              '38268': {
                category: 'BUSINESS',
                description:
                  "The 'discountBenefit' value cannot exceed {maxDiscPercent}% of the 'discountSpecification'.",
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
      tags: ['item_promotion'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ promotion_id: Type.String() }))),
    validator('json', toStandardSchemaV1(ItemPromotionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/item_promotion/:promotion_id',
    describeRoute({
      description:
        'This method deletes the threshold promotion specified by the <b>promotion_id</b> path parameter. Call <a href="/api-docs/sell/marketing/resources/promotion/methods/getPromotions">getPromotions</a> to retrieve the IDs of a seller\'s promotions.  <br><br>You can delete any promotion with the exception of those that are currently active (RUNNING). To end a running threshold promotion, call <a href="/api-docs/sell/marketing/resources/item_promotion/methods/updateItemPromotion">updateItemPromotion</a> and adjust the <b>endDate</b> field as appropriate.',
      operationId: 'deleteItemPromotion',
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
              '38216': {
                category: 'REQUEST',
                description: 'A promotion can only be deleted if it is paused or ended.',
                domain: 'API_MARKETING',
              },
              '345077': {
                category: 'REQUEST',
                description: 'You cannot update a promotion that was not created through the API.',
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
      tags: ['item_promotion'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ promotion_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
