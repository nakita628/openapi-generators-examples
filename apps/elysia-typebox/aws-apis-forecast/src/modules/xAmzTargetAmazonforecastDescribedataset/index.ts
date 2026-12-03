import { Elysia } from 'elysia'
import {
  ArnSchema,
  AttributeTypeSchema,
  DatasetTypeSchema,
  DescribeDatasetRequestSchema,
  DescribeDatasetResponseSchema,
  DomainSchema,
  EncryptionConfigSchema,
  FrequencySchema,
  InvalidInputExceptionSchema,
  KMSKeyArnSchema,
  NameSchema,
  ResourceNotFoundExceptionSchema,
  SchemaSchema,
  SchemaAttributeSchema,
  SchemaAttributesSchema,
  StatusSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastDescribedatasetModel } from './model'

export const xAmzTargetAmazonforecastDescribedataset = new Elysia()
  .model({
    Arn: ArnSchema,
    AttributeType: AttributeTypeSchema,
    DatasetType: DatasetTypeSchema,
    DescribeDatasetRequest: DescribeDatasetRequestSchema,
    DescribeDatasetResponse: DescribeDatasetResponseSchema,
    Domain: DomainSchema,
    EncryptionConfig: EncryptionConfigSchema,
    Frequency: FrequencySchema,
    InvalidInputException: InvalidInputExceptionSchema,
    KMSKeyArn: KMSKeyArnSchema,
    Name: NameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Schema: SchemaSchema,
    SchemaAttribute: SchemaAttributeSchema,
    SchemaAttributes: SchemaAttributesSchema,
    Status: StatusSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AmazonForecast.DescribeDataset', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonforecastDescribedatasetModel.DescribeDatasetHeaders,
    body: 'DescribeDatasetRequest',
    response: {
      200: 'DescribeDatasetResponse',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Describes an Amazon Forecast dataset created using the <a href="https://docs.aws.amazon.com/forecast/latest/dg/API_CreateDataset.html">CreateDataset</a> operation.</p> <p>In addition to listing the parameters specified in the <code>CreateDataset</code> request, this operation includes the following dataset properties:</p> <ul> <li> <p> <code>CreationTime</code> </p> </li> <li> <p> <code>LastModificationTime</code> </p> </li> <li> <p> <code>Status</code> </p> </li> </ul>',
      operationId: 'DescribeDataset',
    },
  })
