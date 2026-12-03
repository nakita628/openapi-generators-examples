import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ItemIDSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'ItemID' }),
)

export type ItemID = v.InferOutput<typeof ItemIDSchema>

export const ScoreSchema = v.pipe(v.number(), v.metadata({ ref: 'Score' }))

export type Score = v.InferOutput<typeof ScoreSchema>

export const NameSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/),
    v.minCodePoints(1),
    v.maxCodePoints(63),
  ),
  v.metadata({ ref: 'Name' }),
)

export type Name = v.InferOutput<typeof NameSchema>

export const PredictedItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        itemId: v.intersect([
          ItemIDSchema,
          v.pipe(v.any(), v.description('The recommended item ID.')),
        ]),
        score: v.intersect([
          ScoreSchema,
          v.pipe(
            v.any(),
            v.description(
              "A numeric representation of the model's certainty that the item will be the next user selection. For more information on scoring logic, see <a>how-scores-work</a>.",
            ),
          ),
        ]),
        promotionName: v.intersect([
          NameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the promotion that included the predicted item.'),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>An object that identifies an item.</p> <p>The and APIs return a list of <code>PredictedItem</code>s.</p>',
    ),
  ),
  v.metadata({ ref: 'PredictedItem' }),
)

export type PredictedItem = v.InferOutput<typeof PredictedItemSchema>

export const ItemListSchema = v.pipe(v.array(PredictedItemSchema), v.metadata({ ref: 'ItemList' }))

export type ItemList = v.InferOutput<typeof ItemListSchema>

export const RecommendationIDSchema = v.pipe(v.string(), v.metadata({ ref: 'RecommendationID' }))

export type RecommendationID = v.InferOutput<typeof RecommendationIDSchema>

export const GetPersonalizedRankingResponseSchema = v.pipe(
  v.partial(
    v.object({
      personalizedRanking: v.intersect([
        ItemListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of items in order of most likely interest to the user. The maximum is 500.',
          ),
        ),
      ]),
      recommendationId: v.intersect([
        RecommendationIDSchema,
        v.pipe(v.any(), v.description('The ID of the recommendation.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetPersonalizedRankingResponse' }),
)

export type GetPersonalizedRankingResponse = v.InferOutput<
  typeof GetPersonalizedRankingResponseSchema
>

export const AttributeValueSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1000)),
  v.metadata({ ref: 'AttributeValue' }),
)

export type AttributeValue = v.InferOutput<typeof AttributeValueSchema>

export const FilterAttributeValueSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1000)),
  v.metadata({ ref: 'FilterAttributeValue' }),
)

export type FilterAttributeValue = v.InferOutput<typeof FilterAttributeValueSchema>

export const InvalidInputExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidInputException' }),
)

export type InvalidInputException = v.InferOutput<typeof InvalidInputExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const GetRecommendationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      itemList: v.intersect([
        ItemListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of recommendations sorted in descending order by prediction score. There can be a maximum of 500 items in the list.',
          ),
        ),
      ]),
      recommendationId: v.intersect([
        RecommendationIDSchema,
        v.pipe(v.any(), v.description('The ID of the recommendation.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetRecommendationsResponse' }),
)

export type GetRecommendationsResponse = v.InferOutput<typeof GetRecommendationsResponseSchema>

export const PercentPromotedItemsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'PercentPromotedItems' }),
)

export type PercentPromotedItems = v.InferOutput<typeof PercentPromotedItemsSchema>

export const ArnSchema = v.pipe(
  v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):personalize:.*:.*:.+/), v.maxCodePoints(256)),
  v.metadata({ ref: 'Arn' }),
)

export type Arn = v.InferOutput<typeof ArnSchema>

export const FilterValuesSchema = v.pipe(
  v.record(v.string(), FilterAttributeValueSchema),
  v.metadata({ ref: 'FilterValues' }),
)

export type FilterValues = v.InferOutput<typeof FilterValuesSchema>

export const PromotionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.intersect([
          NameSchema,
          v.pipe(v.any(), v.description('The name of the promotion.')),
        ]),
        percentPromotedItems: v.intersect([
          PercentPromotedItemsSchema,
          v.pipe(
            v.any(),
            v.description('The percentage of recommended items to apply the promotion to.'),
          ),
        ]),
        filterArn: v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the filter used by the promotion. This filter defines the criteria for promoted items. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/promoting-items.html#promotion-filters">Promotion filters</a>.',
            ),
          ),
        ]),
        filterValues: v.intersect([
          FilterValuesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The values to use when promoting items. For each placeholder parameter in your promotion\'s filter expression, provide the parameter name (in matching case) as a key and the filter value(s) as the corresponding value. Separate multiple values for one parameter with a comma. </p> <p>For filter expressions that use an <code>INCLUDE</code> element to include items, you must provide values for all parameters that are defined in the expression. For filters with expressions that use an <code>EXCLUDE</code> element to exclude items, you can omit the <code>filter-values</code>. In this case, Amazon Personalize doesn\'t use that portion of the expression to filter recommendations.</p> <p>For more information on creating filters, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering recommendations and user segments</a>.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains information on a promotion. A promotion defines additional business rules that apply to a configurable subset of recommended items.',
    ),
  ),
  v.metadata({ ref: 'Promotion' }),
)

export type Promotion = v.InferOutput<typeof PromotionSchema>

export const AttributeNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[A-Za-z\d_]+/), v.maxCodePoints(150)),
  v.metadata({ ref: 'AttributeName' }),
)

export type AttributeName = v.InferOutput<typeof AttributeNameSchema>

export const ContextSchema = v.pipe(
  v.record(v.string(), AttributeValueSchema),
  v.metadata({ ref: 'Context' }),
)

export type Context = v.InferOutput<typeof ContextSchema>

export const FilterAttributeNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[A-Za-z0-9_]+/), v.maxCodePoints(50)),
  v.metadata({ ref: 'FilterAttributeName' }),
)

export type FilterAttributeName = v.InferOutput<typeof FilterAttributeNameSchema>

export const InputListSchema = v.pipe(v.array(ItemIDSchema), v.metadata({ ref: 'InputList' }))

export type InputList = v.InferOutput<typeof InputListSchema>

export const UserIDSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(256)),
  v.metadata({ ref: 'UserID' }),
)

export type UserID = v.InferOutput<typeof UserIDSchema>

export const GetPersonalizedRankingRequestSchema = v.pipe(
  v.object({
    campaignArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the campaign to use for generating the personalized ranking.',
        ),
      ),
    ]),
    inputList: v.intersect([
      InputListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of items (by <code>itemId</code>) to rank. If an item was not included in the training dataset, the item is appended to the end of the reranked list. The maximum is 500.',
        ),
      ),
    ]),
    userId: v.intersect([
      UserIDSchema,
      v.pipe(
        v.any(),
        v.description(
          'The user for which you want the campaign to provide a personalized ranking.',
        ),
      ),
    ]),
    context: v.optional(
      v.intersect([
        ContextSchema,
        v.pipe(
          v.any(),
          v.description(
            "The contextual metadata to use when getting recommendations. Contextual metadata includes any interaction information that might be relevant when getting a user's recommendations, such as the user's current location or device type.",
          ),
        ),
      ]),
    ),
    filterArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of a filter you created to include items or exclude items from recommendations for a given user. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering Recommendations</a>.',
          ),
        ),
      ]),
    ),
    filterValues: v.optional(
      v.intersect([
        FilterValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The values to use when filtering recommendations. For each placeholder parameter in your filter expression, provide the parameter name (in matching case) as a key and the filter value(s) as the corresponding value. Separate multiple values for one parameter with a comma. </p> <p>For filter expressions that use an <code>INCLUDE</code> element to include items, you must provide values for all parameters that are defined in the expression. For filters with expressions that use an <code>EXCLUDE</code> element to exclude items, you can omit the <code>filter-values</code>.In this case, Amazon Personalize doesn\'t use that portion of the expression to filter recommendations.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering Recommendations</a>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetPersonalizedRankingRequest' }),
)

export type GetPersonalizedRankingRequest = v.InferOutput<
  typeof GetPersonalizedRankingRequestSchema
>

export const NumResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'NumResults' }),
)

export type NumResults = v.InferOutput<typeof NumResultsSchema>

export const PromotionListSchema = v.pipe(
  v.pipe(v.array(PromotionSchema), v.maxLength(1)),
  v.metadata({ ref: 'PromotionList' }),
)

export type PromotionList = v.InferOutput<typeof PromotionListSchema>

export const GetRecommendationsRequestSchema = v.pipe(
  v.partial(
    v.object({
      campaignArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the campaign to use for getting recommendations.',
          ),
        ),
      ]),
      itemId: v.intersect([
        ItemIDSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The item ID to provide recommendations for.</p> <p>Required for <code>RELATED_ITEMS</code> recipe type.</p>',
          ),
        ),
      ]),
      userId: v.intersect([
        UserIDSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The user ID to provide recommendations for.</p> <p>Required for <code>USER_PERSONALIZATION</code> recipe type.</p>',
          ),
        ),
      ]),
      numResults: v.intersect([
        NumResultsSchema,
        v.pipe(
          v.any(),
          v.description('The number of results to return. The default is 25. The maximum is 500.'),
        ),
      ]),
      context: v.intersect([
        ContextSchema,
        v.pipe(
          v.any(),
          v.description(
            "The contextual metadata to use when getting recommendations. Contextual metadata includes any interaction information that might be relevant when getting a user's recommendations, such as the user's current location or device type.",
          ),
        ),
      ]),
      filterArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ARN of the filter to apply to the returned recommendations. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering Recommendations</a>.</p> <p>When using this parameter, be sure the filter resource is <code>ACTIVE</code>.</p>',
          ),
        ),
      ]),
      filterValues: v.intersect([
        FilterValuesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The values to use when filtering recommendations. For each placeholder parameter in your filter expression, provide the parameter name (in matching case) as a key and the filter value(s) as the corresponding value. Separate multiple values for one parameter with a comma. </p> <p>For filter expressions that use an <code>INCLUDE</code> element to include items, you must provide values for all parameters that are defined in the expression. For filters with expressions that use an <code>EXCLUDE</code> element to exclude items, you can omit the <code>filter-values</code>.In this case, Amazon Personalize doesn\'t use that portion of the expression to filter recommendations.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering recommendations and user segments</a>.</p>',
          ),
        ),
      ]),
      recommenderArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the recommender to use to get recommendations. Provide a recommender ARN if you created a Domain dataset group with a recommender for a domain use case.',
          ),
        ),
      ]),
      promotions: v.intersect([
        PromotionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The promotions to apply to the recommendation request. A promotion defines additional business rules that apply to a configurable subset of recommended items.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetRecommendationsRequest' }),
)

export type GetRecommendationsRequest = v.InferOutput<typeof GetRecommendationsRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
