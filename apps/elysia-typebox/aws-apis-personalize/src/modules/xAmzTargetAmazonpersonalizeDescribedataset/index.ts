import { Elysia } from 'elysia'
import {
  ArnSchema,
  DatasetSchema,
  DatasetTypeSchema,
  DateSchema,
  DescribeDatasetRequestSchema,
  DescribeDatasetResponseSchema,
  InvalidInputExceptionSchema,
  NameSchema,
  ResourceNotFoundExceptionSchema,
  StatusSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeDescribedatasetModel } from './model'

export const xAmzTargetAmazonpersonalizeDescribedataset = new Elysia()
  .model({
    Arn: ArnSchema,
    Dataset: DatasetSchema,
    DatasetType: DatasetTypeSchema,
    Date: DateSchema,
    DescribeDatasetRequest: DescribeDatasetRequestSchema,
    DescribeDatasetResponse: DescribeDatasetResponseSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    Name: NameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Status: StatusSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.DescribeDataset', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonpersonalizeDescribedatasetModel.DescribeDatasetHeaders,
    body: 'DescribeDatasetRequest',
    response: {
      200: 'DescribeDatasetResponse',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Describes the given dataset. For more information on datasets, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDataset.html">CreateDataset</a>.',
      operationId: 'DescribeDataset',
    },
  })
