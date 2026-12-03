import { Elysia } from 'elysia'
import {
  CustomerDefinedValuesSchema,
  DataSetPublicationDateSchema,
  DataSetRequestIdSchema,
  DataSetTypeSchema,
  DestinationS3BucketNameSchema,
  DestinationS3PrefixSchema,
  GenerateDataSetRequestSchema,
  GenerateDataSetResultSchema,
  MarketplaceCommerceAnalyticsExceptionSchema,
  OptionalValueSchema,
  RoleNameArnSchema,
  SnsTopicArnSchema,
} from '../../components/schemas'
import { XAmzTargetMarketplacecommerceanalytics20150701GeneratedatasetModel } from './model'

export const xAmzTargetMarketplacecommerceanalytics20150701Generatedataset = new Elysia()
  .model({
    CustomerDefinedValues: CustomerDefinedValuesSchema,
    DataSetPublicationDate: DataSetPublicationDateSchema,
    DataSetRequestId: DataSetRequestIdSchema,
    DataSetType: DataSetTypeSchema,
    DestinationS3BucketName: DestinationS3BucketNameSchema,
    DestinationS3Prefix: DestinationS3PrefixSchema,
    GenerateDataSetRequest: GenerateDataSetRequestSchema,
    GenerateDataSetResult: GenerateDataSetResultSchema,
    MarketplaceCommerceAnalyticsException: MarketplaceCommerceAnalyticsExceptionSchema,
    OptionalValue: OptionalValueSchema,
    RoleNameArn: RoleNameArnSchema,
    SnsTopicArn: SnsTopicArnSchema,
  })
  .post(
    '/#X-Amz-Target=MarketplaceCommerceAnalytics20150701.GenerateDataSet',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetMarketplacecommerceanalytics20150701GeneratedatasetModel.GenerateDataSetHeaders,
      body: 'GenerateDataSetRequest',
      response: { 200: 'GenerateDataSetResult', 480: 'MarketplaceCommerceAnalyticsException' },
      detail: {
        tags: [],
        description:
          'Given a data set type and data set publication date, asynchronously publishes the requested data set to the specified S3 bucket and notifies the specified SNS topic once the data is available. Returns a unique request identifier that can be used to correlate requests with notifications from the SNS topic. Data sets will be published in comma-separated values (CSV) format with the file name {data_set_type}_YYYY-MM-DD.csv. If a file with the same name already exists (e.g. if the same data set is requested twice), the original file will be overwritten by the new file. Requires a Role with an attached permissions policy providing Allow permissions for the following actions: s3:PutObject, s3:GetBucketLocation, sns:GetTopicAttributes, sns:Publish, iam:GetRolePolicy.',
        operationId: 'GenerateDataSet',
      },
    },
  )
