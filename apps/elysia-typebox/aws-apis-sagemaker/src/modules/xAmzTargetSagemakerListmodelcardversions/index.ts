import { Elysia } from 'elysia'
import {
  EntityNameSchema,
  IntegerSchema,
  ListModelCardVersionsRequestSchema,
  ListModelCardVersionsResponseSchema,
  MaxResultsSchema,
  ModelCardArnSchema,
  ModelCardSortOrderSchema,
  ModelCardStatusSchema,
  ModelCardVersionSortBySchema,
  ModelCardVersionSummarySchema,
  ModelCardVersionSummaryListSchema,
  NextTokenSchema,
  ResourceNotFoundSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListmodelcardversionsModel } from './model'

export const xAmzTargetSagemakerListmodelcardversions = new Elysia()
  .model({
    EntityName: EntityNameSchema,
    Integer: IntegerSchema,
    ListModelCardVersionsRequest: ListModelCardVersionsRequestSchema,
    ListModelCardVersionsResponse: ListModelCardVersionsResponseSchema,
    MaxResults: MaxResultsSchema,
    ModelCardArn: ModelCardArnSchema,
    ModelCardSortOrder: ModelCardSortOrderSchema,
    ModelCardStatus: ModelCardStatusSchema,
    ModelCardVersionSortBy: ModelCardVersionSortBySchema,
    ModelCardVersionSummary: ModelCardVersionSummarySchema,
    ModelCardVersionSummaryList: ModelCardVersionSummaryListSchema,
    NextToken: NextTokenSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListModelCardVersions', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListmodelcardversionsModel.ListModelCardVersionsQuery,
    headers: XAmzTargetSagemakerListmodelcardversionsModel.ListModelCardVersionsHeaders,
    body: 'ListModelCardVersionsRequest',
    response: { 200: 'ListModelCardVersionsResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description: 'List existing versions of an Amazon SageMaker Model Card.',
      operationId: 'ListModelCardVersions',
    },
  })
