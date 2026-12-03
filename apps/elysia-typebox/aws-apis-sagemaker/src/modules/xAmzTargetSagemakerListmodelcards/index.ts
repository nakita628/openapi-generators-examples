import { Elysia } from 'elysia'
import {
  EntityNameSchema,
  ListModelCardsRequestSchema,
  ListModelCardsResponseSchema,
  MaxResultsSchema,
  ModelCardArnSchema,
  ModelCardSortBySchema,
  ModelCardSortOrderSchema,
  ModelCardStatusSchema,
  ModelCardSummarySchema,
  ModelCardSummaryListSchema,
  NextTokenSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListmodelcardsModel } from './model'

export const xAmzTargetSagemakerListmodelcards = new Elysia()
  .model({
    EntityName: EntityNameSchema,
    ListModelCardsRequest: ListModelCardsRequestSchema,
    ListModelCardsResponse: ListModelCardsResponseSchema,
    MaxResults: MaxResultsSchema,
    ModelCardArn: ModelCardArnSchema,
    ModelCardSortBy: ModelCardSortBySchema,
    ModelCardSortOrder: ModelCardSortOrderSchema,
    ModelCardStatus: ModelCardStatusSchema,
    ModelCardSummary: ModelCardSummarySchema,
    ModelCardSummaryList: ModelCardSummaryListSchema,
    NextToken: NextTokenSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListModelCards', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListmodelcardsModel.ListModelCardsQuery,
    headers: XAmzTargetSagemakerListmodelcardsModel.ListModelCardsHeaders,
    body: 'ListModelCardsRequest',
    response: { 200: 'ListModelCardsResponse' },
    detail: { tags: [], description: 'List existing model cards.', operationId: 'ListModelCards' },
  })
