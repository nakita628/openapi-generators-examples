import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const SavingsPlanIdSchema = v.string()

export type SavingsPlanId = v.InferOutput<typeof SavingsPlanIdSchema>

export const CreateSavingsPlanResponseSchema = v.partial(
  v.object({
    savingsPlanId: v.intersect([
      SavingsPlanIdSchema,
      v.pipe(v.any(), v.description('The ID of the Savings Plan.')),
    ]),
  }),
)

export type CreateSavingsPlanResponse = v.InferOutput<typeof CreateSavingsPlanResponseSchema>

export const TagValueSchema = v.string()

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.any()

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const DeleteQueuedSavingsPlanResponseSchema = v.partial(v.object({}))

export type DeleteQueuedSavingsPlanResponse = v.InferOutput<
  typeof DeleteQueuedSavingsPlanResponseSchema
>

export const AmountSchema = v.string()

export type Amount = v.InferOutput<typeof AmountSchema>

export const CurrencyCodeSchema = v.picklist(['CNY', 'USD'])

export type CurrencyCode = v.InferOutput<typeof CurrencyCodeSchema>

export const SavingsPlanRateUnitSchema = v.picklist(['Hrs', 'Lambda-GB-Second', 'Request'])

export type SavingsPlanRateUnit = v.InferOutput<typeof SavingsPlanRateUnitSchema>

export const SavingsPlanProductTypeSchema = v.picklist(['EC2', 'Fargate', 'Lambda', 'SageMaker'])

export type SavingsPlanProductType = v.InferOutput<typeof SavingsPlanProductTypeSchema>

export const SavingsPlanRateServiceCodeSchema = v.picklist([
  'AmazonEC2',
  'AmazonECS',
  'AmazonEKS',
  'AWSLambda',
  'AmazonSageMaker',
])

export type SavingsPlanRateServiceCode = v.InferOutput<typeof SavingsPlanRateServiceCodeSchema>

export const SavingsPlanRateUsageTypeSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_ \/.:-]+$/),
  v.maxCodePoints(255),
)

export type SavingsPlanRateUsageType = v.InferOutput<typeof SavingsPlanRateUsageTypeSchema>

export const SavingsPlanRateOperationSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_ \/.:-]*$/),
  v.maxCodePoints(255),
)

export type SavingsPlanRateOperation = v.InferOutput<typeof SavingsPlanRateOperationSchema>

export const SavingsPlanRateSchema = v.pipe(
  v.partial(
    v.object({
      rate: v.intersect([AmountSchema, v.pipe(v.any(), v.description('The rate.'))]),
      currency: v.intersect([CurrencyCodeSchema, v.pipe(v.any(), v.description('The currency.'))]),
      unit: v.intersect([SavingsPlanRateUnitSchema, v.pipe(v.any(), v.description('The unit.'))]),
      productType: v.intersect([
        SavingsPlanProductTypeSchema,
        v.pipe(v.any(), v.description('The product type.')),
      ]),
      serviceCode: v.intersect([
        SavingsPlanRateServiceCodeSchema,
        v.pipe(v.any(), v.description('The service.')),
      ]),
      usageType: v.intersect([
        SavingsPlanRateUsageTypeSchema,
        v.pipe(v.any(), v.description('The usage details of the line item in the billing report.')),
      ]),
      operation: v.intersect([
        SavingsPlanRateOperationSchema,
        v.pipe(
          v.any(),
          v.description('The specific AWS operation for the line item in the billing report.'),
        ),
      ]),
      properties: v.pipe(v.any(), v.description('The properties.')),
    }),
  ),
  v.description('Information about a Savings Plan rate.'),
)

export type SavingsPlanRate = v.InferOutput<typeof SavingsPlanRateSchema>

export const SavingsPlanRateListSchema = v.array(SavingsPlanRateSchema)

export type SavingsPlanRateList = v.InferOutput<typeof SavingsPlanRateListSchema>

export const PaginationTokenSchema = v.pipe(
  v.string(),
  v.regex(/^[A-Za-z0-9\/=\+]+$/),
  v.maxCodePoints(1024),
)

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const DescribeSavingsPlanRatesResponseSchema = v.partial(
  v.object({
    savingsPlanId: v.intersect([
      SavingsPlanIdSchema,
      v.pipe(v.any(), v.description('The ID of the Savings Plan.')),
    ]),
    searchResults: v.intersect([
      SavingsPlanRateListSchema,
      v.pipe(v.any(), v.description('Information about the Savings Plans rates.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type DescribeSavingsPlanRatesResponse = v.InferOutput<
  typeof DescribeSavingsPlanRatesResponseSchema
>

export const SavingsPlanRateFilterNameSchema = v.picklist([
  'region',
  'instanceType',
  'productDescription',
  'tenancy',
  'productType',
  'serviceCode',
  'usageType',
  'operation',
])

export type SavingsPlanRateFilterName = v.InferOutput<typeof SavingsPlanRateFilterNameSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const ListOfStringsSchema = v.array(StringSchema)

export type ListOfStrings = v.InferOutput<typeof ListOfStringsSchema>

export const SavingsPlanRateFilterSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        SavingsPlanRateFilterNameSchema,
        v.pipe(v.any(), v.description('The filter name.')),
      ]),
      values: v.intersect([
        ListOfStringsSchema,
        v.pipe(v.any(), v.description('The filter values.')),
      ]),
    }),
  ),
  v.description('Information about a filter.'),
)

export type SavingsPlanRateFilter = v.InferOutput<typeof SavingsPlanRateFilterSchema>

export const SavingsPlanOfferingIdSchema = v.string()

export type SavingsPlanOfferingId = v.InferOutput<typeof SavingsPlanOfferingIdSchema>

export const SavingsPlanArnSchema = v.pipe(
  v.string(),
  v.regex(
    /arn:aws:[a-z]+:([a-z]{2}-[a-z]+-\d{1}|):(\d{12}):savingsplan\/([0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/,
  ),
)

export type SavingsPlanArn = v.InferOutput<typeof SavingsPlanArnSchema>

export const SavingsPlanStateSchema = v.picklist([
  'payment-pending',
  'payment-failed',
  'active',
  'retired',
  'queued',
  'queued-deleted',
])

export type SavingsPlanState = v.InferOutput<typeof SavingsPlanStateSchema>

export const RegionSchema = v.string()

export type Region = v.InferOutput<typeof RegionSchema>

export const EC2InstanceFamilySchema = v.string()

export type EC2InstanceFamily = v.InferOutput<typeof EC2InstanceFamilySchema>

export const SavingsPlanTypeSchema = v.picklist(['Compute', 'EC2Instance', 'SageMaker'])

export type SavingsPlanType = v.InferOutput<typeof SavingsPlanTypeSchema>

export const SavingsPlanPaymentOptionSchema = v.picklist([
  'All Upfront',
  'Partial Upfront',
  'No Upfront',
])

export type SavingsPlanPaymentOption = v.InferOutput<typeof SavingsPlanPaymentOptionSchema>

export const SavingsPlanProductTypeListSchema = v.array(SavingsPlanProductTypeSchema)

export type SavingsPlanProductTypeList = v.InferOutput<typeof SavingsPlanProductTypeListSchema>

export const TermDurationInSecondsSchema = v.pipe(v.number(), v.integer())

export type TermDurationInSeconds = v.InferOutput<typeof TermDurationInSecondsSchema>

export const TagMapSchema = v.record(v.string(), TagValueSchema)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const SavingsPlanSchema = v.pipe(
  v.partial(
    v.object({
      offeringId: v.intersect([
        SavingsPlanOfferingIdSchema,
        v.pipe(v.any(), v.description('The ID of the offering.')),
      ]),
      savingsPlanId: v.intersect([
        SavingsPlanIdSchema,
        v.pipe(v.any(), v.description('The ID of the Savings Plan.')),
      ]),
      savingsPlanArn: v.intersect([
        SavingsPlanArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the Savings Plan.')),
      ]),
      description: v.intersect([StringSchema, v.pipe(v.any(), v.description('The description.'))]),
      start: v.intersect([StringSchema, v.pipe(v.any(), v.description('The start time.'))]),
      end: v.intersect([StringSchema, v.pipe(v.any(), v.description('The end time.'))]),
      state: v.intersect([SavingsPlanStateSchema, v.pipe(v.any(), v.description('The state.'))]),
      region: v.intersect([RegionSchema, v.pipe(v.any(), v.description('The AWS Region.'))]),
      ec2InstanceFamily: v.intersect([
        EC2InstanceFamilySchema,
        v.pipe(v.any(), v.description('The EC2 instance family.')),
      ]),
      savingsPlanType: v.intersect([
        SavingsPlanTypeSchema,
        v.pipe(v.any(), v.description('The plan type.')),
      ]),
      paymentOption: v.intersect([
        SavingsPlanPaymentOptionSchema,
        v.pipe(v.any(), v.description('The payment option.')),
      ]),
      productTypes: v.intersect([
        SavingsPlanProductTypeListSchema,
        v.pipe(v.any(), v.description('The product types.')),
      ]),
      currency: v.intersect([CurrencyCodeSchema, v.pipe(v.any(), v.description('The currency.'))]),
      commitment: v.intersect([
        AmountSchema,
        v.pipe(v.any(), v.description('The hourly commitment, in USD.')),
      ]),
      upfrontPaymentAmount: v.intersect([
        AmountSchema,
        v.pipe(v.any(), v.description('The up-front payment amount.')),
      ]),
      recurringPaymentAmount: v.intersect([
        AmountSchema,
        v.pipe(v.any(), v.description('The recurring payment amount.')),
      ]),
      termDurationInSeconds: v.intersect([
        TermDurationInSecondsSchema,
        v.pipe(v.any(), v.description('The duration of the term, in seconds.')),
      ]),
      tags: v.intersect([TagMapSchema, v.pipe(v.any(), v.description('One or more tags.'))]),
    }),
  ),
  v.description('Information about a Savings Plan.'),
)

export type SavingsPlan = v.InferOutput<typeof SavingsPlanSchema>

export const SavingsPlanListSchema = v.array(SavingsPlanSchema)

export type SavingsPlanList = v.InferOutput<typeof SavingsPlanListSchema>

export const DescribeSavingsPlansResponseSchema = v.partial(
  v.object({
    savingsPlans: v.intersect([
      SavingsPlanListSchema,
      v.pipe(v.any(), v.description('Information about the Savings Plans.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type DescribeSavingsPlansResponse = v.InferOutput<typeof DescribeSavingsPlansResponseSchema>

export const SavingsPlansFilterNameSchema = v.picklist([
  'region',
  'ec2-instance-family',
  'commitment',
  'upfront',
  'term',
  'savings-plan-type',
  'payment-option',
  'start',
  'end',
])

export type SavingsPlansFilterName = v.InferOutput<typeof SavingsPlansFilterNameSchema>

export const SavingsPlanFilterSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        SavingsPlansFilterNameSchema,
        v.pipe(v.any(), v.description('The filter name.')),
      ]),
      values: v.intersect([
        ListOfStringsSchema,
        v.pipe(v.any(), v.description('The filter value.')),
      ]),
    }),
  ),
  v.description('Information about a filter.'),
)

export type SavingsPlanFilter = v.InferOutput<typeof SavingsPlanFilterSchema>

export const UUIDSchema = v.pipe(v.string(), v.regex(/[a-f0-9]+(-[a-f0-9]+)*/))

export type UUID = v.InferOutput<typeof UUIDSchema>

export const SavingsPlansDurationSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type SavingsPlansDuration = v.InferOutput<typeof SavingsPlansDurationSchema>

export const SavingsPlanDescriptionSchema = v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_\- ]+$/))

export type SavingsPlanDescription = v.InferOutput<typeof SavingsPlanDescriptionSchema>

export const ParentSavingsPlanOfferingSchema = v.pipe(
  v.partial(
    v.object({
      offeringId: v.intersect([
        UUIDSchema,
        v.pipe(v.any(), v.description('The ID of the offering.')),
      ]),
      paymentOption: v.intersect([
        SavingsPlanPaymentOptionSchema,
        v.pipe(v.any(), v.description('The payment option.')),
      ]),
      planType: v.intersect([
        SavingsPlanTypeSchema,
        v.pipe(v.any(), v.description('The plan type.')),
      ]),
      durationSeconds: v.intersect([
        SavingsPlansDurationSchema,
        v.pipe(v.any(), v.description('The duration, in seconds.')),
      ]),
      currency: v.intersect([CurrencyCodeSchema, v.pipe(v.any(), v.description('The currency.'))]),
      planDescription: v.intersect([
        SavingsPlanDescriptionSchema,
        v.pipe(v.any(), v.description('The description.')),
      ]),
    }),
  ),
  v.description('Information about a Savings Plan offering.'),
)

export type ParentSavingsPlanOffering = v.InferOutput<typeof ParentSavingsPlanOfferingSchema>

export const SavingsPlanRatePricePerUnitSchema = v.string()

export type SavingsPlanRatePricePerUnit = v.InferOutput<typeof SavingsPlanRatePricePerUnitSchema>

export const SavingsPlanOfferingRateSchema = v.pipe(
  v.partial(
    v.object({
      savingsPlanOffering: v.intersect([
        ParentSavingsPlanOfferingSchema,
        v.pipe(v.any(), v.description('The Savings Plan offering.')),
      ]),
      rate: v.intersect([
        SavingsPlanRatePricePerUnitSchema,
        v.pipe(v.any(), v.description('The Savings Plan rate.')),
      ]),
      unit: v.intersect([SavingsPlanRateUnitSchema, v.pipe(v.any(), v.description('The unit.'))]),
      productType: v.intersect([
        SavingsPlanProductTypeSchema,
        v.pipe(v.any(), v.description('The product type.')),
      ]),
      serviceCode: v.intersect([
        SavingsPlanRateServiceCodeSchema,
        v.pipe(v.any(), v.description('The service.')),
      ]),
      usageType: v.intersect([
        SavingsPlanRateUsageTypeSchema,
        v.pipe(v.any(), v.description('The usage details of the line item in the billing report.')),
      ]),
      operation: v.intersect([
        SavingsPlanRateOperationSchema,
        v.pipe(
          v.any(),
          v.description('The specific AWS operation for the line item in the billing report.'),
        ),
      ]),
      properties: v.pipe(v.any(), v.description('The properties.')),
    }),
  ),
  v.description('Information about a Savings Plan offering rate.'),
)

export type SavingsPlanOfferingRate = v.InferOutput<typeof SavingsPlanOfferingRateSchema>

export const SavingsPlanOfferingRatesListSchema = v.array(SavingsPlanOfferingRateSchema)

export type SavingsPlanOfferingRatesList = v.InferOutput<typeof SavingsPlanOfferingRatesListSchema>

export const DescribeSavingsPlansOfferingRatesResponseSchema = v.partial(
  v.object({
    searchResults: v.intersect([
      SavingsPlanOfferingRatesListSchema,
      v.pipe(v.any(), v.description('Information about the Savings Plans offering rates.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type DescribeSavingsPlansOfferingRatesResponse = v.InferOutput<
  typeof DescribeSavingsPlansOfferingRatesResponseSchema
>

export const SavingsPlanRateFilterAttributeSchema = v.picklist([
  'region',
  'instanceFamily',
  'instanceType',
  'productDescription',
  'tenancy',
  'productId',
])

export type SavingsPlanRateFilterAttribute = v.InferOutput<
  typeof SavingsPlanRateFilterAttributeSchema
>

export const JsonSafeFilterValueStringSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_ \/.\:\-\(\)]+$/),
)

export type JsonSafeFilterValueString = v.InferOutput<typeof JsonSafeFilterValueStringSchema>

export const FilterValuesListSchema = v.array(JsonSafeFilterValueStringSchema)

export type FilterValuesList = v.InferOutput<typeof FilterValuesListSchema>

export const SavingsPlanOfferingRateFilterElementSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        SavingsPlanRateFilterAttributeSchema,
        v.pipe(v.any(), v.description('The filter name.')),
      ]),
      values: v.intersect([
        FilterValuesListSchema,
        v.pipe(v.any(), v.description('The filter values.')),
      ]),
    }),
  ),
  v.description('Information about a filter.'),
)

export type SavingsPlanOfferingRateFilterElement = v.InferOutput<
  typeof SavingsPlanOfferingRateFilterElementSchema
>

export const SavingsPlanServiceCodeSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z]+$/),
  v.maxCodePoints(255),
)

export type SavingsPlanServiceCode = v.InferOutput<typeof SavingsPlanServiceCodeSchema>

export const SavingsPlanUsageTypeSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_ \/.:-]+$/),
  v.maxCodePoints(255),
)

export type SavingsPlanUsageType = v.InferOutput<typeof SavingsPlanUsageTypeSchema>

export const SavingsPlanOperationSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_ \/.:-]*$/),
  v.maxCodePoints(255),
)

export type SavingsPlanOperation = v.InferOutput<typeof SavingsPlanOperationSchema>

export const SavingsPlanOfferingSchema = v.pipe(
  v.partial(
    v.object({
      offeringId: v.intersect([
        UUIDSchema,
        v.pipe(v.any(), v.description('The ID of the offering.')),
      ]),
      productTypes: v.intersect([
        SavingsPlanProductTypeListSchema,
        v.pipe(v.any(), v.description('The product type.')),
      ]),
      planType: v.intersect([
        SavingsPlanTypeSchema,
        v.pipe(v.any(), v.description('The plan type.')),
      ]),
      description: v.intersect([
        SavingsPlanDescriptionSchema,
        v.pipe(v.any(), v.description('The description.')),
      ]),
      paymentOption: v.intersect([
        SavingsPlanPaymentOptionSchema,
        v.pipe(v.any(), v.description('The payment option.')),
      ]),
      durationSeconds: v.intersect([
        SavingsPlansDurationSchema,
        v.pipe(v.any(), v.description('The duration, in seconds.')),
      ]),
      currency: v.intersect([CurrencyCodeSchema, v.pipe(v.any(), v.description('The currency.'))]),
      serviceCode: v.intersect([
        SavingsPlanServiceCodeSchema,
        v.pipe(v.any(), v.description('The service.')),
      ]),
      usageType: v.intersect([
        SavingsPlanUsageTypeSchema,
        v.pipe(v.any(), v.description('The usage details of the line item in the billing report.')),
      ]),
      operation: v.intersect([
        SavingsPlanOperationSchema,
        v.pipe(
          v.any(),
          v.description('The specific AWS operation for the line item in the billing report.'),
        ),
      ]),
      properties: v.pipe(v.any(), v.description('The properties.')),
    }),
  ),
  v.description('Information about a Savings Plan offering.'),
)

export type SavingsPlanOffering = v.InferOutput<typeof SavingsPlanOfferingSchema>

export const SavingsPlanOfferingsListSchema = v.array(SavingsPlanOfferingSchema)

export type SavingsPlanOfferingsList = v.InferOutput<typeof SavingsPlanOfferingsListSchema>

export const DescribeSavingsPlansOfferingsResponseSchema = v.partial(
  v.object({
    searchResults: v.intersect([
      SavingsPlanOfferingsListSchema,
      v.pipe(v.any(), v.description('Information about the Savings Plans offerings.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
        ),
      ),
    ]),
  }),
)

export type DescribeSavingsPlansOfferingsResponse = v.InferOutput<
  typeof DescribeSavingsPlansOfferingsResponseSchema
>

export const SavingsPlanOfferingFilterAttributeSchema = v.picklist(['region', 'instanceFamily'])

export type SavingsPlanOfferingFilterAttribute = v.InferOutput<
  typeof SavingsPlanOfferingFilterAttributeSchema
>

export const SavingsPlanOfferingFilterElementSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        SavingsPlanOfferingFilterAttributeSchema,
        v.pipe(v.any(), v.description('The filter name.')),
      ]),
      values: v.intersect([
        FilterValuesListSchema,
        v.pipe(v.any(), v.description('The filter values.')),
      ]),
    }),
  ),
  v.description('Information about a filter.'),
)

export type SavingsPlanOfferingFilterElement = v.InferOutput<
  typeof SavingsPlanOfferingFilterElementSchema
>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    tags: v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('Information about the tags.')),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.string()

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const ClientTokenSchema = v.string()

export type ClientToken = v.InferOutput<typeof ClientTokenSchema>

export const DateTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type DateTime = v.InferOutput<typeof DateTimeSchema>

export const CreateSavingsPlanRequestSchema = v.object({
  savingsPlanOfferingId: v.intersect([
    SavingsPlanOfferingIdSchema,
    v.pipe(v.any(), v.description('The ID of the offering.')),
  ]),
  commitment: v.intersect([
    AmountSchema,
    v.pipe(
      v.any(),
      v.description(
        'The hourly commitment, in USD. This is a value between 0.001 and 1 million. You cannot specify more than five digits after the decimal point.',
      ),
    ),
  ]),
  upfrontPaymentAmount: v.optional(
    v.intersect([
      AmountSchema,
      v.pipe(
        v.any(),
        v.description(
          'The up-front payment amount. This is a whole number between 50 and 99 percent of the total value of the Savings Plan. This parameter is supported only if the payment option is <code>Partial Upfront</code>.',
        ),
      ),
    ]),
  ),
  purchaseTime: v.optional(
    v.intersect([
      DateTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The time at which to purchase the Savings Plan, in UTC format (YYYY-MM-DDTHH:MM:SSZ).',
        ),
      ),
    ]),
  ),
  clientToken: v.optional(
    v.intersect([
      ClientTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([TagMapSchema, v.pipe(v.any(), v.description('One or more tags.'))]),
  ),
})

export type CreateSavingsPlanRequest = v.InferOutput<typeof CreateSavingsPlanRequestSchema>

export const CurrencyListSchema = v.array(CurrencyCodeSchema)

export type CurrencyList = v.InferOutput<typeof CurrencyListSchema>

export const DeleteQueuedSavingsPlanRequestSchema = v.object({
  savingsPlanId: v.intersect([
    SavingsPlanIdSchema,
    v.pipe(v.any(), v.description('The ID of the Savings Plan.')),
  ]),
})

export type DeleteQueuedSavingsPlanRequest = v.InferOutput<
  typeof DeleteQueuedSavingsPlanRequestSchema
>

export const SavingsPlanRateFilterListSchema = v.array(SavingsPlanRateFilterSchema)

export type SavingsPlanRateFilterList = v.InferOutput<typeof SavingsPlanRateFilterListSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const DescribeSavingsPlanRatesRequestSchema = v.object({
  savingsPlanId: v.intersect([
    SavingsPlanIdSchema,
    v.pipe(v.any(), v.description('The ID of the Savings Plan.')),
  ]),
  filters: v.optional(
    v.intersect([SavingsPlanRateFilterListSchema, v.pipe(v.any(), v.description('The filters.'))]),
  ),
  nextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('The token for the next page of results.')),
    ]),
  ),
  maxResults: v.optional(
    v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
        ),
      ),
    ]),
  ),
})

export type DescribeSavingsPlanRatesRequest = v.InferOutput<
  typeof DescribeSavingsPlanRatesRequestSchema
>

export const UUIDsSchema = v.array(UUIDSchema)

export type UUIDs = v.InferOutput<typeof UUIDsSchema>

export const SavingsPlanPaymentOptionListSchema = v.array(SavingsPlanPaymentOptionSchema)

export type SavingsPlanPaymentOptionList = v.InferOutput<typeof SavingsPlanPaymentOptionListSchema>

export const SavingsPlanTypeListSchema = v.array(SavingsPlanTypeSchema)

export type SavingsPlanTypeList = v.InferOutput<typeof SavingsPlanTypeListSchema>

export const SavingsPlanRateServiceCodeListSchema = v.array(SavingsPlanRateServiceCodeSchema)

export type SavingsPlanRateServiceCodeList = v.InferOutput<
  typeof SavingsPlanRateServiceCodeListSchema
>

export const SavingsPlanRateUsageTypeListSchema = v.array(SavingsPlanRateUsageTypeSchema)

export type SavingsPlanRateUsageTypeList = v.InferOutput<typeof SavingsPlanRateUsageTypeListSchema>

export const SavingsPlanRateOperationListSchema = v.array(SavingsPlanRateOperationSchema)

export type SavingsPlanRateOperationList = v.InferOutput<typeof SavingsPlanRateOperationListSchema>

export const SavingsPlanOfferingRateFiltersListSchema = v.array(
  SavingsPlanOfferingRateFilterElementSchema,
)

export type SavingsPlanOfferingRateFiltersList = v.InferOutput<
  typeof SavingsPlanOfferingRateFiltersListSchema
>

export const PageSizeSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000))

export type PageSize = v.InferOutput<typeof PageSizeSchema>

export const DescribeSavingsPlansOfferingRatesRequestSchema = v.partial(
  v.object({
    savingsPlanOfferingIds: v.intersect([
      UUIDsSchema,
      v.pipe(v.any(), v.description('The IDs of the offerings.')),
    ]),
    savingsPlanPaymentOptions: v.intersect([
      SavingsPlanPaymentOptionListSchema,
      v.pipe(v.any(), v.description('The payment options.')),
    ]),
    savingsPlanTypes: v.intersect([
      SavingsPlanTypeListSchema,
      v.pipe(v.any(), v.description('The plan types.')),
    ]),
    products: v.intersect([
      SavingsPlanProductTypeListSchema,
      v.pipe(v.any(), v.description('The AWS products.')),
    ]),
    serviceCodes: v.intersect([
      SavingsPlanRateServiceCodeListSchema,
      v.pipe(v.any(), v.description('The services.')),
    ]),
    usageTypes: v.intersect([
      SavingsPlanRateUsageTypeListSchema,
      v.pipe(v.any(), v.description('The usage details of the line item in the billing report.')),
    ]),
    operations: v.intersect([
      SavingsPlanRateOperationListSchema,
      v.pipe(
        v.any(),
        v.description('The specific AWS operation for the line item in the billing report.'),
      ),
    ]),
    filters: v.intersect([
      SavingsPlanOfferingRateFiltersListSchema,
      v.pipe(v.any(), v.description('The filters.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('The token for the next page of results.')),
    ]),
    maxResults: v.intersect([
      PageSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
        ),
      ),
    ]),
  }),
)

export type DescribeSavingsPlansOfferingRatesRequest = v.InferOutput<
  typeof DescribeSavingsPlansOfferingRatesRequestSchema
>

export const DurationsListSchema = v.array(SavingsPlansDurationSchema)

export type DurationsList = v.InferOutput<typeof DurationsListSchema>

export const SavingsPlanDescriptionsListSchema = v.array(SavingsPlanDescriptionSchema)

export type SavingsPlanDescriptionsList = v.InferOutput<typeof SavingsPlanDescriptionsListSchema>

export const SavingsPlanServiceCodeListSchema = v.array(SavingsPlanServiceCodeSchema)

export type SavingsPlanServiceCodeList = v.InferOutput<typeof SavingsPlanServiceCodeListSchema>

export const SavingsPlanUsageTypeListSchema = v.array(SavingsPlanUsageTypeSchema)

export type SavingsPlanUsageTypeList = v.InferOutput<typeof SavingsPlanUsageTypeListSchema>

export const SavingsPlanOperationListSchema = v.array(SavingsPlanOperationSchema)

export type SavingsPlanOperationList = v.InferOutput<typeof SavingsPlanOperationListSchema>

export const SavingsPlanOfferingFiltersListSchema = v.array(SavingsPlanOfferingFilterElementSchema)

export type SavingsPlanOfferingFiltersList = v.InferOutput<
  typeof SavingsPlanOfferingFiltersListSchema
>

export const DescribeSavingsPlansOfferingsRequestSchema = v.partial(
  v.object({
    offeringIds: v.intersect([
      UUIDsSchema,
      v.pipe(v.any(), v.description('The IDs of the offerings.')),
    ]),
    paymentOptions: v.intersect([
      SavingsPlanPaymentOptionListSchema,
      v.pipe(v.any(), v.description('The payment options.')),
    ]),
    productType: v.intersect([
      SavingsPlanProductTypeSchema,
      v.pipe(v.any(), v.description('The product type.')),
    ]),
    planTypes: v.intersect([
      SavingsPlanTypeListSchema,
      v.pipe(v.any(), v.description('The plan type.')),
    ]),
    durations: v.intersect([
      DurationsListSchema,
      v.pipe(v.any(), v.description('The durations, in seconds.')),
    ]),
    currencies: v.intersect([
      CurrencyListSchema,
      v.pipe(v.any(), v.description('The currencies.')),
    ]),
    descriptions: v.intersect([
      SavingsPlanDescriptionsListSchema,
      v.pipe(v.any(), v.description('The descriptions.')),
    ]),
    serviceCodes: v.intersect([
      SavingsPlanServiceCodeListSchema,
      v.pipe(v.any(), v.description('The services.')),
    ]),
    usageTypes: v.intersect([
      SavingsPlanUsageTypeListSchema,
      v.pipe(v.any(), v.description('The usage details of the line item in the billing report.')),
    ]),
    operations: v.intersect([
      SavingsPlanOperationListSchema,
      v.pipe(
        v.any(),
        v.description('The specific AWS operation for the line item in the billing report.'),
      ),
    ]),
    filters: v.intersect([
      SavingsPlanOfferingFiltersListSchema,
      v.pipe(v.any(), v.description('The filters.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('The token for the next page of results.')),
    ]),
    maxResults: v.intersect([
      PageSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
        ),
      ),
    ]),
  }),
)

export type DescribeSavingsPlansOfferingsRequest = v.InferOutput<
  typeof DescribeSavingsPlansOfferingsRequestSchema
>

export const SavingsPlanArnListSchema = v.pipe(v.array(SavingsPlanArnSchema), v.maxLength(100))

export type SavingsPlanArnList = v.InferOutput<typeof SavingsPlanArnListSchema>

export const SavingsPlanIdListSchema = v.array(SavingsPlanIdSchema)

export type SavingsPlanIdList = v.InferOutput<typeof SavingsPlanIdListSchema>

export const SavingsPlanStateListSchema = v.array(SavingsPlanStateSchema)

export type SavingsPlanStateList = v.InferOutput<typeof SavingsPlanStateListSchema>

export const SavingsPlanFilterListSchema = v.array(SavingsPlanFilterSchema)

export type SavingsPlanFilterList = v.InferOutput<typeof SavingsPlanFilterListSchema>

export const DescribeSavingsPlansRequestSchema = v.partial(
  v.object({
    savingsPlanArns: v.intersect([
      SavingsPlanArnListSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Names (ARN) of the Savings Plans.')),
    ]),
    savingsPlanIds: v.intersect([
      SavingsPlanIdListSchema,
      v.pipe(v.any(), v.description('The IDs of the Savings Plans.')),
    ]),
    nextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(v.any(), v.description('The token for the next page of results.')),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
        ),
      ),
    ]),
    states: v.intersect([
      SavingsPlanStateListSchema,
      v.pipe(v.any(), v.description('The states.')),
    ]),
    filters: v.intersect([
      SavingsPlanFilterListSchema,
      v.pipe(v.any(), v.description('The filters.')),
    ]),
  }),
)

export type DescribeSavingsPlansRequest = v.InferOutput<typeof DescribeSavingsPlansRequestSchema>

export const ListTagsForResourceRequestSchema = v.object({
  resourceArn: v.intersect([
    SavingsPlanArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
  ]),
})

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const SavingsPlanOfferingPropertyKeySchema = v.picklist(['region', 'instanceFamily'])

export type SavingsPlanOfferingPropertyKey = v.InferOutput<
  typeof SavingsPlanOfferingPropertyKeySchema
>

export const SavingsPlanOfferingPropertySchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        SavingsPlanOfferingPropertyKeySchema,
        v.pipe(v.any(), v.description('The property name.')),
      ]),
      value: v.intersect([
        JsonSafeFilterValueStringSchema,
        v.pipe(v.any(), v.description('The property value.')),
      ]),
    }),
  ),
  v.description('Information about a property.'),
)

export type SavingsPlanOfferingProperty = v.InferOutput<typeof SavingsPlanOfferingPropertySchema>

export const SavingsPlanOfferingPropertyListSchema = v.array(SavingsPlanOfferingPropertySchema)

export type SavingsPlanOfferingPropertyList = v.InferOutput<
  typeof SavingsPlanOfferingPropertyListSchema
>

export const SavingsPlanOfferingRatePropertySchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        JsonSafeFilterValueStringSchema,
        v.pipe(v.any(), v.description('The property name.')),
      ]),
      value: v.intersect([
        JsonSafeFilterValueStringSchema,
        v.pipe(v.any(), v.description('The property value.')),
      ]),
    }),
  ),
  v.description('Information about a property.'),
)

export type SavingsPlanOfferingRateProperty = v.InferOutput<
  typeof SavingsPlanOfferingRatePropertySchema
>

export const SavingsPlanOfferingRatePropertyListSchema = v.array(
  SavingsPlanOfferingRatePropertySchema,
)

export type SavingsPlanOfferingRatePropertyList = v.InferOutput<
  typeof SavingsPlanOfferingRatePropertyListSchema
>

export const SavingsPlanRatePropertyKeySchema = v.picklist([
  'region',
  'instanceType',
  'instanceFamily',
  'productDescription',
  'tenancy',
])

export type SavingsPlanRatePropertyKey = v.InferOutput<typeof SavingsPlanRatePropertyKeySchema>

export const SavingsPlanRatePropertySchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        SavingsPlanRatePropertyKeySchema,
        v.pipe(v.any(), v.description('The property name.')),
      ]),
      value: v.intersect([
        JsonSafeFilterValueStringSchema,
        v.pipe(v.any(), v.description('The property value.')),
      ]),
    }),
  ),
  v.description('Information about a property.'),
)

export type SavingsPlanRateProperty = v.InferOutput<typeof SavingsPlanRatePropertySchema>

export const SavingsPlanRatePropertyListSchema = v.array(SavingsPlanRatePropertySchema)

export type SavingsPlanRatePropertyList = v.InferOutput<typeof SavingsPlanRatePropertyListSchema>

export const TagKeyListSchema = v.array(TagKeySchema)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  resourceArn: v.intersect([
    SavingsPlanArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
  ]),
  tags: v.intersect([
    TagMapSchema,
    v.pipe(
      v.any(),
      v.description(
        'One or more tags. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
      ),
    ),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.object({
  resourceArn: v.intersect([
    SavingsPlanArnSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
  ]),
  tagKeys: v.intersect([TagKeyListSchema, v.pipe(v.any(), v.description('The tag keys.'))]),
})

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postCreateSavingsPlanHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    savingsPlanOfferingId: v.pipe(v.string(), v.description('The ID of the offering.')),
    commitment: v.pipe(
      v.string(),
      v.description(
        'The hourly commitment, in USD. This is a value between 0.001 and 1 million. You cannot specify more than five digits after the decimal point.',
      ),
    ),
    upfrontPaymentAmount: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The up-front payment amount. This is a whole number between 50 and 99 percent of the total value of the Savings Plan. This parameter is supported only if the payment option is <code>Partial Upfront</code>.',
        ),
      ),
    ),
    purchaseTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The time at which to purchase the Savings Plan, in UTC format (YYYY-MM-DDTHH:MM:SSZ).',
        ),
      ),
    ),
    clientToken: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        ),
      ),
    ),
    tags: v.optional(
      v.pipe(v.record(v.string(), TagValueSchema), v.description('One or more tags.')),
    ),
  }),
  response: CreateSavingsPlanResponseSchema,
})

export const postDeleteQueuedSavingsPlanHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    savingsPlanId: v.pipe(v.string(), v.description('The ID of the Savings Plan.')),
  }),
  response: DeleteQueuedSavingsPlanResponseSchema,
})

export const postDescribeSavingsPlanRatesHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    savingsPlanId: v.pipe(v.string(), v.description('The ID of the Savings Plan.')),
    filters: v.optional(
      v.pipe(v.array(SavingsPlanRateFilterSchema), v.description('The filters.')),
    ),
    nextToken: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z0-9\/=\+]+$/), v.maxCodePoints(1024)),
        v.description('The token for the next page of results.'),
      ),
    ),
    maxResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
        v.description(
          'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
        ),
      ),
    ),
  }),
  response: DescribeSavingsPlanRatesResponseSchema,
})

export const postDescribeSavingsPlansHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      savingsPlanArns: v.pipe(
        v.pipe(v.array(SavingsPlanArnSchema), v.maxLength(100)),
        v.description('The Amazon Resource Names (ARN) of the Savings Plans.'),
      ),
      savingsPlanIds: v.pipe(
        v.array(SavingsPlanIdSchema),
        v.description('The IDs of the Savings Plans.'),
      ),
      nextToken: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z0-9\/=\+]+$/), v.maxCodePoints(1024)),
        v.description('The token for the next page of results.'),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
        v.description(
          'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
        ),
      ),
      states: v.pipe(v.array(SavingsPlanStateSchema), v.description('The states.')),
      filters: v.pipe(v.array(SavingsPlanFilterSchema), v.description('The filters.')),
    }),
  ),
  response: DescribeSavingsPlansResponseSchema,
})

export const postDescribeSavingsPlansOfferingRatesHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      savingsPlanOfferingIds: v.pipe(
        v.array(UUIDSchema),
        v.description('The IDs of the offerings.'),
      ),
      savingsPlanPaymentOptions: v.pipe(
        v.array(SavingsPlanPaymentOptionSchema),
        v.description('The payment options.'),
      ),
      savingsPlanTypes: v.pipe(v.array(SavingsPlanTypeSchema), v.description('The plan types.')),
      products: v.pipe(v.array(SavingsPlanProductTypeSchema), v.description('The AWS products.')),
      serviceCodes: v.pipe(
        v.array(SavingsPlanRateServiceCodeSchema),
        v.description('The services.'),
      ),
      usageTypes: v.pipe(
        v.array(SavingsPlanRateUsageTypeSchema),
        v.description('The usage details of the line item in the billing report.'),
      ),
      operations: v.pipe(
        v.array(SavingsPlanRateOperationSchema),
        v.description('The specific AWS operation for the line item in the billing report.'),
      ),
      filters: v.pipe(
        v.array(SavingsPlanOfferingRateFilterElementSchema),
        v.description('The filters.'),
      ),
      nextToken: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z0-9\/=\+]+$/), v.maxCodePoints(1024)),
        v.description('The token for the next page of results.'),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
        v.description(
          'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
        ),
      ),
    }),
  ),
  response: DescribeSavingsPlansOfferingRatesResponseSchema,
})

export const postDescribeSavingsPlansOfferingsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      offeringIds: v.pipe(v.array(UUIDSchema), v.description('The IDs of the offerings.')),
      paymentOptions: v.pipe(
        v.array(SavingsPlanPaymentOptionSchema),
        v.description('The payment options.'),
      ),
      productType: v.pipe(
        v.picklist(['EC2', 'Fargate', 'Lambda', 'SageMaker']),
        v.description('The product type.'),
      ),
      planTypes: v.pipe(v.array(SavingsPlanTypeSchema), v.description('The plan type.')),
      durations: v.pipe(
        v.array(SavingsPlansDurationSchema),
        v.description('The durations, in seconds.'),
      ),
      currencies: v.pipe(v.array(CurrencyCodeSchema), v.description('The currencies.')),
      descriptions: v.pipe(
        v.array(SavingsPlanDescriptionSchema),
        v.description('The descriptions.'),
      ),
      serviceCodes: v.pipe(v.array(SavingsPlanServiceCodeSchema), v.description('The services.')),
      usageTypes: v.pipe(
        v.array(SavingsPlanUsageTypeSchema),
        v.description('The usage details of the line item in the billing report.'),
      ),
      operations: v.pipe(
        v.array(SavingsPlanOperationSchema),
        v.description('The specific AWS operation for the line item in the billing report.'),
      ),
      filters: v.pipe(
        v.array(SavingsPlanOfferingFilterElementSchema),
        v.description('The filters.'),
      ),
      nextToken: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Za-z0-9\/=\+]+$/), v.maxCodePoints(1024)),
        v.description('The token for the next page of results.'),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
        v.description(
          'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
        ),
      ),
    }),
  ),
  response: DescribeSavingsPlansOfferingsResponseSchema,
})

export const postListTagsForResourceHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    resourceArn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /arn:aws:[a-z]+:([a-z]{2}-[a-z]+-\d{1}|):(\d{12}):savingsplan\/([0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/,
        ),
      ),
      v.description('The Amazon Resource Name (ARN) of the resource.'),
    ),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const postTagResourceHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    resourceArn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /arn:aws:[a-z]+:([a-z]{2}-[a-z]+-\d{1}|):(\d{12}):savingsplan\/([0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/,
        ),
      ),
      v.description('The Amazon Resource Name (ARN) of the resource.'),
    ),
    tags: v.pipe(
      v.record(v.string(), TagValueSchema),
      v.description(
        'One or more tags. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
      ),
    ),
  }),
  response: TagResourceResponseSchema,
})

export const postUntagResourceHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    resourceArn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /arn:aws:[a-z]+:([a-z]{2}-[a-z]+-\d{1}|):(\d{12}):savingsplan\/([0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/,
        ),
      ),
      v.description('The Amazon Resource Name (ARN) of the resource.'),
    ),
    tagKeys: v.pipe(v.array(TagKeySchema), v.description('The tag keys.')),
  }),
  response: UntagResourceResponseSchema,
})
