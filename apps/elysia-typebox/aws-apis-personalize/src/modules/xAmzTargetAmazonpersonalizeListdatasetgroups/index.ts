import { Elysia } from 'elysia'
import {
  ArnSchema,
  DatasetGroupSummarySchema,
  DatasetGroupsSchema,
  DateSchema,
  DomainSchema,
  FailureReasonSchema,
  InvalidNextTokenExceptionSchema,
  ListDatasetGroupsRequestSchema,
  ListDatasetGroupsResponseSchema,
  MaxResultsSchema,
  NameSchema,
  NextTokenSchema,
  StatusSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeListdatasetgroupsModel } from './model'

export const xAmzTargetAmazonpersonalizeListdatasetgroups = new Elysia()
  .model({
    Arn: ArnSchema,
    DatasetGroupSummary: DatasetGroupSummarySchema,
    DatasetGroups: DatasetGroupsSchema,
    Date: DateSchema,
    Domain: DomainSchema,
    FailureReason: FailureReasonSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListDatasetGroupsRequest: ListDatasetGroupsRequestSchema,
    ListDatasetGroupsResponse: ListDatasetGroupsResponseSchema,
    MaxResults: MaxResultsSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    Status: StatusSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.ListDatasetGroups', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonpersonalizeListdatasetgroupsModel.ListDatasetGroupsQuery,
    headers: XAmzTargetAmazonpersonalizeListdatasetgroupsModel.ListDatasetGroupsHeaders,
    body: 'ListDatasetGroupsRequest',
    response: { 200: 'ListDatasetGroupsResponse', 480: 'InvalidNextTokenException' },
    detail: {
      tags: [],
      description:
        'Returns a list of dataset groups. The response provides the properties for each dataset group, including the Amazon Resource Name (ARN). For more information on dataset groups, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDatasetGroup.html">CreateDatasetGroup</a>.',
      operationId: 'ListDatasetGroups',
    },
  })
