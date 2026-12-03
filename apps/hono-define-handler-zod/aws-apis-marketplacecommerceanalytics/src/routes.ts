import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DataSetRequestIdSchema = z.string()

export type DataSetRequestId = z.infer<typeof DataSetRequestIdSchema>

export const GenerateDataSetResultSchema = z
  .object({
    dataSetRequestId: z
      .intersection(
        DataSetRequestIdSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier representing a specific request to the GenerateDataSet operation. This identifier can be used to correlate a request with notifications from the SNS topic.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Container for the result of the GenerateDataSet operation.' })

export type GenerateDataSetResult = z.infer<typeof GenerateDataSetResultSchema>

export const DataSetTypeSchema = z.enum([
  'customer_subscriber_hourly_monthly_subscriptions',
  'customer_subscriber_annual_subscriptions',
  'daily_business_usage_by_instance_type',
  'daily_business_fees',
  'daily_business_free_trial_conversions',
  'daily_business_new_instances',
  'daily_business_new_product_subscribers',
  'daily_business_canceled_product_subscribers',
  'monthly_revenue_billing_and_revenue_data',
  'monthly_revenue_annual_subscriptions',
  'monthly_revenue_field_demonstration_usage',
  'monthly_revenue_flexible_payment_schedule',
  'disbursed_amount_by_product',
  'disbursed_amount_by_product_with_uncollected_funds',
  'disbursed_amount_by_instance_hours',
  'disbursed_amount_by_customer_geo',
  'disbursed_amount_by_age_of_uncollected_funds',
  'disbursed_amount_by_age_of_disbursed_funds',
  'disbursed_amount_by_age_of_past_due_funds',
  'disbursed_amount_by_uncollected_funds_breakdown',
  'customer_profile_by_industry',
  'customer_profile_by_revenue',
  'customer_profile_by_geography',
  'sales_compensation_billed_revenue',
  'us_sales_and_use_tax_records',
])

export type DataSetType = z.infer<typeof DataSetTypeSchema>

export const DataSetPublicationDateSchema = z.iso.datetime({ offset: true })

export type DataSetPublicationDate = z.infer<typeof DataSetPublicationDateSchema>

export const RoleNameArnSchema = z.string().min(1)

export type RoleNameArn = z.infer<typeof RoleNameArnSchema>

export const DestinationS3BucketNameSchema = z.string().min(1)

export type DestinationS3BucketName = z.infer<typeof DestinationS3BucketNameSchema>

export const DestinationS3PrefixSchema = z.string()

export type DestinationS3Prefix = z.infer<typeof DestinationS3PrefixSchema>

export const SnsTopicArnSchema = z.string().min(1)

export type SnsTopicArn = z.infer<typeof SnsTopicArnSchema>

export const OptionalValueSchema = z.string().min(1).max(255)

export type OptionalValue = z.infer<typeof OptionalValueSchema>

export const CustomerDefinedValuesSchema = z.record(z.string(), OptionalValueSchema)

export type CustomerDefinedValues = z.infer<typeof CustomerDefinedValuesSchema>

export const GenerateDataSetRequestSchema = z
  .object({
    dataSetType: z.intersection(
      DataSetTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The desired data set type.</p> <p> <ul> <li> <strong>customer_subscriber_hourly_monthly_subscriptions</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>customer_subscriber_annual_subscriptions</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>daily_business_usage_by_instance_type</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>daily_business_fees</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>daily_business_free_trial_conversions</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>daily_business_new_instances</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>daily_business_new_product_subscribers</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>daily_business_canceled_product_subscribers</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>monthly_revenue_billing_and_revenue_data</strong> <p>From 2017-09-15 to present: Available monthly on the 15th day of the month by 24:00 UTC. Data includes metered transactions (e.g. hourly) from one month prior.</p> </li> <li> <strong>monthly_revenue_annual_subscriptions</strong> <p>From 2017-09-15 to present: Available monthly on the 15th day of the month by 24:00 UTC. Data includes up-front software charges (e.g. annual) from one month prior.</p> </li> <li> <strong>monthly_revenue_field_demonstration_usage</strong> <p>From 2018-03-15 to present: Available monthly on the 15th day of the month by 24:00 UTC.</p> </li> <li> <strong>monthly_revenue_flexible_payment_schedule</strong> <p>From 2018-11-15 to present: Available monthly on the 15th day of the month by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_product</strong> <p>From 2017-09-15 to present: Available every 30 days by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_instance_hours</strong> <p>From 2017-09-15 to present: Available every 30 days by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_customer_geo</strong> <p>From 2017-09-15 to present: Available every 30 days by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_age_of_uncollected_funds</strong> <p>From 2017-09-15 to present: Available every 30 days by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_age_of_disbursed_funds</strong> <p>From 2017-09-15 to present: Available every 30 days by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_age_of_past_due_funds</strong> <p>From 2018-04-07 to present: Available every 30 days by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_uncollected_funds_breakdown</strong> <p>From 2019-10-04 to present: Available every 30 days by 24:00 UTC.</p> </li> <li> <strong>sales_compensation_billed_revenue</strong> <p>From 2017-09-15 to present: Available monthly on the 15th day of the month by 24:00 UTC. Data includes metered transactions (e.g. hourly) from one month prior, and up-front software charges (e.g. annual) from one month prior.</p> </li> <li> <strong>us_sales_and_use_tax_records</strong> <p>From 2017-09-15 to present: Available monthly on the 15th day of the month by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_product_with_uncollected_funds</strong> <p>This data set is deprecated. Download related reports from AMMP instead!</p> </li> <li> <strong>customer_profile_by_industry</strong> <p>This data set is deprecated. Download related reports from AMMP instead!</p> </li> <li> <strong>customer_profile_by_revenue</strong> <p>This data set is deprecated. Download related reports from AMMP instead!</p> </li> <li> <strong>customer_profile_by_geography</strong> <p>This data set is deprecated. Download related reports from AMMP instead!</p> </li> </ul> </p>',
        }),
    ),
    dataSetPublicationDate: z.intersection(
      DataSetPublicationDateSchema,
      z
        .any()
        .meta({
          description:
            'The date a data set was published. For daily data sets, provide a date with day-level granularity for the desired day. For monthly data sets except those with prefix disbursed_amount, provide a date with month-level granularity for the desired month (the day value will be ignored). For data sets with prefix disbursed_amount, provide a date with day-level granularity for the desired day. For these data sets we will look backwards in time over the range of 31 days until the first data set is found (the latest one).',
        }),
    ),
    roleNameArn: z.intersection(
      RoleNameArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Role with an attached permissions policy to interact with the provided AWS services.',
        }),
    ),
    destinationS3BucketName: z.intersection(
      DestinationS3BucketNameSchema,
      z
        .any()
        .meta({ description: 'The name (friendly name, not ARN) of the destination S3 bucket.' }),
    ),
    destinationS3Prefix: z
      .intersection(
        DestinationS3PrefixSchema,
        z
          .any()
          .meta({
            description:
              '(Optional) The desired S3 prefix for the published data set, similar to a directory path in standard file systems. For example, if given the bucket name "mybucket" and the prefix "myprefix/mydatasets", the output file "outputfile" would be published to "s3://mybucket/myprefix/mydatasets/outputfile". If the prefix directory structure does not exist, it will be created. If no prefix is provided, the data set will be published to the S3 bucket root.',
          }),
      )
      .exactOptional(),
    snsTopicArn: z.intersection(
      SnsTopicArnSchema,
      z
        .any()
        .meta({
          description:
            'Amazon Resource Name (ARN) for the SNS Topic that will be notified when the data set has been published or if an error has occurred.',
        }),
    ),
    customerDefinedValues: z
      .intersection(
        CustomerDefinedValuesSchema,
        z
          .any()
          .meta({
            description:
              '(Optional) Key-value pairs which will be returned, unmodified, in the Amazon SNS notification message and the data set metadata file. These key-value pairs can be used to correlated responses with tracking information from other systems.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Container for the parameters to the GenerateDataSet operation.' })

export type GenerateDataSetRequest = z.infer<typeof GenerateDataSetRequestSchema>

export const MarketplaceCommerceAnalyticsExceptionSchema = z.any()

export type MarketplaceCommerceAnalyticsException = z.infer<
  typeof MarketplaceCommerceAnalyticsExceptionSchema
>

export const StartSupportDataExportResultSchema = z
  .object({
    dataSetRequestId: z
      .intersection(
        DataSetRequestIdSchema,
        z
          .any()
          .meta({
            description:
              'A unique identifier representing a specific request to the StartSupportDataExport operation. This identifier can be used to correlate a request with notifications from the SNS topic.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Container for the result of the StartSupportDataExport operation.' })

export type StartSupportDataExportResult = z.infer<typeof StartSupportDataExportResultSchema>

export const SupportDataSetTypeSchema = z.enum([
  'customer_support_contacts_data',
  'test_customer_support_contacts_data',
])

export type SupportDataSetType = z.infer<typeof SupportDataSetTypeSchema>

export const FromDateSchema = z.iso.datetime({ offset: true })

export type FromDate = z.infer<typeof FromDateSchema>

export const StartSupportDataExportRequestSchema = z
  .object({
    dataSetType: z.intersection(
      SupportDataSetTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p> Specifies the data set type to be written to the output csv file. The data set types customer_support_contacts_data and test_customer_support_contacts_data both result in a csv file containing the following fields: Product Id, Product Code, Customer Guid, Subscription Guid, Subscription Start Date, Organization, AWS Account Id, Given Name, Surname, Telephone Number, Email, Title, Country Code, ZIP Code, Operation Type, and Operation Time. </p> <p> <ul> <li><i>customer_support_contacts_data</i> Customer support contact data. The data set will contain all changes (Creates, Updates, and Deletes) to customer support contact data from the date specified in the from_date parameter.</li> <li><i>test_customer_support_contacts_data</i> An example data set containing static test data in the same format as customer_support_contacts_data</li> </ul> </p>',
        }),
    ),
    fromDate: z.intersection(
      FromDateSchema,
      z
        .any()
        .meta({
          description:
            'The start date from which to retrieve the data set in UTC. This parameter only affects the customer_support_contacts_data data set type.',
        }),
    ),
    roleNameArn: z.intersection(
      RoleNameArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Role with an attached permissions policy to interact with the provided AWS services.',
        }),
    ),
    destinationS3BucketName: z.intersection(
      DestinationS3BucketNameSchema,
      z
        .any()
        .meta({ description: 'The name (friendly name, not ARN) of the destination S3 bucket.' }),
    ),
    destinationS3Prefix: z
      .intersection(
        DestinationS3PrefixSchema,
        z
          .any()
          .meta({
            description:
              '(Optional) The desired S3 prefix for the published data set, similar to a directory path in standard file systems. For example, if given the bucket name "mybucket" and the prefix "myprefix/mydatasets", the output file "outputfile" would be published to "s3://mybucket/myprefix/mydatasets/outputfile". If the prefix directory structure does not exist, it will be created. If no prefix is provided, the data set will be published to the S3 bucket root.',
          }),
      )
      .exactOptional(),
    snsTopicArn: z.intersection(
      SnsTopicArnSchema,
      z
        .any()
        .meta({
          description:
            'Amazon Resource Name (ARN) for the SNS Topic that will be notified when the data set has been published or if an error has occurred.',
        }),
    ),
    customerDefinedValues: z
      .intersection(
        CustomerDefinedValuesSchema,
        z
          .any()
          .meta({
            description:
              '(Optional) Key-value pairs which will be returned, unmodified, in the Amazon SNS notification message and the data set metadata file.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Container for the parameters to the StartSupportDataExport operation.' })

export type StartSupportDataExportRequest = z.infer<typeof StartSupportDataExportRequestSchema>

export const OptionalKeySchema = z.string().min(1).max(255)

export type OptionalKey = z.infer<typeof OptionalKeySchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetMarketplaceCommerceAnalytics20150701GenerateDataSetHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('MarketplaceCommerceAnalytics20150701.GenerateDataSet'),
    }),
    json: GenerateDataSetRequestSchema,
    response: GenerateDataSetResultSchema,
  })

export const postXAmzTargetMarketplaceCommerceAnalytics20150701StartSupportDataExportHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('MarketplaceCommerceAnalytics20150701.StartSupportDataExport'),
    }),
    json: StartSupportDataExportRequestSchema,
    response: StartSupportDataExportResultSchema,
  })
