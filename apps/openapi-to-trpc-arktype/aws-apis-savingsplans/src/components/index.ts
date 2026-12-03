import { type } from 'arktype'

export const SavingsPlanIdSchema = type('string')

export type SavingsPlanIdSchema = typeof SavingsPlanIdSchema.infer

export const CreateSavingsPlanResponseSchema = type({
  'savingsPlanId?': type(SavingsPlanIdSchema).and(
    type('unknown').describe('The ID of the Savings Plan.'),
  ),
})

export type CreateSavingsPlanResponseSchema = typeof CreateSavingsPlanResponseSchema.infer

export const TagValueSchema = type('string')

export type TagValueSchema = typeof TagValueSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundExceptionSchema = typeof ResourceNotFoundExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationExceptionSchema = typeof ValidationExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerExceptionSchema = typeof InternalServerExceptionSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededExceptionSchema = typeof ServiceQuotaExceededExceptionSchema.infer

export const DeleteQueuedSavingsPlanResponseSchema = type({})

export type DeleteQueuedSavingsPlanResponseSchema =
  typeof DeleteQueuedSavingsPlanResponseSchema.infer

export const AmountSchema = type('string')

export type AmountSchema = typeof AmountSchema.infer

export const CurrencyCodeSchema = type("'CNY' | 'USD'")

export type CurrencyCodeSchema = typeof CurrencyCodeSchema.infer

export const SavingsPlanRateUnitSchema = type("'Hrs' | 'Lambda-GB-Second' | 'Request'")

export type SavingsPlanRateUnitSchema = typeof SavingsPlanRateUnitSchema.infer

export const SavingsPlanProductTypeSchema = type("'EC2' | 'Fargate' | 'Lambda' | 'SageMaker'")

export type SavingsPlanProductTypeSchema = typeof SavingsPlanProductTypeSchema.infer

export const SavingsPlanRateServiceCodeSchema = type(
  "'AmazonEC2' | 'AmazonECS' | 'AmazonEKS' | 'AWSLambda' | 'AmazonSageMaker'",
)

export type SavingsPlanRateServiceCodeSchema = typeof SavingsPlanRateServiceCodeSchema.infer

export const SavingsPlanRateUsageTypeSchema = type('string')
  .and(/^[a-zA-Z0-9_ \/.:-]+$/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type SavingsPlanRateUsageTypeSchema = typeof SavingsPlanRateUsageTypeSchema.infer

export const SavingsPlanRateOperationSchema = type('string')
  .and(/^[a-zA-Z0-9_ \/.:-]*$/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type SavingsPlanRateOperationSchema = typeof SavingsPlanRateOperationSchema.infer

export const SavingsPlanRateSchema = type({
  'rate?': type(AmountSchema).and(type('unknown').describe('The rate.')),
  'currency?': type(CurrencyCodeSchema).and(type('unknown').describe('The currency.')),
  'unit?': type(SavingsPlanRateUnitSchema).and(type('unknown').describe('The unit.')),
  'productType?': type(SavingsPlanProductTypeSchema).and(
    type('unknown').describe('The product type.'),
  ),
  'serviceCode?': type(SavingsPlanRateServiceCodeSchema).and(
    type('unknown').describe('The service.'),
  ),
  'usageType?': type(SavingsPlanRateUsageTypeSchema).and(
    type('unknown').describe('The usage details of the line item in the billing report.'),
  ),
  'operation?': type(SavingsPlanRateOperationSchema).and(
    type('unknown').describe('The specific AWS operation for the line item in the billing report.'),
  ),
  'properties?': type('unknown').describe('The properties.'),
}).describe('Information about a Savings Plan rate.')

export type SavingsPlanRateSchema = typeof SavingsPlanRateSchema.infer

export const SavingsPlanRateListSchema = type(SavingsPlanRateSchema).array()

export type SavingsPlanRateListSchema = typeof SavingsPlanRateListSchema.infer

export const PaginationTokenSchema = type('string')
  .and(/^[A-Za-z0-9\/=\+]+$/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type PaginationTokenSchema = typeof PaginationTokenSchema.infer

export const DescribeSavingsPlanRatesResponseSchema = type({
  'savingsPlanId?': type(SavingsPlanIdSchema).and(
    type('unknown').describe('The ID of the Savings Plan.'),
  ),
  'searchResults?': type(SavingsPlanRateListSchema).and(
    type('unknown').describe('Information about the Savings Plans rates.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
    ),
  ),
})

export type DescribeSavingsPlanRatesResponseSchema =
  typeof DescribeSavingsPlanRatesResponseSchema.infer

export const SavingsPlanRateFilterNameSchema = type(
  "'region' | 'instanceType' | 'productDescription' | 'tenancy' | 'productType' | 'serviceCode' | 'usageType' | 'operation'",
)

export type SavingsPlanRateFilterNameSchema = typeof SavingsPlanRateFilterNameSchema.infer

export const StringSchema = type('string')

export type StringSchema = typeof StringSchema.infer

export const ListOfStringsSchema = type(StringSchema).array()

export type ListOfStringsSchema = typeof ListOfStringsSchema.infer

export const SavingsPlanRateFilterSchema = type({
  'name?': type(SavingsPlanRateFilterNameSchema).and(type('unknown').describe('The filter name.')),
  'values?': type(ListOfStringsSchema).and(type('unknown').describe('The filter values.')),
}).describe('Information about a filter.')

export type SavingsPlanRateFilterSchema = typeof SavingsPlanRateFilterSchema.infer

export const SavingsPlanOfferingIdSchema = type('string')

export type SavingsPlanOfferingIdSchema = typeof SavingsPlanOfferingIdSchema.infer

export const SavingsPlanArnSchema = type('string').and(
  /arn:aws:[a-z]+:([a-z]{2}-[a-z]+-\d{1}|):(\d{12}):savingsplan\/([0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/,
)

export type SavingsPlanArnSchema = typeof SavingsPlanArnSchema.infer

export const SavingsPlanStateSchema = type(
  "'payment-pending' | 'payment-failed' | 'active' | 'retired' | 'queued' | 'queued-deleted'",
)

export type SavingsPlanStateSchema = typeof SavingsPlanStateSchema.infer

export const RegionSchema = type('string')

export type RegionSchema = typeof RegionSchema.infer

export const EC2InstanceFamilySchema = type('string')

export type EC2InstanceFamilySchema = typeof EC2InstanceFamilySchema.infer

export const SavingsPlanTypeSchema = type("'Compute' | 'EC2Instance' | 'SageMaker'")

export type SavingsPlanTypeSchema = typeof SavingsPlanTypeSchema.infer

export const SavingsPlanPaymentOptionSchema = type(
  "'All Upfront' | 'Partial Upfront' | 'No Upfront'",
)

export type SavingsPlanPaymentOptionSchema = typeof SavingsPlanPaymentOptionSchema.infer

export const SavingsPlanProductTypeListSchema = type(SavingsPlanProductTypeSchema).array()

export type SavingsPlanProductTypeListSchema = typeof SavingsPlanProductTypeListSchema.infer

export const TermDurationInSecondsSchema = type('number.integer')

export type TermDurationInSecondsSchema = typeof TermDurationInSecondsSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

export type TagMapSchema = typeof TagMapSchema.infer

export const SavingsPlanSchema = type({
  'offeringId?': type(SavingsPlanOfferingIdSchema).and(
    type('unknown').describe('The ID of the offering.'),
  ),
  'savingsPlanId?': type(SavingsPlanIdSchema).and(
    type('unknown').describe('The ID of the Savings Plan.'),
  ),
  'savingsPlanArn?': type(SavingsPlanArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the Savings Plan.'),
  ),
  'description?': type(StringSchema).and(type('unknown').describe('The description.')),
  'start?': type(StringSchema).and(type('unknown').describe('The start time.')),
  'end?': type(StringSchema).and(type('unknown').describe('The end time.')),
  'state?': type(SavingsPlanStateSchema).and(type('unknown').describe('The state.')),
  'region?': type(RegionSchema).and(type('unknown').describe('The AWS Region.')),
  'ec2InstanceFamily?': type(EC2InstanceFamilySchema).and(
    type('unknown').describe('The EC2 instance family.'),
  ),
  'savingsPlanType?': type(SavingsPlanTypeSchema).and(type('unknown').describe('The plan type.')),
  'paymentOption?': type(SavingsPlanPaymentOptionSchema).and(
    type('unknown').describe('The payment option.'),
  ),
  'productTypes?': type(SavingsPlanProductTypeListSchema).and(
    type('unknown').describe('The product types.'),
  ),
  'currency?': type(CurrencyCodeSchema).and(type('unknown').describe('The currency.')),
  'commitment?': type(AmountSchema).and(type('unknown').describe('The hourly commitment, in USD.')),
  'upfrontPaymentAmount?': type(AmountSchema).and(
    type('unknown').describe('The up-front payment amount.'),
  ),
  'recurringPaymentAmount?': type(AmountSchema).and(
    type('unknown').describe('The recurring payment amount.'),
  ),
  'termDurationInSeconds?': type(TermDurationInSecondsSchema).and(
    type('unknown').describe('The duration of the term, in seconds.'),
  ),
  'tags?': type(TagMapSchema).and(type('unknown').describe('One or more tags.')),
}).describe('Information about a Savings Plan.')

export type SavingsPlanSchema = typeof SavingsPlanSchema.infer

export const SavingsPlanListSchema = type(SavingsPlanSchema).array()

export type SavingsPlanListSchema = typeof SavingsPlanListSchema.infer

export const DescribeSavingsPlansResponseSchema = type({
  'savingsPlans?': type(SavingsPlanListSchema).and(
    type('unknown').describe('Information about the Savings Plans.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
    ),
  ),
})

export type DescribeSavingsPlansResponseSchema = typeof DescribeSavingsPlansResponseSchema.infer

export const SavingsPlansFilterNameSchema = type(
  "'region' | 'ec2-instance-family' | 'commitment' | 'upfront' | 'term' | 'savings-plan-type' | 'payment-option' | 'start' | 'end'",
)

export type SavingsPlansFilterNameSchema = typeof SavingsPlansFilterNameSchema.infer

export const SavingsPlanFilterSchema = type({
  'name?': type(SavingsPlansFilterNameSchema).and(type('unknown').describe('The filter name.')),
  'values?': type(ListOfStringsSchema).and(type('unknown').describe('The filter value.')),
}).describe('Information about a filter.')

export type SavingsPlanFilterSchema = typeof SavingsPlanFilterSchema.infer

export const UUIDSchema = type('string').and(/[a-f0-9]+(-[a-f0-9]+)*/)

export type UUIDSchema = typeof UUIDSchema.infer

export const SavingsPlansDurationSchema = type('number.integer >= 0')

export type SavingsPlansDurationSchema = typeof SavingsPlansDurationSchema.infer

export const SavingsPlanDescriptionSchema = type('string').and(/^[a-zA-Z0-9_\- ]+$/)

export type SavingsPlanDescriptionSchema = typeof SavingsPlanDescriptionSchema.infer

export const ParentSavingsPlanOfferingSchema = type({
  'offeringId?': type(UUIDSchema).and(type('unknown').describe('The ID of the offering.')),
  'paymentOption?': type(SavingsPlanPaymentOptionSchema).and(
    type('unknown').describe('The payment option.'),
  ),
  'planType?': type(SavingsPlanTypeSchema).and(type('unknown').describe('The plan type.')),
  'durationSeconds?': type(SavingsPlansDurationSchema).and(
    type('unknown').describe('The duration, in seconds.'),
  ),
  'currency?': type(CurrencyCodeSchema).and(type('unknown').describe('The currency.')),
  'planDescription?': type(SavingsPlanDescriptionSchema).and(
    type('unknown').describe('The description.'),
  ),
}).describe('Information about a Savings Plan offering.')

export type ParentSavingsPlanOfferingSchema = typeof ParentSavingsPlanOfferingSchema.infer

export const SavingsPlanRatePricePerUnitSchema = type('string')

export type SavingsPlanRatePricePerUnitSchema = typeof SavingsPlanRatePricePerUnitSchema.infer

export const SavingsPlanOfferingRateSchema = type({
  'savingsPlanOffering?': type(ParentSavingsPlanOfferingSchema).and(
    type('unknown').describe('The Savings Plan offering.'),
  ),
  'rate?': type(SavingsPlanRatePricePerUnitSchema).and(
    type('unknown').describe('The Savings Plan rate.'),
  ),
  'unit?': type(SavingsPlanRateUnitSchema).and(type('unknown').describe('The unit.')),
  'productType?': type(SavingsPlanProductTypeSchema).and(
    type('unknown').describe('The product type.'),
  ),
  'serviceCode?': type(SavingsPlanRateServiceCodeSchema).and(
    type('unknown').describe('The service.'),
  ),
  'usageType?': type(SavingsPlanRateUsageTypeSchema).and(
    type('unknown').describe('The usage details of the line item in the billing report.'),
  ),
  'operation?': type(SavingsPlanRateOperationSchema).and(
    type('unknown').describe('The specific AWS operation for the line item in the billing report.'),
  ),
  'properties?': type('unknown').describe('The properties.'),
}).describe('Information about a Savings Plan offering rate.')

export type SavingsPlanOfferingRateSchema = typeof SavingsPlanOfferingRateSchema.infer

export const SavingsPlanOfferingRatesListSchema = type(SavingsPlanOfferingRateSchema).array()

export type SavingsPlanOfferingRatesListSchema = typeof SavingsPlanOfferingRatesListSchema.infer

export const DescribeSavingsPlansOfferingRatesResponseSchema = type({
  'searchResults?': type(SavingsPlanOfferingRatesListSchema).and(
    type('unknown').describe('Information about the Savings Plans offering rates.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
    ),
  ),
})

export type DescribeSavingsPlansOfferingRatesResponseSchema =
  typeof DescribeSavingsPlansOfferingRatesResponseSchema.infer

export const SavingsPlanRateFilterAttributeSchema = type(
  "'region' | 'instanceFamily' | 'instanceType' | 'productDescription' | 'tenancy' | 'productId'",
)

export type SavingsPlanRateFilterAttributeSchema = typeof SavingsPlanRateFilterAttributeSchema.infer

export const JsonSafeFilterValueStringSchema = type('string').and(/^[a-zA-Z0-9_ \/.\:\-\(\)]+$/)

export type JsonSafeFilterValueStringSchema = typeof JsonSafeFilterValueStringSchema.infer

export const FilterValuesListSchema = type(JsonSafeFilterValueStringSchema).array()

export type FilterValuesListSchema = typeof FilterValuesListSchema.infer

export const SavingsPlanOfferingRateFilterElementSchema = type({
  'name?': type(SavingsPlanRateFilterAttributeSchema).and(
    type('unknown').describe('The filter name.'),
  ),
  'values?': type(FilterValuesListSchema).and(type('unknown').describe('The filter values.')),
}).describe('Information about a filter.')

export type SavingsPlanOfferingRateFilterElementSchema =
  typeof SavingsPlanOfferingRateFilterElementSchema.infer

export const SavingsPlanServiceCodeSchema = type('string')
  .and(/^[a-zA-Z]+$/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type SavingsPlanServiceCodeSchema = typeof SavingsPlanServiceCodeSchema.infer

export const SavingsPlanUsageTypeSchema = type('string')
  .and(/^[a-zA-Z0-9_ \/.:-]+$/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type SavingsPlanUsageTypeSchema = typeof SavingsPlanUsageTypeSchema.infer

export const SavingsPlanOperationSchema = type('string')
  .and(/^[a-zA-Z0-9_ \/.:-]*$/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type SavingsPlanOperationSchema = typeof SavingsPlanOperationSchema.infer

export const SavingsPlanOfferingSchema = type({
  'offeringId?': type(UUIDSchema).and(type('unknown').describe('The ID of the offering.')),
  'productTypes?': type(SavingsPlanProductTypeListSchema).and(
    type('unknown').describe('The product type.'),
  ),
  'planType?': type(SavingsPlanTypeSchema).and(type('unknown').describe('The plan type.')),
  'description?': type(SavingsPlanDescriptionSchema).and(
    type('unknown').describe('The description.'),
  ),
  'paymentOption?': type(SavingsPlanPaymentOptionSchema).and(
    type('unknown').describe('The payment option.'),
  ),
  'durationSeconds?': type(SavingsPlansDurationSchema).and(
    type('unknown').describe('The duration, in seconds.'),
  ),
  'currency?': type(CurrencyCodeSchema).and(type('unknown').describe('The currency.')),
  'serviceCode?': type(SavingsPlanServiceCodeSchema).and(type('unknown').describe('The service.')),
  'usageType?': type(SavingsPlanUsageTypeSchema).and(
    type('unknown').describe('The usage details of the line item in the billing report.'),
  ),
  'operation?': type(SavingsPlanOperationSchema).and(
    type('unknown').describe('The specific AWS operation for the line item in the billing report.'),
  ),
  'properties?': type('unknown').describe('The properties.'),
}).describe('Information about a Savings Plan offering.')

export type SavingsPlanOfferingSchema = typeof SavingsPlanOfferingSchema.infer

export const SavingsPlanOfferingsListSchema = type(SavingsPlanOfferingSchema).array()

export type SavingsPlanOfferingsListSchema = typeof SavingsPlanOfferingsListSchema.infer

export const DescribeSavingsPlansOfferingsResponseSchema = type({
  'searchResults?': type(SavingsPlanOfferingsListSchema).and(
    type('unknown').describe('Information about the Savings Plans offerings.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
    ),
  ),
})

export type DescribeSavingsPlansOfferingsResponseSchema =
  typeof DescribeSavingsPlansOfferingsResponseSchema.infer

export const SavingsPlanOfferingFilterAttributeSchema = type("'region' | 'instanceFamily'")

export type SavingsPlanOfferingFilterAttributeSchema =
  typeof SavingsPlanOfferingFilterAttributeSchema.infer

export const SavingsPlanOfferingFilterElementSchema = type({
  'name?': type(SavingsPlanOfferingFilterAttributeSchema).and(
    type('unknown').describe('The filter name.'),
  ),
  'values?': type(FilterValuesListSchema).and(type('unknown').describe('The filter values.')),
}).describe('Information about a filter.')

export type SavingsPlanOfferingFilterElementSchema =
  typeof SavingsPlanOfferingFilterElementSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagMapSchema).and(type('unknown').describe('Information about the tags.')),
})

export type ListTagsForResourceResponseSchema = typeof ListTagsForResourceResponseSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponseSchema = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponseSchema = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')

export type TagKeySchema = typeof TagKeySchema.infer

export const ClientTokenSchema = type('string')

export type ClientTokenSchema = typeof ClientTokenSchema.infer

export const DateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DateTimeSchema = typeof DateTimeSchema.infer

export const CreateSavingsPlanRequestSchema = type({
  savingsPlanOfferingId: type(SavingsPlanOfferingIdSchema).and(
    type('unknown').describe('The ID of the offering.'),
  ),
  commitment: type(AmountSchema).and(
    type('unknown').describe(
      'The hourly commitment, in USD. This is a value between 0.001 and 1 million. You cannot specify more than five digits after the decimal point.',
    ),
  ),
  'upfrontPaymentAmount?': type(AmountSchema).and(
    type('unknown').describe(
      'The up-front payment amount. This is a whole number between 50 and 99 percent of the total value of the Savings Plan. This parameter is supported only if the payment option is <code>Partial Upfront</code>.',
    ),
  ),
  'purchaseTime?': type(DateTimeSchema).and(
    type('unknown').describe(
      'The time at which to purchase the Savings Plan, in UTC format (YYYY-MM-DDTHH:MM:SSZ).',
    ),
  ),
  'clientToken?': type(ClientTokenSchema).and(
    type('unknown').describe(
      'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
    ),
  ),
  'tags?': type(TagMapSchema).and(type('unknown').describe('One or more tags.')),
})

export type CreateSavingsPlanRequestSchema = typeof CreateSavingsPlanRequestSchema.infer

export const CurrencyListSchema = type(CurrencyCodeSchema).array()

export type CurrencyListSchema = typeof CurrencyListSchema.infer

export const DeleteQueuedSavingsPlanRequestSchema = type({
  savingsPlanId: type(SavingsPlanIdSchema).and(
    type('unknown').describe('The ID of the Savings Plan.'),
  ),
})

export type DeleteQueuedSavingsPlanRequestSchema = typeof DeleteQueuedSavingsPlanRequestSchema.infer

export const SavingsPlanRateFilterListSchema = type(SavingsPlanRateFilterSchema).array()

export type SavingsPlanRateFilterListSchema = typeof SavingsPlanRateFilterListSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 1000')

export type MaxResultsSchema = typeof MaxResultsSchema.infer

export const DescribeSavingsPlanRatesRequestSchema = type({
  savingsPlanId: type(SavingsPlanIdSchema).and(
    type('unknown').describe('The ID of the Savings Plan.'),
  ),
  'filters?': type(SavingsPlanRateFilterListSchema).and(type('unknown').describe('The filters.')),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('The token for the next page of results.'),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
    ),
  ),
})

export type DescribeSavingsPlanRatesRequestSchema =
  typeof DescribeSavingsPlanRatesRequestSchema.infer

export const UUIDsSchema = type(UUIDSchema).array()

export type UUIDsSchema = typeof UUIDsSchema.infer

export const SavingsPlanPaymentOptionListSchema = type(SavingsPlanPaymentOptionSchema).array()

export type SavingsPlanPaymentOptionListSchema = typeof SavingsPlanPaymentOptionListSchema.infer

export const SavingsPlanTypeListSchema = type(SavingsPlanTypeSchema).array()

export type SavingsPlanTypeListSchema = typeof SavingsPlanTypeListSchema.infer

export const SavingsPlanRateServiceCodeListSchema = type(SavingsPlanRateServiceCodeSchema).array()

export type SavingsPlanRateServiceCodeListSchema = typeof SavingsPlanRateServiceCodeListSchema.infer

export const SavingsPlanRateUsageTypeListSchema = type(SavingsPlanRateUsageTypeSchema).array()

export type SavingsPlanRateUsageTypeListSchema = typeof SavingsPlanRateUsageTypeListSchema.infer

export const SavingsPlanRateOperationListSchema = type(SavingsPlanRateOperationSchema).array()

export type SavingsPlanRateOperationListSchema = typeof SavingsPlanRateOperationListSchema.infer

export const SavingsPlanOfferingRateFiltersListSchema = type(
  SavingsPlanOfferingRateFilterElementSchema,
).array()

export type SavingsPlanOfferingRateFiltersListSchema =
  typeof SavingsPlanOfferingRateFiltersListSchema.infer

export const PageSizeSchema = type('number.integer >= 0 & number.integer <= 1000')

export type PageSizeSchema = typeof PageSizeSchema.infer

export const DescribeSavingsPlansOfferingRatesRequestSchema = type({
  'savingsPlanOfferingIds?': type(UUIDsSchema).and(
    type('unknown').describe('The IDs of the offerings.'),
  ),
  'savingsPlanPaymentOptions?': type(SavingsPlanPaymentOptionListSchema).and(
    type('unknown').describe('The payment options.'),
  ),
  'savingsPlanTypes?': type(SavingsPlanTypeListSchema).and(
    type('unknown').describe('The plan types.'),
  ),
  'products?': type(SavingsPlanProductTypeListSchema).and(
    type('unknown').describe('The AWS products.'),
  ),
  'serviceCodes?': type(SavingsPlanRateServiceCodeListSchema).and(
    type('unknown').describe('The services.'),
  ),
  'usageTypes?': type(SavingsPlanRateUsageTypeListSchema).and(
    type('unknown').describe('The usage details of the line item in the billing report.'),
  ),
  'operations?': type(SavingsPlanRateOperationListSchema).and(
    type('unknown').describe('The specific AWS operation for the line item in the billing report.'),
  ),
  'filters?': type(SavingsPlanOfferingRateFiltersListSchema).and(
    type('unknown').describe('The filters.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('The token for the next page of results.'),
  ),
  'maxResults?': type(PageSizeSchema).and(
    type('unknown').describe(
      'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
    ),
  ),
})

export type DescribeSavingsPlansOfferingRatesRequestSchema =
  typeof DescribeSavingsPlansOfferingRatesRequestSchema.infer

export const DurationsListSchema = type(SavingsPlansDurationSchema).array()

export type DurationsListSchema = typeof DurationsListSchema.infer

export const SavingsPlanDescriptionsListSchema = type(SavingsPlanDescriptionSchema).array()

export type SavingsPlanDescriptionsListSchema = typeof SavingsPlanDescriptionsListSchema.infer

export const SavingsPlanServiceCodeListSchema = type(SavingsPlanServiceCodeSchema).array()

export type SavingsPlanServiceCodeListSchema = typeof SavingsPlanServiceCodeListSchema.infer

export const SavingsPlanUsageTypeListSchema = type(SavingsPlanUsageTypeSchema).array()

export type SavingsPlanUsageTypeListSchema = typeof SavingsPlanUsageTypeListSchema.infer

export const SavingsPlanOperationListSchema = type(SavingsPlanOperationSchema).array()

export type SavingsPlanOperationListSchema = typeof SavingsPlanOperationListSchema.infer

export const SavingsPlanOfferingFiltersListSchema = type(
  SavingsPlanOfferingFilterElementSchema,
).array()

export type SavingsPlanOfferingFiltersListSchema = typeof SavingsPlanOfferingFiltersListSchema.infer

export const DescribeSavingsPlansOfferingsRequestSchema = type({
  'offeringIds?': type(UUIDsSchema).and(type('unknown').describe('The IDs of the offerings.')),
  'paymentOptions?': type(SavingsPlanPaymentOptionListSchema).and(
    type('unknown').describe('The payment options.'),
  ),
  'productType?': type(SavingsPlanProductTypeSchema).and(
    type('unknown').describe('The product type.'),
  ),
  'planTypes?': type(SavingsPlanTypeListSchema).and(type('unknown').describe('The plan type.')),
  'durations?': type(DurationsListSchema).and(
    type('unknown').describe('The durations, in seconds.'),
  ),
  'currencies?': type(CurrencyListSchema).and(type('unknown').describe('The currencies.')),
  'descriptions?': type(SavingsPlanDescriptionsListSchema).and(
    type('unknown').describe('The descriptions.'),
  ),
  'serviceCodes?': type(SavingsPlanServiceCodeListSchema).and(
    type('unknown').describe('The services.'),
  ),
  'usageTypes?': type(SavingsPlanUsageTypeListSchema).and(
    type('unknown').describe('The usage details of the line item in the billing report.'),
  ),
  'operations?': type(SavingsPlanOperationListSchema).and(
    type('unknown').describe('The specific AWS operation for the line item in the billing report.'),
  ),
  'filters?': type(SavingsPlanOfferingFiltersListSchema).and(
    type('unknown').describe('The filters.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('The token for the next page of results.'),
  ),
  'maxResults?': type(PageSizeSchema).and(
    type('unknown').describe(
      'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
    ),
  ),
})

export type DescribeSavingsPlansOfferingsRequestSchema =
  typeof DescribeSavingsPlansOfferingsRequestSchema.infer

export const SavingsPlanArnListSchema = type(type(SavingsPlanArnSchema).array()).and(
  type('unknown[] <= 100'),
)

export type SavingsPlanArnListSchema = typeof SavingsPlanArnListSchema.infer

export const SavingsPlanIdListSchema = type(SavingsPlanIdSchema).array()

export type SavingsPlanIdListSchema = typeof SavingsPlanIdListSchema.infer

export const SavingsPlanStateListSchema = type(SavingsPlanStateSchema).array()

export type SavingsPlanStateListSchema = typeof SavingsPlanStateListSchema.infer

export const SavingsPlanFilterListSchema = type(SavingsPlanFilterSchema).array()

export type SavingsPlanFilterListSchema = typeof SavingsPlanFilterListSchema.infer

export const DescribeSavingsPlansRequestSchema = type({
  'savingsPlanArns?': type(SavingsPlanArnListSchema).and(
    type('unknown').describe('The Amazon Resource Names (ARN) of the Savings Plans.'),
  ),
  'savingsPlanIds?': type(SavingsPlanIdListSchema).and(
    type('unknown').describe('The IDs of the Savings Plans.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe('The token for the next page of results.'),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
    ),
  ),
  'states?': type(SavingsPlanStateListSchema).and(type('unknown').describe('The states.')),
  'filters?': type(SavingsPlanFilterListSchema).and(type('unknown').describe('The filters.')),
})

export type DescribeSavingsPlansRequestSchema = typeof DescribeSavingsPlansRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({
  resourceArn: type(SavingsPlanArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
})

export type ListTagsForResourceRequestSchema = typeof ListTagsForResourceRequestSchema.infer

export const SavingsPlanOfferingPropertyKeySchema = type("'region' | 'instanceFamily'")

export type SavingsPlanOfferingPropertyKeySchema = typeof SavingsPlanOfferingPropertyKeySchema.infer

export const SavingsPlanOfferingPropertySchema = type({
  'name?': type(SavingsPlanOfferingPropertyKeySchema).and(
    type('unknown').describe('The property name.'),
  ),
  'value?': type(JsonSafeFilterValueStringSchema).and(
    type('unknown').describe('The property value.'),
  ),
}).describe('Information about a property.')

export type SavingsPlanOfferingPropertySchema = typeof SavingsPlanOfferingPropertySchema.infer

export const SavingsPlanOfferingPropertyListSchema = type(SavingsPlanOfferingPropertySchema).array()

export type SavingsPlanOfferingPropertyListSchema =
  typeof SavingsPlanOfferingPropertyListSchema.infer

export const SavingsPlanOfferingRatePropertySchema = type({
  'name?': type(JsonSafeFilterValueStringSchema).and(
    type('unknown').describe('The property name.'),
  ),
  'value?': type(JsonSafeFilterValueStringSchema).and(
    type('unknown').describe('The property value.'),
  ),
}).describe('Information about a property.')

export type SavingsPlanOfferingRatePropertySchema =
  typeof SavingsPlanOfferingRatePropertySchema.infer

export const SavingsPlanOfferingRatePropertyListSchema = type(
  SavingsPlanOfferingRatePropertySchema,
).array()

export type SavingsPlanOfferingRatePropertyListSchema =
  typeof SavingsPlanOfferingRatePropertyListSchema.infer

export const SavingsPlanRatePropertyKeySchema = type(
  "'region' | 'instanceType' | 'instanceFamily' | 'productDescription' | 'tenancy'",
)

export type SavingsPlanRatePropertyKeySchema = typeof SavingsPlanRatePropertyKeySchema.infer

export const SavingsPlanRatePropertySchema = type({
  'name?': type(SavingsPlanRatePropertyKeySchema).and(
    type('unknown').describe('The property name.'),
  ),
  'value?': type(JsonSafeFilterValueStringSchema).and(
    type('unknown').describe('The property value.'),
  ),
}).describe('Information about a property.')

export type SavingsPlanRatePropertySchema = typeof SavingsPlanRatePropertySchema.infer

export const SavingsPlanRatePropertyListSchema = type(SavingsPlanRatePropertySchema).array()

export type SavingsPlanRatePropertyListSchema = typeof SavingsPlanRatePropertyListSchema.infer

export const TagKeyListSchema = type(TagKeySchema).array()

export type TagKeyListSchema = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  resourceArn: type(SavingsPlanArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  tags: type(TagMapSchema).and(
    type('unknown').describe(
      'One or more tags. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    ),
  ),
})

export type TagResourceRequestSchema = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({
  resourceArn: type(SavingsPlanArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  tagKeys: type(TagKeyListSchema).and(type('unknown').describe('The tag keys.')),
})

export type UntagResourceRequestSchema = typeof UntagResourceRequestSchema.infer
