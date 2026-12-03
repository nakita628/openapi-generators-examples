import { Elysia } from 'elysia'
import {
  ArnSchema,
  ArnListSchema,
  InvalidInputExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UpdateDatasetGroupRequestSchema,
  UpdateDatasetGroupResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastUpdatedatasetgroupModel } from './model'

export const xAmzTargetAmazonforecastUpdatedatasetgroup = new Elysia()
  .model({
    Arn: ArnSchema,
    ArnList: ArnListSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    UpdateDatasetGroupRequest: UpdateDatasetGroupRequestSchema,
    UpdateDatasetGroupResponse: UpdateDatasetGroupResponseSchema,
  })
  .post('/#X-Amz-Target=AmazonForecast.UpdateDatasetGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonforecastUpdatedatasetgroupModel.UpdateDatasetGroupHeaders,
    body: 'UpdateDatasetGroupRequest',
    response: {
      200: 'UpdateDatasetGroupResponse',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description:
        '<p>Replaces the datasets in a dataset group with the specified datasets.</p> <note> <p>The <code>Status</code> of the dataset group must be <code>ACTIVE</code> before you can use the dataset group to create a predictor. Use the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_DescribeDatasetGroup.html">DescribeDatasetGroup</a> operation to get the status.</p> </note>',
      operationId: 'UpdateDatasetGroup',
    },
  })
