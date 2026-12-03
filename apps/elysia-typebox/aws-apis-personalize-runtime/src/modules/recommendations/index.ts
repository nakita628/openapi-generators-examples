import { Elysia } from 'elysia'
import {
  ArnSchema,
  AttributeValueSchema,
  FilterAttributeValueSchema,
  FilterValuesSchema,
  GetRecommendationsResponseSchema,
  InvalidInputExceptionSchema,
  ItemIDSchema,
  ItemListSchema,
  NameSchema,
  PercentPromotedItemsSchema,
  PredictedItemSchema,
  PromotionSchema,
  RecommendationIDSchema,
  ResourceNotFoundExceptionSchema,
  ScoreSchema,
} from '../../components/schemas'
import { RecommendationsModel } from './model'

export const recommendations = new Elysia()
  .model({
    Arn: ArnSchema,
    AttributeValue: AttributeValueSchema,
    FilterAttributeValue: FilterAttributeValueSchema,
    FilterValues: FilterValuesSchema,
    GetRecommendationsResponse: GetRecommendationsResponseSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ItemID: ItemIDSchema,
    ItemList: ItemListSchema,
    Name: NameSchema,
    PercentPromotedItems: PercentPromotedItemsSchema,
    PredictedItem: PredictedItemSchema,
    Promotion: PromotionSchema,
    RecommendationID: RecommendationIDSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Score: ScoreSchema,
  })
  .post('/recommendations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RecommendationsModel.GetRecommendationsHeaders,
    body: RecommendationsModel.GetRecommendationsBody,
    response: {
      200: 'GetRecommendationsResponse',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of recommended items. For campaigns, the campaign\'s Amazon Resource Name (ARN) is required and the required user and item input depends on the recipe type used to create the solution backing the campaign as follows:</p> <ul> <li> <p>USER_PERSONALIZATION - <code>userId</code> required, <code>itemId</code> not used</p> </li> <li> <p>RELATED_ITEMS - <code>itemId</code> required, <code>userId</code> not used</p> </li> </ul> <note> <p>Campaigns that are backed by a solution created using a recipe of type PERSONALIZED_RANKING use the API.</p> </note> <p> For recommenders, the recommender\'s ARN is required and the required item and user input depends on the use case (domain-based recipe) backing the recommender. For information on use case requirements see <a href="https://docs.aws.amazon.com/personalize/latest/dg/domain-use-cases.html">Choosing recommender use cases</a>. </p>',
      operationId: 'GetRecommendations',
    },
  })
