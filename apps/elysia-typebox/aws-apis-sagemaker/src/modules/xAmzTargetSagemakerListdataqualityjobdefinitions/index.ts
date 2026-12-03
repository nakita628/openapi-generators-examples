import { Elysia } from 'elysia'
import {
  EndpointNameSchema,
  ListDataQualityJobDefinitionsRequestSchema,
  ListDataQualityJobDefinitionsResponseSchema,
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
import { XAmzTargetSagemakerListdataqualityjobdefinitionsModel } from './model'

export const xAmzTargetSagemakerListdataqualityjobdefinitions = new Elysia()
  .model({
    EndpointName: EndpointNameSchema,
    ListDataQualityJobDefinitionsRequest: ListDataQualityJobDefinitionsRequestSchema,
    ListDataQualityJobDefinitionsResponse: ListDataQualityJobDefinitionsResponseSchema,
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
    '/#X-Amz-Target=SageMaker.ListDataQualityJobDefinitions',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetSagemakerListdataqualityjobdefinitionsModel.ListDataQualityJobDefinitionsQuery,
      headers:
        XAmzTargetSagemakerListdataqualityjobdefinitionsModel.ListDataQualityJobDefinitionsHeaders,
      body: 'ListDataQualityJobDefinitionsRequest',
      response: { 200: 'ListDataQualityJobDefinitionsResponse' },
      detail: {
        tags: [],
        description: 'Lists the data quality job definitions in your account.',
        operationId: 'ListDataQualityJobDefinitions',
      },
    },
  )
