import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const SavingsPlanIdSchema = z.string().meta({ ref: 'SavingsPlanId' })

export type SavingsPlanId = z.infer<typeof SavingsPlanIdSchema>

export const CreateSavingsPlanResponseSchema = z
  .object({
    savingsPlanId: z
      .intersection(
        SavingsPlanIdSchema,
        z.any().meta({ description: 'The ID of the Savings Plan.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateSavingsPlanResponse' })

export type CreateSavingsPlanResponse = z.infer<typeof CreateSavingsPlanResponseSchema>

export const TagValueSchema = z.string().meta({ ref: 'TagValue' })

export type TagValue = z.infer<typeof TagValueSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ValidationExceptionSchema = z.any().meta({ ref: 'ValidationException' })

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = z.any().meta({ ref: 'InternalServerException' })

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = z
  .any()
  .meta({ ref: 'ServiceQuotaExceededException' })

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const DeleteQueuedSavingsPlanResponseSchema = z
  .object({})
  .meta({ ref: 'DeleteQueuedSavingsPlanResponse' })

export type DeleteQueuedSavingsPlanResponse = z.infer<typeof DeleteQueuedSavingsPlanResponseSchema>

export const AmountSchema = z.string().meta({ ref: 'Amount' })

export type Amount = z.infer<typeof AmountSchema>

export const CurrencyCodeSchema = z.enum(['CNY', 'USD']).meta({ ref: 'CurrencyCode' })

export type CurrencyCode = z.infer<typeof CurrencyCodeSchema>

export const SavingsPlanRateUnitSchema = z
  .enum(['Hrs', 'Lambda-GB-Second', 'Request'])
  .meta({ ref: 'SavingsPlanRateUnit' })

export type SavingsPlanRateUnit = z.infer<typeof SavingsPlanRateUnitSchema>

export const SavingsPlanProductTypeSchema = z
  .enum(['EC2', 'Fargate', 'Lambda', 'SageMaker'])
  .meta({ ref: 'SavingsPlanProductType' })

export type SavingsPlanProductType = z.infer<typeof SavingsPlanProductTypeSchema>

export const SavingsPlanRateServiceCodeSchema = z
  .enum(['AmazonEC2', 'AmazonECS', 'AmazonEKS', 'AWSLambda', 'AmazonSageMaker'])
  .meta({ ref: 'SavingsPlanRateServiceCode' })

export type SavingsPlanRateServiceCode = z.infer<typeof SavingsPlanRateServiceCodeSchema>

export const SavingsPlanRateUsageTypeSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_ \/.:-]+$/)
  .max(255)
  .meta({ ref: 'SavingsPlanRateUsageType' })

export type SavingsPlanRateUsageType = z.infer<typeof SavingsPlanRateUsageTypeSchema>

export const SavingsPlanRateOperationSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_ \/.:-]*$/)
  .max(255)
  .meta({ ref: 'SavingsPlanRateOperation' })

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
  .meta({ ref: 'SavingsPlanRate' })

export type SavingsPlanRate = z.infer<typeof SavingsPlanRateSchema>

export const SavingsPlanRateListSchema = z
  .array(SavingsPlanRateSchema)
  .meta({ ref: 'SavingsPlanRateList' })

export type SavingsPlanRateList = z.infer<typeof SavingsPlanRateListSchema>

export const PaginationTokenSchema = z
  .string()
  .regex(/^[A-Za-z0-9\/=\+]+$/)
  .max(1024)
  .meta({ ref: 'PaginationToken' })

export type PaginationToken = z.infer<typeof PaginationTokenSchema>

export const DescribeSavingsPlanRatesResponseSchema = z
  .object({
    savingsPlanId: z
      .intersection(
        SavingsPlanIdSchema,
        z.any().meta({ description: 'The ID of the Savings Plan.' }),
      )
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
  .meta({ ref: 'DescribeSavingsPlanRatesResponse' })

export type DescribeSavingsPlanRatesResponse = z.infer<
  typeof DescribeSavingsPlanRatesResponseSchema
>

export const SavingsPlanRateFilterNameSchema = z
  .enum([
    'region',
    'instanceType',
    'productDescription',
    'tenancy',
    'productType',
    'serviceCode',
    'usageType',
    'operation',
  ])
  .meta({ ref: 'SavingsPlanRateFilterName' })

export type SavingsPlanRateFilterName = z.infer<typeof SavingsPlanRateFilterNameSchema>

export const StringSchema = z.string().meta({ ref: 'String' })

export type String = z.infer<typeof StringSchema>

export const ListOfStringsSchema = z.array(StringSchema).meta({ ref: 'ListOfStrings' })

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
  .meta({ ref: 'SavingsPlanRateFilter' })

export type SavingsPlanRateFilter = z.infer<typeof SavingsPlanRateFilterSchema>

export const SavingsPlanOfferingIdSchema = z.string().meta({ ref: 'SavingsPlanOfferingId' })

export type SavingsPlanOfferingId = z.infer<typeof SavingsPlanOfferingIdSchema>

export const SavingsPlanArnSchema = z
  .string()
  .regex(
    /arn:aws:[a-z]+:([a-z]{2}-[a-z]+-\d{1}|):(\d{12}):savingsplan\/([0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/,
  )
  .meta({ ref: 'SavingsPlanArn' })

export type SavingsPlanArn = z.infer<typeof SavingsPlanArnSchema>

export const SavingsPlanStateSchema = z
  .enum(['payment-pending', 'payment-failed', 'active', 'retired', 'queued', 'queued-deleted'])
  .meta({ ref: 'SavingsPlanState' })

export type SavingsPlanState = z.infer<typeof SavingsPlanStateSchema>

export const RegionSchema = z.string().meta({ ref: 'Region' })

export type Region = z.infer<typeof RegionSchema>

export const EC2InstanceFamilySchema = z.string().meta({ ref: 'EC2InstanceFamily' })

export type EC2InstanceFamily = z.infer<typeof EC2InstanceFamilySchema>

export const SavingsPlanTypeSchema = z
  .enum(['Compute', 'EC2Instance', 'SageMaker'])
  .meta({ ref: 'SavingsPlanType' })

export type SavingsPlanType = z.infer<typeof SavingsPlanTypeSchema>

export const SavingsPlanPaymentOptionSchema = z
  .enum(['All Upfront', 'Partial Upfront', 'No Upfront'])
  .meta({ ref: 'SavingsPlanPaymentOption' })

export type SavingsPlanPaymentOption = z.infer<typeof SavingsPlanPaymentOptionSchema>

export const SavingsPlanProductTypeListSchema = z
  .array(SavingsPlanProductTypeSchema)
  .meta({ ref: 'SavingsPlanProductTypeList' })

export type SavingsPlanProductTypeList = z.infer<typeof SavingsPlanProductTypeListSchema>

export const TermDurationInSecondsSchema = z.int().meta({ ref: 'TermDurationInSeconds' })

export type TermDurationInSeconds = z.infer<typeof TermDurationInSecondsSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema).meta({ ref: 'TagMap' })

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
  .meta({ ref: 'SavingsPlan' })

export type SavingsPlan = z.infer<typeof SavingsPlanSchema>

export const SavingsPlanListSchema = z.array(SavingsPlanSchema).meta({ ref: 'SavingsPlanList' })

export type SavingsPlanList = z.infer<typeof SavingsPlanListSchema>

export const DescribeSavingsPlansResponseSchema = z
  .object({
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
  .meta({ ref: 'DescribeSavingsPlansResponse' })

export type DescribeSavingsPlansResponse = z.infer<typeof DescribeSavingsPlansResponseSchema>

export const SavingsPlansFilterNameSchema = z
  .enum([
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
  .meta({ ref: 'SavingsPlansFilterName' })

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
  .meta({ ref: 'SavingsPlanFilter' })

export type SavingsPlanFilter = z.infer<typeof SavingsPlanFilterSchema>

export const UUIDSchema = z
  .string()
  .regex(/[a-f0-9]+(-[a-f0-9]+)*/)
  .meta({ ref: 'UUID' })

export type UUID = z.infer<typeof UUIDSchema>

export const SavingsPlansDurationSchema = z.int().min(0).meta({ ref: 'SavingsPlansDuration' })

export type SavingsPlansDuration = z.infer<typeof SavingsPlansDurationSchema>

export const SavingsPlanDescriptionSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_\- ]+$/)
  .meta({ ref: 'SavingsPlanDescription' })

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
  .meta({ ref: 'ParentSavingsPlanOffering' })

export type ParentSavingsPlanOffering = z.infer<typeof ParentSavingsPlanOfferingSchema>

export const SavingsPlanRatePricePerUnitSchema = z
  .string()
  .meta({ ref: 'SavingsPlanRatePricePerUnit' })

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
  .meta({ ref: 'SavingsPlanOfferingRate' })

export type SavingsPlanOfferingRate = z.infer<typeof SavingsPlanOfferingRateSchema>

export const SavingsPlanOfferingRatesListSchema = z
  .array(SavingsPlanOfferingRateSchema)
  .meta({ ref: 'SavingsPlanOfferingRatesList' })

export type SavingsPlanOfferingRatesList = z.infer<typeof SavingsPlanOfferingRatesListSchema>

export const DescribeSavingsPlansOfferingRatesResponseSchema = z
  .object({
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
  .meta({ ref: 'DescribeSavingsPlansOfferingRatesResponse' })

export type DescribeSavingsPlansOfferingRatesResponse = z.infer<
  typeof DescribeSavingsPlansOfferingRatesResponseSchema
>

export const SavingsPlanRateFilterAttributeSchema = z
  .enum(['region', 'instanceFamily', 'instanceType', 'productDescription', 'tenancy', 'productId'])
  .meta({ ref: 'SavingsPlanRateFilterAttribute' })

export type SavingsPlanRateFilterAttribute = z.infer<typeof SavingsPlanRateFilterAttributeSchema>

export const JsonSafeFilterValueStringSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_ \/.\:\-\(\)]+$/)
  .meta({ ref: 'JsonSafeFilterValueString' })

export type JsonSafeFilterValueString = z.infer<typeof JsonSafeFilterValueStringSchema>

export const FilterValuesListSchema = z
  .array(JsonSafeFilterValueStringSchema)
  .meta({ ref: 'FilterValuesList' })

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
  .meta({ ref: 'SavingsPlanOfferingRateFilterElement' })

export type SavingsPlanOfferingRateFilterElement = z.infer<
  typeof SavingsPlanOfferingRateFilterElementSchema
>

export const SavingsPlanServiceCodeSchema = z
  .string()
  .regex(/^[a-zA-Z]+$/)
  .max(255)
  .meta({ ref: 'SavingsPlanServiceCode' })

export type SavingsPlanServiceCode = z.infer<typeof SavingsPlanServiceCodeSchema>

export const SavingsPlanUsageTypeSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_ \/.:-]+$/)
  .max(255)
  .meta({ ref: 'SavingsPlanUsageType' })

export type SavingsPlanUsageType = z.infer<typeof SavingsPlanUsageTypeSchema>

export const SavingsPlanOperationSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_ \/.:-]*$/)
  .max(255)
  .meta({ ref: 'SavingsPlanOperation' })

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
  .meta({ ref: 'SavingsPlanOffering' })

export type SavingsPlanOffering = z.infer<typeof SavingsPlanOfferingSchema>

export const SavingsPlanOfferingsListSchema = z
  .array(SavingsPlanOfferingSchema)
  .meta({ ref: 'SavingsPlanOfferingsList' })

export type SavingsPlanOfferingsList = z.infer<typeof SavingsPlanOfferingsListSchema>

export const DescribeSavingsPlansOfferingsResponseSchema = z
  .object({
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
  .meta({ ref: 'DescribeSavingsPlansOfferingsResponse' })

export type DescribeSavingsPlansOfferingsResponse = z.infer<
  typeof DescribeSavingsPlansOfferingsResponseSchema
>

export const SavingsPlanOfferingFilterAttributeSchema = z
  .enum(['region', 'instanceFamily'])
  .meta({ ref: 'SavingsPlanOfferingFilterAttribute' })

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
  .meta({ ref: 'SavingsPlanOfferingFilterElement' })

export type SavingsPlanOfferingFilterElement = z.infer<
  typeof SavingsPlanOfferingFilterElementSchema
>

export const ListTagsForResourceResponseSchema = z
  .object({
    tags: z
      .intersection(TagMapSchema, z.any().meta({ description: 'Information about the tags.' }))
      .exactOptional(),
  })
  .meta({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const TagResourceResponseSchema = z.object({}).meta({ ref: 'TagResourceResponse' })

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({}).meta({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z.string().meta({ ref: 'TagKey' })

export type TagKey = z.infer<typeof TagKeySchema>

export const ClientTokenSchema = z.string().meta({ ref: 'ClientToken' })

export type ClientToken = z.infer<typeof ClientTokenSchema>

export const DateTimeSchema = z.iso.datetime({ offset: true }).meta({ ref: 'DateTime' })

export type DateTime = z.infer<typeof DateTimeSchema>

export const CreateSavingsPlanRequestSchema = z
  .object({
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
  .meta({ ref: 'CreateSavingsPlanRequest' })

export type CreateSavingsPlanRequest = z.infer<typeof CreateSavingsPlanRequestSchema>

export const CurrencyListSchema = z.array(CurrencyCodeSchema).meta({ ref: 'CurrencyList' })

export type CurrencyList = z.infer<typeof CurrencyListSchema>

export const DeleteQueuedSavingsPlanRequestSchema = z
  .object({
    savingsPlanId: z.intersection(
      SavingsPlanIdSchema,
      z.any().meta({ description: 'The ID of the Savings Plan.' }),
    ),
  })
  .meta({ ref: 'DeleteQueuedSavingsPlanRequest' })

export type DeleteQueuedSavingsPlanRequest = z.infer<typeof DeleteQueuedSavingsPlanRequestSchema>

export const SavingsPlanRateFilterListSchema = z
  .array(SavingsPlanRateFilterSchema)
  .meta({ ref: 'SavingsPlanRateFilterList' })

export type SavingsPlanRateFilterList = z.infer<typeof SavingsPlanRateFilterListSchema>

export const MaxResultsSchema = z.int().min(1).max(1000).meta({ ref: 'MaxResults' })

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const DescribeSavingsPlanRatesRequestSchema = z
  .object({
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
  .meta({ ref: 'DescribeSavingsPlanRatesRequest' })

export type DescribeSavingsPlanRatesRequest = z.infer<typeof DescribeSavingsPlanRatesRequestSchema>

export const UUIDsSchema = z.array(UUIDSchema).meta({ ref: 'UUIDs' })

export type UUIDs = z.infer<typeof UUIDsSchema>

export const SavingsPlanPaymentOptionListSchema = z
  .array(SavingsPlanPaymentOptionSchema)
  .meta({ ref: 'SavingsPlanPaymentOptionList' })

export type SavingsPlanPaymentOptionList = z.infer<typeof SavingsPlanPaymentOptionListSchema>

export const SavingsPlanTypeListSchema = z
  .array(SavingsPlanTypeSchema)
  .meta({ ref: 'SavingsPlanTypeList' })

export type SavingsPlanTypeList = z.infer<typeof SavingsPlanTypeListSchema>

export const SavingsPlanRateServiceCodeListSchema = z
  .array(SavingsPlanRateServiceCodeSchema)
  .meta({ ref: 'SavingsPlanRateServiceCodeList' })

export type SavingsPlanRateServiceCodeList = z.infer<typeof SavingsPlanRateServiceCodeListSchema>

export const SavingsPlanRateUsageTypeListSchema = z
  .array(SavingsPlanRateUsageTypeSchema)
  .meta({ ref: 'SavingsPlanRateUsageTypeList' })

export type SavingsPlanRateUsageTypeList = z.infer<typeof SavingsPlanRateUsageTypeListSchema>

export const SavingsPlanRateOperationListSchema = z
  .array(SavingsPlanRateOperationSchema)
  .meta({ ref: 'SavingsPlanRateOperationList' })

export type SavingsPlanRateOperationList = z.infer<typeof SavingsPlanRateOperationListSchema>

export const SavingsPlanOfferingRateFiltersListSchema = z
  .array(SavingsPlanOfferingRateFilterElementSchema)
  .meta({ ref: 'SavingsPlanOfferingRateFiltersList' })

export type SavingsPlanOfferingRateFiltersList = z.infer<
  typeof SavingsPlanOfferingRateFiltersListSchema
>

export const PageSizeSchema = z.int().min(0).max(1000).meta({ ref: 'PageSize' })

export type PageSize = z.infer<typeof PageSizeSchema>

export const DescribeSavingsPlansOfferingRatesRequestSchema = z
  .object({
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
  .meta({ ref: 'DescribeSavingsPlansOfferingRatesRequest' })

export type DescribeSavingsPlansOfferingRatesRequest = z.infer<
  typeof DescribeSavingsPlansOfferingRatesRequestSchema
>

export const DurationsListSchema = z
  .array(SavingsPlansDurationSchema)
  .meta({ ref: 'DurationsList' })

export type DurationsList = z.infer<typeof DurationsListSchema>

export const SavingsPlanDescriptionsListSchema = z
  .array(SavingsPlanDescriptionSchema)
  .meta({ ref: 'SavingsPlanDescriptionsList' })

export type SavingsPlanDescriptionsList = z.infer<typeof SavingsPlanDescriptionsListSchema>

export const SavingsPlanServiceCodeListSchema = z
  .array(SavingsPlanServiceCodeSchema)
  .meta({ ref: 'SavingsPlanServiceCodeList' })

export type SavingsPlanServiceCodeList = z.infer<typeof SavingsPlanServiceCodeListSchema>

export const SavingsPlanUsageTypeListSchema = z
  .array(SavingsPlanUsageTypeSchema)
  .meta({ ref: 'SavingsPlanUsageTypeList' })

export type SavingsPlanUsageTypeList = z.infer<typeof SavingsPlanUsageTypeListSchema>

export const SavingsPlanOperationListSchema = z
  .array(SavingsPlanOperationSchema)
  .meta({ ref: 'SavingsPlanOperationList' })

export type SavingsPlanOperationList = z.infer<typeof SavingsPlanOperationListSchema>

export const SavingsPlanOfferingFiltersListSchema = z
  .array(SavingsPlanOfferingFilterElementSchema)
  .meta({ ref: 'SavingsPlanOfferingFiltersList' })

export type SavingsPlanOfferingFiltersList = z.infer<typeof SavingsPlanOfferingFiltersListSchema>

export const DescribeSavingsPlansOfferingsRequestSchema = z
  .object({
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
      .intersection(
        SavingsPlanProductTypeSchema,
        z.any().meta({ description: 'The product type.' }),
      )
      .exactOptional(),
    planTypes: z
      .intersection(SavingsPlanTypeListSchema, z.any().meta({ description: 'The plan type.' }))
      .exactOptional(),
    durations: z
      .intersection(
        DurationsListSchema,
        z.any().meta({ description: 'The durations, in seconds.' }),
      )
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
      .intersection(
        SavingsPlanServiceCodeListSchema,
        z.any().meta({ description: 'The services.' }),
      )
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
  .meta({ ref: 'DescribeSavingsPlansOfferingsRequest' })

export type DescribeSavingsPlansOfferingsRequest = z.infer<
  typeof DescribeSavingsPlansOfferingsRequestSchema
>

export const SavingsPlanArnListSchema = z
  .array(SavingsPlanArnSchema)
  .max(100)
  .meta({ ref: 'SavingsPlanArnList' })

export type SavingsPlanArnList = z.infer<typeof SavingsPlanArnListSchema>

export const SavingsPlanIdListSchema = z
  .array(SavingsPlanIdSchema)
  .meta({ ref: 'SavingsPlanIdList' })

export type SavingsPlanIdList = z.infer<typeof SavingsPlanIdListSchema>

export const SavingsPlanStateListSchema = z
  .array(SavingsPlanStateSchema)
  .meta({ ref: 'SavingsPlanStateList' })

export type SavingsPlanStateList = z.infer<typeof SavingsPlanStateListSchema>

export const SavingsPlanFilterListSchema = z
  .array(SavingsPlanFilterSchema)
  .meta({ ref: 'SavingsPlanFilterList' })

export type SavingsPlanFilterList = z.infer<typeof SavingsPlanFilterListSchema>

export const DescribeSavingsPlansRequestSchema = z
  .object({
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
  .meta({ ref: 'DescribeSavingsPlansRequest' })

export type DescribeSavingsPlansRequest = z.infer<typeof DescribeSavingsPlansRequestSchema>

export const ListTagsForResourceRequestSchema = z
  .object({
    resourceArn: z.intersection(
      SavingsPlanArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
    ),
  })
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const SavingsPlanOfferingPropertyKeySchema = z
  .enum(['region', 'instanceFamily'])
  .meta({ ref: 'SavingsPlanOfferingPropertyKey' })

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
  .meta({ ref: 'SavingsPlanOfferingProperty' })

export type SavingsPlanOfferingProperty = z.infer<typeof SavingsPlanOfferingPropertySchema>

export const SavingsPlanOfferingPropertyListSchema = z
  .array(SavingsPlanOfferingPropertySchema)
  .meta({ ref: 'SavingsPlanOfferingPropertyList' })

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
  .meta({ ref: 'SavingsPlanOfferingRateProperty' })

export type SavingsPlanOfferingRateProperty = z.infer<typeof SavingsPlanOfferingRatePropertySchema>

export const SavingsPlanOfferingRatePropertyListSchema = z
  .array(SavingsPlanOfferingRatePropertySchema)
  .meta({ ref: 'SavingsPlanOfferingRatePropertyList' })

export type SavingsPlanOfferingRatePropertyList = z.infer<
  typeof SavingsPlanOfferingRatePropertyListSchema
>

export const SavingsPlanRatePropertyKeySchema = z
  .enum(['region', 'instanceType', 'instanceFamily', 'productDescription', 'tenancy'])
  .meta({ ref: 'SavingsPlanRatePropertyKey' })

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
  .meta({ ref: 'SavingsPlanRateProperty' })

export type SavingsPlanRateProperty = z.infer<typeof SavingsPlanRatePropertySchema>

export const SavingsPlanRatePropertyListSchema = z
  .array(SavingsPlanRatePropertySchema)
  .meta({ ref: 'SavingsPlanRatePropertyList' })

export type SavingsPlanRatePropertyList = z.infer<typeof SavingsPlanRatePropertyListSchema>

export const TagKeyListSchema = z.array(TagKeySchema).meta({ ref: 'TagKeyList' })

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z
  .object({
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
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z
  .object({
    resourceArn: z.intersection(
      SavingsPlanArnSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
    ),
    tagKeys: z.intersection(TagKeyListSchema, z.any().meta({ description: 'The tag keys.' })),
  })
  .meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
