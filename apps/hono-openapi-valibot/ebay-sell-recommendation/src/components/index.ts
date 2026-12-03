import * as v from 'valibot'

export const BidPercentagesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        basis: v.pipe(
          v.string(),
          v.description(
            "The basis by which the ad rate is calculated. Valid Values: ITEM and TRENDING For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/recommendation/types/api:Basis'>eBay API documentation</a>",
          ),
        ),
        value: v.pipe(
          v.string(),
          v.description(
            'The bid percentage data is a single precision value, as calculated by the associated basis. In Promoted listings ad campaigns, the bid percentage (also known as the ad rate) is a user-defined value that sets the level that eBay raises the visibility of the listing in the marketplace. It is also the rate that is used to calculate the Promoted Listings fee. Minimum value: 1.0 &nbsp; Maximum value: 100.0',
          ),
        ),
      }),
    ),
    v.description('A complex type that returns data related to Promoted Listings bid percentages.'),
  ),
  v.metadata({ ref: 'BidPercentages' }),
)

export type BidPercentages = v.InferOutput<typeof BidPercentagesSchema>

export const AdSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bidPercentages: v.pipe(
          v.array(BidPercentagesSchema),
          v.description(
            'This field returns information that you can use to configure the bidPercentage field in a Promoted Listings campaign. Note: Currently, ITEM and TRENDING are the only supported bid percentage types. The ITEM suggested bid percentages are tailored to each of your items and are designed to help you stay competitive while finding an optimal balance between performance and cost. The recommendations are calculated based on a variety of factors that may include item attributes, seasonality, past performance, and current competition for each of your listings. The TRENDING suggested bid percentages are calculated by reviewing the category level average ad rates in the marketplace. Setting the bidPercentage of your ad campaign based on these rate recommendations will help the items in the campaign be competitive with other items in the marketplace by improving their chances of being displayed more often in the marketplace.',
          ),
        ),
        promoteWithAd: v.pipe(
          v.string(),
          v.description(
            "An enum whose values describe whether or not eBay recommends you place the associated listing in a Promoted Listings ad campaign. IDs deemed RECOMMENDED by eBay are the listings with the highest potential of benefiting from being promoted. The recommendation calculation is based on marketplace trends, like buyer demand and the competition in the item&rsquo;s category. Note: A promoteWithAd value cannot be calculated for listings that are part of Promoted Listings campaigns. Because of this, if you call findListingRecommendations with a specific set of listing IDs, the promoteWithAd field is not returned for any of the listings that are involved in a promotion. However, as long as they are eligible, the trending bidPercentage is returned for all specified listings, even if they are part of an ad campaign. For implementation help, refer to <a href='https://developer.ebay.com/api-docs/sell/recommendation/types/api:PromoteWithAd'>eBay API documentation</a>",
          ),
        ),
      }),
    ),
    v.description(
      'A complex type that contains recommendations and information on how to configure Promoted Listings ad campaigns.',
    ),
  ),
  v.metadata({ ref: 'Ad' }),
)

export type Ad = v.InferOutput<typeof AdSchema>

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

export const FindListingRecommendationRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        listingIds: v.pipe(
          v.array(v.string()),
          v.description(
            'A comma-separated list of listing IDs for which you want Promoted Listings ad configuration information. Currently, this method accepts only listingId values from the Trading API. Max: 500 listing IDs',
          ),
        ),
      }),
    ),
    v.description(
      'An list of listing ID values for which you want Promoted Listings ad configuration information.',
    ),
  ),
  v.metadata({ ref: 'FindListingRecommendationRequest' }),
)

export type FindListingRecommendationRequest = v.InferOutput<
  typeof FindListingRecommendationRequestSchema
>

export const MarketingRecommendationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ad: v.pipe(
          AdSchema,
          v.description(
            'An object that contains Promoted Listings recommendations and information related to the associated listing ID.',
          ),
        ),
        message: v.pipe(
          v.string(),
          v.description('A message that can conditionally accompany the listing information.'),
        ),
      }),
    ),
    v.description(
      'A complex type that contains information about how a seller can improve their listing configurations. The AD object contains Promoted Listings recommendations and information, which the seller can use to improve buyer conversions. The response can also contain an optional message about the returned data.',
    ),
  ),
  v.metadata({ ref: 'MarketingRecommendation' }),
)

export type MarketingRecommendation = v.InferOutput<typeof MarketingRecommendationSchema>

export const ListingRecommendationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        listingId: v.pipe(
          v.string(),
          v.description(
            'An ID that identifies the active listing associated with the eBay recommendations.',
          ),
        ),
        marketing: v.pipe(
          MarketingRecommendationSchema,
          v.description(
            'This return object provides the eBay recommendations and information related to the associated listing ID. The container currently returns the AD recommendation type, which contains information that sellers can use to configure Promoted Listings ad campaigns. This container is returned with each ListingRecommendation object, except when: The listing ID is not eligible for Promoted Listings The listing ID is currently in a Promoted Listings campaign The listing ID is invalid',
          ),
        ),
      }),
    ),
    v.description(
      'A complex type that contains the ID of an actively listed item and a set of related listing recommendations. The recommendations contain information the seller can use to optimize their listing configurations.',
    ),
  ),
  v.metadata({ ref: 'ListingRecommendation' }),
)

export type ListingRecommendation = v.InferOutput<typeof ListingRecommendationSchema>

export const PagedListingRecommendationCollectionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        href: v.pipe(
          v.string(),
          v.description('The URI of the current page of results from the result set.'),
        ),
        limit: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The number of items returned on a single page from the result set. This value can be set in the request with the limit query parameter.',
          ),
        ),
        listingRecommendations: v.pipe(
          v.array(ListingRecommendationSchema),
          v.description(
            'Returns a list of listingRecommendations, where each element in the list offers recommendations for the associated listingId. Which elements are returned depend on how you structure the request. For example, if you request recommendations for all of a sellers listings (by leaving the request payload empty), ad recommendations are returned only for those listings where promoteWithAd is set to RECOMMENDED.',
          ),
        ),
        next: v.pipe(
          v.string(),
          v.description(
            'The URI for the following page of results. This value is returned only if there is an additional page of results to display from the result set. Max length: 2048',
          ),
        ),
        offset: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The number of results skipped in the result set before listing the first returned result. This value can be set in the request with the offset query parameter. Note: The items in a paginated result set use a zero-based list where the first item in the list has an offset of 0.',
          ),
        ),
        prev: v.pipe(
          v.string(),
          v.description(
            'The URI for the preceding page of results. This value is returned only if there is a previous page of results to display from the result set. Max length: 2048',
          ),
        ),
        total: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The total number of items retrieved in the result set. If no items are found, this field is returned with a value of 0.',
          ),
        ),
      }),
    ),
    v.description(
      'The high-level object used to return a set of Promoted Listings ad recommendations.',
    ),
  ),
  v.metadata({ ref: 'PagedListingRecommendationCollection' }),
)

export type PagedListingRecommendationCollection = v.InferOutput<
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
