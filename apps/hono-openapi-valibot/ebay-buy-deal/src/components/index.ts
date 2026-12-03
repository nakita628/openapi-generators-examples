import * as v from 'valibot'

export const AmountSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        currency: v.pipe(
          v.string(),
          v.description(
            "The three-letter ISO 4217 code representing the currency of the amount in the value field. Default: The currency of the authenticated user's country. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/buy/deal/types/bas:CurrencyCodeEnum'>eBay API documentation</a>",
          ),
        ),
        value: v.pipe(
          v.string(),
          v.description('The monetary value, in the currency specified by the currency field.'),
        ),
      }),
    ),
    v.description('The currency and value of the item.'),
  ),
  v.metadata({ ref: 'Amount' }),
)

export type Amount = v.InferOutput<typeof AmountSchema>

export const TermsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fullText: v.pipe(v.string(), v.description('A full-text description of the terms.')),
        summary: v.pipe(v.string(), v.description('A summarized description of the terms.')),
      }),
    ),
    v.description('The terms for the event, provided in a full-text description and summary.'),
  ),
  v.metadata({ ref: 'Terms' }),
)

export type Terms = v.InferOutput<typeof TermsSchema>

export const CouponSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        redemptionCode: v.pipe(v.string(), v.description('The coupon code.')),
        terms: v.pipe(TermsSchema, v.description('The terms of use associated with the coupon.')),
      }),
    ),
    v.description('The details for the coupon available for the item.'),
  ),
  v.metadata({ ref: 'Coupon' }),
)

export type Coupon = v.InferOutput<typeof CouponSchema>

export const ImageSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        height: v.pipe(v.string(), v.description('The height of the image.')),
        imageUrl: v.pipe(v.string(), v.description('The relative path to the image location.')),
        text: v.pipe(v.string(), v.description('The text associated with the image.')),
        width: v.pipe(v.string(), v.description('The width of the image.')),
      }),
    ),
    v.description('The type that defines the details of an image, such as size and URL.'),
  ),
  v.metadata({ ref: 'Image' }),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const MarketingPriceSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        discountAmount: v.pipe(
          AmountSchema,
          v.description('The monetary value of the seller discount.'),
        ),
        discountPercentage: v.pipe(
          v.string(),
          v.description(
            'The percentage of the seller discount based on the value returned in the originalPrice field.',
          ),
        ),
        originalPrice: v.pipe(
          AmountSchema,
          v.description('The monetary value of the item prior to the discount.'),
        ),
        priceTreatment: v.pipe(
          v.string(),
          v.description(
            "The pricing treatment (discount) that was applied to the price of the item. Note: The pricing treatment affects how and where the discounted price can be displayed. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/buy/deal/types/api:PriceTreatmentEnum'>eBay API documentation</a>",
          ),
        ),
      }),
    ),
    v.description('A type that describes the seller discount.'),
  ),
  v.metadata({ ref: 'MarketingPrice' }),
)

export type MarketingPrice = v.InferOutput<typeof MarketingPriceSchema>

export const ShippingOptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        shippingCost: v.pipe(
          AmountSchema,
          v.description(
            'The final shipping cost for all items after all discounts are applied. Note: The price does include the value-added tax (VAT) for applicable jurisdictions when requested from supported marketplaces. In this case, users must pass the X-EBAY-C-MARKETPLACE-ID request header specifying the supported marketplace (such as EBAY_GB) to see the VAT-inclusive pricing. For more information on VAT, refer to VAT Obligations in the EU.',
          ),
        ),
        shippingCostType: v.pipe(
          v.string(),
          v.description(
            'The class of the shipping cost. Valid Values: FIXED or CALCULATED Code so that your app gracefully handles any future changes to this list.',
          ),
        ),
      }),
    ),
    v.description(
      'The details provided for the shipping provider, such as shipping cost and type.',
    ),
  ),
  v.metadata({ ref: 'ShippingOption' }),
)

export type ShippingOption = v.InferOutput<typeof ShippingOptionSchema>

export const DealItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        additionalImages: v.pipe(
          v.array(ImageSchema),
          v.description('The additional images for the deal item.'),
        ),
        categoryAncestorIds: v.pipe(
          v.array(v.string()),
          v.description('The IDs of the ancestors for the primary category.'),
        ),
        categoryId: v.pipe(
          v.string(),
          v.description(
            'The ID of the leaf category for the deal item. A leaf category is the lowest level in a category and has no children.',
          ),
        ),
        commissionable: v.pipe(
          v.boolean(),
          v.description('A boolean value specifying whether the listing has commission.'),
        ),
        dealAffiliateWebUrl: v.pipe(
          v.string(),
          v.description('The deal associated with the item with affiliate attribution.'),
        ),
        dealEndDate: v.pipe(v.string(), v.description('The date after which the deal ends.')),
        dealStartDate: v.pipe(v.string(), v.description('The date on which the deal starts.')),
        dealWebUrl: v.pipe(
          v.string(),
          v.description('The web URL for the deal associated with the item.'),
        ),
        energyEfficiencyClass: v.pipe(
          v.string(),
          v.description('A string value specifying the Energy Efficiency class.'),
        ),
        image: v.pipe(ImageSchema, v.description('The primary image for the deal item.')),
        itemAffiliateWebUrl: v.pipe(
          v.string(),
          v.description('The item web URL with affiliate attribution.'),
        ),
        itemGroupId: v.pipe(
          v.string(),
          v.description(
            'The unique identifier for the deal item group. This is the parent item ID for the seller-defined variations. Note: This field is returned for multiple-SKU items.',
          ),
        ),
        itemGroupType: v.pipe(
          v.string(),
          v.description(
            "An enumeration value that indicates the type of item group. An item group contains items that have various aspect differences, such as color, size, or storage capacity. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/buy/deal/types/api:ItemGroupTypeEnum'>eBay API documentation</a>",
          ),
        ),
        itemId: v.pipe(
          v.string(),
          v.description(
            'The unique identifier for the deal item. Note: This field is only returned for single-SKU items.',
          ),
        ),
        itemWebUrl: v.pipe(v.string(), v.description('The web URL for the deal item.')),
        legacyItemId: v.pipe(
          v.string(),
          v.description('The legacy item ID associated with the deal item.'),
        ),
        marketingPrice: v.pipe(
          MarketingPriceSchema,
          v.description(
            'The original price for the deal item, and the discount amount and percentage.',
          ),
        ),
        price: v.pipe(
          AmountSchema,
          v.description(
            'The price for the deal item. Note: The price does include the value-added tax (VAT) for applicable jurisdictions when requested from supported marketplaces. In this case, users must pass the X-EBAY-C-MARKETPLACE-ID request header specifying the supported marketplace (such as EBAY_GB) to see the VAT-inclusive pricing. For more information on VAT, refer to VAT Obligations in the EU.',
          ),
        ),
        qualifiedPrograms: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.description(
                " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/buy/deal/types/api:ProgramEnum'>eBay API documentation</a>",
              ),
            ),
          ),
          v.description('A list of programs applicable to the item.'),
        ),
        shippingOptions: v.pipe(
          v.array(ShippingOptionSchema),
          v.description('The cost required to ship the deal item.'),
        ),
        title: v.pipe(v.string(), v.description('The title of the deal item.')),
        unitPrice: v.pipe(
          AmountSchema,
          v.description(
            'The price per unit for the deal item. Some European countries require listings for certain types of products to include the price per unit so that buyers can accurately compare prices. For example: &quot;unitPricingMeasure&quot;: &quot;100g&quot;, &quot;unitPrice&quot;: { &nbsp;&nbsp;&quot;value&quot;: &quot;7.99&quot;, &nbsp;&nbsp;&quot;currency&quot;: &quot;GBP&quot;',
          ),
        ),
        unitPricingMeasure: v.pipe(
          v.string(),
          v.description(
            'The designation used to specify the quantity of the deal item, such as size, weight, volume, and count. This helps buyers compare prices. For example, the following tells the buyer that the item is 7.99 per 100 grams. &quot;unitPricingMeasure&quot;: &quot;100g&quot;, &quot;unitPrice&quot;: { &nbsp;&nbsp;&quot;value&quot;: &quot;7.99&quot;, &nbsp;&nbsp;&quot;currency&quot;: &quot;GBP&quot;',
          ),
        ),
      }),
    ),
    v.description('The detailed data returned for the deal item.'),
  ),
  v.metadata({ ref: 'DealItem' }),
)

export type DealItem = v.InferOutput<typeof DealItemSchema>

export const DealItemSearchResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dealItems: v.pipe(
          v.array(DealItemSchema),
          v.description('A list of deal items that match the search criteria.'),
        ),
        href: v.pipe(v.string(), v.description('The relative path to the current set of results.')),
        limit: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The maximum number of items, from the current result set, returned on a single page. Default: 20',
          ),
        ),
        next: v.pipe(v.string(), v.description('The relative path to the next set of results.')),
        offset: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The number of items that will be skipped in the result set. This is used with the limit field to control the pagination of the output. For example, if the offset is set to 0 and the limit is set to 10, the method will retrieve items 1 through 10 from the list of items returned. If the offset is set to 10 and the limit is set to 10, the method will retrieve items 11 through 20 from the list of items returned. Default: 0',
          ),
        ),
        prev: v.pipe(
          v.string(),
          v.description('The relative path to the previous set of results.'),
        ),
        total: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The total number of matches for the search criteria.'),
        ),
      }),
    ),
    v.description('The result set for the deal item search.'),
  ),
  v.metadata({ ref: 'DealItemSearchResponse' }),
)

export type DealItemSearchResponse = v.InferOutput<typeof DealItemSearchResponseSchema>

export const ErrorParameterSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('The object of the error.')),
      value: v.pipe(v.string(), v.description('The value of the object.')),
    }),
  ),
  v.metadata({ ref: 'ErrorParameter' }),
)

export type ErrorParameter = v.InferOutput<typeof ErrorParameterSchema>

export const ErrorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        category: v.pipe(v.string(), v.description('Identifies the type of erro.')),
        domain: v.pipe(
          v.string(),
          v.description(
            'Name for the primary system where the error occurred. This is relevant for application errors.',
          ),
        ),
        errorId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('A unique number to identify the error.'),
        ),
        inputRefIds: v.pipe(
          v.array(v.string()),
          v.description('An array of request elements most closely associated to the error.'),
        ),
        longMessage: v.pipe(v.string(), v.description('A more detailed explanation of the error.')),
        message: v.pipe(
          v.string(),
          v.description(
            "Information on how to correct the problem, in the end user's terms and language where applicable.",
          ),
        ),
        outputRefIds: v.pipe(
          v.array(v.string()),
          v.description('An array of request elements most closely associated to the error.'),
        ),
        parameters: v.pipe(
          v.array(ErrorParameterSchema),
          v.description(
            'An array of name/value pairs that describe details the error condition. These are useful when multiple errors are returned.',
          ),
        ),
        subdomain: v.pipe(
          v.string(),
          v.description(
            'Further helps indicate which subsystem the error is coming from. System subcategories include: Initialization, Serialization, Security, Monitoring, Rate Limiting, etc.',
          ),
        ),
      }),
    ),
    v.description('This type defines the fields that can be returned in an error.'),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const EventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        applicableCoupons: v.pipe(
          v.array(CouponSchema),
          v.description('A list of coupons associated with the event.'),
        ),
        description: v.pipe(v.string(), v.description('The event description.')),
        endDate: v.pipe(v.string(), v.description('The end date for the event.')),
        eventAffiliateWebUrl: v.pipe(
          v.string(),
          v.description(
            'The URL of the View Event page for the event, which includes the affiliate tracking ID.',
          ),
        ),
        eventId: v.pipe(v.string(), v.description('The unique identifier for the event.')),
        eventWebUrl: v.pipe(v.string(), v.description('The web URL for the event.')),
        images: v.pipe(v.array(ImageSchema), v.description('The images for the event.')),
        startDate: v.pipe(v.string(), v.description('The start date for the event.')),
        terms: v.pipe(TermsSchema, v.description('The terms associated with the event.')),
        title: v.pipe(v.string(), v.description('The title of the event.')),
      }),
    ),
    v.description('The result set for the event search.'),
  ),
  v.metadata({ ref: 'Event' }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const EventItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        additionalImages: v.pipe(
          v.array(ImageSchema),
          v.description('The additional images for the event item.'),
        ),
        categoryAncestorIds: v.pipe(
          v.array(v.string()),
          v.description('The IDs of the ancestors for the primary category.'),
        ),
        categoryId: v.pipe(
          v.string(),
          v.description(
            'The ID of the leaf category for the event item. A leaf category is the lowest level in a category and has no children.',
          ),
        ),
        energyEfficiencyClass: v.pipe(
          v.string(),
          v.description('A string value specifying the Energy Efficiency class.'),
        ),
        eventId: v.pipe(
          v.string(),
          v.description('The unique event identifier associated with the item.'),
        ),
        image: v.pipe(ImageSchema, v.description('The image for the event item.')),
        itemAffiliateWebUrl: v.pipe(
          v.string(),
          v.description('The item web URL with affiliate attribution.'),
        ),
        itemGroupId: v.pipe(
          v.string(),
          v.description(
            'The unique identifier for the event item group. This is the parent item ID for the seller-defined variations. Note: This field is returned for multiple-SKU items.',
          ),
        ),
        itemGroupType: v.pipe(
          v.string(),
          v.description(
            "An enumeration value that indicates the type of item group. An item group contains items that have various aspect differences, such as color, size, or storage capacity. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/buy/deal/types/api:ItemGroupTypeEnum'>eBay API documentation</a>",
          ),
        ),
        itemId: v.pipe(
          v.string(),
          v.description(
            'The unique identifier for the event item. Note: This field is only returned for single-SKU items.',
          ),
        ),
        itemWebUrl: v.pipe(v.string(), v.description('The web URL for the event item.')),
        legacyItemId: v.pipe(
          v.string(),
          v.description('The legacy item ID associated with the event item.'),
        ),
        marketingPrice: v.pipe(
          MarketingPriceSchema,
          v.description(
            'The original price for the event item, and the discount amount and percentage.',
          ),
        ),
        price: v.pipe(AmountSchema, v.description('The applicable price for the event item.')),
        qualifiedPrograms: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.description(
                " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/buy/deal/types/api:ProgramEnum'>eBay API documentation</a>",
              ),
            ),
          ),
          v.description('A list of programs applicable to the event item.'),
        ),
        shippingOptions: v.pipe(
          v.array(ShippingOptionSchema),
          v.description('The cost required to ship the event item.'),
        ),
        title: v.pipe(v.string(), v.description('The title of the event item.')),
        unitPrice: v.pipe(
          AmountSchema,
          v.description(
            'The price per unit for the event item. Some European countries require listings for certain types of products to include the price per unit so that buyers can accurately compare prices. For example: &quot;unitPricingMeasure&quot;: &quot;100g&quot;, &quot;unitPrice&quot;: { &nbsp;&nbsp;&quot;value&quot;: &quot;7.99&quot;, &nbsp;&nbsp;&quot;currency&quot;: &quot;GBP&quot;',
          ),
        ),
        unitPricingMeasure: v.pipe(
          v.string(),
          v.description(
            'The designation used to specify the quantity of the event item, such as size, weight, volume, and count. This helps buyers compare prices. For example, the following tells the buyer that the item is 7.99 per 100 grams. &quot;unitPricingMeasure&quot;: &quot;100g&quot;, &quot;unitPrice&quot;: { &nbsp;&nbsp;&quot;value&quot;: &quot;7.99&quot;, &nbsp;&nbsp;&quot;currency&quot;: &quot;GBP&quot;',
          ),
        ),
      }),
    ),
    v.description('The detailed data returned for the event item.'),
  ),
  v.metadata({ ref: 'EventItem' }),
)

export type EventItem = v.InferOutput<typeof EventItemSchema>

export const EventItemSearchResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        eventItems: v.pipe(
          v.array(EventItemSchema),
          v.description('A list of event items that match the search criteria.'),
        ),
        href: v.pipe(v.string(), v.description('The relative path to the current set of results.')),
        limit: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The maximum number of items, from the current result set, returned on a single page. Default: 20',
          ),
        ),
        next: v.pipe(v.string(), v.description('The relative path to the next set of results.')),
        offset: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The number of items that will be skipped in the result set. This is used with the limit field to control the pagination of the output. For example, if the offset is set to 0 and the limit is set to 10, the method will retrieve items 1 through 10 from the list of items returned. If the offset is set to 10 and the limit is set to 10, the method will retrieve items 11 through 20 from the list of items returned. Default: 0',
          ),
        ),
        prev: v.pipe(
          v.string(),
          v.description('The relative path to the previous set of results.'),
        ),
        total: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The total number of matches for the specified search criteria.'),
        ),
      }),
    ),
    v.description('The result set for the event item search.'),
  ),
  v.metadata({ ref: 'EventItemSearchResponse' }),
)

export type EventItemSearchResponse = v.InferOutput<typeof EventItemSearchResponseSchema>

export const EventSearchResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        events: v.pipe(
          v.array(EventSchema),
          v.description('A list of results that match the search criteria.'),
        ),
        href: v.pipe(v.string(), v.description('The relative path to the current set of results.')),
        limit: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The maximum number of items, from the current result set, returned on a single page. Default: 20',
          ),
        ),
        next: v.pipe(v.string(), v.description('The relative path to the next set of results.')),
        offset: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The number of items that will be skipped in the result set. This is used with the limit field to control the pagination of the output. For example, if the offset is set to 0 and the limit is set to 10, the method will retrieve items 1 through 10 from the list of items returned. If the offset is set to 10 and the limit is set to 10, the method will retrieve items 11 through 20 from the list of items returned. Default: 0',
          ),
        ),
        prev: v.pipe(
          v.string(),
          v.description('The relative path to the previous set of results.'),
        ),
        total: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The total number of matches for the specified search criteria.'),
        ),
      }),
    ),
    v.description('The result set for the specified event search criteria.'),
  ),
  v.metadata({ ref: 'EventSearchResponse' }),
)

export type EventSearchResponse = v.InferOutput<typeof EventSearchResponseSchema>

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
