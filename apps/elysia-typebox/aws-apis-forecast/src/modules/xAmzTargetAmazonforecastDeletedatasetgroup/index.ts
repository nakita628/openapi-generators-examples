import { Elysia, t } from 'elysia'
import {
  ArnSchema,
  DeleteDatasetGroupRequestSchema,
  InvalidInputExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastDeletedatasetgroupModel } from './model'

export const xAmzTargetAmazonforecastDeletedatasetgroup = new Elysia()
  .model({
    Arn: ArnSchema,
    DeleteDatasetGroupRequest: DeleteDatasetGroupRequestSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonForecast.DeleteDatasetGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonforecastDeletedatasetgroupModel.DeleteDatasetGroupHeaders,
    body: 'DeleteDatasetGroupRequest',
    response: {
      200: t.Void(),
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a dataset group created using the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDatasetGroup.html">CreateDatasetGroup</a> operation. You can only delete dataset groups that have a status of <code>ACTIVE</code>, <code>CREATE_FAILED</code>, or <code>UPDATE_FAILED</code>. To get the status, use the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_DescribeDatasetGroup.html">DescribeDatasetGroup</a> operation.</p> <p>This operation deletes only the dataset group, not the datasets in the group.</p>',
      operationId: 'DeleteDatasetGroup',
    },
  })
