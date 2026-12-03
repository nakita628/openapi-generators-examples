import { t } from 'elysia'

export const AmountSchema = t.Object(
  {
    currency: t.Optional(
      t.String({
        description:
          "The three-letter ISO 4217 code representing the currency of the amount in the value field. Default: The currency of the authenticated user's country. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/buy/deal/types/bas:CurrencyCodeEnum'>eBay API documentation</a>",
      }),
    ),
    value: t.Optional(
      t.String({
        description: 'The monetary value, in the currency specified by the currency field.',
      }),
    ),
  },
  { description: 'The currency and value of the item.' },
)

export const TermsSchema = t.Object(
  {
    fullText: t.Optional(t.String({ description: 'A full-text description of the terms.' })),
    summary: t.Optional(t.String({ description: 'A summarized description of the terms.' })),
  },
  { description: 'The terms for the event, provided in a full-text description and summary.' },
)

export const CouponSchema = t.Object(
  {
    redemptionCode: t.Optional(t.String({ description: 'The coupon code.' })),
    terms: t.Optional(TermsSchema),
  },
  { description: 'The details for the coupon available for the item.' },
)

export const ImageSchema = t.Object(
  {
    height: t.Optional(t.String({ description: 'The height of the image.' })),
    imageUrl: t.Optional(t.String({ description: 'The relative path to the image location.' })),
    text: t.Optional(t.String({ description: 'The text associated with the image.' })),
    width: t.Optional(t.String({ description: 'The width of the image.' })),
  },
  { description: 'The type that defines the details of an image, such as size and URL.' },
)

export const MarketingPriceSchema = t.Object(
  {
    discountAmount: t.Optional(AmountSchema),
    discountPercentage: t.Optional(
      t.String({
        description:
          'The percentage of the seller discount based on the value returned in the originalPrice field.',
      }),
    ),
    originalPrice: t.Optional(AmountSchema),
    priceTreatment: t.Optional(
      t.String({
        description:
          "The pricing treatment (discount) that was applied to the price of the item. Note: The pricing treatment affects how and where the discounted price can be displayed. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/buy/deal/types/api:PriceTreatmentEnum'>eBay API documentation</a>",
      }),
    ),
  },
  { description: 'A type that describes the seller discount.' },
)

export const ShippingOptionSchema = t.Object(
  {
    shippingCost: t.Optional(AmountSchema),
    shippingCostType: t.Optional(
      t.String({
        description:
          'The class of the shipping cost. Valid Values: FIXED or CALCULATED Code so that your app gracefully handles any future changes to this list.',
      }),
    ),
  },
  {
    description: 'The details provided for the shipping provider, such as shipping cost and type.',
  },
)

export const DealItemSchema = t.Object(
  {
    additionalImages: t.Optional(
      t.Array(ImageSchema, { description: 'The additional images for the deal item.' }),
    ),
    categoryAncestorIds: t.Optional(
      t.Array(t.String(), { description: 'The IDs of the ancestors for the primary category.' }),
    ),
    categoryId: t.Optional(
      t.String({
        description:
          'The ID of the leaf category for the deal item. A leaf category is the lowest level in a category and has no children.',
      }),
    ),
    commissionable: t.Optional(
      t.Boolean({ description: 'A boolean value specifying whether the listing has commission.' }),
    ),
    dealAffiliateWebUrl: t.Optional(
      t.String({ description: 'The deal associated with the item with affiliate attribution.' }),
    ),
    dealEndDate: t.Optional(t.String({ description: 'The date after which the deal ends.' })),
    dealStartDate: t.Optional(t.String({ description: 'The date on which the deal starts.' })),
    dealWebUrl: t.Optional(
      t.String({ description: 'The web URL for the deal associated with the item.' }),
    ),
    energyEfficiencyClass: t.Optional(
      t.String({ description: 'A string value specifying the Energy Efficiency class.' }),
    ),
    image: t.Optional(ImageSchema),
    itemAffiliateWebUrl: t.Optional(
      t.String({ description: 'The item web URL with affiliate attribution.' }),
    ),
    itemGroupId: t.Optional(
      t.String({
        description:
          'The unique identifier for the deal item group. This is the parent item ID for the seller-defined variations. Note: This field is returned for multiple-SKU items.',
      }),
    ),
    itemGroupType: t.Optional(
      t.String({
        description:
          "An enumeration value that indicates the type of item group. An item group contains items that have various aspect differences, such as color, size, or storage capacity. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/buy/deal/types/api:ItemGroupTypeEnum'>eBay API documentation</a>",
      }),
    ),
    itemId: t.Optional(
      t.String({
        description:
          'The unique identifier for the deal item. Note: This field is only returned for single-SKU items.',
      }),
    ),
    itemWebUrl: t.Optional(t.String({ description: 'The web URL for the deal item.' })),
    legacyItemId: t.Optional(
      t.String({ description: 'The legacy item ID associated with the deal item.' }),
    ),
    marketingPrice: t.Optional(MarketingPriceSchema),
    price: t.Optional(AmountSchema),
    qualifiedPrograms: t.Optional(
      t.Array(
        t.String({
          description:
            " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/buy/deal/types/api:ProgramEnum'>eBay API documentation</a>",
        }),
        { description: 'A list of programs applicable to the item.' },
      ),
    ),
    shippingOptions: t.Optional(
      t.Array(ShippingOptionSchema, { description: 'The cost required to ship the deal item.' }),
    ),
    title: t.Optional(t.String({ description: 'The title of the deal item.' })),
    unitPrice: t.Optional(AmountSchema),
    unitPricingMeasure: t.Optional(
      t.String({
        description:
          'The designation used to specify the quantity of the deal item, such as size, weight, volume, and count. This helps buyers compare prices. For example, the following tells the buyer that the item is 7.99 per 100 grams. &quot;unitPricingMeasure&quot;: &quot;100g&quot;, &quot;unitPrice&quot;: { &nbsp;&nbsp;&quot;value&quot;: &quot;7.99&quot;, &nbsp;&nbsp;&quot;currency&quot;: &quot;GBP&quot;',
      }),
    ),
  },
  { description: 'The detailed data returned for the deal item.' },
)

export const DealItemSearchResponseSchema = t.Object(
  {
    dealItems: t.Optional(
      t.Array(DealItemSchema, {
        description: 'A list of deal items that match the search criteria.',
      }),
    ),
    href: t.Optional(t.String({ description: 'The relative path to the current set of results.' })),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of items, from the current result set, returned on a single page. Default: 20',
      }),
    ),
    next: t.Optional(t.String({ description: 'The relative path to the next set of results.' })),
    offset: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of items that will be skipped in the result set. This is used with the limit field to control the pagination of the output. For example, if the offset is set to 0 and the limit is set to 10, the method will retrieve items 1 through 10 from the list of items returned. If the offset is set to 10 and the limit is set to 10, the method will retrieve items 11 through 20 from the list of items returned. Default: 0',
      }),
    ),
    prev: t.Optional(
      t.String({ description: 'The relative path to the previous set of results.' }),
    ),
    total: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of matches for the search criteria.',
      }),
    ),
  },
  { description: 'The result set for the deal item search.' },
)

export const ErrorParameterSchema = t.Object({
  name: t.Optional(t.String({ description: 'The object of the error.' })),
  value: t.Optional(t.String({ description: 'The value of the object.' })),
})

export const ErrorSchema = t.Object(
  {
    category: t.Optional(t.String({ description: 'Identifies the type of erro.' })),
    domain: t.Optional(
      t.String({
        description:
          'Name for the primary system where the error occurred. This is relevant for application errors.',
      }),
    ),
    errorId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'A unique number to identify the error.',
      }),
    ),
    inputRefIds: t.Optional(
      t.Array(t.String(), {
        description: 'An array of request elements most closely associated to the error.',
      }),
    ),
    longMessage: t.Optional(t.String({ description: 'A more detailed explanation of the error.' })),
    message: t.Optional(
      t.String({
        description:
          "Information on how to correct the problem, in the end user's terms and language where applicable.",
      }),
    ),
    outputRefIds: t.Optional(
      t.Array(t.String(), {
        description: 'An array of request elements most closely associated to the error.',
      }),
    ),
    parameters: t.Optional(
      t.Array(ErrorParameterSchema, {
        description:
          'An array of name/value pairs that describe details the error condition. These are useful when multiple errors are returned.',
      }),
    ),
    subdomain: t.Optional(
      t.String({
        description:
          'Further helps indicate which subsystem the error is coming from. System subcategories include: Initialization, Serialization, Security, Monitoring, Rate Limiting, etc.',
      }),
    ),
  },
  { description: 'This type defines the fields that can be returned in an error.' },
)

export const EventSchema = t.Object(
  {
    applicableCoupons: t.Optional(
      t.Array(CouponSchema, { description: 'A list of coupons associated with the event.' }),
    ),
    description: t.Optional(t.String({ description: 'The event description.' })),
    endDate: t.Optional(t.String({ description: 'The end date for the event.' })),
    eventAffiliateWebUrl: t.Optional(
      t.String({
        description:
          'The URL of the View Event page for the event, which includes the affiliate tracking ID.',
      }),
    ),
    eventId: t.Optional(t.String({ description: 'The unique identifier for the event.' })),
    eventWebUrl: t.Optional(t.String({ description: 'The web URL for the event.' })),
    images: t.Optional(t.Array(ImageSchema, { description: 'The images for the event.' })),
    startDate: t.Optional(t.String({ description: 'The start date for the event.' })),
    terms: t.Optional(TermsSchema),
    title: t.Optional(t.String({ description: 'The title of the event.' })),
  },
  { description: 'The result set for the event search.' },
)

export const EventItemSchema = t.Object(
  {
    additionalImages: t.Optional(
      t.Array(ImageSchema, { description: 'The additional images for the event item.' }),
    ),
    categoryAncestorIds: t.Optional(
      t.Array(t.String(), { description: 'The IDs of the ancestors for the primary category.' }),
    ),
    categoryId: t.Optional(
      t.String({
        description:
          'The ID of the leaf category for the event item. A leaf category is the lowest level in a category and has no children.',
      }),
    ),
    energyEfficiencyClass: t.Optional(
      t.String({ description: 'A string value specifying the Energy Efficiency class.' }),
    ),
    eventId: t.Optional(
      t.String({ description: 'The unique event identifier associated with the item.' }),
    ),
    image: t.Optional(ImageSchema),
    itemAffiliateWebUrl: t.Optional(
      t.String({ description: 'The item web URL with affiliate attribution.' }),
    ),
    itemGroupId: t.Optional(
      t.String({
        description:
          'The unique identifier for the event item group. This is the parent item ID for the seller-defined variations. Note: This field is returned for multiple-SKU items.',
      }),
    ),
    itemGroupType: t.Optional(
      t.String({
        description:
          "An enumeration value that indicates the type of item group. An item group contains items that have various aspect differences, such as color, size, or storage capacity. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/buy/deal/types/api:ItemGroupTypeEnum'>eBay API documentation</a>",
      }),
    ),
    itemId: t.Optional(
      t.String({
        description:
          'The unique identifier for the event item. Note: This field is only returned for single-SKU items.',
      }),
    ),
    itemWebUrl: t.Optional(t.String({ description: 'The web URL for the event item.' })),
    legacyItemId: t.Optional(
      t.String({ description: 'The legacy item ID associated with the event item.' }),
    ),
    marketingPrice: t.Optional(MarketingPriceSchema),
    price: t.Optional(AmountSchema),
    qualifiedPrograms: t.Optional(
      t.Array(
        t.String({
          description:
            " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/buy/deal/types/api:ProgramEnum'>eBay API documentation</a>",
        }),
        { description: 'A list of programs applicable to the event item.' },
      ),
    ),
    shippingOptions: t.Optional(
      t.Array(ShippingOptionSchema, { description: 'The cost required to ship the event item.' }),
    ),
    title: t.Optional(t.String({ description: 'The title of the event item.' })),
    unitPrice: t.Optional(AmountSchema),
    unitPricingMeasure: t.Optional(
      t.String({
        description:
          'The designation used to specify the quantity of the event item, such as size, weight, volume, and count. This helps buyers compare prices. For example, the following tells the buyer that the item is 7.99 per 100 grams. &quot;unitPricingMeasure&quot;: &quot;100g&quot;, &quot;unitPrice&quot;: { &nbsp;&nbsp;&quot;value&quot;: &quot;7.99&quot;, &nbsp;&nbsp;&quot;currency&quot;: &quot;GBP&quot;',
      }),
    ),
  },
  { description: 'The detailed data returned for the event item.' },
)

export const EventItemSearchResponseSchema = t.Object(
  {
    eventItems: t.Optional(
      t.Array(EventItemSchema, {
        description: 'A list of event items that match the search criteria.',
      }),
    ),
    href: t.Optional(t.String({ description: 'The relative path to the current set of results.' })),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of items, from the current result set, returned on a single page. Default: 20',
      }),
    ),
    next: t.Optional(t.String({ description: 'The relative path to the next set of results.' })),
    offset: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of items that will be skipped in the result set. This is used with the limit field to control the pagination of the output. For example, if the offset is set to 0 and the limit is set to 10, the method will retrieve items 1 through 10 from the list of items returned. If the offset is set to 10 and the limit is set to 10, the method will retrieve items 11 through 20 from the list of items returned. Default: 0',
      }),
    ),
    prev: t.Optional(
      t.String({ description: 'The relative path to the previous set of results.' }),
    ),
    total: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of matches for the specified search criteria.',
      }),
    ),
  },
  { description: 'The result set for the event item search.' },
)

export const EventSearchResponseSchema = t.Object(
  {
    events: t.Optional(
      t.Array(EventSchema, { description: 'A list of results that match the search criteria.' }),
    ),
    href: t.Optional(t.String({ description: 'The relative path to the current set of results.' })),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The maximum number of items, from the current result set, returned on a single page. Default: 20',
      }),
    ),
    next: t.Optional(t.String({ description: 'The relative path to the next set of results.' })),
    offset: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of items that will be skipped in the result set. This is used with the limit field to control the pagination of the output. For example, if the offset is set to 0 and the limit is set to 10, the method will retrieve items 1 through 10 from the list of items returned. If the offset is set to 10 and the limit is set to 10, the method will retrieve items 11 through 20 from the list of items returned. Default: 0',
      }),
    ),
    prev: t.Optional(
      t.String({ description: 'The relative path to the previous set of results.' }),
    ),
    total: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of matches for the specified search criteria.',
      }),
    ),
  },
  { description: 'The result set for the specified event search criteria.' },
)
