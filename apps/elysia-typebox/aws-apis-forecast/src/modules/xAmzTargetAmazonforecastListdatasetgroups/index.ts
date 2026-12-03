import { Elysia } from 'elysia'
import {
  ArnSchema,
  DatasetGroupSummarySchema,
  DatasetGroupsSchema,
  InvalidNextTokenExceptionSchema,
  ListDatasetGroupsRequestSchema,
  ListDatasetGroupsResponseSchema,
  MaxResultsSchema,
  NameSchema,
  NextTokenSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastListdatasetgroupsModel } from './model'

export const xAmzTargetAmazonforecastListdatasetgroups = new Elysia()
  .model({
    Arn: ArnSchema,
    DatasetGroupSummary: DatasetGroupSummarySchema,
    DatasetGroups: DatasetGroupsSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListDatasetGroupsRequest: ListDatasetGroupsRequestSchema,
    ListDatasetGroupsResponse: ListDatasetGroupsResponseSchema,
    MaxResults: MaxResultsSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AmazonForecast.ListDatasetGroups', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonforecastListdatasetgroupsModel.ListDatasetGroupsQuery,
    headers: XAmzTargetAmazonforecastListdatasetgroupsModel.ListDatasetGroupsHeaders,
    body: 'ListDatasetGroupsRequest',
    response: { 200: 'ListDatasetGroupsResponse', 480: 'InvalidNextTokenException' },
    detail: {
      tags: [],
      description:
        'Returns a list of dataset groups created using the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDatasetGroup.html">CreateDatasetGroup</a> operation. For each dataset group, this operation returns a summary of its properties, including its Amazon Resource Name (ARN). You can retrieve the complete set of properties by using the dataset group ARN with the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_DescribeDatasetGroup.html">DescribeDatasetGroup</a> operation.',
      operationId: 'ListDatasetGroups',
    },
  })
