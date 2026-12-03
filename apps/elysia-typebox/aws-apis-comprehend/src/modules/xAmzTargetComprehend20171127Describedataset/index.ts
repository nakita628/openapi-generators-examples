import { Elysia } from 'elysia'
import {
  AnyLengthStringSchema,
  ComprehendArnNameSchema,
  ComprehendDatasetArnSchema,
  DatasetPropertiesSchema,
  DatasetStatusSchema,
  DatasetTypeSchema,
  DescribeDatasetRequestSchema,
  DescribeDatasetResponseSchema,
  DescriptionSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  NumberOfDocumentsSchema,
  ResourceNotFoundExceptionSchema,
  S3UriSchema,
  TimestampSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComprehend20171127DescribedatasetModel } from './model'

export const xAmzTargetComprehend20171127Describedataset = new Elysia()
  .model({
    AnyLengthString: AnyLengthStringSchema,
    ComprehendArnName: ComprehendArnNameSchema,
    ComprehendDatasetArn: ComprehendDatasetArnSchema,
    DatasetProperties: DatasetPropertiesSchema,
    DatasetStatus: DatasetStatusSchema,
    DatasetType: DatasetTypeSchema,
    DescribeDatasetRequest: DescribeDatasetRequestSchema,
    DescribeDatasetResponse: DescribeDatasetResponseSchema,
    Description: DescriptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NumberOfDocuments: NumberOfDocumentsSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    S3Uri: S3UriSchema,
    Timestamp: TimestampSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/#X-Amz-Target=Comprehend_20171127.DescribeDataset', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetComprehend20171127DescribedatasetModel.DescribeDatasetHeaders,
    body: 'DescribeDatasetRequest',
    response: {
      200: 'DescribeDatasetResponse',
      480: 'InvalidRequestException',
      481: 'TooManyRequestsException',
      482: 'ResourceNotFoundException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Returns information about the dataset that you specify. For more information about datasets, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/flywheels-about.html"> Flywheel overview</a> in the <i>Amazon Comprehend Developer Guide</i>.',
      operationId: 'DescribeDataset',
    },
  })
