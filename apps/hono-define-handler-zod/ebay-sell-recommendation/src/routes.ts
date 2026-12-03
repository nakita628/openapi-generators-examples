import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BidPercentagesSchema = z
  .object({
    basis: z
      .string()
      .meta({
        description:
          "The basis by which the ad rate is calculated. Valid Values: ITEM and TRENDING For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/recommendation/types/api:Basis'>eBay API documentation</a>",
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description:
          'The bid percentage data is a single precision value, as calculated by the associated basis. In Promoted listings ad campaigns, the bid percentage (also known as the ad rate) is a user-defined value that sets the level that eBay raises the visibility of the listing in the marketplace. It is also the rate that is used to calculate the Promoted Listings fee. Minimum value: 1.0 &nbsp; Maximum value: 100.0',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A complex type that returns data related to Promoted Listings bid percentages.',
  })

export type BidPercentages = z.infer<typeof BidPercentagesSchema>

export const AdSchema = z
  .object({
    bidPercentages: z
      .array(BidPercentagesSchema)
      .meta({
        description:
          'This field returns information that you can use to configure the bidPercentage field in a Promoted Listings campaign. Note: Currently, ITEM and TRENDING are the only supported bid percentage types. The ITEM suggested bid percentages are tailored to each of your items and are designed to help you stay competitive while finding an optimal balance between performance and cost. The recommendations are calculated based on a variety of factors that may include item attributes, seasonality, past performance, and current competition for each of your listings. The TRENDING suggested bid percentages are calculated by reviewing the category level average ad rates in the marketplace. Setting the bidPercentage of your ad campaign based on these rate recommendations will help the items in the campaign be competitive with other items in the marketplace by improving their chances of being displayed more often in the marketplace.',
      })
      .exactOptional(),
    promoteWithAd: z
      .string()
      .meta({
        description:
          "An enum whose values describe whether or not eBay recommends you place the associated listing in a Promoted Listings ad campaign. IDs deemed RECOMMENDED by eBay are the listings with the highest potential of benefiting from being promoted. The recommendation calculation is based on marketplace trends, like buyer demand and the competition in the item&rsquo;s category. Note: A promoteWithAd value cannot be calculated for listings that are part of Promoted Listings campaigns. Because of this, if you call findListingRecommendations with a specific set of listing IDs, the promoteWithAd field is not returned for any of the listings that are involved in a promotion. However, as long as they are eligible, the trending bidPercentage is returned for all specified listings, even if they are part of an ad campaign. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/recommendation/types/api:PromoteWithAd'>eBay API documentation</a>",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that contains recommendations and information on how to configure Promoted Listings ad campaigns.',
  })

export type Ad = z.infer<typeof AdSchema>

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

export const FindListingRecommendationRequestSchema = z
  .object({
    listingIds: z
      .array(z.string())
      .meta({
        description:
          'A comma-separated list of listing IDs for which you want Promoted Listings ad configuration information. Currently, this method accepts only listingId values from the Trading API. Max: 500 listing IDs',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An list of listing ID values for which you want Promoted Listings ad configuration information.',
  })

export type FindListingRecommendationRequest = z.infer<
  typeof FindListingRecommendationRequestSchema
>

export const MarketingRecommendationSchema = z
  .object({
    ad: AdSchema.meta({
      description:
        'An object that contains Promoted Listings recommendations and information related to the associated listing ID.',
    }).exactOptional(),
    message: z
      .string()
      .meta({ description: 'A message that can conditionally accompany the listing information.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that contains information about how a seller can improve their listing configurations. The AD object contains Promoted Listings recommendations and information, which the seller can use to improve buyer conversions. The response can also contain an optional message about the returned data.',
  })

export type MarketingRecommendation = z.infer<typeof MarketingRecommendationSchema>

export const ListingRecommendationSchema = z
  .object({
    listingId: z
      .string()
      .meta({
        description:
          'An ID that identifies the active listing associated with the eBay recommendations.',
      })
      .exactOptional(),
    marketing: MarketingRecommendationSchema.meta({
      description:
        'This return object provides the eBay recommendations and information related to the associated listing ID. The container currently returns the AD recommendation type, which contains information that sellers can use to configure Promoted Listings ad campaigns. This container is returned with each ListingRecommendation object, except when: The listing ID is not eligible for Promoted Listings The listing ID is currently in a Promoted Listings campaign The listing ID is invalid',
    }).exactOptional(),
  })
  .meta({
    description:
      'A complex type that contains the ID of an actively listed item and a set of related listing recommendations. The recommendations contain information the seller can use to optimize their listing configurations.',
  })

export type ListingRecommendation = z.infer<typeof ListingRecommendationSchema>

export const PagedListingRecommendationCollectionSchema = z
  .object({
    href: z
      .string()
      .meta({ description: 'The URI of the current page of results from the result set.' })
      .exactOptional(),
    limit: z
      .int32()
      .meta({
        description:
          'The number of items returned on a single page from the result set. This value can be set in the request with the limit query parameter.',
      })
      .exactOptional(),
    listingRecommendations: z
      .array(ListingRecommendationSchema)
      .meta({
        description:
          'Returns a list of listingRecommendations, where each element in the list offers recommendations for the associated listingId. Which elements are returned depend on how you structure the request. For example, if you request recommendations for all of a sellers listings (by leaving the request payload empty), ad recommendations are returned only for those listings where promoteWithAd is set to RECOMMENDED.',
      })
      .exactOptional(),
    next: z
      .string()
      .meta({
        description:
          'The URI for the following page of results. This value is returned only if there is an additional page of results to display from the result set. Max length: 2048',
      })
      .exactOptional(),
    offset: z
      .int32()
      .meta({
        description:
          'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the offset query parameter. Note: The items in a paginated result set use a zero-based list where the first item in the list has an offset of 0.',
      })
      .exactOptional(),
    prev: z
      .string()
      .meta({
        description:
          'The URI for the preceding page of results. This value is returned only if there is a previous page of results to display from the result set. Max length: 2048',
      })
      .exactOptional(),
    total: z
      .int32()
      .meta({
        description:
          'The total number of items retrieved in the result set. If no items are found, this field is returned with a value of 0.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The high-level object used to return a set of Promoted Listings ad recommendations.',
  })

export type PagedListingRecommendationCollection = z.infer<
  typeof PagedListingRecommendationCollectionSchema
>

export const ApiAuthSecurityScheme = {
  description:
    'The security definitions for this API. Please check individual operations for applicable scopes.',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://auth.ebay.com/oauth2/authorize',
      scopes: {
        'https://api.ebay.com/oauth/api_scope/sell.inventory':
          'View and manage your inventory and offers',
      },
      tokenUrl: 'https://api.ebay.com/identity/v1/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const postFindHandler = defineHandler({
  query: z.object({
    filter: z.string().exactOptional(),
    limit: z.string().exactOptional(),
    offset: z.string().exactOptional(),
  }),
  header: z.object({ 'x-ebay-c-marketplace-id': z.string() }),
  json: FindListingRecommendationRequestSchema,
})
