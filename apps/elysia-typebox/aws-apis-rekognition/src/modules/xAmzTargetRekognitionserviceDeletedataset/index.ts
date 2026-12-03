import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DatasetArnSchema,
  DeleteDatasetRequestSchema,
  DeleteDatasetResponseSchema,
  InternalServerErrorSchema,
  InvalidParameterExceptionSchema,
  LimitExceededExceptionSchema,
  ProvisionedThroughputExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetRekognitionserviceDeletedatasetModel } from './model'

export const xAmzTargetRekognitionserviceDeletedataset = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DatasetArn: DatasetArnSchema,
    DeleteDatasetRequest: DeleteDatasetRequestSchema,
    DeleteDatasetResponse: DeleteDatasetResponseSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ProvisionedThroughputExceededException: ProvisionedThroughputExceededExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .post('/#X-Amz-Target=RekognitionService.DeleteDataset', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRekognitionserviceDeletedatasetModel.DeleteDatasetHeaders,
    body: 'DeleteDatasetRequest',
    response: {
      200: 'DeleteDatasetResponse',
      480: 'InternalServerError',
      481: 'ThrottlingException',
      482: 'ProvisionedThroughputExceededException',
      483: 'InvalidParameterException',
      484: 'AccessDeniedException',
      485: 'LimitExceededException',
      486: 'ResourceInUseException',
      487: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        "<p>Deletes an existing Amazon Rekognition Custom Labels dataset. Deleting a dataset might take while. Use <a>DescribeDataset</a> to check the current status. The dataset is still deleting if the value of <code>Status</code> is <code>DELETE_IN_PROGRESS</code>. If you try to access the dataset after it is deleted, you get a <code>ResourceNotFoundException</code> exception. </p> <p>You can't delete a dataset while it is creating (<code>Status</code> = <code>CREATE_IN_PROGRESS</code>) or if the dataset is updating (<code>Status</code> = <code>UPDATE_IN_PROGRESS</code>).</p> <p>This operation requires permissions to perform the <code>rekognition:DeleteDataset</code> action.</p>",
      operationId: 'DeleteDataset',
    },
  })
