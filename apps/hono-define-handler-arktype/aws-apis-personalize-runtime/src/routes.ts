import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ItemIDSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type ItemID = typeof ItemIDSchema.infer

export const ScoreSchema = type('number')

export type Score = typeof ScoreSchema.infer

export const NameSchema = type('string')
  .and(/^[a-zA-Z0-9][a-zA-Z0-9\-_]*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))

export type Name = typeof NameSchema.infer

export const PredictedItemSchema = type({
  'itemId?': type(ItemIDSchema).and(type('unknown').describe('The recommended item ID.')),
  'score?': type(ScoreSchema).and(
    type('unknown').describe(
      "A numeric representation of the model's certainty that the item will be the next user selection. For more information on scoring logic, see <a>how-scores-work</a>.",
    ),
  ),
  'promotionName?': type(NameSchema).and(
    type('unknown').describe('The name of the promotion that included the predicted item.'),
  ),
}).describe(
  '<p>An object that identifies an item.</p> <p>The and APIs return a list of <code>PredictedItem</code>s.</p>',
)

export type PredictedItem = typeof PredictedItemSchema.infer

export const ItemListSchema = type(PredictedItemSchema).array()

export type ItemList = typeof ItemListSchema.infer

export const RecommendationIDSchema = type('string')

export type RecommendationID = typeof RecommendationIDSchema.infer

export const GetPersonalizedRankingResponseSchema = type({
  'personalizedRanking?': type(ItemListSchema).and(
    type('unknown').describe(
      'A list of items in order of most likely interest to the user. The maximum is 500.',
    ),
  ),
  'recommendationId?': type(RecommendationIDSchema).and(
    type('unknown').describe('The ID of the recommendation.'),
  ),
})

export type GetPersonalizedRankingResponse = typeof GetPersonalizedRankingResponseSchema.infer

export const AttributeValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
)

export type AttributeValue = typeof AttributeValueSchema.infer

export const FilterAttributeValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
)

export type FilterAttributeValue = typeof FilterAttributeValueSchema.infer

export const InvalidInputExceptionSchema = type('unknown')

export type InvalidInputException = typeof InvalidInputExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const GetRecommendationsResponseSchema = type({
  'itemList?': type(ItemListSchema).and(
    type('unknown').describe(
      'A list of recommendations sorted in descending order by prediction score. There can be a maximum of 500 items in the list.',
    ),
  ),
  'recommendationId?': type(RecommendationIDSchema).and(
    type('unknown').describe('The ID of the recommendation.'),
  ),
})

export type GetRecommendationsResponse = typeof GetRecommendationsResponseSchema.infer

export const PercentPromotedItemsSchema = type('number.integer >= 1 & number.integer <= 100')

export type PercentPromotedItems = typeof PercentPromotedItemsSchema.infer

export const ArnSchema = type('string')
  .and(/arn:([a-z\d-]+):personalize:.*:.*:.+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type Arn = typeof ArnSchema.infer

export const FilterValuesSchema = type({ '[string]': FilterAttributeValueSchema })

export type FilterValues = typeof FilterValuesSchema.infer

export const PromotionSchema = type({
  'name?': type(NameSchema).and(type('unknown').describe('The name of the promotion.')),
  'percentPromotedItems?': type(PercentPromotedItemsSchema).and(
    type('unknown').describe('The percentage of recommended items to apply the promotion to.'),
  ),
  'filterArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the filter used by the promotion. This filter defines the criteria for promoted items. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/promoting-items.html#promotion-filters">Promotion filters</a>.',
    ),
  ),
  'filterValues?': type(FilterValuesSchema).and(
    type('unknown').describe(
      '<p>The values to use when promoting items. For each placeholder parameter in your promotion\'s filter expression, provide the parameter name (in matching case) as a key and the filter value(s) as the corresponding value. Separate multiple values for one parameter with a comma. </p> <p>For filter expressions that use an <code>INCLUDE</code> element to include items, you must provide values for all parameters that are defined in the expression. For filters with expressions that use an <code>EXCLUDE</code> element to exclude items, you can omit the <code>filter-values</code>. In this case, Amazon Personalize doesn\'t use that portion of the expression to filter recommendations.</p> <p>For more information on creating filters, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering recommendations and user segments</a>.</p>',
    ),
  ),
}).describe(
  'Contains information on a promotion. A promotion defines additional business rules that apply to a configurable subset of recommended items.',
)

export type Promotion = typeof PromotionSchema.infer

export const AttributeNameSchema = type('string')
  .and(/[A-Za-z\d_]+/)
  .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))

export type AttributeName = typeof AttributeNameSchema.infer

export const ContextSchema = type({ '[string]': AttributeValueSchema })

export type Context = typeof ContextSchema.infer

export const FilterAttributeNameSchema = type('string')
  .and(/[A-Za-z0-9_]+/)
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type FilterAttributeName = typeof FilterAttributeNameSchema.infer

export const InputListSchema = type(ItemIDSchema).array()

export type InputList = typeof InputListSchema.infer

export const UserIDSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type UserID = typeof UserIDSchema.infer

export const GetPersonalizedRankingRequestSchema = type({
  campaignArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the campaign to use for generating the personalized ranking.',
    ),
  ),
  inputList: type(InputListSchema).and(
    type('unknown').describe(
      'A list of items (by <code>itemId</code>) to rank. If an item was not included in the training dataset, the item is appended to the end of the reranked list. The maximum is 500.',
    ),
  ),
  userId: type(UserIDSchema).and(
    type('unknown').describe(
      'The user for which you want the campaign to provide a personalized ranking.',
    ),
  ),
  'context?': type(ContextSchema).and(
    type('unknown').describe(
      "The contextual metadata to use when getting recommendations. Contextual metadata includes any interaction information that might be relevant when getting a user's recommendations, such as the user's current location or device type.",
    ),
  ),
  'filterArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of a filter you created to include items or exclude items from recommendations for a given user. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering Recommendations</a>.',
    ),
  ),
  'filterValues?': type(FilterValuesSchema).and(
    type('unknown').describe(
      '<p>The values to use when filtering recommendations. For each placeholder parameter in your filter expression, provide the parameter name (in matching case) as a key and the filter value(s) as the corresponding value. Separate multiple values for one parameter with a comma. </p> <p>For filter expressions that use an <code>INCLUDE</code> element to include items, you must provide values for all parameters that are defined in the expression. For filters with expressions that use an <code>EXCLUDE</code> element to exclude items, you can omit the <code>filter-values</code>.In this case, Amazon Personalize doesn\'t use that portion of the expression to filter recommendations.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering Recommendations</a>.</p>',
    ),
  ),
})

export type GetPersonalizedRankingRequest = typeof GetPersonalizedRankingRequestSchema.infer

export const NumResultsSchema = type('number.integer >= 0')

export type NumResults = typeof NumResultsSchema.infer

export const PromotionListSchema = type(type(PromotionSchema).array()).and(type('unknown[] <= 1'))

export type PromotionList = typeof PromotionListSchema.infer

export const GetRecommendationsRequestSchema = type({
  'campaignArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the campaign to use for getting recommendations.',
    ),
  ),
  'itemId?': type(ItemIDSchema).and(
    type('unknown').describe(
      '<p>The item ID to provide recommendations for.</p> <p>Required for <code>RELATED_ITEMS</code> recipe type.</p>',
    ),
  ),
  'userId?': type(UserIDSchema).and(
    type('unknown').describe(
      '<p>The user ID to provide recommendations for.</p> <p>Required for <code>USER_PERSONALIZATION</code> recipe type.</p>',
    ),
  ),
  'numResults?': type(NumResultsSchema).and(
    type('unknown').describe(
      'The number of results to return. The default is 25. The maximum is 500.',
    ),
  ),
  'context?': type(ContextSchema).and(
    type('unknown').describe(
      "The contextual metadata to use when getting recommendations. Contextual metadata includes any interaction information that might be relevant when getting a user's recommendations, such as the user's current location or device type.",
    ),
  ),
  'filterArn?': type(ArnSchema).and(
    type('unknown').describe(
      '<p>The ARN of the filter to apply to the returned recommendations. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering Recommendations</a>.</p> <p>When using this parameter, be sure the filter resource is <code>ACTIVE</code>.</p>',
    ),
  ),
  'filterValues?': type(FilterValuesSchema).and(
    type('unknown').describe(
      '<p>The values to use when filtering recommendations. For each placeholder parameter in your filter expression, provide the parameter name (in matching case) as a key and the filter value(s) as the corresponding value. Separate multiple values for one parameter with a comma. </p> <p>For filter expressions that use an <code>INCLUDE</code> element to include items, you must provide values for all parameters that are defined in the expression. For filters with expressions that use an <code>EXCLUDE</code> element to exclude items, you can omit the <code>filter-values</code>.In this case, Amazon Personalize doesn\'t use that portion of the expression to filter recommendations.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering recommendations and user segments</a>.</p>',
    ),
  ),
  'recommenderArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the recommender to use to get recommendations. Provide a recommender ARN if you created a Domain dataset group with a recommender for a domain use case.',
    ),
  ),
  'promotions?': type(PromotionListSchema).and(
    type('unknown').describe(
      'The promotions to apply to the recommendation request. A promotion defines additional business rules that apply to a configurable subset of recommended items.',
    ),
  ),
})

export type GetRecommendationsRequest = typeof GetRecommendationsRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postPersonalizeRankingHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      campaignArn: type('string')
        .and(/arn:([a-z\d-]+):personalize:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the campaign to use for generating the personalized ranking.',
        ),
      inputList: type(ItemIDSchema)
        .array()
        .describe(
          'A list of items (by <code>itemId</code>) to rank. If an item was not included in the training dataset, the item is appended to the end of the reranked list. The maximum is 500.',
        ),
      userId: type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The user for which you want the campaign to provide a personalized ranking.'),
      'context?': type({ '[string]': AttributeValueSchema }).describe(
        "The contextual metadata to use when getting recommendations. Contextual metadata includes any interaction information that might be relevant when getting a user's recommendations, such as the user's current location or device type.",
      ),
      'filterArn?': type('string')
        .and(/arn:([a-z\d-]+):personalize:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of a filter you created to include items or exclude items from recommendations for a given user. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering Recommendations</a>.',
        ),
      'filterValues?': type({ '[string]': FilterAttributeValueSchema }).describe(
        '<p>The values to use when filtering recommendations. For each placeholder parameter in your filter expression, provide the parameter name (in matching case) as a key and the filter value(s) as the corresponding value. Separate multiple values for one parameter with a comma. </p> <p>For filter expressions that use an <code>INCLUDE</code> element to include items, you must provide values for all parameters that are defined in the expression. For filters with expressions that use an <code>EXCLUDE</code> element to exclude items, you can omit the <code>filter-values</code>.In this case, Amazon Personalize doesn\'t use that portion of the expression to filter recommendations.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering Recommendations</a>.</p>',
      ),
    })['~standard'],
  },
  response: { '~standard': GetPersonalizedRankingResponseSchema['~standard'] },
})

export const postRecommendationsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'campaignArn?': type('string')
        .and(/arn:([a-z\d-]+):personalize:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the campaign to use for getting recommendations.',
        ),
      'itemId?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          '<p>The item ID to provide recommendations for.</p> <p>Required for <code>RELATED_ITEMS</code> recipe type.</p>',
        ),
      'userId?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          '<p>The user ID to provide recommendations for.</p> <p>Required for <code>USER_PERSONALIZATION</code> recipe type.</p>',
        ),
      'numResults?': type('number.integer >= 0').describe(
        'The number of results to return. The default is 25. The maximum is 500.',
      ),
      'context?': type({ '[string]': AttributeValueSchema }).describe(
        "The contextual metadata to use when getting recommendations. Contextual metadata includes any interaction information that might be relevant when getting a user's recommendations, such as the user's current location or device type.",
      ),
      'filterArn?': type('string')
        .and(/arn:([a-z\d-]+):personalize:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          '<p>The ARN of the filter to apply to the returned recommendations. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering Recommendations</a>.</p> <p>When using this parameter, be sure the filter resource is <code>ACTIVE</code>.</p>',
        ),
      'filterValues?': type({ '[string]': FilterAttributeValueSchema }).describe(
        '<p>The values to use when filtering recommendations. For each placeholder parameter in your filter expression, provide the parameter name (in matching case) as a key and the filter value(s) as the corresponding value. Separate multiple values for one parameter with a comma. </p> <p>For filter expressions that use an <code>INCLUDE</code> element to include items, you must provide values for all parameters that are defined in the expression. For filters with expressions that use an <code>EXCLUDE</code> element to exclude items, you can omit the <code>filter-values</code>.In this case, Amazon Personalize doesn\'t use that portion of the expression to filter recommendations.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering recommendations and user segments</a>.</p>',
      ),
      'recommenderArn?': type('string')
        .and(/arn:([a-z\d-]+):personalize:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the recommender to use to get recommendations. Provide a recommender ARN if you created a Domain dataset group with a recommender for a domain use case.',
        ),
      'promotions?': type(type(PromotionSchema).array())
        .and(type('unknown[] <= 1'))
        .describe(
          'The promotions to apply to the recommendation request. A promotion defines additional business rules that apply to a configurable subset of recommended items.',
        ),
    })['~standard'],
  },
  response: { '~standard': GetRecommendationsResponseSchema['~standard'] },
})
