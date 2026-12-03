import { Elysia } from 'elysia'
import {
  FailureReasonSchema,
  FlowDefinitionArnSchema,
  FlowDefinitionNameSchema,
  FlowDefinitionStatusSchema,
  FlowDefinitionSummariesSchema,
  FlowDefinitionSummarySchema,
  ListFlowDefinitionsRequestSchema,
  ListFlowDefinitionsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListflowdefinitionsModel } from './model'

export const xAmzTargetSagemakerListflowdefinitions = new Elysia()
  .model({
    FailureReason: FailureReasonSchema,
    FlowDefinitionArn: FlowDefinitionArnSchema,
    FlowDefinitionName: FlowDefinitionNameSchema,
    FlowDefinitionStatus: FlowDefinitionStatusSchema,
    FlowDefinitionSummaries: FlowDefinitionSummariesSchema,
    FlowDefinitionSummary: FlowDefinitionSummarySchema,
    ListFlowDefinitionsRequest: ListFlowDefinitionsRequestSchema,
    ListFlowDefinitionsResponse: ListFlowDefinitionsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    SortOrder: SortOrderSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListFlowDefinitions', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListflowdefinitionsModel.ListFlowDefinitionsQuery,
    headers: XAmzTargetSagemakerListflowdefinitionsModel.ListFlowDefinitionsHeaders,
    body: 'ListFlowDefinitionsRequest',
    response: { 200: 'ListFlowDefinitionsResponse' },
    detail: {
      tags: [],
      description: 'Returns information about the flow definitions in your account.',
      operationId: 'ListFlowDefinitions',
    },
  })
