import { Elysia } from 'elysia'
import {
  ContextArnSchema,
  ContextSourceSchema,
  ContextSummariesSchema,
  ContextSummarySchema,
  ExperimentEntityNameSchema,
  ListContextsRequestSchema,
  ListContextsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ResourceNotFoundSchema,
  SortContextsBySchema,
  SortOrderSchema,
  SourceUriSchema,
  String2048Schema,
  String256Schema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListcontextsModel } from './model'

export const xAmzTargetSagemakerListcontexts = new Elysia()
  .model({
    ContextArn: ContextArnSchema,
    ContextSource: ContextSourceSchema,
    ContextSummaries: ContextSummariesSchema,
    ContextSummary: ContextSummarySchema,
    ExperimentEntityName: ExperimentEntityNameSchema,
    ListContextsRequest: ListContextsRequestSchema,
    ListContextsResponse: ListContextsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    SortContextsBy: SortContextsBySchema,
    SortOrder: SortOrderSchema,
    SourceUri: SourceUriSchema,
    String2048: String2048Schema,
    String256: String256Schema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListContexts', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListcontextsModel.ListContextsQuery,
    headers: XAmzTargetSagemakerListcontextsModel.ListContextsHeaders,
    body: 'ListContextsRequest',
    response: { 200: 'ListContextsResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description: 'Lists the contexts in your account and their properties.',
      operationId: 'ListContexts',
    },
  })
