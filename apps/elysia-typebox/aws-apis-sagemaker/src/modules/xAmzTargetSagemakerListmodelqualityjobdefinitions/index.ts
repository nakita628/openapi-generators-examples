import { Elysia } from 'elysia'
import {
  EndpointNameSchema,
  ListModelQualityJobDefinitionsRequestSchema,
  ListModelQualityJobDefinitionsResponseSchema,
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
import { XAmzTargetSagemakerListmodelqualityjobdefinitionsModel } from './model'

export const xAmzTargetSagemakerListmodelqualityjobdefinitions = new Elysia()
  .model({
    EndpointName: EndpointNameSchema,
    ListModelQualityJobDefinitionsRequest: ListModelQualityJobDefinitionsRequestSchema,
    ListModelQualityJobDefinitionsResponse: ListModelQualityJobDefinitionsResponseSchema,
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
    '/#X-Amz-Target=SageMaker.ListModelQualityJobDefinitions',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetSagemakerListmodelqualityjobdefinitionsModel.ListModelQualityJobDefinitionsQuery,
      headers:
        XAmzTargetSagemakerListmodelqualityjobdefinitionsModel.ListModelQualityJobDefinitionsHeaders,
      body: 'ListModelQualityJobDefinitionsRequest',
      response: { 200: 'ListModelQualityJobDefinitionsResponse' },
      detail: {
        tags: [],
        description: 'Gets a list of model quality monitoring job definitions in your account.',
        operationId: 'ListModelQualityJobDefinitions',
      },
    },
  )
