import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AmountSchema = z
  .object({
    currency: z
      .string()
      .meta({
        description:
          "The three-letter ISO 4217 code representing the currency of the amount in the value field. Default: The currency of the authenticated user's country. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/buy/deal/types/bas:CurrencyCodeEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    value: z
      .string()
      .meta({ description: 'The monetary value, in the currency specified by the currency field.' })
      .exactOptional(),
  })
  .meta({ description: 'The currency and value of the item.' })

export type Amount = z.infer<typeof AmountSchema>

export const TermsSchema = z
  .object({
    fullText: z
      .string()
      .meta({ description: 'A full-text description of the terms.' })
      .exactOptional(),
    summary: z
      .string()
      .meta({ description: 'A summarized description of the terms.' })
      .exactOptional(),
  })
  .meta({
    description: 'The terms for the event, provided in a full-text description and summary.',
  })

export type Terms = z.infer<typeof TermsSchema>

export const CouponSchema = z
  .object({
    redemptionCode: z.string().meta({ description: 'The coupon code.' }).exactOptional(),
    terms: TermsSchema.meta({
      description: 'The terms of use associated with the coupon.',
    }).exactOptional(),
  })
  .meta({ description: 'The details for the coupon available for the item.' })

export type Coupon = z.infer<typeof CouponSchema>

export const ImageSchema = z
  .object({
    height: z.string().meta({ description: 'The height of the image.' }).exactOptional(),
    imageUrl: z
      .string()
      .meta({ description: 'The relative path to the image location.' })
      .exactOptional(),
    text: z.string().meta({ description: 'The text associated with the image.' }).exactOptional(),
    width: z.string().meta({ description: 'The width of the image.' }).exactOptional(),
  })
  .meta({ description: 'The type that defines the details of an image, such as size and URL.' })

export type Image = z.infer<typeof ImageSchema>

export const MarketingPriceSchema = z
  .object({
    discountAmount: AmountSchema.meta({
      description: 'The monetary value of the seller discount.',
    }).exactOptional(),
    discountPercentage: z
      .string()
      .meta({
        description:
          'The percentage of the seller discount based on the value returned in the originalPrice field.',
      })
      .exactOptional(),
    originalPrice: AmountSchema.meta({
      description: 'The monetary value of the item prior to the discount.',
    }).exactOptional(),
    priceTreatment: z
      .string()
      .meta({
        description:
          "The pricing treatment (discount) that was applied to the price of the item. Note: The pricing treatment affects how and where the discounted price can be displayed. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/buy/deal/types/api:PriceTreatmentEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
  })
  .meta({ description: 'A type that describes the seller discount.' })

export type MarketingPrice = z.infer<typeof MarketingPriceSchema>

export const ShippingOptionSchema = z
  .object({
    shippingCost: AmountSchema.meta({
      description:
        'The final shipping cost for all items after all discounts are applied. Note: The price does include the value-added tax (VAT) for applicable jurisdictions when requested from supported marketplaces. In this case, users must pass the X-EBAY-C-MARKETPLACE-ID request header specifying the supported marketplace (such as EBAY_GB) to see the VAT-inclusive pricing. For more information on VAT, refer to VAT Obligations in the EU.',
    }).exactOptional(),
    shippingCostType: z
      .string()
      .meta({
        description:
          'The class of the shipping cost. Valid Values: FIXED or CALCULATED Code so that your app gracefully handles any future changes to this list.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'The details provided for the shipping provider, such as shipping cost and type.',
  })

export type ShippingOption = z.infer<typeof ShippingOptionSchema>

export const DealItemSchema = z
  .object({
    additionalImages: z
      .array(ImageSchema)
      .meta({ description: 'The additional images for the deal item.' })
      .exactOptional(),
    categoryAncestorIds: z
      .array(z.string())
      .meta({ description: 'The IDs of the ancestors for the primary category.' })
      .exactOptional(),
    categoryId: z
      .string()
      .meta({
        description:
          'The ID of the leaf category for the deal item. A leaf category is the lowest level in a category and has no children.',
      })
      .exactOptional(),
    commissionable: z
      .boolean()
      .meta({ description: 'A boolean value specifying whether the listing has commission.' })
      .exactOptional(),
    dealAffiliateWebUrl: z
      .string()
      .meta({ description: 'The deal associated with the item with affiliate attribution.' })
      .exactOptional(),
    dealEndDate: z
      .string()
      .meta({ description: 'The date after which the deal ends.' })
      .exactOptional(),
    dealStartDate: z
      .string()
      .meta({ description: 'The date on which the deal starts.' })
      .exactOptional(),
    dealWebUrl: z
      .string()
      .meta({ description: 'The web URL for the deal associated with the item.' })
      .exactOptional(),
    energyEfficiencyClass: z
      .string()
      .meta({ description: 'A string value specifying the Energy Efficiency class.' })
      .exactOptional(),
    image: ImageSchema.meta({
      description: 'The primary image for the deal item.',
    }).exactOptional(),
    itemAffiliateWebUrl: z
      .string()
      .meta({ description: 'The item web URL with affiliate attribution.' })
      .exactOptional(),
    itemGroupId: z
      .string()
      .meta({
        description:
          'The unique identifier for the deal item group. This is the parent item ID for the seller-defined variations. Note: This field is returned for multiple-SKU items.',
      })
      .exactOptional(),
    itemGroupType: z
      .string()
      .meta({
        description:
          "An enumeration value that indicates the type of item group. An item group contains items that have various aspect differences, such as color, size, or storage capacity. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/buy/deal/types/api:ItemGroupTypeEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    itemId: z
      .string()
      .meta({
        description:
          'The unique identifier for the deal item. Note: This field is only returned for single-SKU items.',
      })
      .exactOptional(),
    itemWebUrl: z.string().meta({ description: 'The web URL for the deal item.' }).exactOptional(),
    legacyItemId: z
      .string()
      .meta({ description: 'The legacy item ID associated with the deal item.' })
      .exactOptional(),
    marketingPrice: MarketingPriceSchema.meta({
      description: 'The original price for the deal item, and the discount amount and percentage.',
    }).exactOptional(),
    price: AmountSchema.meta({
      description:
        'The price for the deal item. Note: The price does include the value-added tax (VAT) for applicable jurisdictions when requested from supported marketplaces. In this case, users must pass the X-EBAY-C-MARKETPLACE-ID request header specifying the supported marketplace (such as EBAY_GB) to see the VAT-inclusive pricing. For more information on VAT, refer to VAT Obligations in the EU.',
    }).exactOptional(),
    qualifiedPrograms: z
      .array(
        z
          .string()
          .meta({
            description:
              " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/buy/deal/types/api:ProgramEnum'>eBay API documentation</a>",
          }),
      )
      .meta({ description: 'A list of programs applicable to the item.' })
      .exactOptional(),
    shippingOptions: z
      .array(ShippingOptionSchema)
      .meta({ description: 'The cost required to ship the deal item.' })
      .exactOptional(),
    title: z.string().meta({ description: 'The title of the deal item.' }).exactOptional(),
    unitPrice: AmountSchema.meta({
      description:
        'The price per unit for the deal item. Some European countries require listings for certain types of products to include the price per unit so that buyers can accurately compare prices. For example: &quot;unitPricingMeasure&quot;: &quot;100g&quot;, &quot;unitPrice&quot;: { &nbsp;&nbsp;&quot;value&quot;: &quot;7.99&quot;, &nbsp;&nbsp;&quot;currency&quot;: &quot;GBP&quot;',
    }).exactOptional(),
    unitPricingMeasure: z
      .string()
      .meta({
        description:
          'The designation used to specify the quantity of the deal item, such as size, weight, volume, and count. This helps buyers compare prices. For example, the following tells the buyer that the item is 7.99 per 100 grams. &quot;unitPricingMeasure&quot;: &quot;100g&quot;, &quot;unitPrice&quot;: { &nbsp;&nbsp;&quot;value&quot;: &quot;7.99&quot;, &nbsp;&nbsp;&quot;currency&quot;: &quot;GBP&quot;',
      })
      .exactOptional(),
  })
  .meta({ description: 'The detailed data returned for the deal item.' })

export type DealItem = z.infer<typeof DealItemSchema>

export const DealItemSearchResponseSchema = z
  .object({
    dealItems: z
      .array(DealItemSchema)
      .meta({ description: 'A list of deal items that match the search criteria.' })
      .exactOptional(),
    href: z
      .string()
      .meta({ description: 'The relative path to the current set of results.' })
      .exactOptional(),
    limit: z
      .int32()
      .meta({
        description:
          'The maximum number of items, from the current result set, returned on a single page. Default: 20',
      })
      .exactOptional(),
    next: z
      .string()
      .meta({ description: 'The relative path to the next set of results.' })
      .exactOptional(),
    offset: z
      .int32()
      .meta({
        description:
          'The number of items that will be skipped in the result set. This is used with the limit field to control the pagination of the output. For example, if the offset is set to 0 and the limit is set to 10, the method will retrieve items 1 through 10 from the list of items returned. If the offset is set to 10 and the limit is set to 10, the method will retrieve items 11 through 20 from the list of items returned. Default: 0',
      })
      .exactOptional(),
    prev: z
      .string()
      .meta({ description: 'The relative path to the previous set of results.' })
      .exactOptional(),
    total: z
      .int32()
      .meta({ description: 'The total number of matches for the search criteria.' })
      .exactOptional(),
  })
  .meta({ description: 'The result set for the deal item search.' })

export type DealItemSearchResponse = z.infer<typeof DealItemSearchResponseSchema>

export const ErrorParameterSchema = z.object({
  name: z.string().meta({ description: 'The object of the error.' }).exactOptional(),
  value: z.string().meta({ description: 'The value of the object.' }).exactOptional(),
})

export type ErrorParameter = z.infer<typeof ErrorParameterSchema>

export const ErrorSchema = z
  .object({
    category: z.string().meta({ description: 'Identifies the type of erro.' }).exactOptional(),
    domain: z
      .string()
      .meta({
        description:
          'Name for the primary system where the error occurred. This is relevant for application errors.',
      })
      .exactOptional(),
    errorId: z
      .int32()
      .meta({ description: 'A unique number to identify the error.' })
      .exactOptional(),
    inputRefIds: z
      .array(z.string())
      .meta({ description: 'An array of request elements most closely associated to the error.' })
      .exactOptional(),
    longMessage: z
      .string()
      .meta({ description: 'A more detailed explanation of the error.' })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          "Information on how to correct the problem, in the end user's terms and language where applicable.",
      })
      .exactOptional(),
    outputRefIds: z
      .array(z.string())
      .meta({ description: 'An array of request elements most closely associated to the error.' })
      .exactOptional(),
    parameters: z
      .array(ErrorParameterSchema)
      .meta({
        description:
          'An array of name/value pairs that describe details the error condition. These are useful when multiple errors are returned.',
      })
      .exactOptional(),
    subdomain: z
      .string()
      .meta({
        description:
          'Further helps indicate which subsystem the error is coming from. System subcategories include: Initialization, Serialization, Security, Monitoring, Rate Limiting, etc.',
      })
      .exactOptional(),
  })
  .meta({ description: 'This type defines the fields that can be returned in an error.' })

export type Error = z.infer<typeof ErrorSchema>

export const EventSchema = z
  .object({
    applicableCoupons: z
      .array(CouponSchema)
      .meta({ description: 'A list of coupons associated with the event.' })
      .exactOptional(),
    description: z.string().meta({ description: 'The event description.' }).exactOptional(),
    endDate: z.string().meta({ description: 'The end date for the event.' }).exactOptional(),
    eventAffiliateWebUrl: z
      .string()
      .meta({
        description:
          'The URL of the View Event page for the event, which includes the affiliate tracking ID.',
      })
      .exactOptional(),
    eventId: z
      .string()
      .meta({ description: 'The unique identifier for the event.' })
      .exactOptional(),
    eventWebUrl: z.string().meta({ description: 'The web URL for the event.' }).exactOptional(),
    images: z.array(ImageSchema).meta({ description: 'The images for the event.' }).exactOptional(),
    startDate: z.string().meta({ description: 'The start date for the event.' }).exactOptional(),
    terms: TermsSchema.meta({
      description: 'The terms associated with the event.',
    }).exactOptional(),
    title: z.string().meta({ description: 'The title of the event.' }).exactOptional(),
  })
  .meta({ description: 'The result set for the event search.' })

export type Event = z.infer<typeof EventSchema>

export const EventItemSchema = z
  .object({
    additionalImages: z
      .array(ImageSchema)
      .meta({ description: 'The additional images for the event item.' })
      .exactOptional(),
    categoryAncestorIds: z
      .array(z.string())
      .meta({ description: 'The IDs of the ancestors for the primary category.' })
      .exactOptional(),
    categoryId: z
      .string()
      .meta({
        description:
          'The ID of the leaf category for the event item. A leaf category is the lowest level in a category and has no children.',
      })
      .exactOptional(),
    energyEfficiencyClass: z
      .string()
      .meta({ description: 'A string value specifying the Energy Efficiency class.' })
      .exactOptional(),
    eventId: z
      .string()
      .meta({ description: 'The unique event identifier associated with the item.' })
      .exactOptional(),
    image: ImageSchema.meta({ description: 'The image for the event item.' }).exactOptional(),
    itemAffiliateWebUrl: z
      .string()
      .meta({ description: 'The item web URL with affiliate attribution.' })
      .exactOptional(),
    itemGroupId: z
      .string()
      .meta({
        description:
          'The unique identifier for the event item group. This is the parent item ID for the seller-defined variations. Note: This field is returned for multiple-SKU items.',
      })
      .exactOptional(),
    itemGroupType: z
      .string()
      .meta({
        description:
          "An enumeration value that indicates the type of item group. An item group contains items that have various aspect differences, such as color, size, or storage capacity. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/buy/deal/types/api:ItemGroupTypeEnum'>eBay API documentation</a>",
      })
      .exactOptional(),
    itemId: z
      .string()
      .meta({
        description:
          'The unique identifier for the event item. Note: This field is only returned for single-SKU items.',
      })
      .exactOptional(),
    itemWebUrl: z.string().meta({ description: 'The web URL for the event item.' }).exactOptional(),
    legacyItemId: z
      .string()
      .meta({ description: 'The legacy item ID associated with the event item.' })
      .exactOptional(),
    marketingPrice: MarketingPriceSchema.meta({
      description: 'The original price for the event item, and the discount amount and percentage.',
    }).exactOptional(),
    price: AmountSchema.meta({
      description: 'The applicable price for the event item.',
    }).exactOptional(),
    qualifiedPrograms: z
      .array(
        z
          .string()
          .meta({
            description:
              " For implementation help, refer to <a href='https://developer.ebay.com/api-docs/buy/deal/types/api:ProgramEnum'>eBay API documentation</a>",
          }),
      )
      .meta({ description: 'A list of programs applicable to the event item.' })
      .exactOptional(),
    shippingOptions: z
      .array(ShippingOptionSchema)
      .meta({ description: 'The cost required to ship the event item.' })
      .exactOptional(),
    title: z.string().meta({ description: 'The title of the event item.' }).exactOptional(),
    unitPrice: AmountSchema.meta({
      description:
        'The price per unit for the event item. Some European countries require listings for certain types of products to include the price per unit so that buyers can accurately compare prices. For example: &quot;unitPricingMeasure&quot;: &quot;100g&quot;, &quot;unitPrice&quot;: { &nbsp;&nbsp;&quot;value&quot;: &quot;7.99&quot;, &nbsp;&nbsp;&quot;currency&quot;: &quot;GBP&quot;',
    }).exactOptional(),
    unitPricingMeasure: z
      .string()
      .meta({
        description:
          'The designation used to specify the quantity of the event item, such as size, weight, volume, and count. This helps buyers compare prices. For example, the following tells the buyer that the item is 7.99 per 100 grams. &quot;unitPricingMeasure&quot;: &quot;100g&quot;, &quot;unitPrice&quot;: { &nbsp;&nbsp;&quot;value&quot;: &quot;7.99&quot;, &nbsp;&nbsp;&quot;currency&quot;: &quot;GBP&quot;',
      })
      .exactOptional(),
  })
  .meta({ description: 'The detailed data returned for the event item.' })

export type EventItem = z.infer<typeof EventItemSchema>

export const EventItemSearchResponseSchema = z
  .object({
    eventItems: z
      .array(EventItemSchema)
      .meta({ description: 'A list of event items that match the search criteria.' })
      .exactOptional(),
    href: z
      .string()
      .meta({ description: 'The relative path to the current set of results.' })
      .exactOptional(),
    limit: z
      .int32()
      .meta({
        description:
          'The maximum number of items, from the current result set, returned on a single page. Default: 20',
      })
      .exactOptional(),
    next: z
      .string()
      .meta({ description: 'The relative path to the next set of results.' })
      .exactOptional(),
    offset: z
      .int32()
      .meta({
        description:
          'The number of items that will be skipped in the result set. This is used with the limit field to control the pagination of the output. For example, if the offset is set to 0 and the limit is set to 10, the method will retrieve items 1 through 10 from the list of items returned. If the offset is set to 10 and the limit is set to 10, the method will retrieve items 11 through 20 from the list of items returned. Default: 0',
      })
      .exactOptional(),
    prev: z
      .string()
      .meta({ description: 'The relative path to the previous set of results.' })
      .exactOptional(),
    total: z
      .int32()
      .meta({ description: 'The total number of matches for the specified search criteria.' })
      .exactOptional(),
  })
  .meta({ description: 'The result set for the event item search.' })

export type EventItemSearchResponse = z.infer<typeof EventItemSearchResponseSchema>

export const EventSearchResponseSchema = z
  .object({
    events: z
      .array(EventSchema)
      .meta({ description: 'A list of results that match the search criteria.' })
      .exactOptional(),
    href: z
      .string()
      .meta({ description: 'The relative path to the current set of results.' })
      .exactOptional(),
    limit: z
      .int32()
      .meta({
        description:
          'The maximum number of items, from the current result set, returned on a single page. Default: 20',
      })
      .exactOptional(),
    next: z
      .string()
      .meta({ description: 'The relative path to the next set of results.' })
      .exactOptional(),
    offset: z
      .int32()
      .meta({
        description:
          'The number of items that will be skipped in the result set. This is used with the limit field to control the pagination of the output. For example, if the offset is set to 0 and the limit is set to 10, the method will retrieve items 1 through 10 from the list of items returned. If the offset is set to 10 and the limit is set to 10, the method will retrieve items 11 through 20 from the list of items returned. Default: 0',
      })
      .exactOptional(),
    prev: z
      .string()
      .meta({ description: 'The relative path to the previous set of results.' })
      .exactOptional(),
    total: z
      .int32()
      .meta({ description: 'The total number of matches for the specified search criteria.' })
      .exactOptional(),
  })
  .meta({ description: 'The result set for the specified event search criteria.' })

export type EventSearchResponse = z.infer<typeof EventSearchResponseSchema>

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
  query: z.object({
    category_ids: z.string().exactOptional(),
    commissionable: z.string().exactOptional(),
    delivery_country: z.string().exactOptional(),
    limit: z.string().exactOptional(),
    offset: z.string().exactOptional(),
  }),
  header: z.object({ 'x-ebay-c-marketplace-id': z.string() }),
  response: DealItemSearchResponseSchema,
})

export const getEventHandler = defineHandler({
  query: z.object({ limit: z.string().exactOptional(), offset: z.string().exactOptional() }),
  header: z.object({ 'x-ebay-c-marketplace-id': z.string() }),
  response: EventSearchResponseSchema,
})

export const getEventEventIdHandler = defineHandler({
  param: z.object({ event_id: z.string() }),
  header: z.object({ 'x-ebay-c-marketplace-id': z.string() }),
  response: EventSchema,
})

export const getEventItemHandler = defineHandler({
  query: z.object({
    category_ids: z.string().exactOptional(),
    delivery_country: z.string().exactOptional(),
    event_ids: z.string(),
    limit: z.string().exactOptional(),
    offset: z.string().exactOptional(),
  }),
  header: z.object({ 'x-ebay-c-marketplace-id': z.string() }),
  response: EventItemSearchResponseSchema,
})
