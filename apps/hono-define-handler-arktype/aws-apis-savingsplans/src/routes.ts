import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const SavingsPlanIdSchema = type('string')

export type SavingsPlanId = typeof SavingsPlanIdSchema.infer

export const CreateSavingsPlanResponseSchema = type({
  'savingsPlanId?': type(SavingsPlanIdSchema).and(
    type('unknown').describe('The ID of the Savings Plan.'),
  ),
})

export type CreateSavingsPlanResponse = typeof CreateSavingsPlanResponseSchema.infer

export const TagValueSchema = type('string')

export type TagValue = typeof TagValueSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const DeleteQueuedSavingsPlanResponseSchema = type({})

export type DeleteQueuedSavingsPlanResponse = typeof DeleteQueuedSavingsPlanResponseSchema.infer

export const AmountSchema = type('string')

export type Amount = typeof AmountSchema.infer

export const CurrencyCodeSchema = type("'CNY' | 'USD'")

export type CurrencyCode = typeof CurrencyCodeSchema.infer

export const SavingsPlanRateUnitSchema = type("'Hrs' | 'Lambda-GB-Second' | 'Request'")

export type SavingsPlanRateUnit = typeof SavingsPlanRateUnitSchema.infer

export const SavingsPlanProductTypeSchema = type("'EC2' | 'Fargate' | 'Lambda' | 'SageMaker'")

export type SavingsPlanProductType = typeof SavingsPlanProductTypeSchema.infer

export const SavingsPlanRateServiceCodeSchema = type(
  "'AmazonEC2' | 'AmazonECS' | 'AmazonEKS' | 'AWSLambda' | 'AmazonSageMaker'",
)

export type SavingsPlanRateServiceCode = typeof SavingsPlanRateServiceCodeSchema.infer

export const SavingsPlanRateUsageTypeSchema = type('string')
  .and(/^[a-zA-Z0-9_ \/.:-]+$/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type SavingsPlanRateUsageType = typeof SavingsPlanRateUsageTypeSchema.infer

export const SavingsPlanRateOperationSchema = type('string')
  .and(/^[a-zA-Z0-9_ \/.:-]*$/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type SavingsPlanRateOperation = typeof SavingsPlanRateOperationSchema.infer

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

export type SavingsPlanRate = typeof SavingsPlanRateSchema.infer

export const SavingsPlanRateListSchema = type(SavingsPlanRateSchema).array()

export type SavingsPlanRateList = typeof SavingsPlanRateListSchema.infer

export const PaginationTokenSchema = type('string')
  .and(/^[A-Za-z0-9\/=\+]+$/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type PaginationToken = typeof PaginationTokenSchema.infer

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

export type DescribeSavingsPlanRatesResponse = typeof DescribeSavingsPlanRatesResponseSchema.infer

export const SavingsPlanRateFilterNameSchema = type(
  "'region' | 'instanceType' | 'productDescription' | 'tenancy' | 'productType' | 'serviceCode' | 'usageType' | 'operation'",
)

export type SavingsPlanRateFilterName = typeof SavingsPlanRateFilterNameSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const ListOfStringsSchema = type(StringSchema).array()

export type ListOfStrings = typeof ListOfStringsSchema.infer

export const SavingsPlanRateFilterSchema = type({
  'name?': type(SavingsPlanRateFilterNameSchema).and(type('unknown').describe('The filter name.')),
  'values?': type(ListOfStringsSchema).and(type('unknown').describe('The filter values.')),
}).describe('Information about a filter.')

export type SavingsPlanRateFilter = typeof SavingsPlanRateFilterSchema.infer

export const SavingsPlanOfferingIdSchema = type('string')

export type SavingsPlanOfferingId = typeof SavingsPlanOfferingIdSchema.infer

export const SavingsPlanArnSchema = type('string').and(
  /arn:aws:[a-z]+:([a-z]{2}-[a-z]+-\d{1}|):(\d{12}):savingsplan\/([0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/,
)

export type SavingsPlanArn = typeof SavingsPlanArnSchema.infer

export const SavingsPlanStateSchema = type(
  "'payment-pending' | 'payment-failed' | 'active' | 'retired' | 'queued' | 'queued-deleted'",
)

export type SavingsPlanState = typeof SavingsPlanStateSchema.infer

export const RegionSchema = type('string')

export type Region = typeof RegionSchema.infer

export const EC2InstanceFamilySchema = type('string')

export type EC2InstanceFamily = typeof EC2InstanceFamilySchema.infer

export const SavingsPlanTypeSchema = type("'Compute' | 'EC2Instance' | 'SageMaker'")

export type SavingsPlanType = typeof SavingsPlanTypeSchema.infer

export const SavingsPlanPaymentOptionSchema = type(
  "'All Upfront' | 'Partial Upfront' | 'No Upfront'",
)

export type SavingsPlanPaymentOption = typeof SavingsPlanPaymentOptionSchema.infer

export const SavingsPlanProductTypeListSchema = type(SavingsPlanProductTypeSchema).array()

export type SavingsPlanProductTypeList = typeof SavingsPlanProductTypeListSchema.infer

export const TermDurationInSecondsSchema = type('number.integer')

export type TermDurationInSeconds = typeof TermDurationInSecondsSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema })

export type TagMap = typeof TagMapSchema.infer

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

export type SavingsPlan = typeof SavingsPlanSchema.infer

export const SavingsPlanListSchema = type(SavingsPlanSchema).array()

export type SavingsPlanList = typeof SavingsPlanListSchema.infer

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

export type DescribeSavingsPlansResponse = typeof DescribeSavingsPlansResponseSchema.infer

export const SavingsPlansFilterNameSchema = type(
  "'region' | 'ec2-instance-family' | 'commitment' | 'upfront' | 'term' | 'savings-plan-type' | 'payment-option' | 'start' | 'end'",
)

export type SavingsPlansFilterName = typeof SavingsPlansFilterNameSchema.infer

export const SavingsPlanFilterSchema = type({
  'name?': type(SavingsPlansFilterNameSchema).and(type('unknown').describe('The filter name.')),
  'values?': type(ListOfStringsSchema).and(type('unknown').describe('The filter value.')),
}).describe('Information about a filter.')

export type SavingsPlanFilter = typeof SavingsPlanFilterSchema.infer

export const UUIDSchema = type('string').and(/[a-f0-9]+(-[a-f0-9]+)*/)

export type UUID = typeof UUIDSchema.infer

export const SavingsPlansDurationSchema = type('number.integer >= 0')

export type SavingsPlansDuration = typeof SavingsPlansDurationSchema.infer

export const SavingsPlanDescriptionSchema = type('string').and(/^[a-zA-Z0-9_\- ]+$/)

export type SavingsPlanDescription = typeof SavingsPlanDescriptionSchema.infer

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

export type ParentSavingsPlanOffering = typeof ParentSavingsPlanOfferingSchema.infer

export const SavingsPlanRatePricePerUnitSchema = type('string')

export type SavingsPlanRatePricePerUnit = typeof SavingsPlanRatePricePerUnitSchema.infer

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

export type SavingsPlanOfferingRate = typeof SavingsPlanOfferingRateSchema.infer

export const SavingsPlanOfferingRatesListSchema = type(SavingsPlanOfferingRateSchema).array()

export type SavingsPlanOfferingRatesList = typeof SavingsPlanOfferingRatesListSchema.infer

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

export type DescribeSavingsPlansOfferingRatesResponse =
  typeof DescribeSavingsPlansOfferingRatesResponseSchema.infer

export const SavingsPlanRateFilterAttributeSchema = type(
  "'region' | 'instanceFamily' | 'instanceType' | 'productDescription' | 'tenancy' | 'productId'",
)

export type SavingsPlanRateFilterAttribute = typeof SavingsPlanRateFilterAttributeSchema.infer

export const JsonSafeFilterValueStringSchema = type('string').and(/^[a-zA-Z0-9_ \/.\:\-\(\)]+$/)

export type JsonSafeFilterValueString = typeof JsonSafeFilterValueStringSchema.infer

export const FilterValuesListSchema = type(JsonSafeFilterValueStringSchema).array()

export type FilterValuesList = typeof FilterValuesListSchema.infer

export const SavingsPlanOfferingRateFilterElementSchema = type({
  'name?': type(SavingsPlanRateFilterAttributeSchema).and(
    type('unknown').describe('The filter name.'),
  ),
  'values?': type(FilterValuesListSchema).and(type('unknown').describe('The filter values.')),
}).describe('Information about a filter.')

export type SavingsPlanOfferingRateFilterElement =
  typeof SavingsPlanOfferingRateFilterElementSchema.infer

export const SavingsPlanServiceCodeSchema = type('string')
  .and(/^[a-zA-Z]+$/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type SavingsPlanServiceCode = typeof SavingsPlanServiceCodeSchema.infer

export const SavingsPlanUsageTypeSchema = type('string')
  .and(/^[a-zA-Z0-9_ \/.:-]+$/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type SavingsPlanUsageType = typeof SavingsPlanUsageTypeSchema.infer

export const SavingsPlanOperationSchema = type('string')
  .and(/^[a-zA-Z0-9_ \/.:-]*$/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type SavingsPlanOperation = typeof SavingsPlanOperationSchema.infer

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

export type SavingsPlanOffering = typeof SavingsPlanOfferingSchema.infer

export const SavingsPlanOfferingsListSchema = type(SavingsPlanOfferingSchema).array()

export type SavingsPlanOfferingsList = typeof SavingsPlanOfferingsListSchema.infer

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

export type DescribeSavingsPlansOfferingsResponse =
  typeof DescribeSavingsPlansOfferingsResponseSchema.infer

export const SavingsPlanOfferingFilterAttributeSchema = type("'region' | 'instanceFamily'")

export type SavingsPlanOfferingFilterAttribute =
  typeof SavingsPlanOfferingFilterAttributeSchema.infer

export const SavingsPlanOfferingFilterElementSchema = type({
  'name?': type(SavingsPlanOfferingFilterAttributeSchema).and(
    type('unknown').describe('The filter name.'),
  ),
  'values?': type(FilterValuesListSchema).and(type('unknown').describe('The filter values.')),
}).describe('Information about a filter.')

export type SavingsPlanOfferingFilterElement = typeof SavingsPlanOfferingFilterElementSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagMapSchema).and(type('unknown').describe('Information about the tags.')),
})

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const TagResourceResponseSchema = type({})

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({})

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')

export type TagKey = typeof TagKeySchema.infer

export const ClientTokenSchema = type('string')

export type ClientToken = typeof ClientTokenSchema.infer

export const DateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DateTime = typeof DateTimeSchema.infer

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

export type CreateSavingsPlanRequest = typeof CreateSavingsPlanRequestSchema.infer

export const CurrencyListSchema = type(CurrencyCodeSchema).array()

export type CurrencyList = typeof CurrencyListSchema.infer

export const DeleteQueuedSavingsPlanRequestSchema = type({
  savingsPlanId: type(SavingsPlanIdSchema).and(
    type('unknown').describe('The ID of the Savings Plan.'),
  ),
})

export type DeleteQueuedSavingsPlanRequest = typeof DeleteQueuedSavingsPlanRequestSchema.infer

export const SavingsPlanRateFilterListSchema = type(SavingsPlanRateFilterSchema).array()

export type SavingsPlanRateFilterList = typeof SavingsPlanRateFilterListSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 1000')

export type MaxResults = typeof MaxResultsSchema.infer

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

export type DescribeSavingsPlanRatesRequest = typeof DescribeSavingsPlanRatesRequestSchema.infer

export const UUIDsSchema = type(UUIDSchema).array()

export type UUIDs = typeof UUIDsSchema.infer

export const SavingsPlanPaymentOptionListSchema = type(SavingsPlanPaymentOptionSchema).array()

export type SavingsPlanPaymentOptionList = typeof SavingsPlanPaymentOptionListSchema.infer

export const SavingsPlanTypeListSchema = type(SavingsPlanTypeSchema).array()

export type SavingsPlanTypeList = typeof SavingsPlanTypeListSchema.infer

export const SavingsPlanRateServiceCodeListSchema = type(SavingsPlanRateServiceCodeSchema).array()

export type SavingsPlanRateServiceCodeList = typeof SavingsPlanRateServiceCodeListSchema.infer

export const SavingsPlanRateUsageTypeListSchema = type(SavingsPlanRateUsageTypeSchema).array()

export type SavingsPlanRateUsageTypeList = typeof SavingsPlanRateUsageTypeListSchema.infer

export const SavingsPlanRateOperationListSchema = type(SavingsPlanRateOperationSchema).array()

export type SavingsPlanRateOperationList = typeof SavingsPlanRateOperationListSchema.infer

export const SavingsPlanOfferingRateFiltersListSchema = type(
  SavingsPlanOfferingRateFilterElementSchema,
).array()

export type SavingsPlanOfferingRateFiltersList =
  typeof SavingsPlanOfferingRateFiltersListSchema.infer

export const PageSizeSchema = type('number.integer >= 0 & number.integer <= 1000')

export type PageSize = typeof PageSizeSchema.infer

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

export type DescribeSavingsPlansOfferingRatesRequest =
  typeof DescribeSavingsPlansOfferingRatesRequestSchema.infer

export const DurationsListSchema = type(SavingsPlansDurationSchema).array()

export type DurationsList = typeof DurationsListSchema.infer

export const SavingsPlanDescriptionsListSchema = type(SavingsPlanDescriptionSchema).array()

export type SavingsPlanDescriptionsList = typeof SavingsPlanDescriptionsListSchema.infer

export const SavingsPlanServiceCodeListSchema = type(SavingsPlanServiceCodeSchema).array()

export type SavingsPlanServiceCodeList = typeof SavingsPlanServiceCodeListSchema.infer

export const SavingsPlanUsageTypeListSchema = type(SavingsPlanUsageTypeSchema).array()

export type SavingsPlanUsageTypeList = typeof SavingsPlanUsageTypeListSchema.infer

export const SavingsPlanOperationListSchema = type(SavingsPlanOperationSchema).array()

export type SavingsPlanOperationList = typeof SavingsPlanOperationListSchema.infer

export const SavingsPlanOfferingFiltersListSchema = type(
  SavingsPlanOfferingFilterElementSchema,
).array()

export type SavingsPlanOfferingFiltersList = typeof SavingsPlanOfferingFiltersListSchema.infer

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

export type DescribeSavingsPlansOfferingsRequest =
  typeof DescribeSavingsPlansOfferingsRequestSchema.infer

export const SavingsPlanArnListSchema = type(type(SavingsPlanArnSchema).array()).and(
  type('unknown[] <= 100'),
)

export type SavingsPlanArnList = typeof SavingsPlanArnListSchema.infer

export const SavingsPlanIdListSchema = type(SavingsPlanIdSchema).array()

export type SavingsPlanIdList = typeof SavingsPlanIdListSchema.infer

export const SavingsPlanStateListSchema = type(SavingsPlanStateSchema).array()

export type SavingsPlanStateList = typeof SavingsPlanStateListSchema.infer

export const SavingsPlanFilterListSchema = type(SavingsPlanFilterSchema).array()

export type SavingsPlanFilterList = typeof SavingsPlanFilterListSchema.infer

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

export type DescribeSavingsPlansRequest = typeof DescribeSavingsPlansRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({
  resourceArn: type(SavingsPlanArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const SavingsPlanOfferingPropertyKeySchema = type("'region' | 'instanceFamily'")

export type SavingsPlanOfferingPropertyKey = typeof SavingsPlanOfferingPropertyKeySchema.infer

export const SavingsPlanOfferingPropertySchema = type({
  'name?': type(SavingsPlanOfferingPropertyKeySchema).and(
    type('unknown').describe('The property name.'),
  ),
  'value?': type(JsonSafeFilterValueStringSchema).and(
    type('unknown').describe('The property value.'),
  ),
}).describe('Information about a property.')

export type SavingsPlanOfferingProperty = typeof SavingsPlanOfferingPropertySchema.infer

export const SavingsPlanOfferingPropertyListSchema = type(SavingsPlanOfferingPropertySchema).array()

export type SavingsPlanOfferingPropertyList = typeof SavingsPlanOfferingPropertyListSchema.infer

export const SavingsPlanOfferingRatePropertySchema = type({
  'name?': type(JsonSafeFilterValueStringSchema).and(
    type('unknown').describe('The property name.'),
  ),
  'value?': type(JsonSafeFilterValueStringSchema).and(
    type('unknown').describe('The property value.'),
  ),
}).describe('Information about a property.')

export type SavingsPlanOfferingRateProperty = typeof SavingsPlanOfferingRatePropertySchema.infer

export const SavingsPlanOfferingRatePropertyListSchema = type(
  SavingsPlanOfferingRatePropertySchema,
).array()

export type SavingsPlanOfferingRatePropertyList =
  typeof SavingsPlanOfferingRatePropertyListSchema.infer

export const SavingsPlanRatePropertyKeySchema = type(
  "'region' | 'instanceType' | 'instanceFamily' | 'productDescription' | 'tenancy'",
)

export type SavingsPlanRatePropertyKey = typeof SavingsPlanRatePropertyKeySchema.infer

export const SavingsPlanRatePropertySchema = type({
  'name?': type(SavingsPlanRatePropertyKeySchema).and(
    type('unknown').describe('The property name.'),
  ),
  'value?': type(JsonSafeFilterValueStringSchema).and(
    type('unknown').describe('The property value.'),
  ),
}).describe('Information about a property.')

export type SavingsPlanRateProperty = typeof SavingsPlanRatePropertySchema.infer

export const SavingsPlanRatePropertyListSchema = type(SavingsPlanRatePropertySchema).array()

export type SavingsPlanRatePropertyList = typeof SavingsPlanRatePropertyListSchema.infer

export const TagKeyListSchema = type(TagKeySchema).array()

export type TagKeyList = typeof TagKeyListSchema.infer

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

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({
  resourceArn: type(SavingsPlanArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  tagKeys: type(TagKeyListSchema).and(type('unknown').describe('The tag keys.')),
})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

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

export const postCreateSavingsPlanHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      savingsPlanOfferingId: type('string').describe('The ID of the offering.'),
      commitment: type('string').describe(
        'The hourly commitment, in USD. This is a value between 0.001 and 1 million. You cannot specify more than five digits after the decimal point.',
      ),
      'upfrontPaymentAmount?': type('string').describe(
        'The up-front payment amount. This is a whole number between 50 and 99 percent of the total value of the Savings Plan. This parameter is supported only if the payment option is <code>Partial Upfront</code>.',
      ),
      'purchaseTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The time at which to purchase the Savings Plan, in UTC format (YYYY-MM-DDTHH:MM:SSZ).',
      ),
      'clientToken?': type('string').describe(
        'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      ),
      'tags?': type({ '[string]': TagValueSchema }).describe('One or more tags.'),
    })['~standard'],
  },
  response: { '~standard': CreateSavingsPlanResponseSchema['~standard'] },
})

export const postDeleteQueuedSavingsPlanHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({ savingsPlanId: type('string').describe('The ID of the Savings Plan.') })[
      '~standard'
    ],
  },
  response: { '~standard': DeleteQueuedSavingsPlanResponseSchema['~standard'] },
})

export const postDescribeSavingsPlanRatesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      savingsPlanId: type('string').describe('The ID of the Savings Plan.'),
      'filters?': type(SavingsPlanRateFilterSchema).array().describe('The filters.'),
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9\/=\+]+$/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The token for the next page of results.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
      ),
    })['~standard'],
  },
  response: { '~standard': DescribeSavingsPlanRatesResponseSchema['~standard'] },
})

export const postDescribeSavingsPlansHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'savingsPlanArns?': type(type(SavingsPlanArnSchema).array())
        .and(type('unknown[] <= 100'))
        .describe('The Amazon Resource Names (ARN) of the Savings Plans.'),
      'savingsPlanIds?': type(SavingsPlanIdSchema)
        .array()
        .describe('The IDs of the Savings Plans.'),
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9\/=\+]+$/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The token for the next page of results.'),
      'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
        'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
      ),
      'states?': type(SavingsPlanStateSchema).array().describe('The states.'),
      'filters?': type(SavingsPlanFilterSchema).array().describe('The filters.'),
    })['~standard'],
  },
  response: { '~standard': DescribeSavingsPlansResponseSchema['~standard'] },
})

export const postDescribeSavingsPlansOfferingRatesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'savingsPlanOfferingIds?': type(UUIDSchema).array().describe('The IDs of the offerings.'),
      'savingsPlanPaymentOptions?': type(SavingsPlanPaymentOptionSchema)
        .array()
        .describe('The payment options.'),
      'savingsPlanTypes?': type(SavingsPlanTypeSchema).array().describe('The plan types.'),
      'products?': type(SavingsPlanProductTypeSchema).array().describe('The AWS products.'),
      'serviceCodes?': type(SavingsPlanRateServiceCodeSchema).array().describe('The services.'),
      'usageTypes?': type(SavingsPlanRateUsageTypeSchema)
        .array()
        .describe('The usage details of the line item in the billing report.'),
      'operations?': type(SavingsPlanRateOperationSchema)
        .array()
        .describe('The specific AWS operation for the line item in the billing report.'),
      'filters?': type(SavingsPlanOfferingRateFilterElementSchema).array().describe('The filters.'),
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9\/=\+]+$/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The token for the next page of results.'),
      'maxResults?': type('number.integer >= 0 & number.integer <= 1000').describe(
        'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
      ),
    })['~standard'],
  },
  response: { '~standard': DescribeSavingsPlansOfferingRatesResponseSchema['~standard'] },
})

export const postDescribeSavingsPlansOfferingsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'offeringIds?': type(UUIDSchema).array().describe('The IDs of the offerings.'),
      'paymentOptions?': type(SavingsPlanPaymentOptionSchema)
        .array()
        .describe('The payment options.'),
      'productType?': type("'EC2' | 'Fargate' | 'Lambda' | 'SageMaker'").describe(
        'The product type.',
      ),
      'planTypes?': type(SavingsPlanTypeSchema).array().describe('The plan type.'),
      'durations?': type(SavingsPlansDurationSchema).array().describe('The durations, in seconds.'),
      'currencies?': type(CurrencyCodeSchema).array().describe('The currencies.'),
      'descriptions?': type(SavingsPlanDescriptionSchema).array().describe('The descriptions.'),
      'serviceCodes?': type(SavingsPlanServiceCodeSchema).array().describe('The services.'),
      'usageTypes?': type(SavingsPlanUsageTypeSchema)
        .array()
        .describe('The usage details of the line item in the billing report.'),
      'operations?': type(SavingsPlanOperationSchema)
        .array()
        .describe('The specific AWS operation for the line item in the billing report.'),
      'filters?': type(SavingsPlanOfferingFilterElementSchema).array().describe('The filters.'),
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9\/=\+]+$/)
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('The token for the next page of results.'),
      'maxResults?': type('number.integer >= 0 & number.integer <= 1000').describe(
        'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
      ),
    })['~standard'],
  },
  response: { '~standard': DescribeSavingsPlansOfferingsResponseSchema['~standard'] },
})

export const postListTagsForResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      resourceArn: type('string')
        .and(
          /arn:aws:[a-z]+:([a-z]{2}-[a-z]+-\d{1}|):(\d{12}):savingsplan\/([0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/,
        )
        .describe('The Amazon Resource Name (ARN) of the resource.'),
    })['~standard'],
  },
  response: { '~standard': ListTagsForResourceResponseSchema['~standard'] },
})

export const postTagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      resourceArn: type('string')
        .and(
          /arn:aws:[a-z]+:([a-z]{2}-[a-z]+-\d{1}|):(\d{12}):savingsplan\/([0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/,
        )
        .describe('The Amazon Resource Name (ARN) of the resource.'),
      tags: type({ '[string]': TagValueSchema }).describe(
        'One or more tags. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
      ),
    })['~standard'],
  },
  response: { '~standard': TagResourceResponseSchema['~standard'] },
})

export const postUntagResourceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      resourceArn: type('string')
        .and(
          /arn:aws:[a-z]+:([a-z]{2}-[a-z]+-\d{1}|):(\d{12}):savingsplan\/([0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/,
        )
        .describe('The Amazon Resource Name (ARN) of the resource.'),
      tagKeys: type(TagKeySchema).array().describe('The tag keys.'),
    })['~standard'],
  },
  response: { '~standard': UntagResourceResponseSchema['~standard'] },
})
