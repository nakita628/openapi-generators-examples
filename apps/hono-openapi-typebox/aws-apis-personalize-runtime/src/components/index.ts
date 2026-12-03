import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ItemIDSchema = Type.String({ ref: 'ItemID', maxLength: 256 })

export type ItemID = Static<typeof ItemIDSchema>

export const ScoreSchema = Type.Number({ ref: 'Score' })

export type Score = Static<typeof ScoreSchema>

export const NameSchema = Type.String({
  ref: 'Name',
  pattern: '^[a-zA-Z0-9][a-zA-Z0-9\\-_]*',
  minLength: 1,
  maxLength: 63,
})

export type Name = Static<typeof NameSchema>

export const PredictedItemSchema = Type.Object(
  {
    itemId: Type.Optional(
      Type.Intersect([ItemIDSchema, Type.Any({ description: 'The recommended item ID.' })]),
    ),
    score: Type.Optional(
      Type.Intersect([
        ScoreSchema,
        Type.Any({
          description:
            "A numeric representation of the model's certainty that the item will be the next user selection. For more information on scoring logic, see <a>how-scores-work</a>.",
        }),
      ]),
    ),
    promotionName: Type.Optional(
      Type.Intersect([
        NameSchema,
        Type.Any({ description: 'The name of the promotion that included the predicted item.' }),
      ]),
    ),
  },
  {
    ref: 'PredictedItem',
    description:
      '<p>An object that identifies an item.</p> <p>The and APIs return a list of <code>PredictedItem</code>s.</p>',
  },
)

export type PredictedItem = Static<typeof PredictedItemSchema>

export const ItemListSchema = Type.Array(PredictedItemSchema, { ref: 'ItemList' })

export type ItemList = Static<typeof ItemListSchema>

export const RecommendationIDSchema = Type.String({ ref: 'RecommendationID' })

export type RecommendationID = Static<typeof RecommendationIDSchema>

export const GetPersonalizedRankingResponseSchema = Type.Object(
  {
    personalizedRanking: Type.Optional(
      Type.Intersect([
        ItemListSchema,
        Type.Any({
          description:
            'A list of items in order of most likely interest to the user. The maximum is 500.',
        }),
      ]),
    ),
    recommendationId: Type.Optional(
      Type.Intersect([
        RecommendationIDSchema,
        Type.Any({ description: 'The ID of the recommendation.' }),
      ]),
    ),
  },
  { ref: 'GetPersonalizedRankingResponse' },
)

export type GetPersonalizedRankingResponse = Static<typeof GetPersonalizedRankingResponseSchema>

export const AttributeValueSchema = Type.String({ ref: 'AttributeValue', maxLength: 1000 })

export type AttributeValue = Static<typeof AttributeValueSchema>

export const FilterAttributeValueSchema = Type.String({
  ref: 'FilterAttributeValue',
  maxLength: 1000,
})

export type FilterAttributeValue = Static<typeof FilterAttributeValueSchema>

export const InvalidInputExceptionSchema = Type.Any({ ref: 'InvalidInputException' })

export type InvalidInputException = Static<typeof InvalidInputExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const GetRecommendationsResponseSchema = Type.Object(
  {
    itemList: Type.Optional(
      Type.Intersect([
        ItemListSchema,
        Type.Any({
          description:
            'A list of recommendations sorted in descending order by prediction score. There can be a maximum of 500 items in the list.',
        }),
      ]),
    ),
    recommendationId: Type.Optional(
      Type.Intersect([
        RecommendationIDSchema,
        Type.Any({ description: 'The ID of the recommendation.' }),
      ]),
    ),
  },
  { ref: 'GetRecommendationsResponse' },
)

export type GetRecommendationsResponse = Static<typeof GetRecommendationsResponseSchema>

export const PercentPromotedItemsSchema = Type.Integer({
  ref: 'PercentPromotedItems',
  minimum: 1,
  maximum: 100,
})

export type PercentPromotedItems = Static<typeof PercentPromotedItemsSchema>

export const ArnSchema = Type.String({
  ref: 'Arn',
  pattern: 'arn:([a-z\\d-]+):personalize:.*:.*:.+',
  maxLength: 256,
})

export type Arn = Static<typeof ArnSchema>

export const FilterValuesSchema = Type.Record(Type.String(), FilterAttributeValueSchema, {
  ref: 'FilterValues',
  maxProperties: 25,
})

export type FilterValues = Static<typeof FilterValuesSchema>

export const PromotionSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([NameSchema, Type.Any({ description: 'The name of the promotion.' })]),
    ),
    percentPromotedItems: Type.Optional(
      Type.Intersect([
        PercentPromotedItemsSchema,
        Type.Any({ description: 'The percentage of recommended items to apply the promotion to.' }),
      ]),
    ),
    filterArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the filter used by the promotion. This filter defines the criteria for promoted items. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/promoting-items.html#promotion-filters">Promotion filters</a>.',
        }),
      ]),
    ),
    filterValues: Type.Optional(
      Type.Intersect([
        FilterValuesSchema,
        Type.Any({
          description:
            '<p>The values to use when promoting items. For each placeholder parameter in your promotion\'s filter expression, provide the parameter name (in matching case) as a key and the filter value(s) as the corresponding value. Separate multiple values for one parameter with a comma. </p> <p>For filter expressions that use an <code>INCLUDE</code> element to include items, you must provide values for all parameters that are defined in the expression. For filters with expressions that use an <code>EXCLUDE</code> element to exclude items, you can omit the <code>filter-values</code>. In this case, Amazon Personalize doesn\'t use that portion of the expression to filter recommendations.</p> <p>For more information on creating filters, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering recommendations and user segments</a>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'Promotion',
    description:
      'Contains information on a promotion. A promotion defines additional business rules that apply to a configurable subset of recommended items.',
  },
)

export type Promotion = Static<typeof PromotionSchema>

export const AttributeNameSchema = Type.String({
  ref: 'AttributeName',
  pattern: '[A-Za-z\\d_]+',
  maxLength: 150,
})

export type AttributeName = Static<typeof AttributeNameSchema>

export const ContextSchema = Type.Record(Type.String(), AttributeValueSchema, {
  ref: 'Context',
  maxProperties: 150,
})

export type Context = Static<typeof ContextSchema>

export const FilterAttributeNameSchema = Type.String({
  ref: 'FilterAttributeName',
  pattern: '[A-Za-z0-9_]+',
  maxLength: 50,
})

export type FilterAttributeName = Static<typeof FilterAttributeNameSchema>

export const InputListSchema = Type.Array(ItemIDSchema, { ref: 'InputList' })

export type InputList = Static<typeof InputListSchema>

export const UserIDSchema = Type.String({ ref: 'UserID', maxLength: 256 })

export type UserID = Static<typeof UserIDSchema>

export const GetPersonalizedRankingRequestSchema = Type.Object(
  {
    campaignArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the campaign to use for generating the personalized ranking.',
      }),
    ]),
    inputList: Type.Intersect([
      InputListSchema,
      Type.Any({
        description:
          'A list of items (by <code>itemId</code>) to rank. If an item was not included in the training dataset, the item is appended to the end of the reranked list. The maximum is 500.',
      }),
    ]),
    userId: Type.Intersect([
      UserIDSchema,
      Type.Any({
        description: 'The user for which you want the campaign to provide a personalized ranking.',
      }),
    ]),
    context: Type.Optional(
      Type.Intersect([
        ContextSchema,
        Type.Any({
          description:
            "The contextual metadata to use when getting recommendations. Contextual metadata includes any interaction information that might be relevant when getting a user's recommendations, such as the user's current location or device type.",
        }),
      ]),
    ),
    filterArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of a filter you created to include items or exclude items from recommendations for a given user. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering Recommendations</a>.',
        }),
      ]),
    ),
    filterValues: Type.Optional(
      Type.Intersect([
        FilterValuesSchema,
        Type.Any({
          description:
            '<p>The values to use when filtering recommendations. For each placeholder parameter in your filter expression, provide the parameter name (in matching case) as a key and the filter value(s) as the corresponding value. Separate multiple values for one parameter with a comma. </p> <p>For filter expressions that use an <code>INCLUDE</code> element to include items, you must provide values for all parameters that are defined in the expression. For filters with expressions that use an <code>EXCLUDE</code> element to exclude items, you can omit the <code>filter-values</code>.In this case, Amazon Personalize doesn\'t use that portion of the expression to filter recommendations.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering Recommendations</a>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'GetPersonalizedRankingRequest' },
)

export type GetPersonalizedRankingRequest = Static<typeof GetPersonalizedRankingRequestSchema>

export const NumResultsSchema = Type.Integer({ ref: 'NumResults', minimum: 0 })

export type NumResults = Static<typeof NumResultsSchema>

export const PromotionListSchema = Type.Array(PromotionSchema, {
  ref: 'PromotionList',
  maxItems: 1,
})

export type PromotionList = Static<typeof PromotionListSchema>

export const GetRecommendationsRequestSchema = Type.Object(
  {
    campaignArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the campaign to use for getting recommendations.',
        }),
      ]),
    ),
    itemId: Type.Optional(
      Type.Intersect([
        ItemIDSchema,
        Type.Any({
          description:
            '<p>The item ID to provide recommendations for.</p> <p>Required for <code>RELATED_ITEMS</code> recipe type.</p>',
        }),
      ]),
    ),
    userId: Type.Optional(
      Type.Intersect([
        UserIDSchema,
        Type.Any({
          description:
            '<p>The user ID to provide recommendations for.</p> <p>Required for <code>USER_PERSONALIZATION</code> recipe type.</p>',
        }),
      ]),
    ),
    numResults: Type.Optional(
      Type.Intersect([
        NumResultsSchema,
        Type.Any({
          description: 'The number of results to return. The default is 25. The maximum is 500.',
        }),
      ]),
    ),
    context: Type.Optional(
      Type.Intersect([
        ContextSchema,
        Type.Any({
          description:
            "The contextual metadata to use when getting recommendations. Contextual metadata includes any interaction information that might be relevant when getting a user's recommendations, such as the user's current location or device type.",
        }),
      ]),
    ),
    filterArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            '<p>The ARN of the filter to apply to the returned recommendations. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering Recommendations</a>.</p> <p>When using this parameter, be sure the filter resource is <code>ACTIVE</code>.</p>',
        }),
      ]),
    ),
    filterValues: Type.Optional(
      Type.Intersect([
        FilterValuesSchema,
        Type.Any({
          description:
            '<p>The values to use when filtering recommendations. For each placeholder parameter in your filter expression, provide the parameter name (in matching case) as a key and the filter value(s) as the corresponding value. Separate multiple values for one parameter with a comma. </p> <p>For filter expressions that use an <code>INCLUDE</code> element to include items, you must provide values for all parameters that are defined in the expression. For filters with expressions that use an <code>EXCLUDE</code> element to exclude items, you can omit the <code>filter-values</code>.In this case, Amazon Personalize doesn\'t use that portion of the expression to filter recommendations.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering recommendations and user segments</a>.</p>',
        }),
      ]),
    ),
    recommenderArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the recommender to use to get recommendations. Provide a recommender ARN if you created a Domain dataset group with a recommender for a domain use case.',
        }),
      ]),
    ),
    promotions: Type.Optional(
      Type.Intersect([
        PromotionListSchema,
        Type.Any({
          description:
            'The promotions to apply to the recommendation request. A promotion defines additional business rules that apply to a configurable subset of recommended items.',
        }),
      ]),
    ),
  },
  { ref: 'GetRecommendationsRequest' },
)

export type GetRecommendationsRequest = Static<typeof GetRecommendationsRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
