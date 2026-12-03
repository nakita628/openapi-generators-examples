import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const SavingsPlanIdSchema = z.string()

export type SavingsPlanId = z.infer<typeof SavingsPlanIdSchema>

export const CreateSavingsPlanResponseSchema = z.object({
  savingsPlanId: z
    .intersection(SavingsPlanIdSchema, z.any().meta({ description: 'The ID of the Savings Plan.' }))
    .exactOptional(),
})

export type CreateSavingsPlanResponse = z.infer<typeof CreateSavingsPlanResponseSchema>

export const TagValueSchema = z.string()

export type TagValue = z.infer<typeof TagValueSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ValidationExceptionSchema = z.any()

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = z.any()

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = z.any()

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const DeleteQueuedSavingsPlanResponseSchema = z.object({})

export type DeleteQueuedSavingsPlanResponse = z.infer<typeof DeleteQueuedSavingsPlanResponseSchema>

export const AmountSchema = z.string()

export type Amount = z.infer<typeof AmountSchema>

export const CurrencyCodeSchema = z.enum(['CNY', 'USD'])

export type CurrencyCode = z.infer<typeof CurrencyCodeSchema>

export const SavingsPlanRateUnitSchema = z.enum(['Hrs', 'Lambda-GB-Second', 'Request'])

export type SavingsPlanRateUnit = z.infer<typeof SavingsPlanRateUnitSchema>

export const SavingsPlanProductTypeSchema = z.enum(['EC2', 'Fargate', 'Lambda', 'SageMaker'])

export type SavingsPlanProductType = z.infer<typeof SavingsPlanProductTypeSchema>

export const SavingsPlanRateServiceCodeSchema = z.enum([
  'AmazonEC2',
  'AmazonECS',
  'AmazonEKS',
  'AWSLambda',
  'AmazonSageMaker',
])

export type SavingsPlanRateServiceCode = z.infer<typeof SavingsPlanRateServiceCodeSchema>

export const SavingsPlanRateUsageTypeSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_ \/.:-]+$/)
  .max(255)

export type SavingsPlanRateUsageType = z.infer<typeof SavingsPlanRateUsageTypeSchema>

export const SavingsPlanRateOperationSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_ \/.:-]*$/)
  .max(255)

export type SavingsPlanRateOperation = z.infer<typeof SavingsPlanRateOperationSchema>

export const SavingsPlanRateSchema = z
  .object({
    rate: z.intersection(AmountSchema, z.any().meta({ description: 'The rate.' })).exactOptional(),
    currency: z
      .intersection(CurrencyCodeSchema, z.any().meta({ description: 'The currency.' }))
      .exactOptional(),
    unit: z
      .intersection(SavingsPlanRateUnitSchema, z.any().meta({ description: 'The unit.' }))
      .exactOptional(),
    productType: z
      .intersection(
        SavingsPlanProductTypeSchema,
        z.any().meta({ description: 'The product type.' }),
      )
      .exactOptional(),
    serviceCode: z
      .intersection(SavingsPlanRateServiceCodeSchema, z.any().meta({ description: 'The service.' }))
      .exactOptional(),
    usageType: z
      .intersection(
        SavingsPlanRateUsageTypeSchema,
        z.any().meta({ description: 'The usage details of the line item in the billing report.' }),
      )
      .exactOptional(),
    operation: z
      .intersection(
        SavingsPlanRateOperationSchema,
        z
          .any()
          .meta({
            description: 'The specific AWS operation for the line item in the billing report.',
          }),
      )
      .exactOptional(),
    properties: z.any().meta({ description: 'The properties.' }).exactOptional(),
  })
  .meta({ description: 'Information about a Savings Plan rate.' })

export type SavingsPlanRate = z.infer<typeof SavingsPlanRateSchema>

export const SavingsPlanRateListSchema = z.array(SavingsPlanRateSchema)

export type SavingsPlanRateList = z.infer<typeof SavingsPlanRateListSchema>

export const PaginationTokenSchema = z
  .string()
  .regex(/^[A-Za-z0-9\/=\+]+$/)
  .max(1024)

export type PaginationToken = z.infer<typeof PaginationTokenSchema>

export const DescribeSavingsPlanRatesResponseSchema = z.object({
  savingsPlanId: z
    .intersection(SavingsPlanIdSchema, z.any().meta({ description: 'The ID of the Savings Plan.' }))
    .exactOptional(),
  searchResults: z
    .intersection(
      SavingsPlanRateListSchema,
      z.any().meta({ description: 'Information about the Savings Plans rates.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
        }),
    )
    .exactOptional(),
})

export type DescribeSavingsPlanRatesResponse = z.infer<
  typeof DescribeSavingsPlanRatesResponseSchema
>

export const SavingsPlanRateFilterNameSchema = z.enum([
  'region',
  'instanceType',
  'productDescription',
  'tenancy',
  'productType',
  'serviceCode',
  'usageType',
  'operation',
])

export type SavingsPlanRateFilterName = z.infer<typeof SavingsPlanRateFilterNameSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const ListOfStringsSchema = z.array(StringSchema)

export type ListOfStrings = z.infer<typeof ListOfStringsSchema>

export const SavingsPlanRateFilterSchema = z
  .object({
    name: z
      .intersection(
        SavingsPlanRateFilterNameSchema,
        z.any().meta({ description: 'The filter name.' }),
      )
      .exactOptional(),
    values: z
      .intersection(ListOfStringsSchema, z.any().meta({ description: 'The filter values.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about a filter.' })

export type SavingsPlanRateFilter = z.infer<typeof SavingsPlanRateFilterSchema>

export const SavingsPlanOfferingIdSchema = z.string()

export type SavingsPlanOfferingId = z.infer<typeof SavingsPlanOfferingIdSchema>

export const SavingsPlanArnSchema = z
  .string()
  .regex(
    /arn:aws:[a-z]+:([a-z]{2}-[a-z]+-\d{1}|):(\d{12}):savingsplan\/([0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/,
  )

export type SavingsPlanArn = z.infer<typeof SavingsPlanArnSchema>

export const SavingsPlanStateSchema = z.enum([
  'payment-pending',
  'payment-failed',
  'active',
  'retired',
  'queued',
  'queued-deleted',
])

export type SavingsPlanState = z.infer<typeof SavingsPlanStateSchema>

export const RegionSchema = z.string()

export type Region = z.infer<typeof RegionSchema>

export const EC2InstanceFamilySchema = z.string()

export type EC2InstanceFamily = z.infer<typeof EC2InstanceFamilySchema>

export const SavingsPlanTypeSchema = z.enum(['Compute', 'EC2Instance', 'SageMaker'])

export type SavingsPlanType = z.infer<typeof SavingsPlanTypeSchema>

export const SavingsPlanPaymentOptionSchema = z.enum([
  'All Upfront',
  'Partial Upfront',
  'No Upfront',
])

export type SavingsPlanPaymentOption = z.infer<typeof SavingsPlanPaymentOptionSchema>

export const SavingsPlanProductTypeListSchema = z.array(SavingsPlanProductTypeSchema)

export type SavingsPlanProductTypeList = z.infer<typeof SavingsPlanProductTypeListSchema>

export const TermDurationInSecondsSchema = z.int()

export type TermDurationInSeconds = z.infer<typeof TermDurationInSecondsSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema)

export type TagMap = z.infer<typeof TagMapSchema>

export const SavingsPlanSchema = z
  .object({
    offeringId: z
      .intersection(
        SavingsPlanOfferingIdSchema,
        z.any().meta({ description: 'The ID of the offering.' }),
      )
      .exactOptional(),
    savingsPlanId: z
      .intersection(
        SavingsPlanIdSchema,
        z.any().meta({ description: 'The ID of the Savings Plan.' }),
      )
      .exactOptional(),
    savingsPlanArn: z
      .intersection(
        SavingsPlanArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the Savings Plan.' }),
      )
      .exactOptional(),
    description: z
      .intersection(StringSchema, z.any().meta({ description: 'The description.' }))
      .exactOptional(),
    start: z
      .intersection(StringSchema, z.any().meta({ description: 'The start time.' }))
      .exactOptional(),
    end: z
      .intersection(StringSchema, z.any().meta({ description: 'The end time.' }))
      .exactOptional(),
    state: z
      .intersection(SavingsPlanStateSchema, z.any().meta({ description: 'The state.' }))
      .exactOptional(),
    region: z
      .intersection(RegionSchema, z.any().meta({ description: 'The AWS Region.' }))
      .exactOptional(),
    ec2InstanceFamily: z
      .intersection(
        EC2InstanceFamilySchema,
        z.any().meta({ description: 'The EC2 instance family.' }),
      )
      .exactOptional(),
    savingsPlanType: z
      .intersection(SavingsPlanTypeSchema, z.any().meta({ description: 'The plan type.' }))
      .exactOptional(),
    paymentOption: z
      .intersection(
        SavingsPlanPaymentOptionSchema,
        z.any().meta({ description: 'The payment option.' }),
      )
      .exactOptional(),
    productTypes: z
      .intersection(
        SavingsPlanProductTypeListSchema,
        z.any().meta({ description: 'The product types.' }),
      )
      .exactOptional(),
    currency: z
      .intersection(CurrencyCodeSchema, z.any().meta({ description: 'The currency.' }))
      .exactOptional(),
    commitment: z
      .intersection(AmountSchema, z.any().meta({ description: 'The hourly commitment, in USD.' }))
      .exactOptional(),
    upfrontPaymentAmount: z
      .intersection(AmountSchema, z.any().meta({ description: 'The up-front payment amount.' }))
      .exactOptional(),
    recurringPaymentAmount: z
      .intersection(AmountSchema, z.any().meta({ description: 'The recurring payment amount.' }))
      .exactOptional(),
    termDurationInSeconds: z
      .intersection(
        TermDurationInSecondsSchema,
        z.any().meta({ description: 'The duration of the term, in seconds.' }),
      )
      .exactOptional(),
    tags: z
      .intersection(TagMapSchema, z.any().meta({ description: 'One or more tags.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about a Savings Plan.' })

export type SavingsPlan = z.infer<typeof SavingsPlanSchema>

export const SavingsPlanListSchema = z.array(SavingsPlanSchema)

export type SavingsPlanList = z.infer<typeof SavingsPlanListSchema>

export const DescribeSavingsPlansResponseSchema = z.object({
  savingsPlans: z
    .intersection(
      SavingsPlanListSchema,
      z.any().meta({ description: 'Information about the Savings Plans.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
        }),
    )
    .exactOptional(),
})

export type DescribeSavingsPlansResponse = z.infer<typeof DescribeSavingsPlansResponseSchema>

export const SavingsPlansFilterNameSchema = z.enum([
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

export type SavingsPlansFilterName = z.infer<typeof SavingsPlansFilterNameSchema>

export const SavingsPlanFilterSchema = z
  .object({
    name: z
      .intersection(SavingsPlansFilterNameSchema, z.any().meta({ description: 'The filter name.' }))
      .exactOptional(),
    values: z
      .intersection(ListOfStringsSchema, z.any().meta({ description: 'The filter value.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about a filter.' })

export type SavingsPlanFilter = z.infer<typeof SavingsPlanFilterSchema>

export const UUIDSchema = z.string().regex(/[a-f0-9]+(-[a-f0-9]+)*/)

export type UUID = z.infer<typeof UUIDSchema>

export const SavingsPlansDurationSchema = z.int().min(0)

export type SavingsPlansDuration = z.infer<typeof SavingsPlansDurationSchema>

export const SavingsPlanDescriptionSchema = z.string().regex(/^[a-zA-Z0-9_\- ]+$/)

export type SavingsPlanDescription = z.infer<typeof SavingsPlanDescriptionSchema>

export const ParentSavingsPlanOfferingSchema = z
  .object({
    offeringId: z
      .intersection(UUIDSchema, z.any().meta({ description: 'The ID of the offering.' }))
      .exactOptional(),
    paymentOption: z
      .intersection(
        SavingsPlanPaymentOptionSchema,
        z.any().meta({ description: 'The payment option.' }),
      )
      .exactOptional(),
    planType: z
      .intersection(SavingsPlanTypeSchema, z.any().meta({ description: 'The plan type.' }))
      .exactOptional(),
    durationSeconds: z
      .intersection(
        SavingsPlansDurationSchema,
        z.any().meta({ description: 'The duration, in seconds.' }),
      )
      .exactOptional(),
    currency: z
      .intersection(CurrencyCodeSchema, z.any().meta({ description: 'The currency.' }))
      .exactOptional(),
    planDescription: z
      .intersection(SavingsPlanDescriptionSchema, z.any().meta({ description: 'The description.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about a Savings Plan offering.' })

export type ParentSavingsPlanOffering = z.infer<typeof ParentSavingsPlanOfferingSchema>

export const SavingsPlanRatePricePerUnitSchema = z.string()

export type SavingsPlanRatePricePerUnit = z.infer<typeof SavingsPlanRatePricePerUnitSchema>

export const SavingsPlanOfferingRateSchema = z
  .object({
    savingsPlanOffering: z
      .intersection(
        ParentSavingsPlanOfferingSchema,
        z.any().meta({ description: 'The Savings Plan offering.' }),
      )
      .exactOptional(),
    rate: z
      .intersection(
        SavingsPlanRatePricePerUnitSchema,
        z.any().meta({ description: 'The Savings Plan rate.' }),
      )
      .exactOptional(),
    unit: z
      .intersection(SavingsPlanRateUnitSchema, z.any().meta({ description: 'The unit.' }))
      .exactOptional(),
    productType: z
      .intersection(
        SavingsPlanProductTypeSchema,
        z.any().meta({ description: 'The product type.' }),
      )
      .exactOptional(),
    serviceCode: z
      .intersection(SavingsPlanRateServiceCodeSchema, z.any().meta({ description: 'The service.' }))
      .exactOptional(),
    usageType: z
      .intersection(
        SavingsPlanRateUsageTypeSchema,
        z.any().meta({ description: 'The usage details of the line item in the billing report.' }),
      )
      .exactOptional(),
    operation: z
      .intersection(
        SavingsPlanRateOperationSchema,
        z
          .any()
          .meta({
            description: 'The specific AWS operation for the line item in the billing report.',
          }),
      )
      .exactOptional(),
    properties: z.any().meta({ description: 'The properties.' }).exactOptional(),
  })
  .meta({ description: 'Information about a Savings Plan offering rate.' })

export type SavingsPlanOfferingRate = z.infer<typeof SavingsPlanOfferingRateSchema>

export const SavingsPlanOfferingRatesListSchema = z.array(SavingsPlanOfferingRateSchema)

export type SavingsPlanOfferingRatesList = z.infer<typeof SavingsPlanOfferingRatesListSchema>

export const DescribeSavingsPlansOfferingRatesResponseSchema = z.object({
  searchResults: z
    .intersection(
      SavingsPlanOfferingRatesListSchema,
      z.any().meta({ description: 'Information about the Savings Plans offering rates.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
        }),
    )
    .exactOptional(),
})

export type DescribeSavingsPlansOfferingRatesResponse = z.infer<
  typeof DescribeSavingsPlansOfferingRatesResponseSchema
>

export const SavingsPlanRateFilterAttributeSchema = z.enum([
  'region',
  'instanceFamily',
  'instanceType',
  'productDescription',
  'tenancy',
  'productId',
])

export type SavingsPlanRateFilterAttribute = z.infer<typeof SavingsPlanRateFilterAttributeSchema>

export const JsonSafeFilterValueStringSchema = z.string().regex(/^[a-zA-Z0-9_ \/.\:\-\(\)]+$/)

export type JsonSafeFilterValueString = z.infer<typeof JsonSafeFilterValueStringSchema>

export const FilterValuesListSchema = z.array(JsonSafeFilterValueStringSchema)

export type FilterValuesList = z.infer<typeof FilterValuesListSchema>

export const SavingsPlanOfferingRateFilterElementSchema = z
  .object({
    name: z
      .intersection(
        SavingsPlanRateFilterAttributeSchema,
        z.any().meta({ description: 'The filter name.' }),
      )
      .exactOptional(),
    values: z
      .intersection(FilterValuesListSchema, z.any().meta({ description: 'The filter values.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about a filter.' })

export type SavingsPlanOfferingRateFilterElement = z.infer<
  typeof SavingsPlanOfferingRateFilterElementSchema
>

export const SavingsPlanServiceCodeSchema = z
  .string()
  .regex(/^[a-zA-Z]+$/)
  .max(255)

export type SavingsPlanServiceCode = z.infer<typeof SavingsPlanServiceCodeSchema>

export const SavingsPlanUsageTypeSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_ \/.:-]+$/)
  .max(255)

export type SavingsPlanUsageType = z.infer<typeof SavingsPlanUsageTypeSchema>

export const SavingsPlanOperationSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_ \/.:-]*$/)
  .max(255)

export type SavingsPlanOperation = z.infer<typeof SavingsPlanOperationSchema>

export const SavingsPlanOfferingSchema = z
  .object({
    offeringId: z
      .intersection(UUIDSchema, z.any().meta({ description: 'The ID of the offering.' }))
      .exactOptional(),
    productTypes: z
      .intersection(
        SavingsPlanProductTypeListSchema,
        z.any().meta({ description: 'The product type.' }),
      )
      .exactOptional(),
    planType: z
      .intersection(SavingsPlanTypeSchema, z.any().meta({ description: 'The plan type.' }))
      .exactOptional(),
    description: z
      .intersection(SavingsPlanDescriptionSchema, z.any().meta({ description: 'The description.' }))
      .exactOptional(),
    paymentOption: z
      .intersection(
        SavingsPlanPaymentOptionSchema,
        z.any().meta({ description: 'The payment option.' }),
      )
      .exactOptional(),
    durationSeconds: z
      .intersection(
        SavingsPlansDurationSchema,
        z.any().meta({ description: 'The duration, in seconds.' }),
      )
      .exactOptional(),
    currency: z
      .intersection(CurrencyCodeSchema, z.any().meta({ description: 'The currency.' }))
      .exactOptional(),
    serviceCode: z
      .intersection(SavingsPlanServiceCodeSchema, z.any().meta({ description: 'The service.' }))
      .exactOptional(),
    usageType: z
      .intersection(
        SavingsPlanUsageTypeSchema,
        z.any().meta({ description: 'The usage details of the line item in the billing report.' }),
      )
      .exactOptional(),
    operation: z
      .intersection(
        SavingsPlanOperationSchema,
        z
          .any()
          .meta({
            description: 'The specific AWS operation for the line item in the billing report.',
          }),
      )
      .exactOptional(),
    properties: z.any().meta({ description: 'The properties.' }).exactOptional(),
  })
  .meta({ description: 'Information about a Savings Plan offering.' })

export type SavingsPlanOffering = z.infer<typeof SavingsPlanOfferingSchema>

export const SavingsPlanOfferingsListSchema = z.array(SavingsPlanOfferingSchema)

export type SavingsPlanOfferingsList = z.infer<typeof SavingsPlanOfferingsListSchema>

export const DescribeSavingsPlansOfferingsResponseSchema = z.object({
  searchResults: z
    .intersection(
      SavingsPlanOfferingsListSchema,
      z.any().meta({ description: 'Information about the Savings Plans offerings.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
        }),
    )
    .exactOptional(),
})

export type DescribeSavingsPlansOfferingsResponse = z.infer<
  typeof DescribeSavingsPlansOfferingsResponseSchema
>

export const SavingsPlanOfferingFilterAttributeSchema = z.enum(['region', 'instanceFamily'])

export type SavingsPlanOfferingFilterAttribute = z.infer<
  typeof SavingsPlanOfferingFilterAttributeSchema
>

export const SavingsPlanOfferingFilterElementSchema = z
  .object({
    name: z
      .intersection(
        SavingsPlanOfferingFilterAttributeSchema,
        z.any().meta({ description: 'The filter name.' }),
      )
      .exactOptional(),
    values: z
      .intersection(FilterValuesListSchema, z.any().meta({ description: 'The filter values.' }))
      .exactOptional(),
  })
  .meta({ description: 'Information about a filter.' })

export type SavingsPlanOfferingFilterElement = z.infer<
  typeof SavingsPlanOfferingFilterElementSchema
>

export const ListTagsForResourceResponseSchema = z.object({
  tags: z
    .intersection(TagMapSchema, z.any().meta({ description: 'Information about the tags.' }))
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z.string()

export type TagKey = z.infer<typeof TagKeySchema>

export const ClientTokenSchema = z.string()

export type ClientToken = z.infer<typeof ClientTokenSchema>

export const DateTimeSchema = z.iso.datetime({ offset: true })

export type DateTime = z.infer<typeof DateTimeSchema>

export const CreateSavingsPlanRequestSchema = z.object({
  savingsPlanOfferingId: z.intersection(
    SavingsPlanOfferingIdSchema,
    z.any().meta({ description: 'The ID of the offering.' }),
  ),
  commitment: z.intersection(
    AmountSchema,
    z
      .any()
      .meta({
        description:
          'The hourly commitment, in USD. This is a value between 0.001 and 1 million. You cannot specify more than five digits after the decimal point.',
      }),
  ),
  upfrontPaymentAmount: z
    .intersection(
      AmountSchema,
      z
        .any()
        .meta({
          description:
            'The up-front payment amount. This is a whole number between 50 and 99 percent of the total value of the Savings Plan. This parameter is supported only if the payment option is <code>Partial Upfront</code>.',
        }),
    )
    .exactOptional(),
  purchaseTime: z
    .intersection(
      DateTimeSchema,
      z
        .any()
        .meta({
          description:
            'The time at which to purchase the Savings Plan, in UTC format (YYYY-MM-DDTHH:MM:SSZ).',
        }),
    )
    .exactOptional(),
  clientToken: z
    .intersection(
      ClientTokenSchema,
      z
        .any()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(TagMapSchema, z.any().meta({ description: 'One or more tags.' }))
    .exactOptional(),
})

export type CreateSavingsPlanRequest = z.infer<typeof CreateSavingsPlanRequestSchema>

export const CurrencyListSchema = z.array(CurrencyCodeSchema)

export type CurrencyList = z.infer<typeof CurrencyListSchema>

export const DeleteQueuedSavingsPlanRequestSchema = z.object({
  savingsPlanId: z.intersection(
    SavingsPlanIdSchema,
    z.any().meta({ description: 'The ID of the Savings Plan.' }),
  ),
})

export type DeleteQueuedSavingsPlanRequest = z.infer<typeof DeleteQueuedSavingsPlanRequestSchema>

export const SavingsPlanRateFilterListSchema = z.array(SavingsPlanRateFilterSchema)

export type SavingsPlanRateFilterList = z.infer<typeof SavingsPlanRateFilterListSchema>

export const MaxResultsSchema = z.int().min(1).max(1000)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const DescribeSavingsPlanRatesRequestSchema = z.object({
  savingsPlanId: z.intersection(
    SavingsPlanIdSchema,
    z.any().meta({ description: 'The ID of the Savings Plan.' }),
  ),
  filters: z
    .intersection(SavingsPlanRateFilterListSchema, z.any().meta({ description: 'The filters.' }))
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'The token for the next page of results.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
        }),
    )
    .exactOptional(),
})

export type DescribeSavingsPlanRatesRequest = z.infer<typeof DescribeSavingsPlanRatesRequestSchema>

export const UUIDsSchema = z.array(UUIDSchema)

export type UUIDs = z.infer<typeof UUIDsSchema>

export const SavingsPlanPaymentOptionListSchema = z.array(SavingsPlanPaymentOptionSchema)

export type SavingsPlanPaymentOptionList = z.infer<typeof SavingsPlanPaymentOptionListSchema>

export const SavingsPlanTypeListSchema = z.array(SavingsPlanTypeSchema)

export type SavingsPlanTypeList = z.infer<typeof SavingsPlanTypeListSchema>

export const SavingsPlanRateServiceCodeListSchema = z.array(SavingsPlanRateServiceCodeSchema)

export type SavingsPlanRateServiceCodeList = z.infer<typeof SavingsPlanRateServiceCodeListSchema>

export const SavingsPlanRateUsageTypeListSchema = z.array(SavingsPlanRateUsageTypeSchema)

export type SavingsPlanRateUsageTypeList = z.infer<typeof SavingsPlanRateUsageTypeListSchema>

export const SavingsPlanRateOperationListSchema = z.array(SavingsPlanRateOperationSchema)

export type SavingsPlanRateOperationList = z.infer<typeof SavingsPlanRateOperationListSchema>

export const SavingsPlanOfferingRateFiltersListSchema = z.array(
  SavingsPlanOfferingRateFilterElementSchema,
)

export type SavingsPlanOfferingRateFiltersList = z.infer<
  typeof SavingsPlanOfferingRateFiltersListSchema
>

export const PageSizeSchema = z.int().min(0).max(1000)

export type PageSize = z.infer<typeof PageSizeSchema>

export const DescribeSavingsPlansOfferingRatesRequestSchema = z.object({
  savingsPlanOfferingIds: z
    .intersection(UUIDsSchema, z.any().meta({ description: 'The IDs of the offerings.' }))
    .exactOptional(),
  savingsPlanPaymentOptions: z
    .intersection(
      SavingsPlanPaymentOptionListSchema,
      z.any().meta({ description: 'The payment options.' }),
    )
    .exactOptional(),
  savingsPlanTypes: z
    .intersection(SavingsPlanTypeListSchema, z.any().meta({ description: 'The plan types.' }))
    .exactOptional(),
  products: z
    .intersection(
      SavingsPlanProductTypeListSchema,
      z.any().meta({ description: 'The AWS products.' }),
    )
    .exactOptional(),
  serviceCodes: z
    .intersection(
      SavingsPlanRateServiceCodeListSchema,
      z.any().meta({ description: 'The services.' }),
    )
    .exactOptional(),
  usageTypes: z
    .intersection(
      SavingsPlanRateUsageTypeListSchema,
      z.any().meta({ description: 'The usage details of the line item in the billing report.' }),
    )
    .exactOptional(),
  operations: z
    .intersection(
      SavingsPlanRateOperationListSchema,
      z
        .any()
        .meta({
          description: 'The specific AWS operation for the line item in the billing report.',
        }),
    )
    .exactOptional(),
  filters: z
    .intersection(
      SavingsPlanOfferingRateFiltersListSchema,
      z.any().meta({ description: 'The filters.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'The token for the next page of results.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      PageSizeSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
        }),
    )
    .exactOptional(),
})

export type DescribeSavingsPlansOfferingRatesRequest = z.infer<
  typeof DescribeSavingsPlansOfferingRatesRequestSchema
>

export const DurationsListSchema = z.array(SavingsPlansDurationSchema)

export type DurationsList = z.infer<typeof DurationsListSchema>

export const SavingsPlanDescriptionsListSchema = z.array(SavingsPlanDescriptionSchema)

export type SavingsPlanDescriptionsList = z.infer<typeof SavingsPlanDescriptionsListSchema>

export const SavingsPlanServiceCodeListSchema = z.array(SavingsPlanServiceCodeSchema)

export type SavingsPlanServiceCodeList = z.infer<typeof SavingsPlanServiceCodeListSchema>

export const SavingsPlanUsageTypeListSchema = z.array(SavingsPlanUsageTypeSchema)

export type SavingsPlanUsageTypeList = z.infer<typeof SavingsPlanUsageTypeListSchema>

export const SavingsPlanOperationListSchema = z.array(SavingsPlanOperationSchema)

export type SavingsPlanOperationList = z.infer<typeof SavingsPlanOperationListSchema>

export const SavingsPlanOfferingFiltersListSchema = z.array(SavingsPlanOfferingFilterElementSchema)

export type SavingsPlanOfferingFiltersList = z.infer<typeof SavingsPlanOfferingFiltersListSchema>

export const DescribeSavingsPlansOfferingsRequestSchema = z.object({
  offeringIds: z
    .intersection(UUIDsSchema, z.any().meta({ description: 'The IDs of the offerings.' }))
    .exactOptional(),
  paymentOptions: z
    .intersection(
      SavingsPlanPaymentOptionListSchema,
      z.any().meta({ description: 'The payment options.' }),
    )
    .exactOptional(),
  productType: z
    .intersection(SavingsPlanProductTypeSchema, z.any().meta({ description: 'The product type.' }))
    .exactOptional(),
  planTypes: z
    .intersection(SavingsPlanTypeListSchema, z.any().meta({ description: 'The plan type.' }))
    .exactOptional(),
  durations: z
    .intersection(DurationsListSchema, z.any().meta({ description: 'The durations, in seconds.' }))
    .exactOptional(),
  currencies: z
    .intersection(CurrencyListSchema, z.any().meta({ description: 'The currencies.' }))
    .exactOptional(),
  descriptions: z
    .intersection(
      SavingsPlanDescriptionsListSchema,
      z.any().meta({ description: 'The descriptions.' }),
    )
    .exactOptional(),
  serviceCodes: z
    .intersection(SavingsPlanServiceCodeListSchema, z.any().meta({ description: 'The services.' }))
    .exactOptional(),
  usageTypes: z
    .intersection(
      SavingsPlanUsageTypeListSchema,
      z.any().meta({ description: 'The usage details of the line item in the billing report.' }),
    )
    .exactOptional(),
  operations: z
    .intersection(
      SavingsPlanOperationListSchema,
      z
        .any()
        .meta({
          description: 'The specific AWS operation for the line item in the billing report.',
        }),
    )
    .exactOptional(),
  filters: z
    .intersection(
      SavingsPlanOfferingFiltersListSchema,
      z.any().meta({ description: 'The filters.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'The token for the next page of results.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      PageSizeSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
        }),
    )
    .exactOptional(),
})

export type DescribeSavingsPlansOfferingsRequest = z.infer<
  typeof DescribeSavingsPlansOfferingsRequestSchema
>

export const SavingsPlanArnListSchema = z.array(SavingsPlanArnSchema).max(100)

export type SavingsPlanArnList = z.infer<typeof SavingsPlanArnListSchema>

export const SavingsPlanIdListSchema = z.array(SavingsPlanIdSchema)

export type SavingsPlanIdList = z.infer<typeof SavingsPlanIdListSchema>

export const SavingsPlanStateListSchema = z.array(SavingsPlanStateSchema)

export type SavingsPlanStateList = z.infer<typeof SavingsPlanStateListSchema>

export const SavingsPlanFilterListSchema = z.array(SavingsPlanFilterSchema)

export type SavingsPlanFilterList = z.infer<typeof SavingsPlanFilterListSchema>

export const DescribeSavingsPlansRequestSchema = z.object({
  savingsPlanArns: z
    .intersection(
      SavingsPlanArnListSchema,
      z.any().meta({ description: 'The Amazon Resource Names (ARN) of the Savings Plans.' }),
    )
    .exactOptional(),
  savingsPlanIds: z
    .intersection(
      SavingsPlanIdListSchema,
      z.any().meta({ description: 'The IDs of the Savings Plans.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      PaginationTokenSchema,
      z.any().meta({ description: 'The token for the next page of results.' }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
        }),
    )
    .exactOptional(),
  states: z
    .intersection(SavingsPlanStateListSchema, z.any().meta({ description: 'The states.' }))
    .exactOptional(),
  filters: z
    .intersection(SavingsPlanFilterListSchema, z.any().meta({ description: 'The filters.' }))
    .exactOptional(),
})

export type DescribeSavingsPlansRequest = z.infer<typeof DescribeSavingsPlansRequestSchema>

export const ListTagsForResourceRequestSchema = z.object({
  resourceArn: z.intersection(
    SavingsPlanArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
  ),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const SavingsPlanOfferingPropertyKeySchema = z.enum(['region', 'instanceFamily'])

export type SavingsPlanOfferingPropertyKey = z.infer<typeof SavingsPlanOfferingPropertyKeySchema>

export const SavingsPlanOfferingPropertySchema = z
  .object({
    name: z
      .intersection(
        SavingsPlanOfferingPropertyKeySchema,
        z.any().meta({ description: 'The property name.' }),
      )
      .exactOptional(),
    value: z
      .intersection(
        JsonSafeFilterValueStringSchema,
        z.any().meta({ description: 'The property value.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a property.' })

export type SavingsPlanOfferingProperty = z.infer<typeof SavingsPlanOfferingPropertySchema>

export const SavingsPlanOfferingPropertyListSchema = z.array(SavingsPlanOfferingPropertySchema)

export type SavingsPlanOfferingPropertyList = z.infer<typeof SavingsPlanOfferingPropertyListSchema>

export const SavingsPlanOfferingRatePropertySchema = z
  .object({
    name: z
      .intersection(
        JsonSafeFilterValueStringSchema,
        z.any().meta({ description: 'The property name.' }),
      )
      .exactOptional(),
    value: z
      .intersection(
        JsonSafeFilterValueStringSchema,
        z.any().meta({ description: 'The property value.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a property.' })

export type SavingsPlanOfferingRateProperty = z.infer<typeof SavingsPlanOfferingRatePropertySchema>

export const SavingsPlanOfferingRatePropertyListSchema = z.array(
  SavingsPlanOfferingRatePropertySchema,
)

export type SavingsPlanOfferingRatePropertyList = z.infer<
  typeof SavingsPlanOfferingRatePropertyListSchema
>

export const SavingsPlanRatePropertyKeySchema = z.enum([
  'region',
  'instanceType',
  'instanceFamily',
  'productDescription',
  'tenancy',
])

export type SavingsPlanRatePropertyKey = z.infer<typeof SavingsPlanRatePropertyKeySchema>

export const SavingsPlanRatePropertySchema = z
  .object({
    name: z
      .intersection(
        SavingsPlanRatePropertyKeySchema,
        z.any().meta({ description: 'The property name.' }),
      )
      .exactOptional(),
    value: z
      .intersection(
        JsonSafeFilterValueStringSchema,
        z.any().meta({ description: 'The property value.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a property.' })

export type SavingsPlanRateProperty = z.infer<typeof SavingsPlanRatePropertySchema>

export const SavingsPlanRatePropertyListSchema = z.array(SavingsPlanRatePropertySchema)

export type SavingsPlanRatePropertyList = z.infer<typeof SavingsPlanRatePropertyListSchema>

export const TagKeyListSchema = z.array(TagKeySchema)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  resourceArn: z.intersection(
    SavingsPlanArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
  ),
  tags: z.intersection(
    TagMapSchema,
    z
      .any()
      .meta({
        description:
          'One or more tags. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
      }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({
  resourceArn: z.intersection(
    SavingsPlanArnSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
  ),
  tagKeys: z.intersection(TagKeyListSchema, z.any().meta({ description: 'The tag keys.' })),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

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

export const postCreateSavingsPlanHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    savingsPlanOfferingId: z.string().meta({ description: 'The ID of the offering.' }),
    commitment: z
      .string()
      .meta({
        description:
          'The hourly commitment, in USD. This is a value between 0.001 and 1 million. You cannot specify more than five digits after the decimal point.',
      }),
    upfrontPaymentAmount: z
      .string()
      .meta({
        description:
          'The up-front payment amount. This is a whole number between 50 and 99 percent of the total value of the Savings Plan. This parameter is supported only if the payment option is <code>Partial Upfront</code>.',
      })
      .exactOptional(),
    purchaseTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The time at which to purchase the Savings Plan, in UTC format (YYYY-MM-DDTHH:MM:SSZ).',
      })
      .exactOptional(),
    clientToken: z
      .string()
      .meta({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      })
      .exactOptional(),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({ description: 'One or more tags.' })
      .exactOptional(),
  }),
  response: CreateSavingsPlanResponseSchema,
})

export const postDeleteQueuedSavingsPlanHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    savingsPlanId: z.string().meta({ description: 'The ID of the Savings Plan.' }),
  }),
  response: DeleteQueuedSavingsPlanResponseSchema,
})

export const postDescribeSavingsPlanRatesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    savingsPlanId: z.string().meta({ description: 'The ID of the Savings Plan.' }),
    filters: z
      .array(SavingsPlanRateFilterSchema)
      .meta({ description: 'The filters.' })
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/^[A-Za-z0-9\/=\+]+$/)
      .max(1024)
      .meta({ description: 'The token for the next page of results.' })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(1000)
      .meta({
        description:
          'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
      })
      .exactOptional(),
  }),
  response: DescribeSavingsPlanRatesResponseSchema,
})

export const postDescribeSavingsPlansHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    savingsPlanArns: z
      .array(SavingsPlanArnSchema)
      .max(100)
      .meta({ description: 'The Amazon Resource Names (ARN) of the Savings Plans.' })
      .exactOptional(),
    savingsPlanIds: z
      .array(SavingsPlanIdSchema)
      .meta({ description: 'The IDs of the Savings Plans.' })
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/^[A-Za-z0-9\/=\+]+$/)
      .max(1024)
      .meta({ description: 'The token for the next page of results.' })
      .exactOptional(),
    maxResults: z
      .int()
      .min(1)
      .max(1000)
      .meta({
        description:
          'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
      })
      .exactOptional(),
    states: z.array(SavingsPlanStateSchema).meta({ description: 'The states.' }).exactOptional(),
    filters: z.array(SavingsPlanFilterSchema).meta({ description: 'The filters.' }).exactOptional(),
  }),
  response: DescribeSavingsPlansResponseSchema,
})

export const postDescribeSavingsPlansOfferingRatesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    savingsPlanOfferingIds: z
      .array(UUIDSchema)
      .meta({ description: 'The IDs of the offerings.' })
      .exactOptional(),
    savingsPlanPaymentOptions: z
      .array(SavingsPlanPaymentOptionSchema)
      .meta({ description: 'The payment options.' })
      .exactOptional(),
    savingsPlanTypes: z
      .array(SavingsPlanTypeSchema)
      .meta({ description: 'The plan types.' })
      .exactOptional(),
    products: z
      .array(SavingsPlanProductTypeSchema)
      .meta({ description: 'The AWS products.' })
      .exactOptional(),
    serviceCodes: z
      .array(SavingsPlanRateServiceCodeSchema)
      .meta({ description: 'The services.' })
      .exactOptional(),
    usageTypes: z
      .array(SavingsPlanRateUsageTypeSchema)
      .meta({ description: 'The usage details of the line item in the billing report.' })
      .exactOptional(),
    operations: z
      .array(SavingsPlanRateOperationSchema)
      .meta({ description: 'The specific AWS operation for the line item in the billing report.' })
      .exactOptional(),
    filters: z
      .array(SavingsPlanOfferingRateFilterElementSchema)
      .meta({ description: 'The filters.' })
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/^[A-Za-z0-9\/=\+]+$/)
      .max(1024)
      .meta({ description: 'The token for the next page of results.' })
      .exactOptional(),
    maxResults: z
      .int()
      .min(0)
      .max(1000)
      .meta({
        description:
          'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
      })
      .exactOptional(),
  }),
  response: DescribeSavingsPlansOfferingRatesResponseSchema,
})

export const postDescribeSavingsPlansOfferingsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    offeringIds: z
      .array(UUIDSchema)
      .meta({ description: 'The IDs of the offerings.' })
      .exactOptional(),
    paymentOptions: z
      .array(SavingsPlanPaymentOptionSchema)
      .meta({ description: 'The payment options.' })
      .exactOptional(),
    productType: z
      .enum(['EC2', 'Fargate', 'Lambda', 'SageMaker'])
      .meta({ description: 'The product type.' })
      .exactOptional(),
    planTypes: z
      .array(SavingsPlanTypeSchema)
      .meta({ description: 'The plan type.' })
      .exactOptional(),
    durations: z
      .array(SavingsPlansDurationSchema)
      .meta({ description: 'The durations, in seconds.' })
      .exactOptional(),
    currencies: z
      .array(CurrencyCodeSchema)
      .meta({ description: 'The currencies.' })
      .exactOptional(),
    descriptions: z
      .array(SavingsPlanDescriptionSchema)
      .meta({ description: 'The descriptions.' })
      .exactOptional(),
    serviceCodes: z
      .array(SavingsPlanServiceCodeSchema)
      .meta({ description: 'The services.' })
      .exactOptional(),
    usageTypes: z
      .array(SavingsPlanUsageTypeSchema)
      .meta({ description: 'The usage details of the line item in the billing report.' })
      .exactOptional(),
    operations: z
      .array(SavingsPlanOperationSchema)
      .meta({ description: 'The specific AWS operation for the line item in the billing report.' })
      .exactOptional(),
    filters: z
      .array(SavingsPlanOfferingFilterElementSchema)
      .meta({ description: 'The filters.' })
      .exactOptional(),
    nextToken: z
      .string()
      .regex(/^[A-Za-z0-9\/=\+]+$/)
      .max(1024)
      .meta({ description: 'The token for the next page of results.' })
      .exactOptional(),
    maxResults: z
      .int()
      .min(0)
      .max(1000)
      .meta({
        description:
          'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
      })
      .exactOptional(),
  }),
  response: DescribeSavingsPlansOfferingsResponseSchema,
})

export const postListTagsForResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    resourceArn: z
      .string()
      .regex(
        /arn:aws:[a-z]+:([a-z]{2}-[a-z]+-\d{1}|):(\d{12}):savingsplan\/([0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/,
      )
      .meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const postTagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    resourceArn: z
      .string()
      .regex(
        /arn:aws:[a-z]+:([a-z]{2}-[a-z]+-\d{1}|):(\d{12}):savingsplan\/([0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/,
      )
      .meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
    tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'One or more tags. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
      }),
  }),
  response: TagResourceResponseSchema,
})

export const postUntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    resourceArn: z
      .string()
      .regex(
        /arn:aws:[a-z]+:([a-z]{2}-[a-z]+-\d{1}|):(\d{12}):savingsplan\/([0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/,
      )
      .meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
    tagKeys: z.array(TagKeySchema).meta({ description: 'The tag keys.' }),
  }),
  response: UntagResourceResponseSchema,
})
