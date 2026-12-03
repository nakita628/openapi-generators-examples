import { Elysia } from 'elysia'
import {
  EndpointNameSchema,
  ListModelBiasJobDefinitionsRequestSchema,
  ListModelBiasJobDefinitionsResponseSchema,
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
import { XAmzTargetSagemakerListmodelbiasjobdefinitionsModel } from './model'

export const xAmzTargetSagemakerListmodelbiasjobdefinitions = new Elysia()
  .model({
    EndpointName: EndpointNameSchema,
    ListModelBiasJobDefinitionsRequest: ListModelBiasJobDefinitionsRequestSchema,
    ListModelBiasJobDefinitionsResponse: ListModelBiasJobDefinitionsResponseSchema,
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
  .post('/#X-Amz-Target=SageMaker.ListModelBiasJobDefinitions', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListmodelbiasjobdefinitionsModel.ListModelBiasJobDefinitionsQuery,
    headers: XAmzTargetSagemakerListmodelbiasjobdefinitionsModel.ListModelBiasJobDefinitionsHeaders,
    body: 'ListModelBiasJobDefinitionsRequest',
    response: { 200: 'ListModelBiasJobDefinitionsResponse' },
    detail: {
      tags: [],
      description: 'Lists model bias jobs definitions that satisfy various filters.',
      operationId: 'ListModelBiasJobDefinitions',
    },
  })
