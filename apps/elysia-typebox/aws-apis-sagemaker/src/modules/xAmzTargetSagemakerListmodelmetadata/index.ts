import { Elysia } from 'elysia'
import {
  ListModelMetadataRequestSchema,
  ListModelMetadataResponseSchema,
  MaxResultsSchema,
  ModelMetadataFilterSchema,
  ModelMetadataFilterTypeSchema,
  ModelMetadataFiltersSchema,
  ModelMetadataSearchExpressionSchema,
  ModelMetadataSummariesSchema,
  ModelMetadataSummarySchema,
  NextTokenSchema,
  StringSchema,
  String256Schema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListmodelmetadataModel } from './model'

export const xAmzTargetSagemakerListmodelmetadata = new Elysia()
  .model({
    ListModelMetadataRequest: ListModelMetadataRequestSchema,
    ListModelMetadataResponse: ListModelMetadataResponseSchema,
    MaxResults: MaxResultsSchema,
    ModelMetadataFilter: ModelMetadataFilterSchema,
    ModelMetadataFilterType: ModelMetadataFilterTypeSchema,
    ModelMetadataFilters: ModelMetadataFiltersSchema,
    ModelMetadataSearchExpression: ModelMetadataSearchExpressionSchema,
    ModelMetadataSummaries: ModelMetadataSummariesSchema,
    ModelMetadataSummary: ModelMetadataSummarySchema,
    NextToken: NextTokenSchema,
    String: StringSchema,
    String256: String256Schema,
  })
  .post('/#X-Amz-Target=SageMaker.ListModelMetadata', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListmodelmetadataModel.ListModelMetadataQuery,
    headers: XAmzTargetSagemakerListmodelmetadataModel.ListModelMetadataHeaders,
    body: 'ListModelMetadataRequest',
    response: { 200: 'ListModelMetadataResponse' },
    detail: {
      tags: [],
      description:
        'Lists the domain, framework, task, and model name of standard machine learning models found in common model zoos.',
      operationId: 'ListModelMetadata',
    },
  })
