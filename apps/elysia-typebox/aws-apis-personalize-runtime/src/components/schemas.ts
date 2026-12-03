import { t } from 'elysia'

export const ItemIDSchema = t.String({ maxLength: 256 })

export const ScoreSchema = t.Number({ format: 'double' })

export const NameSchema = t.String({
  pattern: '^[a-zA-Z0-9][a-zA-Z0-9\\-_]*',
  minLength: 1,
  maxLength: 63,
})

export const PredictedItemSchema = t.Object(
  {
    itemId: t.Optional(t.Intersect([ItemIDSchema, t.Unknown()])),
    score: t.Optional(t.Intersect([ScoreSchema, t.Unknown()])),
    promotionName: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
  },
  {
    description:
      '<p>An object that identifies an item.</p> <p>The and APIs return a list of <code>PredictedItem</code>s.</p>',
  },
)

export const ItemListSchema = t.Array(PredictedItemSchema)

export const RecommendationIDSchema = t.String()

export const GetPersonalizedRankingResponseSchema = t.Object({
  personalizedRanking: t.Optional(t.Intersect([ItemListSchema, t.Unknown()])),
  recommendationId: t.Optional(t.Intersect([RecommendationIDSchema, t.Unknown()])),
})

export const AttributeValueSchema = t.String({ maxLength: 1000 })

export const FilterAttributeValueSchema = t.String({ maxLength: 1000 })

export const InvalidInputExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const GetRecommendationsResponseSchema = t.Object({
  itemList: t.Optional(t.Intersect([ItemListSchema, t.Unknown()])),
  recommendationId: t.Optional(t.Intersect([RecommendationIDSchema, t.Unknown()])),
})

export const PercentPromotedItemsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ArnSchema = t.String({
  pattern: 'arn:([a-z\\d-]+):personalize:.*:.*:.+',
  maxLength: 256,
})

export const FilterValuesSchema = t.Record(t.String(), FilterAttributeValueSchema, {
  maxProperties: 25,
})

export const PromotionSchema = t.Object(
  {
    name: t.Optional(t.Intersect([NameSchema, t.Unknown()])),
    percentPromotedItems: t.Optional(t.Intersect([PercentPromotedItemsSchema, t.Unknown()])),
    filterArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    filterValues: t.Optional(t.Intersect([FilterValuesSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information on a promotion. A promotion defines additional business rules that apply to a configurable subset of recommended items.',
  },
)

export const AttributeNameSchema = t.String({ pattern: '[A-Za-z\\d_]+', maxLength: 150 })

export const ContextSchema = t.Record(t.String(), AttributeValueSchema, { maxProperties: 150 })

export const FilterAttributeNameSchema = t.String({ pattern: '[A-Za-z0-9_]+', maxLength: 50 })

export const InputListSchema = t.Array(ItemIDSchema)

export const UserIDSchema = t.String({ maxLength: 256 })

export const GetPersonalizedRankingRequestSchema = t.Object(
  {
    campaignArn: t.Intersect([ArnSchema, t.Unknown()]),
    inputList: t.Intersect([InputListSchema, t.Unknown()]),
    userId: t.Intersect([UserIDSchema, t.Unknown()]),
    context: t.Optional(t.Intersect([ContextSchema, t.Unknown()])),
    filterArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    filterValues: t.Optional(t.Intersect([FilterValuesSchema, t.Unknown()])),
  },
  { title: 'GetPersonalizedRankingRequest' },
)

export const NumResultsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const PromotionListSchema = t.Array(PromotionSchema, { maxItems: 1 })

export const GetRecommendationsRequestSchema = t.Object(
  {
    campaignArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    itemId: t.Optional(t.Intersect([ItemIDSchema, t.Unknown()])),
    userId: t.Optional(t.Intersect([UserIDSchema, t.Unknown()])),
    numResults: t.Optional(t.Intersect([NumResultsSchema, t.Unknown()])),
    context: t.Optional(t.Intersect([ContextSchema, t.Unknown()])),
    filterArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    filterValues: t.Optional(t.Intersect([FilterValuesSchema, t.Unknown()])),
    recommenderArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    promotions: t.Optional(t.Intersect([PromotionListSchema, t.Unknown()])),
  },
  { title: 'GetRecommendationsRequest' },
)
