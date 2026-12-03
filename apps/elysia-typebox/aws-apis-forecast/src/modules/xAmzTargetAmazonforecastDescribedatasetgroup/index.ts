import { Elysia } from 'elysia'
import {
  ArnSchema,
  ArnListSchema,
  DescribeDatasetGroupRequestSchema,
  DescribeDatasetGroupResponseSchema,
  DomainSchema,
  InvalidInputExceptionSchema,
  NameSchema,
  ResourceNotFoundExceptionSchema,
  StatusSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastDescribedatasetgroupModel } from './model'

export const xAmzTargetAmazonforecastDescribedatasetgroup = new Elysia()
  .model({
    Arn: ArnSchema,
    ArnList: ArnListSchema,
    DescribeDatasetGroupRequest: DescribeDatasetGroupRequestSchema,
    DescribeDatasetGroupResponse: DescribeDatasetGroupResponseSchema,
    Domain: DomainSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    Name: NameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Status: StatusSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AmazonForecast.DescribeDatasetGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonforecastDescribedatasetgroupModel.DescribeDatasetGroupHeaders,
    body: 'DescribeDatasetGroupRequest',
    response: {
      200: 'DescribeDatasetGroupResponse',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Describes a dataset group created using the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDatasetGroup.html">CreateDatasetGroup</a> operation.</p> <p>In addition to listing the parameters provided in the <code>CreateDatasetGroup</code> request, this operation includes the following properties:</p> <ul> <li> <p> <code>DatasetArns</code> - The datasets belonging to the group.</p> </li> <li> <p> <code>CreationTime</code> </p> </li> <li> <p> <code>LastModificationTime</code> </p> </li> <li> <p> <code>Status</code> </p> </li> </ul>',
      operationId: 'DescribeDatasetGroup',
    },
  })
