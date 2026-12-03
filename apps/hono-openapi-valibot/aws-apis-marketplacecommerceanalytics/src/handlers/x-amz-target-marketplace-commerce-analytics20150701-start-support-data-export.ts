import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(StartSupportDataExportResultSchema) } },
        },
        '480': {
          description: 'MarketplaceCommerceAnalyticsException',
          content: {
            'application/json': { schema: resolver(MarketplaceCommerceAnalyticsExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal('MarketplaceCommerceAnalytics20150701.StartSupportDataExport'),
      }),
    ),
    validator('json', StartSupportDataExportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
