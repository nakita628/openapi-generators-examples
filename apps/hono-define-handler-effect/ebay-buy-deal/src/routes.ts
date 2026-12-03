import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const AmountSchema = Schema.Struct({
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The three-letter ISO 4217 code representing the currency of the amount in the value field. Default: The currency of the authenticated user's country. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/buy/deal/types/bas:CurrencyCodeEnum'>eBay API documentation</a>",
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The monetary value, in the currency specified by the currency field.',
    }),
  ),
}).annotate({ description: 'The currency and value of the item.' })

export type Amount = Schema.Schema.Type<typeof AmountSchema>

export const TermsSchema = Schema.Struct({
  fullText: Schema.optionalKey(
    Schema.String.annotate({ description: 'A full-text description of the terms.' }),
  ),
  summary: Schema.optionalKey(
    Schema.String.annotate({ description: 'A summarized description of the terms.' }),
  ),
}).annotate({
  description: 'The terms for the event, provided in a full-text description and summary.',
})

export type Terms = Schema.Schema.Type<typeof TermsSchema>

export const CouponSchema = Schema.Struct({
  redemptionCode: Schema.optionalKey(Schema.String.annotate({ description: 'The coupon code.' })),
  terms: Schema.optionalKey(
    TermsSchema.annotate({ description: 'The terms of use associated with the coupon.' }),
  ),
}).annotate({ description: 'The details for the coupon available for the item.' })

export type Coupon = Schema.Schema.Type<typeof CouponSchema>

export const ImageSchema = Schema.Struct({
  height: Schema.optionalKey(Schema.String.annotate({ description: 'The height of the image.' })),
  imageUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The relative path to the image location.' }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({ description: 'The text associated with the image.' }),
  ),
  width: Schema.optionalKey(Schema.String.annotate({ description: 'The width of the image.' })),
}).annotate({ description: 'The type that defines the details of an image, such as size and URL.' })

export type Image = Schema.Schema.Type<typeof ImageSchema>

export const MarketingPriceSchema = Schema.Struct({
  discountAmount: Schema.optionalKey(
    AmountSchema.annotate({ description: 'The monetary value of the seller discount.' }),
  ),
  discountPercentage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The percentage of the seller discount based on the value returned in the originalPrice field.',
    }),
  ),
  originalPrice: Schema.optionalKey(
    AmountSchema.annotate({ description: 'The monetary value of the item prior to the discount.' }),
  ),
  priceTreatment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The pricing treatment (discount) that was applied to the price of the item. Note: The pricing treatment affects how and where the discounted price can be displayed. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/buy/deal/types/api:PriceTreatmentEnum'>eBay API documentation</a>",
    }),
  ),
}).annotate({ description: 'A type that describes the seller discount.' })

export type MarketingPrice = Schema.Schema.Type<typeof MarketingPriceSchema>

export const ShippingOptionSchema = Schema.Struct({
  shippingCost: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The final shipping cost for all items after all discounts are applied. Note: The price does include the value-added tax (VAT) for applicable jurisdictions when requested from supported marketplaces. In this case, users must pass the X-EBAY-C-MARKETPLACE-ID request header specifying the supported marketplace (such as EBAY_GB) to see the VAT-inclusive pricing. For more information on VAT, refer to VAT Obligations in the EU.',
    }),
  ),
  shippingCostType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The class of the shipping cost. Valid Values: FIXED or CALCULATED Code so that your app gracefully handles any future changes to this list.',
    }),
  ),
}).annotate({
  description: 'The details provided for the shipping provider, such as shipping cost and type.',
})

export type ShippingOption = Schema.Schema.Type<typeof ShippingOptionSchema>

export const DealItemSchema = Schema.Struct({
  additionalImages: Schema.optionalKey(
    Schema.Array(ImageSchema).annotate({ description: 'The additional images for the deal item.' }),
  ),
  categoryAncestorIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The IDs of the ancestors for the primary category.',
    }),
  ),
  categoryId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the leaf category for the deal item. A leaf category is the lowest level in a category and has no children.',
    }),
  ),
  commissionable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean value specifying whether the listing has commission.',
    }),
  ),
  dealAffiliateWebUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The deal associated with the item with affiliate attribution.',
    }),
  ),
  dealEndDate: Schema.optionalKey(
    Schema.String.annotate({ description: 'The date after which the deal ends.' }),
  ),
  dealStartDate: Schema.optionalKey(
    Schema.String.annotate({ description: 'The date on which the deal starts.' }),
  ),
  dealWebUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The web URL for the deal associated with the item.' }),
  ),
  energyEfficiencyClass: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string value specifying the Energy Efficiency class.',
    }),
  ),
  image: Schema.optionalKey(
    ImageSchema.annotate({ description: 'The primary image for the deal item.' }),
  ),
  itemAffiliateWebUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The item web URL with affiliate attribution.' }),
  ),
  itemGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier for the deal item group. This is the parent item ID for the seller-defined variations. Note: This field is returned for multiple-SKU items.',
    }),
  ),
  itemGroupType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An enumeration value that indicates the type of item group. An item group contains items that have various aspect differences, such as color, size, or storage capacity. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/buy/deal/types/api:ItemGroupTypeEnum'>eBay API documentation</a>",
    }),
  ),
  itemId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier for the deal item. Note: This field is only returned for single-SKU items.',
    }),
  ),
  itemWebUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The web URL for the deal item.' }),
  ),
  legacyItemId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The legacy item ID associated with the deal item.' }),
  ),
  marketingPrice: Schema.optionalKey(
    MarketingPriceSchema.annotate({
      description: 'The original price for the deal item, and the discount amount and percentage.',
    }),
  ),
  price: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The price for the deal item. Note: The price does include the value-added tax (VAT) for applicable jurisdictions when requested from supported marketplaces. In this case, users must pass the X-EBAY-C-MARKETPLACE-ID request header specifying the supported marketplace (such as EBAY_GB) to see the VAT-inclusive pricing. For more information on VAT, refer to VAT Obligations in the EU.',
    }),
  ),
  qualifiedPrograms: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description:
          " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/buy/deal/types/api:ProgramEnum'>eBay API documentation</a>",
      }),
    ).annotate({ description: 'A list of programs applicable to the item.' }),
  ),
  shippingOptions: Schema.optionalKey(
    Schema.Array(ShippingOptionSchema).annotate({
      description: 'The cost required to ship the deal item.',
    }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The title of the deal item.' })),
  unitPrice: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The price per unit for the deal item. Some European countries require listings for certain types of products to include the price per unit so that buyers can accurately compare prices. For example: &quot;unitPricingMeasure&quot;: &quot;100g&quot;, &quot;unitPrice&quot;: { &nbsp;&nbsp;&quot;value&quot;: &quot;7.99&quot;, &nbsp;&nbsp;&quot;currency&quot;: &quot;GBP&quot;',
    }),
  ),
  unitPricingMeasure: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The designation used to specify the quantity of the deal item, such as size, weight, volume, and count. This helps buyers compare prices. For example, the following tells the buyer that the item is 7.99 per 100 grams. &quot;unitPricingMeasure&quot;: &quot;100g&quot;, &quot;unitPrice&quot;: { &nbsp;&nbsp;&quot;value&quot;: &quot;7.99&quot;, &nbsp;&nbsp;&quot;currency&quot;: &quot;GBP&quot;',
    }),
  ),
}).annotate({ description: 'The detailed data returned for the deal item.' })

export type DealItem = Schema.Schema.Type<typeof DealItemSchema>

export const DealItemSearchResponseSchema = Schema.Struct({
  dealItems: Schema.optionalKey(
    Schema.Array(DealItemSchema).annotate({
      description: 'A list of deal items that match the search criteria.',
    }),
  ),
  href: Schema.optionalKey(
    Schema.String.annotate({ description: 'The relative path to the current set of results.' }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of items, from the current result set, returned on a single page. Default: 20',
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.annotate({ description: 'The relative path to the next set of results.' }),
  ),
  offset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of items that will be skipped in the result set. This is used with the limit field to control the pagination of the output. For example, if the offset is set to 0 and the limit is set to 10, the method will retrieve items 1 through 10 from the list of items returned. If the offset is set to 10 and the limit is set to 10, the method will retrieve items 11 through 20 from the list of items returned. Default: 0',
    }),
  ),
  prev: Schema.optionalKey(
    Schema.String.annotate({ description: 'The relative path to the previous set of results.' }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of matches for the search criteria.',
    }),
  ),
}).annotate({ description: 'The result set for the deal item search.' })

export type DealItemSearchResponse = Schema.Schema.Type<typeof DealItemSearchResponseSchema>

export const ErrorParameterSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The object of the error.' })),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'The value of the object.' })),
})

export type ErrorParameter = Schema.Schema.Type<typeof ErrorParameterSchema>

export const ErrorSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifies the type of erro.' }),
  ),
  domain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name for the primary system where the error occurred. This is relevant for application errors.',
    }),
  ),
  errorId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'A unique number to identify the error.',
    }),
  ),
  inputRefIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'An array of request elements most closely associated to the error.',
    }),
  ),
  longMessage: Schema.optionalKey(
    Schema.String.annotate({ description: 'A more detailed explanation of the error.' }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Information on how to correct the problem, in the end user's terms and language where applicable.",
    }),
  ),
  outputRefIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'An array of request elements most closely associated to the error.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Array(ErrorParameterSchema).annotate({
      description:
        'An array of name/value pairs that describe details the error condition. These are useful when multiple errors are returned.',
    }),
  ),
  subdomain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Further helps indicate which subsystem the error is coming from. System subcategories include: Initialization, Serialization, Security, Monitoring, Rate Limiting, etc.',
    }),
  ),
}).annotate({ description: 'This type defines the fields that can be returned in an error.' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const EventSchema = Schema.Struct({
  applicableCoupons: Schema.optionalKey(
    Schema.Array(CouponSchema).annotate({
      description: 'A list of coupons associated with the event.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The event description.' }),
  ),
  endDate: Schema.optionalKey(
    Schema.String.annotate({ description: 'The end date for the event.' }),
  ),
  eventAffiliateWebUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL of the View Event page for the event, which includes the affiliate tracking ID.',
    }),
  ),
  eventId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier for the event.' }),
  ),
  eventWebUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The web URL for the event.' }),
  ),
  images: Schema.optionalKey(
    Schema.Array(ImageSchema).annotate({ description: 'The images for the event.' }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.annotate({ description: 'The start date for the event.' }),
  ),
  terms: Schema.optionalKey(
    TermsSchema.annotate({ description: 'The terms associated with the event.' }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The title of the event.' })),
}).annotate({ description: 'The result set for the event search.' })

export type Event = Schema.Schema.Type<typeof EventSchema>

export const EventItemSchema = Schema.Struct({
  additionalImages: Schema.optionalKey(
    Schema.Array(ImageSchema).annotate({
      description: 'The additional images for the event item.',
    }),
  ),
  categoryAncestorIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The IDs of the ancestors for the primary category.',
    }),
  ),
  categoryId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the leaf category for the event item. A leaf category is the lowest level in a category and has no children.',
    }),
  ),
  energyEfficiencyClass: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string value specifying the Energy Efficiency class.',
    }),
  ),
  eventId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique event identifier associated with the item.',
    }),
  ),
  image: Schema.optionalKey(ImageSchema.annotate({ description: 'The image for the event item.' })),
  itemAffiliateWebUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The item web URL with affiliate attribution.' }),
  ),
  itemGroupId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier for the event item group. This is the parent item ID for the seller-defined variations. Note: This field is returned for multiple-SKU items.',
    }),
  ),
  itemGroupType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An enumeration value that indicates the type of item group. An item group contains items that have various aspect differences, such as color, size, or storage capacity. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/buy/deal/types/api:ItemGroupTypeEnum'>eBay API documentation</a>",
    }),
  ),
  itemId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier for the event item. Note: This field is only returned for single-SKU items.',
    }),
  ),
  itemWebUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The web URL for the event item.' }),
  ),
  legacyItemId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The legacy item ID associated with the event item.' }),
  ),
  marketingPrice: Schema.optionalKey(
    MarketingPriceSchema.annotate({
      description: 'The original price for the event item, and the discount amount and percentage.',
    }),
  ),
  price: Schema.optionalKey(
    AmountSchema.annotate({ description: 'The applicable price for the event item.' }),
  ),
  qualifiedPrograms: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description:
          " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/buy/deal/types/api:ProgramEnum'>eBay API documentation</a>",
      }),
    ).annotate({ description: 'A list of programs applicable to the event item.' }),
  ),
  shippingOptions: Schema.optionalKey(
    Schema.Array(ShippingOptionSchema).annotate({
      description: 'The cost required to ship the event item.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The title of the event item.' }),
  ),
  unitPrice: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'The price per unit for the event item. Some European countries require listings for certain types of products to include the price per unit so that buyers can accurately compare prices. For example: &quot;unitPricingMeasure&quot;: &quot;100g&quot;, &quot;unitPrice&quot;: { &nbsp;&nbsp;&quot;value&quot;: &quot;7.99&quot;, &nbsp;&nbsp;&quot;currency&quot;: &quot;GBP&quot;',
    }),
  ),
  unitPricingMeasure: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The designation used to specify the quantity of the event item, such as size, weight, volume, and count. This helps buyers compare prices. For example, the following tells the buyer that the item is 7.99 per 100 grams. &quot;unitPricingMeasure&quot;: &quot;100g&quot;, &quot;unitPrice&quot;: { &nbsp;&nbsp;&quot;value&quot;: &quot;7.99&quot;, &nbsp;&nbsp;&quot;currency&quot;: &quot;GBP&quot;',
    }),
  ),
}).annotate({ description: 'The detailed data returned for the event item.' })

export type EventItem = Schema.Schema.Type<typeof EventItemSchema>

export const EventItemSearchResponseSchema = Schema.Struct({
  eventItems: Schema.optionalKey(
    Schema.Array(EventItemSchema).annotate({
      description: 'A list of event items that match the search criteria.',
    }),
  ),
  href: Schema.optionalKey(
    Schema.String.annotate({ description: 'The relative path to the current set of results.' }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of items, from the current result set, returned on a single page. Default: 20',
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.annotate({ description: 'The relative path to the next set of results.' }),
  ),
  offset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of items that will be skipped in the result set. This is used with the limit field to control the pagination of the output. For example, if the offset is set to 0 and the limit is set to 10, the method will retrieve items 1 through 10 from the list of items returned. If the offset is set to 10 and the limit is set to 10, the method will retrieve items 11 through 20 from the list of items returned. Default: 0',
    }),
  ),
  prev: Schema.optionalKey(
    Schema.String.annotate({ description: 'The relative path to the previous set of results.' }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of matches for the specified search criteria.',
    }),
  ),
}).annotate({ description: 'The result set for the event item search.' })

export type EventItemSearchResponse = Schema.Schema.Type<typeof EventItemSearchResponseSchema>

export const EventSearchResponseSchema = Schema.Struct({
  events: Schema.optionalKey(
    Schema.Array(EventSchema).annotate({
      description: 'A list of results that match the search criteria.',
    }),
  ),
  href: Schema.optionalKey(
    Schema.String.annotate({ description: 'The relative path to the current set of results.' }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of items, from the current result set, returned on a single page. Default: 20',
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.annotate({ description: 'The relative path to the next set of results.' }),
  ),
  offset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of items that will be skipped in the result set. This is used with the limit field to control the pagination of the output. For example, if the offset is set to 0 and the limit is set to 10, the method will retrieve items 1 through 10 from the list of items returned. If the offset is set to 10 and the limit is set to 10, the method will retrieve items 11 through 20 from the list of items returned. Default: 0',
    }),
  ),
  prev: Schema.optionalKey(
    Schema.String.annotate({ description: 'The relative path to the previous set of results.' }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of matches for the specified search criteria.',
    }),
  ),
}).annotate({ description: 'The result set for the specified event search criteria.' })

export type EventSearchResponse = Schema.Schema.Type<typeof EventSearchResponseSchema>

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      category_ids: Schema.optionalKey(Schema.String),
      commissionable: Schema.optionalKey(Schema.String),
      delivery_country: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-ebay-c-marketplace-id': Schema.String })),
  response: Schema.toStandardSchemaV1(DealItemSearchResponseSchema),
})

export const getEventHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-ebay-c-marketplace-id': Schema.String })),
  response: Schema.toStandardSchemaV1(EventSearchResponseSchema),
})

export const getEventEventIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ event_id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-ebay-c-marketplace-id': Schema.String })),
  response: Schema.toStandardSchemaV1(EventSchema),
})

export const getEventItemHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      category_ids: Schema.optionalKey(Schema.String),
      delivery_country: Schema.optionalKey(Schema.String),
      event_ids: Schema.String,
      limit: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-ebay-c-marketplace-id': Schema.String })),
  response: Schema.toStandardSchemaV1(EventItemSearchResponseSchema),
})
