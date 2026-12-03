import { Elysia } from 'elysia'
import {
  ExperimentEntityNameSchema,
  LineageGroupArnSchema,
  LineageGroupSummariesSchema,
  LineageGroupSummarySchema,
  ListLineageGroupsRequestSchema,
  ListLineageGroupsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  SortLineageGroupsBySchema,
  SortOrderSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListlineagegroupsModel } from './model'

export const xAmzTargetSagemakerListlineagegroups = new Elysia()
  .model({
    ExperimentEntityName: ExperimentEntityNameSchema,
    LineageGroupArn: LineageGroupArnSchema,
    LineageGroupSummaries: LineageGroupSummariesSchema,
    LineageGroupSummary: LineageGroupSummarySchema,
    ListLineageGroupsRequest: ListLineageGroupsRequestSchema,
    ListLineageGroupsResponse: ListLineageGroupsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    SortLineageGroupsBy: SortLineageGroupsBySchema,
    SortOrder: SortOrderSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListLineageGroups', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListlineagegroupsModel.ListLineageGroupsQuery,
    headers: XAmzTargetSagemakerListlineagegroupsModel.ListLineageGroupsHeaders,
    body: 'ListLineageGroupsRequest',
    response: { 200: 'ListLineageGroupsResponse' },
    detail: {
      tags: [],
      description:
        'A list of lineage groups shared with your Amazon Web Services account. For more information, see <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/xaccount-lineage-tracking.html"> Cross-Account Lineage Tracking </a> in the <i>Amazon SageMaker Developer Guide</i>.',
      operationId: 'ListLineageGroups',
    },
  })
