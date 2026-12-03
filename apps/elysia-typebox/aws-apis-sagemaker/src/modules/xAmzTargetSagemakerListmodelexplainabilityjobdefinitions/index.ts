import { Elysia } from 'elysia'
import {
  EndpointNameSchema,
  ListModelExplainabilityJobDefinitionsRequestSchema,
  ListModelExplainabilityJobDefinitionsResponseSchema,
  MaxResultsSchema,
  MonitoringJobDefinitionArnSchema,
  MonitoringJobDefinitionNameSchema,
  MonitoringJobDefinitionSortKeySchema,
  MonitoringJobDefinitionSummarySchema,
  MonitoringJobDefinitionSummaryListSchema,
  NameContainsSchema,
  NextTokenSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListmodelexplainabilityjobdefinitionsModel } from './model'

export const xAmzTargetSagemakerListmodelexplainabilityjobdefinitions = new Elysia()
  .model({
    EndpointName: EndpointNameSchema,
    ListModelExplainabilityJobDefinitionsRequest:
      ListModelExplainabilityJobDefinitionsRequestSchema,
    ListModelExplainabilityJobDefinitionsResponse:
      ListModelExplainabilityJobDefinitionsResponseSchema,
    MaxResults: MaxResultsSchema,
    MonitoringJobDefinitionArn: MonitoringJobDefinitionArnSchema,
    MonitoringJobDefinitionName: MonitoringJobDefinitionNameSchema,
    MonitoringJobDefinitionSortKey: MonitoringJobDefinitionSortKeySchema,
    MonitoringJobDefinitionSummary: MonitoringJobDefinitionSummarySchema,
    MonitoringJobDefinitionSummaryList: MonitoringJobDefinitionSummaryListSchema,
    NameContains: NameContainsSchema,
    NextToken: NextTokenSchema,
    SortOrder: SortOrderSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=SageMaker.ListModelExplainabilityJobDefinitions',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetSagemakerListmodelexplainabilityjobdefinitionsModel.ListModelExplainabilityJobDefinitionsQuery,
      headers:
        XAmzTargetSagemakerListmodelexplainabilityjobdefinitionsModel.ListModelExplainabilityJobDefinitionsHeaders,
      body: 'ListModelExplainabilityJobDefinitionsRequest',
      response: { 200: 'ListModelExplainabilityJobDefinitionsResponse' },
      detail: {
        tags: [],
        description: 'Lists model explainability job definitions that satisfy various filters.',
        operationId: 'ListModelExplainabilityJobDefinitions',
      },
    },
  )
