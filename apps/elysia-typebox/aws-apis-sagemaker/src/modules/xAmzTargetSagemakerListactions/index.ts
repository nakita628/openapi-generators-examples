import { Elysia } from 'elysia'
import {
  ActionArnSchema,
  ActionSourceSchema,
  ActionStatusSchema,
  ActionSummariesSchema,
  ActionSummarySchema,
  ExperimentEntityNameSchema,
  ListActionsRequestSchema,
  ListActionsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ResourceNotFoundSchema,
  SortActionsBySchema,
  SortOrderSchema,
  SourceUriSchema,
  String2048Schema,
  String256Schema,
  String64Schema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListactionsModel } from './model'

export const xAmzTargetSagemakerListactions = new Elysia()
  .model({
    ActionArn: ActionArnSchema,
    ActionSource: ActionSourceSchema,
    ActionStatus: ActionStatusSchema,
    ActionSummaries: ActionSummariesSchema,
    ActionSummary: ActionSummarySchema,
    ExperimentEntityName: ExperimentEntityNameSchema,
    ListActionsRequest: ListActionsRequestSchema,
    ListActionsResponse: ListActionsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    SortActionsBy: SortActionsBySchema,
    SortOrder: SortOrderSchema,
    SourceUri: SourceUriSchema,
    String2048: String2048Schema,
    String256: String256Schema,
    String64: String64Schema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListActions', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListactionsModel.ListActionsQuery,
    headers: XAmzTargetSagemakerListactionsModel.ListActionsHeaders,
    body: 'ListActionsRequest',
    response: { 200: 'ListActionsResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description: 'Lists the actions in your account and their properties.',
      operationId: 'ListActions',
    },
  })
