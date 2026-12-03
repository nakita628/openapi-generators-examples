import { Elysia } from 'elysia'
import {
  AlgorithmArnSchema,
  AlgorithmSortBySchema,
  AlgorithmStatusSchema,
  AlgorithmSummarySchema,
  AlgorithmSummaryListSchema,
  CreationTimeSchema,
  EntityDescriptionSchema,
  EntityNameSchema,
  ListAlgorithmsInputSchema,
  ListAlgorithmsOutputSchema,
  MaxResultsSchema,
  NameContainsSchema,
  NextTokenSchema,
  SortOrderSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListalgorithmsModel } from './model'

export const xAmzTargetSagemakerListalgorithms = new Elysia()
  .model({
    AlgorithmArn: AlgorithmArnSchema,
    AlgorithmSortBy: AlgorithmSortBySchema,
    AlgorithmStatus: AlgorithmStatusSchema,
    AlgorithmSummary: AlgorithmSummarySchema,
    AlgorithmSummaryList: AlgorithmSummaryListSchema,
    CreationTime: CreationTimeSchema,
    EntityDescription: EntityDescriptionSchema,
    EntityName: EntityNameSchema,
    ListAlgorithmsInput: ListAlgorithmsInputSchema,
    ListAlgorithmsOutput: ListAlgorithmsOutputSchema,
    MaxResults: MaxResultsSchema,
    NameContains: NameContainsSchema,
    NextToken: NextTokenSchema,
    SortOrder: SortOrderSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListAlgorithms', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListalgorithmsModel.ListAlgorithmsQuery,
    headers: XAmzTargetSagemakerListalgorithmsModel.ListAlgorithmsHeaders,
    body: 'ListAlgorithmsInput',
    response: { 200: 'ListAlgorithmsOutput' },
    detail: {
      tags: [],
      description: 'Lists the machine learning algorithms that have been created.',
      operationId: 'ListAlgorithms',
    },
  })
