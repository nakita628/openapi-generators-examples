import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DatasetArnSchema,
  DatasetDescriptionSchema,
  DatasetStatsSchema,
  DatasetStatusSchema,
  DatasetStatusMessageCodeSchema,
  DateTimeSchema,
  DescribeDatasetRequestSchema,
  DescribeDatasetResponseSchema,
  InternalServerErrorSchema,
  InvalidParameterExceptionSchema,
  ProvisionedThroughputExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StatusMessageSchema,
  ThrottlingExceptionSchema,
  UIntegerSchema,
} from '../../components/schemas'
import { XAmzTargetRekognitionserviceDescribedatasetModel } from './model'

export const xAmzTargetRekognitionserviceDescribedataset = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DatasetArn: DatasetArnSchema,
    DatasetDescription: DatasetDescriptionSchema,
    DatasetStats: DatasetStatsSchema,
    DatasetStatus: DatasetStatusSchema,
    DatasetStatusMessageCode: DatasetStatusMessageCodeSchema,
    DateTime: DateTimeSchema,
    DescribeDatasetRequest: DescribeDatasetRequestSchema,
    DescribeDatasetResponse: DescribeDatasetResponseSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    ProvisionedThroughputExceededException: ProvisionedThroughputExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StatusMessage: StatusMessageSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UInteger: UIntegerSchema,
  })
  .post('/#X-Amz-Target=RekognitionService.DescribeDataset', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetRekognitionserviceDescribedatasetModel.DescribeDatasetHeaders,
    body: 'DescribeDatasetRequest',
    response: {
      200: 'DescribeDatasetResponse',
      480: 'InternalServerError',
      481: 'ThrottlingException',
      482: 'ProvisionedThroughputExceededException',
      483: 'InvalidParameterException',
      484: 'AccessDeniedException',
      485: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p> Describes an Amazon Rekognition Custom Labels dataset. You can get information such as the current status of a dataset and statistics about the images and labels in a dataset. </p> <p>This operation requires permissions to perform the <code>rekognition:DescribeDataset</code> action.</p>',
      operationId: 'DescribeDataset',
    },
  })
