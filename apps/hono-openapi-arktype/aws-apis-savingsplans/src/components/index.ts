import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const SavingsPlanIdSchema = type('string').configure({ ref: 'SavingsPlanId' })

export type SavingsPlanId = typeof SavingsPlanIdSchema.infer

export const CreateSavingsPlanResponseSchema = type({
  'savingsPlanId?': type(SavingsPlanIdSchema).and(
    type('unknown').describe('The ID of the Savings Plan.'),
  ),
}).configure({ ref: 'CreateSavingsPlanResponse' })

export type CreateSavingsPlanResponse = typeof CreateSavingsPlanResponseSchema.infer

export const TagValueSchema = type('string').configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown').configure({ ref: 'ValidationException' })

export type ValidationException = typeof ValidationExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown').configure({
  ref: 'InternalServerException',
})

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown').configure({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const DeleteQueuedSavingsPlanResponseSchema = type({}).configure({
  ref: 'DeleteQueuedSavingsPlanResponse',
})

export type DeleteQueuedSavingsPlanResponse = typeof DeleteQueuedSavingsPlanResponseSchema.infer

export const AmountSchema = type('string').configure({ ref: 'Amount' })

export type Amount = typeof AmountSchema.infer

export const CurrencyCodeSchema = type("'CNY' | 'USD'").configure({ ref: 'CurrencyCode' })

export type CurrencyCode = typeof CurrencyCodeSchema.infer

export const SavingsPlanRateUnitSchema = type("'Hrs' | 'Lambda-GB-Second' | 'Request'").configure({
  ref: 'SavingsPlanRateUnit',
})

export type SavingsPlanRateUnit = typeof SavingsPlanRateUnitSchema.infer

export const SavingsPlanProductTypeSchema = type(
  "'EC2' | 'Fargate' | 'Lambda' | 'SageMaker'",
).configure({ ref: 'SavingsPlanProductType' })

export type SavingsPlanProductType = typeof SavingsPlanProductTypeSchema.infer

export const SavingsPlanRateServiceCodeSchema = type(
  "'AmazonEC2' | 'AmazonECS' | 'AmazonEKS' | 'AWSLambda' | 'AmazonSageMaker'",
).configure({ ref: 'SavingsPlanRateServiceCode' })

export type SavingsPlanRateServiceCode = typeof SavingsPlanRateServiceCodeSchema.infer

export const SavingsPlanRateUsageTypeSchema = type('string')
  .and(/^[a-zA-Z0-9_ \/.:-]+$/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'SavingsPlanRateUsageType' })

export type SavingsPlanRateUsageType = typeof SavingsPlanRateUsageTypeSchema.infer

export const SavingsPlanRateOperationSchema = type('string')
  .and(/^[a-zA-Z0-9_ \/.:-]*$/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'SavingsPlanRateOperation' })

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
})
  .describe('Information about a Savings Plan rate.')
  .configure({ ref: 'SavingsPlanRate' })

export type SavingsPlanRate = typeof SavingsPlanRateSchema.infer

export const SavingsPlanRateListSchema = type(SavingsPlanRateSchema)
  .array()
  .configure({ ref: 'SavingsPlanRateList' })

export type SavingsPlanRateList = typeof SavingsPlanRateListSchema.infer

export const PaginationTokenSchema = type('string')
  .and(/^[A-Za-z0-9\/=\+]+$/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'PaginationToken' })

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
}).configure({ ref: 'DescribeSavingsPlanRatesResponse' })

export type DescribeSavingsPlanRatesResponse = typeof DescribeSavingsPlanRatesResponseSchema.infer

export const SavingsPlanRateFilterNameSchema = type(
  "'region' | 'instanceType' | 'productDescription' | 'tenancy' | 'productType' | 'serviceCode' | 'usageType' | 'operation'",
).configure({ ref: 'SavingsPlanRateFilterName' })

export type SavingsPlanRateFilterName = typeof SavingsPlanRateFilterNameSchema.infer

export const StringSchema = type('string').configure({ ref: 'String' })

export type String = typeof StringSchema.infer

export const ListOfStringsSchema = type(StringSchema).array().configure({ ref: 'ListOfStrings' })

export type ListOfStrings = typeof ListOfStringsSchema.infer

export const SavingsPlanRateFilterSchema = type({
  'name?': type(SavingsPlanRateFilterNameSchema).and(type('unknown').describe('The filter name.')),
  'values?': type(ListOfStringsSchema).and(type('unknown').describe('The filter values.')),
})
  .describe('Information about a filter.')
  .configure({ ref: 'SavingsPlanRateFilter' })

export type SavingsPlanRateFilter = typeof SavingsPlanRateFilterSchema.infer

export const SavingsPlanOfferingIdSchema = type('string').configure({
  ref: 'SavingsPlanOfferingId',
})

export type SavingsPlanOfferingId = typeof SavingsPlanOfferingIdSchema.infer

export const SavingsPlanArnSchema = type('string')
  .and(
    /arn:aws:[a-z]+:([a-z]{2}-[a-z]+-\d{1}|):(\d{12}):savingsplan\/([0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/,
  )
  .configure({ ref: 'SavingsPlanArn' })

export type SavingsPlanArn = typeof SavingsPlanArnSchema.infer

export const SavingsPlanStateSchema = type(
  "'payment-pending' | 'payment-failed' | 'active' | 'retired' | 'queued' | 'queued-deleted'",
).configure({ ref: 'SavingsPlanState' })

export type SavingsPlanState = typeof SavingsPlanStateSchema.infer

export const RegionSchema = type('string').configure({ ref: 'Region' })

export type Region = typeof RegionSchema.infer

export const EC2InstanceFamilySchema = type('string').configure({ ref: 'EC2InstanceFamily' })

export type EC2InstanceFamily = typeof EC2InstanceFamilySchema.infer

export const SavingsPlanTypeSchema = type("'Compute' | 'EC2Instance' | 'SageMaker'").configure({
  ref: 'SavingsPlanType',
})

export type SavingsPlanType = typeof SavingsPlanTypeSchema.infer

export const SavingsPlanPaymentOptionSchema = type(
  "'All Upfront' | 'Partial Upfront' | 'No Upfront'",
).configure({ ref: 'SavingsPlanPaymentOption' })

export type SavingsPlanPaymentOption = typeof SavingsPlanPaymentOptionSchema.infer

export const SavingsPlanProductTypeListSchema = type(SavingsPlanProductTypeSchema)
  .array()
  .configure({ ref: 'SavingsPlanProductTypeList' })

export type SavingsPlanProductTypeList = typeof SavingsPlanProductTypeListSchema.infer

export const TermDurationInSecondsSchema = type('number.integer').configure({
  ref: 'TermDurationInSeconds',
})

export type TermDurationInSeconds = typeof TermDurationInSecondsSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema }).configure({ ref: 'TagMap' })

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
})
  .describe('Information about a Savings Plan.')
  .configure({ ref: 'SavingsPlan' })

export type SavingsPlan = typeof SavingsPlanSchema.infer

export const SavingsPlanListSchema = type(SavingsPlanSchema)
  .array()
  .configure({ ref: 'SavingsPlanList' })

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
}).configure({ ref: 'DescribeSavingsPlansResponse' })

export type DescribeSavingsPlansResponse = typeof DescribeSavingsPlansResponseSchema.infer

export const SavingsPlansFilterNameSchema = type(
  "'region' | 'ec2-instance-family' | 'commitment' | 'upfront' | 'term' | 'savings-plan-type' | 'payment-option' | 'start' | 'end'",
).configure({ ref: 'SavingsPlansFilterName' })

export type SavingsPlansFilterName = typeof SavingsPlansFilterNameSchema.infer

export const SavingsPlanFilterSchema = type({
  'name?': type(SavingsPlansFilterNameSchema).and(type('unknown').describe('The filter name.')),
  'values?': type(ListOfStringsSchema).and(type('unknown').describe('The filter value.')),
})
  .describe('Information about a filter.')
  .configure({ ref: 'SavingsPlanFilter' })

export type SavingsPlanFilter = typeof SavingsPlanFilterSchema.infer

export const UUIDSchema = type('string')
  .and(/[a-f0-9]+(-[a-f0-9]+)*/)
  .configure({ ref: 'UUID' })

export type UUID = typeof UUIDSchema.infer

export const SavingsPlansDurationSchema = type('number.integer >= 0').configure({
  ref: 'SavingsPlansDuration',
})

export type SavingsPlansDuration = typeof SavingsPlansDurationSchema.infer

export const SavingsPlanDescriptionSchema = type('string')
  .and(/^[a-zA-Z0-9_\- ]+$/)
  .configure({ ref: 'SavingsPlanDescription' })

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
})
  .describe('Information about a Savings Plan offering.')
  .configure({ ref: 'ParentSavingsPlanOffering' })

export type ParentSavingsPlanOffering = typeof ParentSavingsPlanOfferingSchema.infer

export const SavingsPlanRatePricePerUnitSchema = type('string').configure({
  ref: 'SavingsPlanRatePricePerUnit',
})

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
})
  .describe('Information about a Savings Plan offering rate.')
  .configure({ ref: 'SavingsPlanOfferingRate' })

export type SavingsPlanOfferingRate = typeof SavingsPlanOfferingRateSchema.infer

export const SavingsPlanOfferingRatesListSchema = type(SavingsPlanOfferingRateSchema)
  .array()
  .configure({ ref: 'SavingsPlanOfferingRatesList' })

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
}).configure({ ref: 'DescribeSavingsPlansOfferingRatesResponse' })

export type DescribeSavingsPlansOfferingRatesResponse =
  typeof DescribeSavingsPlansOfferingRatesResponseSchema.infer

export const SavingsPlanRateFilterAttributeSchema = type(
  "'region' | 'instanceFamily' | 'instanceType' | 'productDescription' | 'tenancy' | 'productId'",
).configure({ ref: 'SavingsPlanRateFilterAttribute' })

export type SavingsPlanRateFilterAttribute = typeof SavingsPlanRateFilterAttributeSchema.infer

export const JsonSafeFilterValueStringSchema = type('string')
  .and(/^[a-zA-Z0-9_ \/.\:\-\(\)]+$/)
  .configure({ ref: 'JsonSafeFilterValueString' })

export type JsonSafeFilterValueString = typeof JsonSafeFilterValueStringSchema.infer

export const FilterValuesListSchema = type(JsonSafeFilterValueStringSchema)
  .array()
  .configure({ ref: 'FilterValuesList' })

export type FilterValuesList = typeof FilterValuesListSchema.infer

export const SavingsPlanOfferingRateFilterElementSchema = type({
  'name?': type(SavingsPlanRateFilterAttributeSchema).and(
    type('unknown').describe('The filter name.'),
  ),
  'values?': type(FilterValuesListSchema).and(type('unknown').describe('The filter values.')),
})
  .describe('Information about a filter.')
  .configure({ ref: 'SavingsPlanOfferingRateFilterElement' })

export type SavingsPlanOfferingRateFilterElement =
  typeof SavingsPlanOfferingRateFilterElementSchema.infer

export const SavingsPlanServiceCodeSchema = type('string')
  .and(/^[a-zA-Z]+$/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'SavingsPlanServiceCode' })

export type SavingsPlanServiceCode = typeof SavingsPlanServiceCodeSchema.infer

export const SavingsPlanUsageTypeSchema = type('string')
  .and(/^[a-zA-Z0-9_ \/.:-]+$/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'SavingsPlanUsageType' })

export type SavingsPlanUsageType = typeof SavingsPlanUsageTypeSchema.infer

export const SavingsPlanOperationSchema = type('string')
  .and(/^[a-zA-Z0-9_ \/.:-]*$/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'SavingsPlanOperation' })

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
})
  .describe('Information about a Savings Plan offering.')
  .configure({ ref: 'SavingsPlanOffering' })

export type SavingsPlanOffering = typeof SavingsPlanOfferingSchema.infer

export const SavingsPlanOfferingsListSchema = type(SavingsPlanOfferingSchema)
  .array()
  .configure({ ref: 'SavingsPlanOfferingsList' })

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
}).configure({ ref: 'DescribeSavingsPlansOfferingsResponse' })

export type DescribeSavingsPlansOfferingsResponse =
  typeof DescribeSavingsPlansOfferingsResponseSchema.infer

export const SavingsPlanOfferingFilterAttributeSchema = type(
  "'region' | 'instanceFamily'",
).configure({ ref: 'SavingsPlanOfferingFilterAttribute' })

export type SavingsPlanOfferingFilterAttribute =
  typeof SavingsPlanOfferingFilterAttributeSchema.infer

export const SavingsPlanOfferingFilterElementSchema = type({
  'name?': type(SavingsPlanOfferingFilterAttributeSchema).and(
    type('unknown').describe('The filter name.'),
  ),
  'values?': type(FilterValuesListSchema).and(type('unknown').describe('The filter values.')),
})
  .describe('Information about a filter.')
  .configure({ ref: 'SavingsPlanOfferingFilterElement' })

export type SavingsPlanOfferingFilterElement = typeof SavingsPlanOfferingFilterElementSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagMapSchema).and(type('unknown').describe('Information about the tags.')),
}).configure({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const TagResourceResponseSchema = type({}).configure({ ref: 'TagResourceResponse' })

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({}).configure({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string').configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const ClientTokenSchema = type('string').configure({ ref: 'ClientToken' })

export type ClientToken = typeof ClientTokenSchema.infer

export const DateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'DateTime' })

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
}).configure({ ref: 'CreateSavingsPlanRequest' })

export type CreateSavingsPlanRequest = typeof CreateSavingsPlanRequestSchema.infer

export const CurrencyListSchema = type(CurrencyCodeSchema)
  .array()
  .configure({ ref: 'CurrencyList' })

export type CurrencyList = typeof CurrencyListSchema.infer

export const DeleteQueuedSavingsPlanRequestSchema = type({
  savingsPlanId: type(SavingsPlanIdSchema).and(
    type('unknown').describe('The ID of the Savings Plan.'),
  ),
}).configure({ ref: 'DeleteQueuedSavingsPlanRequest' })

export type DeleteQueuedSavingsPlanRequest = typeof DeleteQueuedSavingsPlanRequestSchema.infer

export const SavingsPlanRateFilterListSchema = type(SavingsPlanRateFilterSchema)
  .array()
  .configure({ ref: 'SavingsPlanRateFilterList' })

export type SavingsPlanRateFilterList = typeof SavingsPlanRateFilterListSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 1000').configure({
  ref: 'MaxResults',
})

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
}).configure({ ref: 'DescribeSavingsPlanRatesRequest' })

export type DescribeSavingsPlanRatesRequest = typeof DescribeSavingsPlanRatesRequestSchema.infer

export const UUIDsSchema = type(UUIDSchema).array().configure({ ref: 'UUIDs' })

export type UUIDs = typeof UUIDsSchema.infer

export const SavingsPlanPaymentOptionListSchema = type(SavingsPlanPaymentOptionSchema)
  .array()
  .configure({ ref: 'SavingsPlanPaymentOptionList' })

export type SavingsPlanPaymentOptionList = typeof SavingsPlanPaymentOptionListSchema.infer

export const SavingsPlanTypeListSchema = type(SavingsPlanTypeSchema)
  .array()
  .configure({ ref: 'SavingsPlanTypeList' })

export type SavingsPlanTypeList = typeof SavingsPlanTypeListSchema.infer

export const SavingsPlanRateServiceCodeListSchema = type(SavingsPlanRateServiceCodeSchema)
  .array()
  .configure({ ref: 'SavingsPlanRateServiceCodeList' })

export type SavingsPlanRateServiceCodeList = typeof SavingsPlanRateServiceCodeListSchema.infer

export const SavingsPlanRateUsageTypeListSchema = type(SavingsPlanRateUsageTypeSchema)
  .array()
  .configure({ ref: 'SavingsPlanRateUsageTypeList' })

export type SavingsPlanRateUsageTypeList = typeof SavingsPlanRateUsageTypeListSchema.infer

export const SavingsPlanRateOperationListSchema = type(SavingsPlanRateOperationSchema)
  .array()
  .configure({ ref: 'SavingsPlanRateOperationList' })

export type SavingsPlanRateOperationList = typeof SavingsPlanRateOperationListSchema.infer

export const SavingsPlanOfferingRateFiltersListSchema = type(
  SavingsPlanOfferingRateFilterElementSchema,
)
  .array()
  .configure({ ref: 'SavingsPlanOfferingRateFiltersList' })

export type SavingsPlanOfferingRateFiltersList =
  typeof SavingsPlanOfferingRateFiltersListSchema.infer

export const PageSizeSchema = type('number.integer >= 0 & number.integer <= 1000').configure({
  ref: 'PageSize',
})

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
}).configure({ ref: 'DescribeSavingsPlansOfferingRatesRequest' })

export type DescribeSavingsPlansOfferingRatesRequest =
  typeof DescribeSavingsPlansOfferingRatesRequestSchema.infer

export const DurationsListSchema = type(SavingsPlansDurationSchema)
  .array()
  .configure({ ref: 'DurationsList' })

export type DurationsList = typeof DurationsListSchema.infer

export const SavingsPlanDescriptionsListSchema = type(SavingsPlanDescriptionSchema)
  .array()
  .configure({ ref: 'SavingsPlanDescriptionsList' })

export type SavingsPlanDescriptionsList = typeof SavingsPlanDescriptionsListSchema.infer

export const SavingsPlanServiceCodeListSchema = type(SavingsPlanServiceCodeSchema)
  .array()
  .configure({ ref: 'SavingsPlanServiceCodeList' })

export type SavingsPlanServiceCodeList = typeof SavingsPlanServiceCodeListSchema.infer

export const SavingsPlanUsageTypeListSchema = type(SavingsPlanUsageTypeSchema)
  .array()
  .configure({ ref: 'SavingsPlanUsageTypeList' })

export type SavingsPlanUsageTypeList = typeof SavingsPlanUsageTypeListSchema.infer

export const SavingsPlanOperationListSchema = type(SavingsPlanOperationSchema)
  .array()
  .configure({ ref: 'SavingsPlanOperationList' })

export type SavingsPlanOperationList = typeof SavingsPlanOperationListSchema.infer

export const SavingsPlanOfferingFiltersListSchema = type(SavingsPlanOfferingFilterElementSchema)
  .array()
  .configure({ ref: 'SavingsPlanOfferingFiltersList' })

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
}).configure({ ref: 'DescribeSavingsPlansOfferingsRequest' })

export type DescribeSavingsPlansOfferingsRequest =
  typeof DescribeSavingsPlansOfferingsRequestSchema.infer

export const SavingsPlanArnListSchema = type(type(SavingsPlanArnSchema).array())
  .and(type('unknown[] <= 100'))
  .configure({ ref: 'SavingsPlanArnList' })

export type SavingsPlanArnList = typeof SavingsPlanArnListSchema.infer

export const SavingsPlanIdListSchema = type(SavingsPlanIdSchema)
  .array()
  .configure({ ref: 'SavingsPlanIdList' })

export type SavingsPlanIdList = typeof SavingsPlanIdListSchema.infer

export const SavingsPlanStateListSchema = type(SavingsPlanStateSchema)
  .array()
  .configure({ ref: 'SavingsPlanStateList' })

export type SavingsPlanStateList = typeof SavingsPlanStateListSchema.infer

export const SavingsPlanFilterListSchema = type(SavingsPlanFilterSchema)
  .array()
  .configure({ ref: 'SavingsPlanFilterList' })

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
}).configure({ ref: 'DescribeSavingsPlansRequest' })

export type DescribeSavingsPlansRequest = typeof DescribeSavingsPlansRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({
  resourceArn: type(SavingsPlanArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
}).configure({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const SavingsPlanOfferingPropertyKeySchema = type("'region' | 'instanceFamily'").configure({
  ref: 'SavingsPlanOfferingPropertyKey',
})

export type SavingsPlanOfferingPropertyKey = typeof SavingsPlanOfferingPropertyKeySchema.infer

export const SavingsPlanOfferingPropertySchema = type({
  'name?': type(SavingsPlanOfferingPropertyKeySchema).and(
    type('unknown').describe('The property name.'),
  ),
  'value?': type(JsonSafeFilterValueStringSchema).and(
    type('unknown').describe('The property value.'),
  ),
})
  .describe('Information about a property.')
  .configure({ ref: 'SavingsPlanOfferingProperty' })

export type SavingsPlanOfferingProperty = typeof SavingsPlanOfferingPropertySchema.infer

export const SavingsPlanOfferingPropertyListSchema = type(SavingsPlanOfferingPropertySchema)
  .array()
  .configure({ ref: 'SavingsPlanOfferingPropertyList' })

export type SavingsPlanOfferingPropertyList = typeof SavingsPlanOfferingPropertyListSchema.infer

export const SavingsPlanOfferingRatePropertySchema = type({
  'name?': type(JsonSafeFilterValueStringSchema).and(
    type('unknown').describe('The property name.'),
  ),
  'value?': type(JsonSafeFilterValueStringSchema).and(
    type('unknown').describe('The property value.'),
  ),
})
  .describe('Information about a property.')
  .configure({ ref: 'SavingsPlanOfferingRateProperty' })

export type SavingsPlanOfferingRateProperty = typeof SavingsPlanOfferingRatePropertySchema.infer

export const SavingsPlanOfferingRatePropertyListSchema = type(SavingsPlanOfferingRatePropertySchema)
  .array()
  .configure({ ref: 'SavingsPlanOfferingRatePropertyList' })

export type SavingsPlanOfferingRatePropertyList =
  typeof SavingsPlanOfferingRatePropertyListSchema.infer

export const SavingsPlanRatePropertyKeySchema = type(
  "'region' | 'instanceType' | 'instanceFamily' | 'productDescription' | 'tenancy'",
).configure({ ref: 'SavingsPlanRatePropertyKey' })

export type SavingsPlanRatePropertyKey = typeof SavingsPlanRatePropertyKeySchema.infer

export const SavingsPlanRatePropertySchema = type({
  'name?': type(SavingsPlanRatePropertyKeySchema).and(
    type('unknown').describe('The property name.'),
  ),
  'value?': type(JsonSafeFilterValueStringSchema).and(
    type('unknown').describe('The property value.'),
  ),
})
  .describe('Information about a property.')
  .configure({ ref: 'SavingsPlanRateProperty' })

export type SavingsPlanRateProperty = typeof SavingsPlanRatePropertySchema.infer

export const SavingsPlanRatePropertyListSchema = type(SavingsPlanRatePropertySchema)
  .array()
  .configure({ ref: 'SavingsPlanRatePropertyList' })

export type SavingsPlanRatePropertyList = typeof SavingsPlanRatePropertyListSchema.infer

export const TagKeyListSchema = type(TagKeySchema).array().configure({ ref: 'TagKeyList' })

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
}).configure({ ref: 'TagResourceRequest' })

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({
  resourceArn: type(SavingsPlanArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the resource.'),
  ),
  tagKeys: type(TagKeyListSchema).and(type('unknown').describe('The tag keys.')),
}).configure({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
