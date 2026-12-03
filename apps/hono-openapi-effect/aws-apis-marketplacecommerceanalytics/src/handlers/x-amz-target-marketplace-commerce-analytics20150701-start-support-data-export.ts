import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  MarketplaceCommerceAnalyticsExceptionSchema,
  StartSupportDataExportResultSchema,
  StartSupportDataExportRequestSchema,
} from '../components'

export const xAmzTargetMarketplaceCommerceAnalytics20150701StartSupportDataExportHandler =
  new Hono().post(
    '/#X-Amz-Target=MarketplaceCommerceAnalytics20150701.StartSupportDataExport',
    describeRoute({
      operationId: 'StartSupportDataExport',
      description:
        "Given a data set type and a from date, asynchronously publishes the requested customer support data to the specified S3 bucket and notifies the specified SNS topic once the data is available. Returns a unique request identifier that can be used to correlate requests with notifications from the SNS topic. Data sets will be published in comma-separated values (CSV) format with the file name {data_set_type}_YYYY-MM-DD'T'HH-mm-ss'Z'.csv. If a file with the same name already exists (e.g. if the same data set is requested twice), the original file will be overwritten by the new file. Requires a Role with an attached permissions policy providing Allow permissions for the following actions: s3:PutObject, s3:GetBucketLocation, sns:GetTopicAttributes, sns:Publish, iam:GetRolePolicy.",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StartSupportDataExportResultSchema)),
            },
          },
        },
        '480': {
          description: 'MarketplaceCommerceAnalyticsException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(MarketplaceCommerceAnalyticsExceptionSchema),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
          'x-amz-target': Schema.Literal(
            'MarketplaceCommerceAnalytics20150701.StartSupportDataExport',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(StartSupportDataExportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
