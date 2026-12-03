import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const DataSetRequestIdSchema = Type.String({ ref: 'DataSetRequestId' })

export type DataSetRequestId = Static<typeof DataSetRequestIdSchema>

export const GenerateDataSetResultSchema = Type.Object(
  {
    dataSetRequestId: Type.Optional(
      Type.Intersect([
        DataSetRequestIdSchema,
        Type.Any({
          description:
            'A unique identifier representing a specific request to the GenerateDataSet operation. This identifier can be used to correlate a request with notifications from the SNS topic.',
        }),
      ]),
    ),
  },
  {
    ref: 'GenerateDataSetResult',
    description: 'Container for the result of the GenerateDataSet operation.',
  },
)

export type GenerateDataSetResult = Static<typeof GenerateDataSetResultSchema>

export const DataSetTypeSchema = Type.Union(
  [
    Type.Literal('customer_subscriber_hourly_monthly_subscriptions'),
    Type.Literal('customer_subscriber_annual_subscriptions'),
    Type.Literal('daily_business_usage_by_instance_type'),
    Type.Literal('daily_business_fees'),
    Type.Literal('daily_business_free_trial_conversions'),
    Type.Literal('daily_business_new_instances'),
    Type.Literal('daily_business_new_product_subscribers'),
    Type.Literal('daily_business_canceled_product_subscribers'),
    Type.Literal('monthly_revenue_billing_and_revenue_data'),
    Type.Literal('monthly_revenue_annual_subscriptions'),
    Type.Literal('monthly_revenue_field_demonstration_usage'),
    Type.Literal('monthly_revenue_flexible_payment_schedule'),
    Type.Literal('disbursed_amount_by_product'),
    Type.Literal('disbursed_amount_by_product_with_uncollected_funds'),
    Type.Literal('disbursed_amount_by_instance_hours'),
    Type.Literal('disbursed_amount_by_customer_geo'),
    Type.Literal('disbursed_amount_by_age_of_uncollected_funds'),
    Type.Literal('disbursed_amount_by_age_of_disbursed_funds'),
    Type.Literal('disbursed_amount_by_age_of_past_due_funds'),
    Type.Literal('disbursed_amount_by_uncollected_funds_breakdown'),
    Type.Literal('customer_profile_by_industry'),
    Type.Literal('customer_profile_by_revenue'),
    Type.Literal('customer_profile_by_geography'),
    Type.Literal('sales_compensation_billed_revenue'),
    Type.Literal('us_sales_and_use_tax_records'),
  ],
  { ref: 'DataSetType' },
)

export type DataSetType = Static<typeof DataSetTypeSchema>

export const DataSetPublicationDateSchema = Type.String({
  ref: 'DataSetPublicationDate',
  format: 'date-time',
})

export type DataSetPublicationDate = Static<typeof DataSetPublicationDateSchema>

export const RoleNameArnSchema = Type.String({ ref: 'RoleNameArn', minLength: 1 })

export type RoleNameArn = Static<typeof RoleNameArnSchema>

export const DestinationS3BucketNameSchema = Type.String({
  ref: 'DestinationS3BucketName',
  minLength: 1,
})

export type DestinationS3BucketName = Static<typeof DestinationS3BucketNameSchema>

export const DestinationS3PrefixSchema = Type.String({ ref: 'DestinationS3Prefix' })

export type DestinationS3Prefix = Static<typeof DestinationS3PrefixSchema>

export const SnsTopicArnSchema = Type.String({ ref: 'SnsTopicArn', minLength: 1 })

export type SnsTopicArn = Static<typeof SnsTopicArnSchema>

export const OptionalValueSchema = Type.String({
  ref: 'OptionalValue',
  minLength: 1,
  maxLength: 255,
})

export type OptionalValue = Static<typeof OptionalValueSchema>

export const CustomerDefinedValuesSchema = Type.Record(Type.String(), OptionalValueSchema, {
  ref: 'CustomerDefinedValues',
  minProperties: 1,
  maxProperties: 5,
})

export type CustomerDefinedValues = Static<typeof CustomerDefinedValuesSchema>

export const GenerateDataSetRequestSchema = Type.Object(
  {
    dataSetType: Type.Intersect([
      DataSetTypeSchema,
      Type.Any({
        description:
          '<p>The desired data set type.</p> <p> <ul> <li> <strong>customer_subscriber_hourly_monthly_subscriptions</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>customer_subscriber_annual_subscriptions</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>daily_business_usage_by_instance_type</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>daily_business_fees</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>daily_business_free_trial_conversions</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>daily_business_new_instances</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>daily_business_new_product_subscribers</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>daily_business_canceled_product_subscribers</strong> <p>From 2017-09-15 to present: Available daily by 24:00 UTC.</p> </li> <li> <strong>monthly_revenue_billing_and_revenue_data</strong> <p>From 2017-09-15 to present: Available monthly on the 15th day of the month by 24:00 UTC. Data includes metered transactions (e.g. hourly) from one month prior.</p> </li> <li> <strong>monthly_revenue_annual_subscriptions</strong> <p>From 2017-09-15 to present: Available monthly on the 15th day of the month by 24:00 UTC. Data includes up-front software charges (e.g. annual) from one month prior.</p> </li> <li> <strong>monthly_revenue_field_demonstration_usage</strong> <p>From 2018-03-15 to present: Available monthly on the 15th day of the month by 24:00 UTC.</p> </li> <li> <strong>monthly_revenue_flexible_payment_schedule</strong> <p>From 2018-11-15 to present: Available monthly on the 15th day of the month by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_product</strong> <p>From 2017-09-15 to present: Available every 30 days by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_instance_hours</strong> <p>From 2017-09-15 to present: Available every 30 days by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_customer_geo</strong> <p>From 2017-09-15 to present: Available every 30 days by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_age_of_uncollected_funds</strong> <p>From 2017-09-15 to present: Available every 30 days by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_age_of_disbursed_funds</strong> <p>From 2017-09-15 to present: Available every 30 days by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_age_of_past_due_funds</strong> <p>From 2018-04-07 to present: Available every 30 days by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_uncollected_funds_breakdown</strong> <p>From 2019-10-04 to present: Available every 30 days by 24:00 UTC.</p> </li> <li> <strong>sales_compensation_billed_revenue</strong> <p>From 2017-09-15 to present: Available monthly on the 15th day of the month by 24:00 UTC. Data includes metered transactions (e.g. hourly) from one month prior, and up-front software charges (e.g. annual) from one month prior.</p> </li> <li> <strong>us_sales_and_use_tax_records</strong> <p>From 2017-09-15 to present: Available monthly on the 15th day of the month by 24:00 UTC.</p> </li> <li> <strong>disbursed_amount_by_product_with_uncollected_funds</strong> <p>This data set is deprecated. Download related reports from AMMP instead!</p> </li> <li> <strong>customer_profile_by_industry</strong> <p>This data set is deprecated. Download related reports from AMMP instead!</p> </li> <li> <strong>customer_profile_by_revenue</strong> <p>This data set is deprecated. Download related reports from AMMP instead!</p> </li> <li> <strong>customer_profile_by_geography</strong> <p>This data set is deprecated. Download related reports from AMMP instead!</p> </li> </ul> </p>',
      }),
    ]),
    dataSetPublicationDate: Type.Intersect([
      DataSetPublicationDateSchema,
      Type.Any({
        description:
          'The date a data set was published. For daily data sets, provide a date with day-level granularity for the desired day. For monthly data sets except those with prefix disbursed_amount, provide a date with month-level granularity for the desired month (the day value will be ignored). For data sets with prefix disbursed_amount, provide a date with day-level granularity for the desired day. For these data sets we will look backwards in time over the range of 31 days until the first data set is found (the latest one).',
      }),
    ]),
    roleNameArn: Type.Intersect([
      RoleNameArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Role with an attached permissions policy to interact with the provided AWS services.',
      }),
    ]),
    destinationS3BucketName: Type.Intersect([
      DestinationS3BucketNameSchema,
      Type.Any({ description: 'The name (friendly name, not ARN) of the destination S3 bucket.' }),
    ]),
    destinationS3Prefix: Type.Optional(
      Type.Intersect([
        DestinationS3PrefixSchema,
        Type.Any({
          description:
            '(Optional) The desired S3 prefix for the published data set, similar to a directory path in standard file systems. For example, if given the bucket name "mybucket" and the prefix "myprefix/mydatasets", the output file "outputfile" would be published to "s3://mybucket/myprefix/mydatasets/outputfile". If the prefix directory structure does not exist, it will be created. If no prefix is provided, the data set will be published to the S3 bucket root.',
        }),
      ]),
    ),
    snsTopicArn: Type.Intersect([
      SnsTopicArnSchema,
      Type.Any({
        description:
          'Amazon Resource Name (ARN) for the SNS Topic that will be notified when the data set has been published or if an error has occurred.',
      }),
    ]),
    customerDefinedValues: Type.Optional(
      Type.Intersect([
        CustomerDefinedValuesSchema,
        Type.Any({
          description:
            '(Optional) Key-value pairs which will be returned, unmodified, in the Amazon SNS notification message and the data set metadata file. These key-value pairs can be used to correlated responses with tracking information from other systems.',
        }),
      ]),
    ),
  },
  {
    ref: 'GenerateDataSetRequest',
    description: 'Container for the parameters to the GenerateDataSet operation.',
  },
)

export type GenerateDataSetRequest = Static<typeof GenerateDataSetRequestSchema>

export const MarketplaceCommerceAnalyticsExceptionSchema = Type.Any({
  ref: 'MarketplaceCommerceAnalyticsException',
})

export type MarketplaceCommerceAnalyticsException = Static<
  typeof MarketplaceCommerceAnalyticsExceptionSchema
>

export const StartSupportDataExportResultSchema = Type.Object(
  {
    dataSetRequestId: Type.Optional(
      Type.Intersect([
        DataSetRequestIdSchema,
        Type.Any({
          description:
            'A unique identifier representing a specific request to the StartSupportDataExport operation. This identifier can be used to correlate a request with notifications from the SNS topic.',
        }),
      ]),
    ),
  },
  {
    ref: 'StartSupportDataExportResult',
    description: 'Container for the result of the StartSupportDataExport operation.',
  },
)

export type StartSupportDataExportResult = Static<typeof StartSupportDataExportResultSchema>

export const SupportDataSetTypeSchema = Type.Union(
  [
    Type.Literal('customer_support_contacts_data'),
    Type.Literal('test_customer_support_contacts_data'),
  ],
  { ref: 'SupportDataSetType' },
)

export type SupportDataSetType = Static<typeof SupportDataSetTypeSchema>

export const FromDateSchema = Type.String({ ref: 'FromDate', format: 'date-time' })

export type FromDate = Static<typeof FromDateSchema>

export const StartSupportDataExportRequestSchema = Type.Object(
  {
    dataSetType: Type.Intersect([
      SupportDataSetTypeSchema,
      Type.Any({
        description:
          '<p> Specifies the data set type to be written to the output csv file. The data set types customer_support_contacts_data and test_customer_support_contacts_data both result in a csv file containing the following fields: Product Id, Product Code, Customer Guid, Subscription Guid, Subscription Start Date, Organization, AWS Account Id, Given Name, Surname, Telephone Number, Email, Title, Country Code, ZIP Code, Operation Type, and Operation Time. </p> <p> <ul> <li><i>customer_support_contacts_data</i> Customer support contact data. The data set will contain all changes (Creates, Updates, and Deletes) to customer support contact data from the date specified in the from_date parameter.</li> <li><i>test_customer_support_contacts_data</i> An example data set containing static test data in the same format as customer_support_contacts_data</li> </ul> </p>',
      }),
    ]),
    fromDate: Type.Intersect([
      FromDateSchema,
      Type.Any({
        description:
          'The start date from which to retrieve the data set in UTC. This parameter only affects the customer_support_contacts_data data set type.',
      }),
    ]),
    roleNameArn: Type.Intersect([
      RoleNameArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Role with an attached permissions policy to interact with the provided AWS services.',
      }),
    ]),
    destinationS3BucketName: Type.Intersect([
      DestinationS3BucketNameSchema,
      Type.Any({ description: 'The name (friendly name, not ARN) of the destination S3 bucket.' }),
    ]),
    destinationS3Prefix: Type.Optional(
      Type.Intersect([
        DestinationS3PrefixSchema,
        Type.Any({
          description:
            '(Optional) The desired S3 prefix for the published data set, similar to a directory path in standard file systems. For example, if given the bucket name "mybucket" and the prefix "myprefix/mydatasets", the output file "outputfile" would be published to "s3://mybucket/myprefix/mydatasets/outputfile". If the prefix directory structure does not exist, it will be created. If no prefix is provided, the data set will be published to the S3 bucket root.',
        }),
      ]),
    ),
    snsTopicArn: Type.Intersect([
      SnsTopicArnSchema,
      Type.Any({
        description:
          'Amazon Resource Name (ARN) for the SNS Topic that will be notified when the data set has been published or if an error has occurred.',
      }),
    ]),
    customerDefinedValues: Type.Optional(
      Type.Intersect([
        CustomerDefinedValuesSchema,
        Type.Any({
          description:
            '(Optional) Key-value pairs which will be returned, unmodified, in the Amazon SNS notification message and the data set metadata file.',
        }),
      ]),
    ),
  },
  {
    ref: 'StartSupportDataExportRequest',
    description: 'Container for the parameters to the StartSupportDataExport operation.',
  },
)

export type StartSupportDataExportRequest = Static<typeof StartSupportDataExportRequestSchema>

export const OptionalKeySchema = Type.String({ ref: 'OptionalKey', minLength: 1, maxLength: 255 })

export type OptionalKey = Static<typeof OptionalKeySchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
