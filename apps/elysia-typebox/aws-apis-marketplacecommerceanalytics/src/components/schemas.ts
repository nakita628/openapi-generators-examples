import { t } from 'elysia'

export const DataSetRequestIdSchema = t.String()

export const GenerateDataSetResultSchema = t.Object(
  { dataSetRequestId: t.Optional(t.Intersect([DataSetRequestIdSchema, t.Unknown()])) },
  { description: 'Container for the result of the GenerateDataSet operation.' },
)

export const DataSetTypeSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const DataSetPublicationDateSchema = t.Date()

export const RoleNameArnSchema = t.String({ minLength: 1 })

export const DestinationS3BucketNameSchema = t.String({ minLength: 1 })

export const DestinationS3PrefixSchema = t.String()

export const SnsTopicArnSchema = t.String({ minLength: 1 })

export const OptionalValueSchema = t.String({ minLength: 1, maxLength: 255 })

export const CustomerDefinedValuesSchema = t.Record(t.String(), OptionalValueSchema, {
  minProperties: 1,
  maxProperties: 5,
})

export const GenerateDataSetRequestSchema = t.Object(
  {
    dataSetType: t.Intersect([DataSetTypeSchema, t.Unknown()]),
    dataSetPublicationDate: t.Intersect([DataSetPublicationDateSchema, t.Unknown()]),
    roleNameArn: t.Intersect([RoleNameArnSchema, t.Unknown()]),
    destinationS3BucketName: t.Intersect([DestinationS3BucketNameSchema, t.Unknown()]),
    destinationS3Prefix: t.Optional(t.Intersect([DestinationS3PrefixSchema, t.Unknown()])),
    snsTopicArn: t.Intersect([SnsTopicArnSchema, t.Unknown()]),
    customerDefinedValues: t.Optional(t.Intersect([CustomerDefinedValuesSchema, t.Unknown()])),
  },
  {
    title: 'GenerateDataSetRequest',
    description: 'Container for the parameters to the GenerateDataSet operation.',
  },
)

export const MarketplaceCommerceAnalyticsExceptionSchema = t.Unknown()

export const StartSupportDataExportResultSchema = t.Object(
  { dataSetRequestId: t.Optional(t.Intersect([DataSetRequestIdSchema, t.Unknown()])) },
  { description: 'Container for the result of the StartSupportDataExport operation.' },
)

export const SupportDataSetTypeSchema = t.UnionEnum(
  ['customer_support_contacts_data', 'test_customer_support_contacts_data'],
  { default: undefined },
)

export const FromDateSchema = t.Date()

export const StartSupportDataExportRequestSchema = t.Object(
  {
    dataSetType: t.Intersect([SupportDataSetTypeSchema, t.Unknown()]),
    fromDate: t.Intersect([FromDateSchema, t.Unknown()]),
    roleNameArn: t.Intersect([RoleNameArnSchema, t.Unknown()]),
    destinationS3BucketName: t.Intersect([DestinationS3BucketNameSchema, t.Unknown()]),
    destinationS3Prefix: t.Optional(t.Intersect([DestinationS3PrefixSchema, t.Unknown()])),
    snsTopicArn: t.Intersect([SnsTopicArnSchema, t.Unknown()]),
    customerDefinedValues: t.Optional(t.Intersect([CustomerDefinedValuesSchema, t.Unknown()])),
  },
  {
    title: 'StartSupportDataExportRequest',
    description: 'Container for the parameters to the StartSupportDataExport operation.',
  },
)

export const OptionalKeySchema = t.String({ minLength: 1, maxLength: 255 })
