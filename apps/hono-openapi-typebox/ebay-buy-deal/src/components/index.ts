import { Type, type Static } from 'typebox'

export const AmountSchema = Type.Object(
  {
    currency: Type.Optional(
      Type.String({
        description:
          "The three-letter ISO 4217 code representing the currency of the amount in the value field. Default: The currency of the authenticated user's country. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/buy/deal/types/bas:CurrencyCodeEnum'>eBay API documentation</a>",
      }),
    ),
    value: Type.Optional(
      Type.String({
        description: 'The monetary value, in the currency specified by the currency field.',
      }),
    ),
  },
  { ref: 'Amount', description: 'The currency and value of the item.' },
)

export type Amount = Static<typeof AmountSchema>

export const TermsSchema = Type.Object(
  {
    fullText: Type.Optional(Type.String({ description: 'A full-text description of the terms.' })),
    summary: Type.Optional(Type.String({ description: 'A summarized description of the terms.' })),
  },
  {
    ref: 'Terms',
    description: 'The terms for the event, provided in a full-text description and summary.',
  },
)

export type Terms = Static<typeof TermsSchema>

export const CouponSchema = Type.Object(
  {
    redemptionCode: Type.Optional(Type.String({ description: 'The coupon code.' })),
    terms: Type.Optional(TermsSchema),
  },
  { ref: 'Coupon', description: 'The details for the coupon available for the item.' },
)

export type Coupon = Static<typeof CouponSchema>

export const ImageSchema = Type.Object(
  {
    height: Type.Optional(Type.String({ description: 'The height of the image.' })),
    imageUrl: Type.Optional(
      Type.String({ description: 'The relative path to the image location.' }),
    ),
    text: Type.Optional(Type.String({ description: 'The text associated with the image.' })),
    width: Type.Optional(Type.String({ description: 'The width of the image.' })),
  },
  {
    ref: 'Image',
    description: 'The type that defines the details of an image, such as size and URL.',
  },
)

export type Image = Static<typeof ImageSchema>

export const MarketingPriceSchema = Type.Object(
  {
    discountAmount: Type.Optional(AmountSchema),
    discountPercentage: Type.Optional(
      Type.String({
        description:
          'The percentage of the seller discount based on the value returned in the originalPrice field.',
      }),
    ),
    originalPrice: Type.Optional(AmountSchema),
    priceTreatment: Type.Optional(
      Type.String({
        description:
          "The pricing treatment (discount) that was applied to the price of the item. Note: The pricing treatment affects how and where the discounted price can be displayed. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/buy/deal/types/api:PriceTreatmentEnum'>eBay API documentation</a>",
      }),
    ),
  },
  { ref: 'MarketingPrice', description: 'A type that describes the seller discount.' },
)

export type MarketingPrice = Static<typeof MarketingPriceSchema>

export const ShippingOptionSchema = Type.Object(
  {
    shippingCost: Type.Optional(AmountSchema),
    shippingCostType: Type.Optional(
      Type.String({
        description:
          'The class of the shipping cost. Valid Values: FIXED or CALCULATED Code so that your app gracefully handles any future changes to this list.',
      }),
    ),
  },
  {
    ref: 'ShippingOption',
    description: 'The details provided for the shipping provider, such as shipping cost and type.',
  },
)

export type ShippingOption = Static<typeof ShippingOptionSchema>

export const DealItemSchema = Type.Object(
  {
    additionalImages: Type.Optional(
      Type.Array(ImageSchema, { description: 'The additional images for the deal item.' }),
    ),
    categoryAncestorIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The IDs of the ancestors for the primary category.',
      }),
    ),
    categoryId: Type.Optional(
      Type.String({
        description:
          'The ID of the leaf category for the deal item. A leaf category is the lowest level in a category and has no children.',
      }),
    ),
    commissionable: Type.Optional(
      Type.Boolean({
        description: 'A boolean value specifying whether the listing has commission.',
      }),
    ),
    dealAffiliateWebUrl: Type.Optional(
      Type.String({ description: 'The deal associated with the item with affiliate attribution.' }),
    ),
    dealEndDate: Type.Optional(Type.String({ description: 'The date after which the deal ends.' })),
    dealStartDate: Type.Optional(
      Type.String({ description: 'The date on which the deal starts.' }),
    ),
    dealWebUrl: Type.Optional(
      Type.String({ description: 'The web URL for the deal associated with the item.' }),
    ),
    energyEfficiencyClass: Type.Optional(
      Type.String({ description: 'A string value specifying the Energy Efficiency class.' }),
    ),
    image: Type.Optional(ImageSchema),
    itemAffiliateWebUrl: Type.Optional(
      Type.String({ description: 'The item web URL with affiliate attribution.' }),
    ),
    itemGroupId: Type.Optional(
      Type.String({
        description:
          'The unique identifier for the deal item group. This is the parent item ID for the seller-defined variations. Note: This field is returned for multiple-SKU items.',
      }),
    ),
    itemGroupType: Type.Optional(
      Type.String({
        description:
          "An enumeration value that indicates the type of item group. An item group contains items that have various aspect differences, such as color, size, or storage capacity. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/buy/deal/types/api:ItemGroupTypeEnum'>eBay API documentation</a>",
      }),
    ),
    itemId: Type.Optional(
      Type.String({
        description:
          'The unique identifier for the deal item. Note: This field is only returned for single-SKU items.',
      }),
    ),
    itemWebUrl: Type.Optional(Type.String({ description: 'The web URL for the deal item.' })),
    legacyItemId: Type.Optional(
      Type.String({ description: 'The legacy item ID associated with the deal item.' }),
    ),
    marketingPrice: Type.Optional(MarketingPriceSchema),
    price: Type.Optional(AmountSchema),
    qualifiedPrograms: Type.Optional(
      Type.Array(
        Type.String({
          description:
            " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/buy/deal/types/api:ProgramEnum'>eBay API documentation</a>",
        }),
        { description: 'A list of programs applicable to the item.' },
      ),
    ),
    shippingOptions: Type.Optional(
      Type.Array(ShippingOptionSchema, { description: 'The cost required to ship the deal item.' }),
    ),
    title: Type.Optional(Type.String({ description: 'The title of the deal item.' })),
    unitPrice: Type.Optional(AmountSchema),
    unitPricingMeasure: Type.Optional(
      Type.String({
        description:
          'The designation used to specify the quantity of the deal item, such as size, weight, volume, and count. This helps buyers compare prices. For example, the following tells the buyer that the item is 7.99 per 100 grams. &quot;unitPricingMeasure&quot;: &quot;100g&quot;, &quot;unitPrice&quot;: { &nbsp;&nbsp;&quot;value&quot;: &quot;7.99&quot;, &nbsp;&nbsp;&quot;currency&quot;: &quot;GBP&quot;',
      }),
    ),
  },
  { ref: 'DealItem', description: 'The detailed data returned for the deal item.' },
)

export type DealItem = Static<typeof DealItemSchema>

export const DealItemSearchResponseSchema = Type.Object(
  {
    dealItems: Type.Optional(
      Type.Array(DealItemSchema, {
        description: 'A list of deal items that match the search criteria.',
      }),
    ),
    href: Type.Optional(
      Type.String({ description: 'The relative path to the current set of results.' }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of items, from the current result set, returned on a single page. Default: 20',
      }),
    ),
    next: Type.Optional(
      Type.String({ description: 'The relative path to the next set of results.' }),
    ),
    offset: Type.Optional(
      Type.Integer({
        description:
          'The number of items that will be skipped in the result set. This is used with the limit field to control the pagination of the output. For example, if the offset is set to 0 and the limit is set to 10, the method will retrieve items 1 through 10 from the list of items returned. If the offset is set to 10 and the limit is set to 10, the method will retrieve items 11 through 20 from the list of items returned. Default: 0',
      }),
    ),
    prev: Type.Optional(
      Type.String({ description: 'The relative path to the previous set of results.' }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The total number of matches for the search criteria.' }),
    ),
  },
  { ref: 'DealItemSearchResponse', description: 'The result set for the deal item search.' },
)

export type DealItemSearchResponse = Static<typeof DealItemSearchResponseSchema>

export const ErrorParameterSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The object of the error.' })),
    value: Type.Optional(Type.String({ description: 'The value of the object.' })),
  },
  { ref: 'ErrorParameter' },
)

export type ErrorParameter = Static<typeof ErrorParameterSchema>

export const ErrorSchema = Type.Object(
  {
    category: Type.Optional(Type.String({ description: 'Identifies the type of erro.' })),
    domain: Type.Optional(
      Type.String({
        description:
          'Name for the primary system where the error occurred. This is relevant for application errors.',
      }),
    ),
    errorId: Type.Optional(Type.Integer({ description: 'A unique number to identify the error.' })),
    inputRefIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'An array of request elements most closely associated to the error.',
      }),
    ),
    longMessage: Type.Optional(
      Type.String({ description: 'A more detailed explanation of the error.' }),
    ),
    message: Type.Optional(
      Type.String({
        description:
          "Information on how to correct the problem, in the end user's terms and language where applicable.",
      }),
    ),
    outputRefIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'An array of request elements most closely associated to the error.',
      }),
    ),
    parameters: Type.Optional(
      Type.Array(ErrorParameterSchema, {
        description:
          'An array of name/value pairs that describe details the error condition. These are useful when multiple errors are returned.',
      }),
    ),
    subdomain: Type.Optional(
      Type.String({
        description:
          'Further helps indicate which subsystem the error is coming from. System subcategories include: Initialization, Serialization, Security, Monitoring, Rate Limiting, etc.',
      }),
    ),
  },
  { ref: 'Error', description: 'This type defines the fields that can be returned in an error.' },
)

export type Error = Static<typeof ErrorSchema>

export const EventSchema = Type.Object(
  {
    applicableCoupons: Type.Optional(
      Type.Array(CouponSchema, { description: 'A list of coupons associated with the event.' }),
    ),
    description: Type.Optional(Type.String({ description: 'The event description.' })),
    endDate: Type.Optional(Type.String({ description: 'The end date for the event.' })),
    eventAffiliateWebUrl: Type.Optional(
      Type.String({
        description:
          'The URL of the View Event page for the event, which includes the affiliate tracking ID.',
      }),
    ),
    eventId: Type.Optional(Type.String({ description: 'The unique identifier for the event.' })),
    eventWebUrl: Type.Optional(Type.String({ description: 'The web URL for the event.' })),
    images: Type.Optional(Type.Array(ImageSchema, { description: 'The images for the event.' })),
    startDate: Type.Optional(Type.String({ description: 'The start date for the event.' })),
    terms: Type.Optional(TermsSchema),
    title: Type.Optional(Type.String({ description: 'The title of the event.' })),
  },
  { ref: 'Event', description: 'The result set for the event search.' },
)

export type Event = Static<typeof EventSchema>

export const EventItemSchema = Type.Object(
  {
    additionalImages: Type.Optional(
      Type.Array(ImageSchema, { description: 'The additional images for the event item.' }),
    ),
    categoryAncestorIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The IDs of the ancestors for the primary category.',
      }),
    ),
    categoryId: Type.Optional(
      Type.String({
        description:
          'The ID of the leaf category for the event item. A leaf category is the lowest level in a category and has no children.',
      }),
    ),
    energyEfficiencyClass: Type.Optional(
      Type.String({ description: 'A string value specifying the Energy Efficiency class.' }),
    ),
    eventId: Type.Optional(
      Type.String({ description: 'The unique event identifier associated with the item.' }),
    ),
    image: Type.Optional(ImageSchema),
    itemAffiliateWebUrl: Type.Optional(
      Type.String({ description: 'The item web URL with affiliate attribution.' }),
    ),
    itemGroupId: Type.Optional(
      Type.String({
        description:
          'The unique identifier for the event item group. This is the parent item ID for the seller-defined variations. Note: This field is returned for multiple-SKU items.',
      }),
    ),
    itemGroupType: Type.Optional(
      Type.String({
        description:
          "An enumeration value that indicates the type of item group. An item group contains items that have various aspect differences, such as color, size, or storage capacity. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/buy/deal/types/api:ItemGroupTypeEnum'>eBay API documentation</a>",
      }),
    ),
    itemId: Type.Optional(
      Type.String({
        description:
          'The unique identifier for the event item. Note: This field is only returned for single-SKU items.',
      }),
    ),
    itemWebUrl: Type.Optional(Type.String({ description: 'The web URL for the event item.' })),
    legacyItemId: Type.Optional(
      Type.String({ description: 'The legacy item ID associated with the event item.' }),
    ),
    marketingPrice: Type.Optional(MarketingPriceSchema),
    price: Type.Optional(AmountSchema),
    qualifiedPrograms: Type.Optional(
      Type.Array(
        Type.String({
          description:
            " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/buy/deal/types/api:ProgramEnum'>eBay API documentation</a>",
        }),
        { description: 'A list of programs applicable to the event item.' },
      ),
    ),
    shippingOptions: Type.Optional(
      Type.Array(ShippingOptionSchema, {
        description: 'The cost required to ship the event item.',
      }),
    ),
    title: Type.Optional(Type.String({ description: 'The title of the event item.' })),
    unitPrice: Type.Optional(AmountSchema),
    unitPricingMeasure: Type.Optional(
      Type.String({
        description:
          'The designation used to specify the quantity of the event item, such as size, weight, volume, and count. This helps buyers compare prices. For example, the following tells the buyer that the item is 7.99 per 100 grams. &quot;unitPricingMeasure&quot;: &quot;100g&quot;, &quot;unitPrice&quot;: { &nbsp;&nbsp;&quot;value&quot;: &quot;7.99&quot;, &nbsp;&nbsp;&quot;currency&quot;: &quot;GBP&quot;',
      }),
    ),
  },
  { ref: 'EventItem', description: 'The detailed data returned for the event item.' },
)

export type EventItem = Static<typeof EventItemSchema>

export const EventItemSearchResponseSchema = Type.Object(
  {
    eventItems: Type.Optional(
      Type.Array(EventItemSchema, {
        description: 'A list of event items that match the search criteria.',
      }),
    ),
    href: Type.Optional(
      Type.String({ description: 'The relative path to the current set of results.' }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of items, from the current result set, returned on a single page. Default: 20',
      }),
    ),
    next: Type.Optional(
      Type.String({ description: 'The relative path to the next set of results.' }),
    ),
    offset: Type.Optional(
      Type.Integer({
        description:
          'The number of items that will be skipped in the result set. This is used with the limit field to control the pagination of the output. For example, if the offset is set to 0 and the limit is set to 10, the method will retrieve items 1 through 10 from the list of items returned. If the offset is set to 10 and the limit is set to 10, the method will retrieve items 11 through 20 from the list of items returned. Default: 0',
      }),
    ),
    prev: Type.Optional(
      Type.String({ description: 'The relative path to the previous set of results.' }),
    ),
    total: Type.Optional(
      Type.Integer({
        description: 'The total number of matches for the specified search criteria.',
      }),
    ),
  },
  { ref: 'EventItemSearchResponse', description: 'The result set for the event item search.' },
)

export type EventItemSearchResponse = Static<typeof EventItemSearchResponseSchema>

export const EventSearchResponseSchema = Type.Object(
  {
    events: Type.Optional(
      Type.Array(EventSchema, { description: 'A list of results that match the search criteria.' }),
    ),
    href: Type.Optional(
      Type.String({ description: 'The relative path to the current set of results.' }),
    ),
    limit: Type.Optional(
      Type.Integer({
        description:
          'The maximum number of items, from the current result set, returned on a single page. Default: 20',
      }),
    ),
    next: Type.Optional(
      Type.String({ description: 'The relative path to the next set of results.' }),
    ),
    offset: Type.Optional(
      Type.Integer({
        description:
          'The number of items that will be skipped in the result set. This is used with the limit field to control the pagination of the output. For example, if the offset is set to 0 and the limit is set to 10, the method will retrieve items 1 through 10 from the list of items returned. If the offset is set to 10 and the limit is set to 10, the method will retrieve items 11 through 20 from the list of items returned. Default: 0',
      }),
    ),
    prev: Type.Optional(
      Type.String({ description: 'The relative path to the previous set of results.' }),
    ),
    total: Type.Optional(
      Type.Integer({
        description: 'The total number of matches for the specified search criteria.',
      }),
    ),
  },
  {
    ref: 'EventSearchResponse',
    description: 'The result set for the specified event search criteria.',
  },
)

export type EventSearchResponse = Static<typeof EventSearchResponseSchema>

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
