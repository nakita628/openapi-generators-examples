import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const DataSetRequestIdSchema = v.pipe(v.string(), v.metadata({ ref: 'DataSetRequestId' }))

export type DataSetRequestId = v.InferOutput<typeof DataSetRequestIdSchema>

export const GenerateDataSetResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataSetRequestId: v.intersect([
          DataSetRequestIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'A unique identifier representing a specific request to the GenerateDataSet operation. This identifier can be used to correlate a request with notifications from the SNS topic.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Container for the result of the GenerateDataSet operation.'),
  ),
  v.metadata({ ref: 'GenerateDataSetResult' }),
)

export type GenerateDataSetResult = v.InferOutput<typeof GenerateDataSetResultSchema>

export const DataSetTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'DataSetType' }),
)

export type DataSetType = v.InferOutput<typeof DataSetTypeSchema>

export const DataSetPublicationDateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'DataSetPublicationDate' }),
)

export type DataSetPublicationDate = v.InferOutput<typeof DataSetPublicationDateSchema>

export const RoleNameArnSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.metadata({ ref: 'RoleNameArn' }),
)

export type RoleNameArn = v.InferOutput<typeof RoleNameArnSchema>

export const DestinationS3BucketNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.metadata({ ref: 'DestinationS3BucketName' }),
)

export type DestinationS3BucketName = v.InferOutput<typeof DestinationS3BucketNameSchema>

export const DestinationS3PrefixSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'DestinationS3Prefix' }),
)

export type DestinationS3Prefix = v.InferOutput<typeof DestinationS3PrefixSchema>

export const SnsTopicArnSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.metadata({ ref: 'SnsTopicArn' }),
)

export type SnsTopicArn = v.InferOutput<typeof SnsTopicArnSchema>

export const OptionalValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'OptionalValue' }),
)

export type OptionalValue = v.InferOutput<typeof OptionalValueSchema>

export const CustomerDefinedValuesSchema = v.pipe(
  v.record(v.string(), OptionalValueSchema),
  v.metadata({ ref: 'CustomerDefinedValues' }),
)

export type CustomerDefinedValues = v.InferOutput<typeof CustomerDefinedValuesSchema>

export const GenerateDataSetRequestSchema = v.pipe(
  v.pipe(
    v.object({
      dataSetType: v.intersect([
        DataSetTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The desired data set type.</p> <p> <ul> <li> <strong>customer_subscriber_hourly_monthly_subscriptions</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>customer_subscriber_annual_subscriptions</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>daily_business_usage_by_instance_type</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>daily_business_fees</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>daily_business_free_trial_conversions</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>daily_business_new_instances</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>daily_business_new_product_subscribers</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>daily_business_canceled_product_subscribers</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>monthly_revenue_billing_and_revenue_data</strong> <p>From 2017-09-15 to present: Available monthly on the 15th day of the month by 24:00 UTC. Data includes metered transactions (e.g. hourly) from one month prior.</p> </li> <li> <strong>monthly_revenue_annual_subscriptions</strong> <p>From 2017-09-15 to present: Available monthly on the 15th day of the month by 24:00 UTC. Data includes up-front software charges (e.g. annual) from one month prior.</p> </li> <li> <strong>monthly_revenue_field_demonstration_usage</strong> <p>From 2018-03-15 to present: Available monthly on the 15th day of the month by 24:00 UTC.</p> </li> <li> <strong>monthly_revenue_flexible_payment_schedule</strong> <p>From 2018-11-15 to present: Available monthly on the 15th day of the month by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_product</strong> <p>From 2017-09-15 to present: Available every 30 days by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_instance_hours</strong> <p>From 2017-09-15 to present: Available every 30 days by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_customer_geo</strong> <p>From 2017-09-15 to present: Available every 30 days by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_age_of_uncollected_funds</strong> <p>From 2017-09-15 to present: Available every 30 days by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_age_of_disbursed_funds</strong> <p>From 2017-09-15 to present: Available every 30 days by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_age_of_past_due_funds</strong> <p>From 2018-04-07 to present: Available every 30 days by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_uncollected_funds_breakdown</strong> <p>From 2019-10-04 to present: Available every 30 days by 24:00 UTC.</p> </li> <li> <strong>sales_compensation_billed_revenue</strong> <p>From 2017-09-15 to present: Available monthly on the 15th day of the month by 24:00 UTC. Data includes metered transactions (e.g. hourly) from one month prior, and up-front software charges (e.g. annual) from one month prior.</p> </li> <li> <strong>us_sales_and_use_tax_records</strong> <p>From 2017-09-15 to present: Available monthly on the 15th day of the month by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_product_with_uncollected_funds</strong> <p>This data set is deprecated. Download related reports from AMMP instead!</p> </li> <li> <strong>customer_profile_by_industry</strong> <p>This data set is deprecated. Download related reports from AMMP instead!</p> </li> <li> <strong>customer_profile_by_revenue</strong> <p>This data set is deprecated. Download related reports from AMMP instead!</p> </li> <li> <strong>customer_profile_by_geography</strong> <p>This data set is deprecated. Download related reports from AMMP instead!</p> </li> </ul> </p>',
          ),
        ),
      ]),
      dataSetPublicationDate: v.intersect([
        DataSetPublicationDateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date a data set was published. For daily data sets, provide a date with day-level granularity for the desired day. For monthly data sets except those with prefix disbursed_amount, provide a date with month-level granularity for the desired month (the day value will be ignored). For data sets with prefix disbursed_amount, provide a date with day-level granularity for the desired day. For these data sets we will look backwards in time over the range of 31 days until the first data set is found (the latest one).',
          ),
        ),
      ]),
      roleNameArn: v.intersect([
        RoleNameArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Role with an attached permissions policy to interact with the provided AWS services.',
          ),
        ),
      ]),
      destinationS3BucketName: v.intersect([
        DestinationS3BucketNameSchema,
        v.pipe(
          v.any(),
          v.description('The name (friendly name, not ARN) of the destination S3 bucket.'),
        ),
      ]),
      destinationS3Prefix: v.optional(
        v.intersect([
          DestinationS3PrefixSchema,
          v.pipe(
            v.any(),
            v.description(
              '(Optional) The desired S3 prefix for the published data set, similar to a directory path in standard file systems. For example, if given the bucket name "mybucket" and the prefix "myprefix/mydatasets", the output file "outputfile" would be published to "s3://mybucket/myprefix/mydatasets/outputfile". If the prefix directory structure does not exist, it will be created. If no prefix is provided, the data set will be published to the S3 bucket root.',
            ),
          ),
        ]),
      ),
      snsTopicArn: v.intersect([
        SnsTopicArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amazon Resource Name (ARN) for the SNS Topic that will be notified when the data set has been published or if an error has occurred.',
          ),
        ),
      ]),
      customerDefinedValues: v.optional(
        v.intersect([
          CustomerDefinedValuesSchema,
          v.pipe(
            v.any(),
            v.description(
              '(Optional) Key-value pairs which will be returned, unmodified, in the Amazon SNS notification message and the data set metadata file. These key-value pairs can be used to correlated responses with tracking information from other systems.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Container for the parameters to the GenerateDataSet operation.'),
  ),
  v.metadata({ ref: 'GenerateDataSetRequest' }),
)

export type GenerateDataSetRequest = v.InferOutput<typeof GenerateDataSetRequestSchema>

export const MarketplaceCommerceAnalyticsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MarketplaceCommerceAnalyticsException' }),
)

export type MarketplaceCommerceAnalyticsException = v.InferOutput<
  typeof MarketplaceCommerceAnalyticsExceptionSchema
>

export const StartSupportDataExportResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataSetRequestId: v.intersect([
          DataSetRequestIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'A unique identifier representing a specific request to the StartSupportDataExport operation. This identifier can be used to correlate a request with notifications from the SNS topic.',
            ),
          ),
        ]),
      }),
    ),
    v.description('Container for the result of the StartSupportDataExport operation.'),
  ),
  v.metadata({ ref: 'StartSupportDataExportResult' }),
)

export type StartSupportDataExportResult = v.InferOutput<typeof StartSupportDataExportResultSchema>

export const SupportDataSetTypeSchema = v.pipe(
  v.picklist(['customer_support_contacts_data', 'test_customer_support_contacts_data']),
  v.metadata({ ref: 'SupportDataSetType' }),
)

export type SupportDataSetType = v.InferOutput<typeof SupportDataSetTypeSchema>

export const FromDateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'FromDate' }),
)

export type FromDate = v.InferOutput<typeof FromDateSchema>

export const StartSupportDataExportRequestSchema = v.pipe(
  v.pipe(
    v.object({
      dataSetType: v.intersect([
        SupportDataSetTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> Specifies the data set type to be written to the output csv file. The data set types customer_support_contacts_data and test_customer_support_contacts_data both result in a csv file containing the following fields: Product Id, Product Code, Customer Guid, Subscription Guid, Subscription Start Date, Organization, AWS Account Id, Given Name, Surname, Telephone Number, Email, Title, Country Code, ZIP Code, Operation Type, and Operation Time. </p> <p> <ul> <li><i>customer_support_contacts_data</i> Customer support contact data. The data set will contain all changes (Creates, Updates, and Deletes) to customer support contact data from the date specified in the from_date parameter.</li> <li><i>test_customer_support_contacts_data</i> An example data set containing static test data in the same format as customer_support_contacts_data</li> </ul> </p>',
          ),
        ),
      ]),
      fromDate: v.intersect([
        FromDateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The start date from which to retrieve the data set in UTC. This parameter only affects the customer_support_contacts_data data set type.',
          ),
        ),
      ]),
      roleNameArn: v.intersect([
        RoleNameArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Role with an attached permissions policy to interact with the provided AWS services.',
          ),
        ),
      ]),
      destinationS3BucketName: v.intersect([
        DestinationS3BucketNameSchema,
        v.pipe(
          v.any(),
          v.description('The name (friendly name, not ARN) of the destination S3 bucket.'),
        ),
      ]),
      destinationS3Prefix: v.optional(
        v.intersect([
          DestinationS3PrefixSchema,
          v.pipe(
            v.any(),
            v.description(
              '(Optional) The desired S3 prefix for the published data set, similar to a directory path in standard file systems. For example, if given the bucket name "mybucket" and the prefix "myprefix/mydatasets", the output file "outputfile" would be published to "s3://mybucket/myprefix/mydatasets/outputfile". If the prefix directory structure does not exist, it will be created. If no prefix is provided, the data set will be published to the S3 bucket root.',
            ),
          ),
        ]),
      ),
      snsTopicArn: v.intersect([
        SnsTopicArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'Amazon Resource Name (ARN) for the SNS Topic that will be notified when the data set has been published or if an error has occurred.',
          ),
        ),
      ]),
      customerDefinedValues: v.optional(
        v.intersect([
          CustomerDefinedValuesSchema,
          v.pipe(
            v.any(),
            v.description(
              '(Optional) Key-value pairs which will be returned, unmodified, in the Amazon SNS notification message and the data set metadata file.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Container for the parameters to the StartSupportDataExport operation.'),
  ),
  v.metadata({ ref: 'StartSupportDataExportRequest' }),
)

export type StartSupportDataExportRequest = v.InferOutput<
  typeof StartSupportDataExportRequestSchema
>

export const OptionalKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'OptionalKey' }),
)

export type OptionalKey = v.InferOutput<typeof OptionalKeySchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
