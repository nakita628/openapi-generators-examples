import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DataSetRequestIdSchema = type('string')

export type DataSetRequestId = typeof DataSetRequestIdSchema.infer

export const GenerateDataSetResultSchema = type({
  'dataSetRequestId?': type(DataSetRequestIdSchema).and(
    type('unknown').describe(
      'A unique identifier representing a specific request to the GenerateDataSet operation. This identifier can be used to correlate a request with notifications from the SNS topic.',
    ),
  ),
}).describe('Container for the result of the GenerateDataSet operation.')

export type GenerateDataSetResult = typeof GenerateDataSetResultSchema.infer

export const DataSetTypeSchema = type.enumerated(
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
)

export type DataSetType = typeof DataSetTypeSchema.infer

export const DataSetPublicationDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DataSetPublicationDate = typeof DataSetPublicationDateSchema.infer

export const RoleNameArnSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type RoleNameArn = typeof RoleNameArnSchema.infer

export const DestinationS3BucketNameSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type DestinationS3BucketName = typeof DestinationS3BucketNameSchema.infer

export const DestinationS3PrefixSchema = type('string')

export type DestinationS3Prefix = typeof DestinationS3PrefixSchema.infer

export const SnsTopicArnSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type SnsTopicArn = typeof SnsTopicArnSchema.infer

export const OptionalValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type OptionalValue = typeof OptionalValueSchema.infer

export const CustomerDefinedValuesSchema = type({ '[string]': OptionalValueSchema })

export type CustomerDefinedValues = typeof CustomerDefinedValuesSchema.infer

export const GenerateDataSetRequestSchema = type({
  dataSetType: type(DataSetTypeSchema).and(
    type('unknown').describe(
      '<p>The desired data set type.</p> <p> <ul> <li> <strong>customer_subscriber_hourly_monthly_subscriptions</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>customer_subscriber_annual_subscriptions</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>daily_business_usage_by_instance_type</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>daily_business_fees</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>daily_business_free_trial_conversions</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>daily_business_new_instances</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>daily_business_new_product_subscribers</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>daily_business_canceled_product_subscribers</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>monthly_revenue_billing_and_revenue_data</strong> <p>From 2017-09-15 to present: Available monthly on the 15th day of the month by 24:00 UTC. Data includes metered transactions (e.g. hourly) from one month prior.</p> </li> <li> <strong>monthly_revenue_annual_subscriptions</strong> <p>From 2017-09-15 to present: Available monthly on the 15th day of the month by 24:00 UTC. Data includes up-front software charges (e.g. annual) from one month prior.</p> </li> <li> <strong>monthly_revenue_field_demonstration_usage</strong> <p>From 2018-03-15 to present: Available monthly on the 15th day of the month by 24:00 UTC.</p> </li> <li> <strong>monthly_revenue_flexible_payment_schedule</strong> <p>From 2018-11-15 to present: Available monthly on the 15th day of the month by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_product</strong> <p>From 2017-09-15 to present: Available every 30 days by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_instance_hours</strong> <p>From 2017-09-15 to present: Available every 30 days by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_customer_geo</strong> <p>From 2017-09-15 to present: Available every 30 days by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_age_of_uncollected_funds</strong> <p>From 2017-09-15 to present: Available every 30 days by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_age_of_disbursed_funds</strong> <p>From 2017-09-15 to present: Available every 30 days by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_age_of_past_due_funds</strong> <p>From 2018-04-07 to present: Available every 30 days by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_uncollected_funds_breakdown</strong> <p>From 2019-10-04 to present: Available every 30 days by 24:00 UTC.</p> </li> <li> <strong>sales_compensation_billed_revenue</strong> <p>From 2017-09-15 to present: Available monthly on the 15th day of the month by 24:00 UTC. Data includes metered transactions (e.g. hourly) from one month prior, and up-front software charges (e.g. annual) from one month prior.</p> </li> <li> <strong>us_sales_and_use_tax_records</strong> <p>From 2017-09-15 to present: Available monthly on the 15th day of the month by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_product_with_uncollected_funds</strong> <p>This data set is deprecated. Download related reports from AMMP instead!</p> </li> <li> <strong>customer_profile_by_industry</strong> <p>This data set is deprecated. Download related reports from AMMP instead!</p> </li> <li> <strong>customer_profile_by_revenue</strong> <p>This data set is deprecated. Download related reports from AMMP instead!</p> </li> <li> <strong>customer_profile_by_geography</strong> <p>This data set is deprecated. Download related reports from AMMP instead!</p> </li> </ul> </p>',
    ),
  ),
  dataSetPublicationDate: type(DataSetPublicationDateSchema).and(
    type('unknown').describe(
      'The date a data set was published. For daily data sets, provide a date with day-level granularity for the desired day. For monthly data sets except those with prefix disbursed_amount, provide a date with month-level granularity for the desired month (the day value will be ignored). For data sets with prefix disbursed_amount, provide a date with day-level granularity for the desired day. For these data sets we will look backwards in time over the range of 31 days until the first data set is found (the latest one).',
    ),
  ),
  roleNameArn: type(RoleNameArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Role with an attached permissions policy to interact with the provided AWS services.',
    ),
  ),
  destinationS3BucketName: type(DestinationS3BucketNameSchema).and(
    type('unknown').describe('The name (friendly name, not ARN) of the destination S3 bucket.'),
  ),
  'destinationS3Prefix?': type(DestinationS3PrefixSchema).and(
    type('unknown').describe(
      '(Optional) The desired S3 prefix for the published data set, similar to a directory path in standard file systems. For example, if given the bucket name "mybucket" and the prefix "myprefix/mydatasets", the output file "outputfile" would be published to "s3://mybucket/myprefix/mydatasets/outputfile". If the prefix directory structure does not exist, it will be created. If no prefix is provided, the data set will be published to the S3 bucket root.',
    ),
  ),
  snsTopicArn: type(SnsTopicArnSchema).and(
    type('unknown').describe(
      'Amazon Resource Name (ARN) for the SNS Topic that will be notified when the data set has been published or if an error has occurred.',
    ),
  ),
  'customerDefinedValues?': type(CustomerDefinedValuesSchema).and(
    type('unknown').describe(
      '(Optional) Key-value pairs which will be returned, unmodified, in the Amazon SNS notification message and the data set metadata file. These key-value pairs can be used to correlated responses with tracking information from other systems.',
    ),
  ),
}).describe('Container for the parameters to the GenerateDataSet operation.')

export type GenerateDataSetRequest = typeof GenerateDataSetRequestSchema.infer

export const MarketplaceCommerceAnalyticsExceptionSchema = type('unknown')

export type MarketplaceCommerceAnalyticsException =
  typeof MarketplaceCommerceAnalyticsExceptionSchema.infer

export const StartSupportDataExportResultSchema = type({
  'dataSetRequestId?': type(DataSetRequestIdSchema).and(
    type('unknown').describe(
      'A unique identifier representing a specific request to the StartSupportDataExport operation. This identifier can be used to correlate a request with notifications from the SNS topic.',
    ),
  ),
}).describe('Container for the result of the StartSupportDataExport operation.')

export type StartSupportDataExportResult = typeof StartSupportDataExportResultSchema.infer

export const SupportDataSetTypeSchema = type(
  "'customer_support_contacts_data' | 'test_customer_support_contacts_data'",
)

export type SupportDataSetType = typeof SupportDataSetTypeSchema.infer

export const FromDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type FromDate = typeof FromDateSchema.infer

export const StartSupportDataExportRequestSchema = type({
  dataSetType: type(SupportDataSetTypeSchema).and(
    type('unknown').describe(
      '<p> Specifies the data set type to be written to the output csv file. The data set types customer_support_contacts_data and test_customer_support_contacts_data both result in a csv file containing the following fields: Product Id, Product Code, Customer Guid, Subscription Guid, Subscription Start Date, Organization, AWS Account Id, Given Name, Surname, Telephone Number, Email, Title, Country Code, ZIP Code, Operation Type, and Operation Time. </p> <p> <ul> <li><i>customer_support_contacts_data</i> Customer support contact data. The data set will contain all changes (Creates, Updates, and Deletes) to customer support contact data from the date specified in the from_date parameter.</li> <li><i>test_customer_support_contacts_data</i> An example data set containing static test data in the same format as customer_support_contacts_data</li> </ul> </p>',
    ),
  ),
  fromDate: type(FromDateSchema).and(
    type('unknown').describe(
      'The start date from which to retrieve the data set in UTC. This parameter only affects the customer_support_contacts_data data set type.',
    ),
  ),
  roleNameArn: type(RoleNameArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Role with an attached permissions policy to interact with the provided AWS services.',
    ),
  ),
  destinationS3BucketName: type(DestinationS3BucketNameSchema).and(
    type('unknown').describe('The name (friendly name, not ARN) of the destination S3 bucket.'),
  ),
  'destinationS3Prefix?': type(DestinationS3PrefixSchema).and(
    type('unknown').describe(
      '(Optional) The desired S3 prefix for the published data set, similar to a directory path in standard file systems. For example, if given the bucket name "mybucket" and the prefix "myprefix/mydatasets", the output file "outputfile" would be published to "s3://mybucket/myprefix/mydatasets/outputfile". If the prefix directory structure does not exist, it will be created. If no prefix is provided, the data set will be published to the S3 bucket root.',
    ),
  ),
  snsTopicArn: type(SnsTopicArnSchema).and(
    type('unknown').describe(
      'Amazon Resource Name (ARN) for the SNS Topic that will be notified when the data set has been published or if an error has occurred.',
    ),
  ),
  'customerDefinedValues?': type(CustomerDefinedValuesSchema).and(
    type('unknown').describe(
      '(Optional) Key-value pairs which will be returned, unmodified, in the Amazon SNS notification message and the data set metadata file.',
    ),
  ),
}).describe('Container for the parameters to the StartSupportDataExport operation.')

export type StartSupportDataExportRequest = typeof StartSupportDataExportRequestSchema.infer

export const OptionalKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type OptionalKey = typeof OptionalKeySchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetMarketplaceCommerceAnalytics20150701GenerateDataSetHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'MarketplaceCommerceAnalytics20150701.GenerateDataSet'",
      })['~standard'],
    },
    json: { '~standard': GenerateDataSetRequestSchema['~standard'] },
    response: { '~standard': GenerateDataSetResultSchema['~standard'] },
  })

export const postXAmzTargetMarketplaceCommerceAnalytics20150701StartSupportDataExportHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'MarketplaceCommerceAnalytics20150701.StartSupportDataExport'",
      })['~standard'],
    },
    json: { '~standard': StartSupportDataExportRequestSchema['~standard'] },
    response: { '~standard': StartSupportDataExportResultSchema['~standard'] },
  })
