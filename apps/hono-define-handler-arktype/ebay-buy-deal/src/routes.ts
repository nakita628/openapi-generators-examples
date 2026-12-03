import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AmountSchema = type({
  'currency?': type('string').describe(
    "The three-letter ISO 4217 code representing the currency of the amount in the value field. Default: The currency of the authenticated user's country. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/buy/deal/types/bas:CurrencyCodeEnum'>eBay API documentation</a>",
  ),
  'value?': type('string').describe(
    'The monetary value, in the currency specified by the currency field.',
  ),
}).describe('The currency and value of the item.')

export type Amount = typeof AmountSchema.infer

export const TermsSchema = type({
  'fullText?': type('string').describe('A full-text description of the terms.'),
  'summary?': type('string').describe('A summarized description of the terms.'),
}).describe('The terms for the event, provided in a full-text description and summary.')

export type Terms = typeof TermsSchema.infer

export const CouponSchema = type({
  'redemptionCode?': type('string').describe('The coupon code.'),
  'terms?': TermsSchema.describe('The terms of use associated with the coupon.'),
}).describe('The details for the coupon available for the item.')

export type Coupon = typeof CouponSchema.infer

export const ImageSchema = type({
  'height?': type('string').describe('The height of the image.'),
  'imageUrl?': type('string').describe('The relative path to the image location.'),
  'text?': type('string').describe('The text associated with the image.'),
  'width?': type('string').describe('The width of the image.'),
}).describe('The type that defines the details of an image, such as size and URL.')

export type Image = typeof ImageSchema.infer

export const MarketingPriceSchema = type({
  'discountAmount?': AmountSchema.describe('The monetary value of the seller discount.'),
  'discountPercentage?': type('string').describe(
    'The percentage of the seller discount based on the value returned in the originalPrice field.',
  ),
  'originalPrice?': AmountSchema.describe('The monetary value of the item prior to the discount.'),
  'priceTreatment?': type('string').describe(
    "The pricing treatment (discount) that was applied to the price of the item. Note: The pricing treatment affects how and where the discounted price can be displayed. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/buy/deal/types/api:PriceTreatmentEnum'>eBay API documentation</a>",
  ),
}).describe('A type that describes the seller discount.')

export type MarketingPrice = typeof MarketingPriceSchema.infer

export const ShippingOptionSchema = type({
  'shippingCost?': AmountSchema.describe(
    'The final shipping cost for all items after all discounts are applied. Note: The price does include the value-added tax (VAT) for applicable jurisdictions when requested from supported marketplaces. In this case, users must pass the X-EBAY-C-MARKETPLACE-ID request header specifying the supported marketplace (such as EBAY_GB) to see the VAT-inclusive pricing. For more information on VAT, refer to VAT Obligations in the EU.',
  ),
  'shippingCostType?': type('string').describe(
    'The class of the shipping cost. Valid Values: FIXED or CALCULATED Code so that your app gracefully handles any future changes to this list.',
  ),
}).describe('The details provided for the shipping provider, such as shipping cost and type.')

export type ShippingOption = typeof ShippingOptionSchema.infer

export const DealItemSchema = type({
  'additionalImages?': type(ImageSchema)
    .array()
    .describe('The additional images for the deal item.'),
  'categoryAncestorIds?': type('string[]').describe(
    'The IDs of the ancestors for the primary category.',
  ),
  'categoryId?': type('string').describe(
    'The ID of the leaf category for the deal item. A leaf category is the lowest level in a category and has no children.',
  ),
  'commissionable?': type('boolean').describe(
    'A boolean value specifying whether the listing has commission.',
  ),
  'dealAffiliateWebUrl?': type('string').describe(
    'The deal associated with the item with affiliate attribution.',
  ),
  'dealEndDate?': type('string').describe('The date after which the deal ends.'),
  'dealStartDate?': type('string').describe('The date on which the deal starts.'),
  'dealWebUrl?': type('string').describe('The web URL for the deal associated with the item.'),
  'energyEfficiencyClass?': type('string').describe(
    'A string value specifying the Energy Efficiency class.',
  ),
  'image?': ImageSchema.describe('The primary image for the deal item.'),
  'itemAffiliateWebUrl?': type('string').describe('The item web URL with affiliate attribution.'),
  'itemGroupId?': type('string').describe(
    'The unique identifier for the deal item group. This is the parent item ID for the seller-defined variations. Note: This field is returned for multiple-SKU items.',
  ),
  'itemGroupType?': type('string').describe(
    "An enumeration value that indicates the type of item group. An item group contains items that have various aspect differences, such as color, size, or storage capacity. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/buy/deal/types/api:ItemGroupTypeEnum'>eBay API documentation</a>",
  ),
  'itemId?': type('string').describe(
    'The unique identifier for the deal item. Note: This field is only returned for single-SKU items.',
  ),
  'itemWebUrl?': type('string').describe('The web URL for the deal item.'),
  'legacyItemId?': type('string').describe('The legacy item ID associated with the deal item.'),
  'marketingPrice?': MarketingPriceSchema.describe(
    'The original price for the deal item, and the discount amount and percentage.',
  ),
  'price?': AmountSchema.describe(
    'The price for the deal item. Note: The price does include the value-added tax (VAT) for applicable jurisdictions when requested from supported marketplaces. In this case, users must pass the X-EBAY-C-MARKETPLACE-ID request header specifying the supported marketplace (such as EBAY_GB) to see the VAT-inclusive pricing. For more information on VAT, refer to VAT Obligations in the EU.',
  ),
  'qualifiedPrograms?': type(
    type('string').describe(
      " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/buy/deal/types/api:ProgramEnum'>eBay API documentation</a>",
    ),
  )
    .array()
    .describe('A list of programs applicable to the item.'),
  'shippingOptions?': type(ShippingOptionSchema)
    .array()
    .describe('The cost required to ship the deal item.'),
  'title?': type('string').describe('The title of the deal item.'),
  'unitPrice?': AmountSchema.describe(
    'The price per unit for the deal item. Some European countries require listings for certain types of products to include the price per unit so that buyers can accurately compare prices. For example: &quot;unitPricingMeasure&quot;: &quot;100g&quot;, &quot;unitPrice&quot;: { &nbsp;&nbsp;&quot;value&quot;: &quot;7.99&quot;, &nbsp;&nbsp;&quot;currency&quot;: &quot;GBP&quot;',
  ),
  'unitPricingMeasure?': type('string').describe(
    'The designation used to specify the quantity of the deal item, such as size, weight, volume, and count. This helps buyers compare prices. For example, the following tells the buyer that the item is 7.99 per 100 grams. &quot;unitPricingMeasure&quot;: &quot;100g&quot;, &quot;unitPrice&quot;: { &nbsp;&nbsp;&quot;value&quot;: &quot;7.99&quot;, &nbsp;&nbsp;&quot;currency&quot;: &quot;GBP&quot;',
  ),
}).describe('The detailed data returned for the deal item.')

export type DealItem = typeof DealItemSchema.infer

export const DealItemSearchResponseSchema = type({
  'dealItems?': type(DealItemSchema)
    .array()
    .describe('A list of deal items that match the search criteria.'),
  'href?': type('string').describe('The relative path to the current set of results.'),
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items, from the current result set, returned on a single page. Default: 20',
  ),
  'next?': type('string').describe('The relative path to the next set of results.'),
  'offset?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of items that will be skipped in the result set. This is used with the limit field to control the pagination of the output. For example, if the offset is set to 0 and the limit is set to 10, the method will retrieve items 1 through 10 from the list of items returned. If the offset is set to 10 and the limit is set to 10, the method will retrieve items 11 through 20 from the list of items returned. Default: 0',
  ),
  'prev?': type('string').describe('The relative path to the previous set of results.'),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of matches for the search criteria.',
  ),
}).describe('The result set for the deal item search.')

export type DealItemSearchResponse = typeof DealItemSearchResponseSchema.infer

export const ErrorParameterSchema = type({
  'name?': type('string').describe('The object of the error.'),
  'value?': type('string').describe('The value of the object.'),
})

export type ErrorParameter = typeof ErrorParameterSchema.infer

export const ErrorSchema = type({
  'category?': type('string').describe('Identifies the type of erro.'),
  'domain?': type('string').describe(
    'Name for the primary system where the error occurred. This is relevant for application errors.',
  ),
  'errorId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'A unique number to identify the error.',
  ),
  'inputRefIds?': type('string[]').describe(
    'An array of request elements most closely associated to the error.',
  ),
  'longMessage?': type('string').describe('A more detailed explanation of the error.'),
  'message?': type('string').describe(
    "Information on how to correct the problem, in the end user's terms and language where applicable.",
  ),
  'outputRefIds?': type('string[]').describe(
    'An array of request elements most closely associated to the error.',
  ),
  'parameters?': type(ErrorParameterSchema)
    .array()
    .describe(
      'An array of name/value pairs that describe details the error condition. These are useful when multiple errors are returned.',
    ),
  'subdomain?': type('string').describe(
    'Further helps indicate which subsystem the error is coming from. System subcategories include: Initialization, Serialization, Security, Monitoring, Rate Limiting, etc.',
  ),
}).describe('This type defines the fields that can be returned in an error.')

export type Error = typeof ErrorSchema.infer

export const EventSchema = type({
  'applicableCoupons?': type(CouponSchema)
    .array()
    .describe('A list of coupons associated with the event.'),
  'description?': type('string').describe('The event description.'),
  'endDate?': type('string').describe('The end date for the event.'),
  'eventAffiliateWebUrl?': type('string').describe(
    'The URL of the View Event page for the event, which includes the affiliate tracking ID.',
  ),
  'eventId?': type('string').describe('The unique identifier for the event.'),
  'eventWebUrl?': type('string').describe('The web URL for the event.'),
  'images?': type(ImageSchema).array().describe('The images for the event.'),
  'startDate?': type('string').describe('The start date for the event.'),
  'terms?': TermsSchema.describe('The terms associated with the event.'),
  'title?': type('string').describe('The title of the event.'),
}).describe('The result set for the event search.')

export type Event = typeof EventSchema.infer

export const EventItemSchema = type({
  'additionalImages?': type(ImageSchema)
    .array()
    .describe('The additional images for the event item.'),
  'categoryAncestorIds?': type('string[]').describe(
    'The IDs of the ancestors for the primary category.',
  ),
  'categoryId?': type('string').describe(
    'The ID of the leaf category for the event item. A leaf category is the lowest level in a category and has no children.',
  ),
  'energyEfficiencyClass?': type('string').describe(
    'A string value specifying the Energy Efficiency class.',
  ),
  'eventId?': type('string').describe('The unique event identifier associated with the item.'),
  'image?': ImageSchema.describe('The image for the event item.'),
  'itemAffiliateWebUrl?': type('string').describe('The item web URL with affiliate attribution.'),
  'itemGroupId?': type('string').describe(
    'The unique identifier for the event item group. This is the parent item ID for the seller-defined variations. Note: This field is returned for multiple-SKU items.',
  ),
  'itemGroupType?': type('string').describe(
    "An enumeration value that indicates the type of item group. An item group contains items that have various aspect differences, such as color, size, or storage capacity. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/buy/deal/types/api:ItemGroupTypeEnum'>eBay API documentation</a>",
  ),
  'itemId?': type('string').describe(
    'The unique identifier for the event item. Note: This field is only returned for single-SKU items.',
  ),
  'itemWebUrl?': type('string').describe('The web URL for the event item.'),
  'legacyItemId?': type('string').describe('The legacy item ID associated with the event item.'),
  'marketingPrice?': MarketingPriceSchema.describe(
    'The original price for the event item, and the discount amount and percentage.',
  ),
  'price?': AmountSchema.describe('The applicable price for the event item.'),
  'qualifiedPrograms?': type(
    type('string').describe(
      " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/buy/deal/types/api:ProgramEnum'>eBay API documentation</a>",
    ),
  )
    .array()
    .describe('A list of programs applicable to the event item.'),
  'shippingOptions?': type(ShippingOptionSchema)
    .array()
    .describe('The cost required to ship the event item.'),
  'title?': type('string').describe('The title of the event item.'),
  'unitPrice?': AmountSchema.describe(
    'The price per unit for the event item. Some European countries require listings for certain types of products to include the price per unit so that buyers can accurately compare prices. For example: &quot;unitPricingMeasure&quot;: &quot;100g&quot;, &quot;unitPrice&quot;: { &nbsp;&nbsp;&quot;value&quot;: &quot;7.99&quot;, &nbsp;&nbsp;&quot;currency&quot;: &quot;GBP&quot;',
  ),
  'unitPricingMeasure?': type('string').describe(
    'The designation used to specify the quantity of the event item, such as size, weight, volume, and count. This helps buyers compare prices. For example, the following tells the buyer that the item is 7.99 per 100 grams. &quot;unitPricingMeasure&quot;: &quot;100g&quot;, &quot;unitPrice&quot;: { &nbsp;&nbsp;&quot;value&quot;: &quot;7.99&quot;, &nbsp;&nbsp;&quot;currency&quot;: &quot;GBP&quot;',
  ),
}).describe('The detailed data returned for the event item.')

export type EventItem = typeof EventItemSchema.infer

export const EventItemSearchResponseSchema = type({
  'eventItems?': type(EventItemSchema)
    .array()
    .describe('A list of event items that match the search criteria.'),
  'href?': type('string').describe('The relative path to the current set of results.'),
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items, from the current result set, returned on a single page. Default: 20',
  ),
  'next?': type('string').describe('The relative path to the next set of results.'),
  'offset?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of items that will be skipped in the result set. This is used with the limit field to control the pagination of the output. For example, if the offset is set to 0 and the limit is set to 10, the method will retrieve items 1 through 10 from the list of items returned. If the offset is set to 10 and the limit is set to 10, the method will retrieve items 11 through 20 from the list of items returned. Default: 0',
  ),
  'prev?': type('string').describe('The relative path to the previous set of results.'),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of matches for the specified search criteria.',
  ),
}).describe('The result set for the event item search.')

export type EventItemSearchResponse = typeof EventItemSearchResponseSchema.infer

export const EventSearchResponseSchema = type({
  'events?': type(EventSchema)
    .array()
    .describe('A list of results that match the search criteria.'),
  'href?': type('string').describe('The relative path to the current set of results.'),
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The maximum number of items, from the current result set, returned on a single page. Default: 20',
  ),
  'next?': type('string').describe('The relative path to the next set of results.'),
  'offset?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of items that will be skipped in the result set. This is used with the limit field to control the pagination of the output. For example, if the offset is set to 0 and the limit is set to 10, the method will retrieve items 1 through 10 from the list of items returned. If the offset is set to 10 and the limit is set to 10, the method will retrieve items 11 through 20 from the list of items returned. Default: 0',
  ),
  'prev?': type('string').describe('The relative path to the previous set of results.'),
  'total?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of matches for the specified search criteria.',
  ),
}).describe('The result set for the specified event search criteria.')

export type EventSearchResponse = typeof EventSearchResponseSchema.infer

export const ApiAuthSecurityScheme = {
  description:
    'The security definitions for this API. Please check individual operations for applicable scopes.',
  flows: {
    clientCredentials: {
      scopes: {
        'https://api.ebay.com/oauth/api_scope/buy.deal': 'View eBay sale events and deals.',
      },
      tokenUrl: 'https://api.ebay.com/identity/v1/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getDealItemHandler = defineHandler({
  query: {
    '~standard': type({
      'category_ids?': 'string',
      'commissionable?': 'string',
      'delivery_country?': 'string',
      'limit?': 'string',
      'offset?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-ebay-c-marketplace-id': 'string' })['~standard'] },
  response: { '~standard': DealItemSearchResponseSchema['~standard'] },
})

export const getEventHandler = defineHandler({
  query: { '~standard': type({ 'limit?': 'string', 'offset?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-ebay-c-marketplace-id': 'string' })['~standard'] },
  response: { '~standard': EventSearchResponseSchema['~standard'] },
})

export const getEventEventIdHandler = defineHandler({
  param: { '~standard': type({ event_id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-ebay-c-marketplace-id': 'string' })['~standard'] },
  response: { '~standard': EventSchema['~standard'] },
})

export const getEventItemHandler = defineHandler({
  query: {
    '~standard': type({
      'category_ids?': 'string',
      'delivery_country?': 'string',
      event_ids: 'string',
      'limit?': 'string',
      'offset?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-ebay-c-marketplace-id': 'string' })['~standard'] },
  response: { '~standard': EventItemSearchResponseSchema['~standard'] },
})
