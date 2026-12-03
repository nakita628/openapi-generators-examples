import { Elysia } from 'elysia'
import {
  AttributeValueSchema,
  FilterAttributeValueSchema,
  GetPersonalizedRankingResponseSchema,
  InvalidInputExceptionSchema,
  ItemIDSchema,
  ItemListSchema,
  NameSchema,
  PredictedItemSchema,
  RecommendationIDSchema,
  ResourceNotFoundExceptionSchema,
  ScoreSchema,
} from '../../components/schemas'
import { PersonalizeRankingModel } from './model'

export const personalizeRanking = new Elysia()
  .model({
    AttributeValue: AttributeValueSchema,
    FilterAttributeValue: FilterAttributeValueSchema,
    GetPersonalizedRankingResponse: GetPersonalizedRankingResponseSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ItemID: ItemIDSchema,
    ItemList: ItemListSchema,
    Name: NameSchema,
    PredictedItem: PredictedItemSchema,
    RecommendationID: RecommendationIDSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Score: ScoreSchema,
  })
  .post('/personalize-ranking', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PersonalizeRankingModel.GetPersonalizedRankingHeaders,
    body: PersonalizeRankingModel.GetPersonalizedRankingBody,
    response: {
      200: 'GetPersonalizedRankingResponse',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Re-ranks a list of recommended items for the given user. The first item in the list is deemed the most likely item to be of interest to the user.</p> <note> <p>The solution backing the campaign must have been created using a recipe of type PERSONALIZED_RANKING.</p> </note>',
      operationId: 'GetPersonalizedRanking',
    },
  })
