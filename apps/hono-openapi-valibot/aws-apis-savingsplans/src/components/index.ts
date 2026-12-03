import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const SavingsPlanIdSchema = v.pipe(v.string(), v.metadata({ ref: 'SavingsPlanId' }))

export type SavingsPlanId = v.InferOutput<typeof SavingsPlanIdSchema>

export const CreateSavingsPlanResponseSchema = v.pipe(
  v.partial(
    v.object({
      savingsPlanId: v.intersect([
        SavingsPlanIdSchema,
        v.pipe(v.any(), v.description('The ID of the Savings Plan.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateSavingsPlanResponse' }),
)

export type CreateSavingsPlanResponse = v.InferOutput<typeof CreateSavingsPlanResponseSchema>

export const TagValueSchema = v.pipe(v.string(), v.metadata({ ref: 'TagValue' }))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ValidationExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ValidationException' }))

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServerException' }),
)

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceQuotaExceededException' }),
)

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const DeleteQueuedSavingsPlanResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteQueuedSavingsPlanResponse' }),
)

export type DeleteQueuedSavingsPlanResponse = v.InferOutput<
  typeof DeleteQueuedSavingsPlanResponseSchema
>

export const AmountSchema = v.pipe(v.string(), v.metadata({ ref: 'Amount' }))

export type Amount = v.InferOutput<typeof AmountSchema>

export const CurrencyCodeSchema = v.pipe(
  v.picklist(['CNY', 'USD']),
  v.metadata({ ref: 'CurrencyCode' }),
)

export type CurrencyCode = v.InferOutput<typeof CurrencyCodeSchema>

export const SavingsPlanRateUnitSchema = v.pipe(
  v.picklist(['Hrs', 'Lambda-GB-Second', 'Request']),
  v.metadata({ ref: 'SavingsPlanRateUnit' }),
)

export type SavingsPlanRateUnit = v.InferOutput<typeof SavingsPlanRateUnitSchema>

export const SavingsPlanProductTypeSchema = v.pipe(
  v.picklist(['EC2', 'Fargate', 'Lambda', 'SageMaker']),
  v.metadata({ ref: 'SavingsPlanProductType' }),
)

export type SavingsPlanProductType = v.InferOutput<typeof SavingsPlanProductTypeSchema>

export const SavingsPlanRateServiceCodeSchema = v.pipe(
  v.picklist(['AmazonEC2', 'AmazonECS', 'AmazonEKS', 'AWSLambda', 'AmazonSageMaker']),
  v.metadata({ ref: 'SavingsPlanRateServiceCode' }),
)

export type SavingsPlanRateServiceCode = v.InferOutput<typeof SavingsPlanRateServiceCodeSchema>

export const SavingsPlanRateUsageTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_ \/.:-]+$/), v.maxCodePoints(255)),
  v.metadata({ ref: 'SavingsPlanRateUsageType' }),
)

export type SavingsPlanRateUsageType = v.InferOutput<typeof SavingsPlanRateUsageTypeSchema>

export const SavingsPlanRateOperationSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_ \/.:-]*$/), v.maxCodePoints(255)),
  v.metadata({ ref: 'SavingsPlanRateOperation' }),
)

export type SavingsPlanRateOperation = v.InferOutput<typeof SavingsPlanRateOperationSchema>

export const SavingsPlanRateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        rate: v.intersect([AmountSchema, v.pipe(v.any(), v.description('The rate.'))]),
        currency: v.intersect([
          CurrencyCodeSchema,
          v.pipe(v.any(), v.description('The currency.')),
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
          v.pipe(
            v.any(),
            v.description('The usage details of the line item in the billing report.'),
          ),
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
  ),
  v.metadata({ ref: 'SavingsPlanRate' }),
)

export type SavingsPlanRate = v.InferOutput<typeof SavingsPlanRateSchema>

export const SavingsPlanRateListSchema = v.pipe(
  v.array(SavingsPlanRateSchema),
  v.metadata({ ref: 'SavingsPlanRateList' }),
)

export type SavingsPlanRateList = v.InferOutput<typeof SavingsPlanRateListSchema>

export const PaginationTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Za-z0-9\/=\+]+$/), v.maxCodePoints(1024)),
  v.metadata({ ref: 'PaginationToken' }),
)

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const DescribeSavingsPlanRatesResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeSavingsPlanRatesResponse' }),
)

export type DescribeSavingsPlanRatesResponse = v.InferOutput<
  typeof DescribeSavingsPlanRatesResponseSchema
>

export const SavingsPlanRateFilterNameSchema = v.pipe(
  v.picklist([
    'region',
    'instanceType',
    'productDescription',
    'tenancy',
    'productType',
    'serviceCode',
    'usageType',
    'operation',
  ]),
  v.metadata({ ref: 'SavingsPlanRateFilterName' }),
)

export type SavingsPlanRateFilterName = v.InferOutput<typeof SavingsPlanRateFilterNameSchema>

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'String' }))

export type String = v.InferOutput<typeof StringSchema>

export const ListOfStringsSchema = v.pipe(
  v.array(StringSchema),
  v.metadata({ ref: 'ListOfStrings' }),
)

export type ListOfStrings = v.InferOutput<typeof ListOfStringsSchema>

export const SavingsPlanRateFilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SavingsPlanRateFilter' }),
)

export type SavingsPlanRateFilter = v.InferOutput<typeof SavingsPlanRateFilterSchema>

export const SavingsPlanOfferingIdSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'SavingsPlanOfferingId' }),
)

export type SavingsPlanOfferingId = v.InferOutput<typeof SavingsPlanOfferingIdSchema>

export const SavingsPlanArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /arn:aws:[a-z]+:([a-z]{2}-[a-z]+-\d{1}|):(\d{12}):savingsplan\/([0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$/,
    ),
  ),
  v.metadata({ ref: 'SavingsPlanArn' }),
)

export type SavingsPlanArn = v.InferOutput<typeof SavingsPlanArnSchema>

export const SavingsPlanStateSchema = v.pipe(
  v.picklist([
    'payment-pending',
    'payment-failed',
    'active',
    'retired',
    'queued',
    'queued-deleted',
  ]),
  v.metadata({ ref: 'SavingsPlanState' }),
)

export type SavingsPlanState = v.InferOutput<typeof SavingsPlanStateSchema>

export const RegionSchema = v.pipe(v.string(), v.metadata({ ref: 'Region' }))

export type Region = v.InferOutput<typeof RegionSchema>

export const EC2InstanceFamilySchema = v.pipe(v.string(), v.metadata({ ref: 'EC2InstanceFamily' }))

export type EC2InstanceFamily = v.InferOutput<typeof EC2InstanceFamilySchema>

export const SavingsPlanTypeSchema = v.pipe(
  v.picklist(['Compute', 'EC2Instance', 'SageMaker']),
  v.metadata({ ref: 'SavingsPlanType' }),
)

export type SavingsPlanType = v.InferOutput<typeof SavingsPlanTypeSchema>

export const SavingsPlanPaymentOptionSchema = v.pipe(
  v.picklist(['All Upfront', 'Partial Upfront', 'No Upfront']),
  v.metadata({ ref: 'SavingsPlanPaymentOption' }),
)

export type SavingsPlanPaymentOption = v.InferOutput<typeof SavingsPlanPaymentOptionSchema>

export const SavingsPlanProductTypeListSchema = v.pipe(
  v.array(SavingsPlanProductTypeSchema),
  v.metadata({ ref: 'SavingsPlanProductTypeList' }),
)

export type SavingsPlanProductTypeList = v.InferOutput<typeof SavingsPlanProductTypeListSchema>

export const TermDurationInSecondsSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'TermDurationInSeconds' }),
)

export type TermDurationInSeconds = v.InferOutput<typeof TermDurationInSecondsSchema>

export const TagMapSchema = v.pipe(
  v.record(v.string(), TagValueSchema),
  v.metadata({ ref: 'TagMap' }),
)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const SavingsPlanSchema = v.pipe(
  v.pipe(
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
        description: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The description.')),
        ]),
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
        currency: v.intersect([
          CurrencyCodeSchema,
          v.pipe(v.any(), v.description('The currency.')),
        ]),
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
  ),
  v.metadata({ ref: 'SavingsPlan' }),
)

export type SavingsPlan = v.InferOutput<typeof SavingsPlanSchema>

export const SavingsPlanListSchema = v.pipe(
  v.array(SavingsPlanSchema),
  v.metadata({ ref: 'SavingsPlanList' }),
)

export type SavingsPlanList = v.InferOutput<typeof SavingsPlanListSchema>

export const DescribeSavingsPlansResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeSavingsPlansResponse' }),
)

export type DescribeSavingsPlansResponse = v.InferOutput<typeof DescribeSavingsPlansResponseSchema>

export const SavingsPlansFilterNameSchema = v.pipe(
  v.picklist([
    'region',
    'ec2-instance-family',
    'commitment',
    'upfront',
    'term',
    'savings-plan-type',
    'payment-option',
    'start',
    'end',
  ]),
  v.metadata({ ref: 'SavingsPlansFilterName' }),
)

export type SavingsPlansFilterName = v.InferOutput<typeof SavingsPlansFilterNameSchema>

export const SavingsPlanFilterSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SavingsPlanFilter' }),
)

export type SavingsPlanFilter = v.InferOutput<typeof SavingsPlanFilterSchema>

export const UUIDSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-f0-9]+(-[a-f0-9]+)*/)),
  v.metadata({ ref: 'UUID' }),
)

export type UUID = v.InferOutput<typeof UUIDSchema>

export const SavingsPlansDurationSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'SavingsPlansDuration' }),
)

export type SavingsPlansDuration = v.InferOutput<typeof SavingsPlansDurationSchema>

export const SavingsPlanDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_\- ]+$/)),
  v.metadata({ ref: 'SavingsPlanDescription' }),
)

export type SavingsPlanDescription = v.InferOutput<typeof SavingsPlanDescriptionSchema>

export const ParentSavingsPlanOfferingSchema = v.pipe(
  v.pipe(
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
        currency: v.intersect([
          CurrencyCodeSchema,
          v.pipe(v.any(), v.description('The currency.')),
        ]),
        planDescription: v.intersect([
          SavingsPlanDescriptionSchema,
          v.pipe(v.any(), v.description('The description.')),
        ]),
      }),
    ),
    v.description('Information about a Savings Plan offering.'),
  ),
  v.metadata({ ref: 'ParentSavingsPlanOffering' }),
)

export type ParentSavingsPlanOffering = v.InferOutput<typeof ParentSavingsPlanOfferingSchema>

export const SavingsPlanRatePricePerUnitSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'SavingsPlanRatePricePerUnit' }),
)

export type SavingsPlanRatePricePerUnit = v.InferOutput<typeof SavingsPlanRatePricePerUnitSchema>

export const SavingsPlanOfferingRateSchema = v.pipe(
  v.pipe(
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
          v.pipe(
            v.any(),
            v.description('The usage details of the line item in the billing report.'),
          ),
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
  ),
  v.metadata({ ref: 'SavingsPlanOfferingRate' }),
)

export type SavingsPlanOfferingRate = v.InferOutput<typeof SavingsPlanOfferingRateSchema>

export const SavingsPlanOfferingRatesListSchema = v.pipe(
  v.array(SavingsPlanOfferingRateSchema),
  v.metadata({ ref: 'SavingsPlanOfferingRatesList' }),
)

export type SavingsPlanOfferingRatesList = v.InferOutput<typeof SavingsPlanOfferingRatesListSchema>

export const DescribeSavingsPlansOfferingRatesResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeSavingsPlansOfferingRatesResponse' }),
)

export type DescribeSavingsPlansOfferingRatesResponse = v.InferOutput<
  typeof DescribeSavingsPlansOfferingRatesResponseSchema
>

export const SavingsPlanRateFilterAttributeSchema = v.pipe(
  v.picklist([
    'region',
    'instanceFamily',
    'instanceType',
    'productDescription',
    'tenancy',
    'productId',
  ]),
  v.metadata({ ref: 'SavingsPlanRateFilterAttribute' }),
)

export type SavingsPlanRateFilterAttribute = v.InferOutput<
  typeof SavingsPlanRateFilterAttributeSchema
>

export const JsonSafeFilterValueStringSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_ \/.\:\-\(\)]+$/)),
  v.metadata({ ref: 'JsonSafeFilterValueString' }),
)

export type JsonSafeFilterValueString = v.InferOutput<typeof JsonSafeFilterValueStringSchema>

export const FilterValuesListSchema = v.pipe(
  v.array(JsonSafeFilterValueStringSchema),
  v.metadata({ ref: 'FilterValuesList' }),
)

export type FilterValuesList = v.InferOutput<typeof FilterValuesListSchema>

export const SavingsPlanOfferingRateFilterElementSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SavingsPlanOfferingRateFilterElement' }),
)

export type SavingsPlanOfferingRateFilterElement = v.InferOutput<
  typeof SavingsPlanOfferingRateFilterElementSchema
>

export const SavingsPlanServiceCodeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z]+$/), v.maxCodePoints(255)),
  v.metadata({ ref: 'SavingsPlanServiceCode' }),
)

export type SavingsPlanServiceCode = v.InferOutput<typeof SavingsPlanServiceCodeSchema>

export const SavingsPlanUsageTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_ \/.:-]+$/), v.maxCodePoints(255)),
  v.metadata({ ref: 'SavingsPlanUsageType' }),
)

export type SavingsPlanUsageType = v.InferOutput<typeof SavingsPlanUsageTypeSchema>

export const SavingsPlanOperationSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_ \/.:-]*$/), v.maxCodePoints(255)),
  v.metadata({ ref: 'SavingsPlanOperation' }),
)

export type SavingsPlanOperation = v.InferOutput<typeof SavingsPlanOperationSchema>

export const SavingsPlanOfferingSchema = v.pipe(
  v.pipe(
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
        currency: v.intersect([
          CurrencyCodeSchema,
          v.pipe(v.any(), v.description('The currency.')),
        ]),
        serviceCode: v.intersect([
          SavingsPlanServiceCodeSchema,
          v.pipe(v.any(), v.description('The service.')),
        ]),
        usageType: v.intersect([
          SavingsPlanUsageTypeSchema,
          v.pipe(
            v.any(),
            v.description('The usage details of the line item in the billing report.'),
          ),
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
  ),
  v.metadata({ ref: 'SavingsPlanOffering' }),
)

export type SavingsPlanOffering = v.InferOutput<typeof SavingsPlanOfferingSchema>

export const SavingsPlanOfferingsListSchema = v.pipe(
  v.array(SavingsPlanOfferingSchema),
  v.metadata({ ref: 'SavingsPlanOfferingsList' }),
)

export type SavingsPlanOfferingsList = v.InferOutput<typeof SavingsPlanOfferingsListSchema>

export const DescribeSavingsPlansOfferingsResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeSavingsPlansOfferingsResponse' }),
)

export type DescribeSavingsPlansOfferingsResponse = v.InferOutput<
  typeof DescribeSavingsPlansOfferingsResponseSchema
>

export const SavingsPlanOfferingFilterAttributeSchema = v.pipe(
  v.picklist(['region', 'instanceFamily']),
  v.metadata({ ref: 'SavingsPlanOfferingFilterAttribute' }),
)

export type SavingsPlanOfferingFilterAttribute = v.InferOutput<
  typeof SavingsPlanOfferingFilterAttributeSchema
>

export const SavingsPlanOfferingFilterElementSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SavingsPlanOfferingFilterElement' }),
)

export type SavingsPlanOfferingFilterElement = v.InferOutput<
  typeof SavingsPlanOfferingFilterElementSchema
>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      tags: v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('Information about the tags.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(v.string(), v.metadata({ ref: 'TagKey' }))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const ClientTokenSchema = v.pipe(v.string(), v.metadata({ ref: 'ClientToken' }))

export type ClientToken = v.InferOutput<typeof ClientTokenSchema>

export const DateTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'DateTime' }),
)

export type DateTime = v.InferOutput<typeof DateTimeSchema>

export const CreateSavingsPlanRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CreateSavingsPlanRequest' }),
)

export type CreateSavingsPlanRequest = v.InferOutput<typeof CreateSavingsPlanRequestSchema>

export const CurrencyListSchema = v.pipe(
  v.array(CurrencyCodeSchema),
  v.metadata({ ref: 'CurrencyList' }),
)

export type CurrencyList = v.InferOutput<typeof CurrencyListSchema>

export const DeleteQueuedSavingsPlanRequestSchema = v.pipe(
  v.object({
    savingsPlanId: v.intersect([
      SavingsPlanIdSchema,
      v.pipe(v.any(), v.description('The ID of the Savings Plan.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteQueuedSavingsPlanRequest' }),
)

export type DeleteQueuedSavingsPlanRequest = v.InferOutput<
  typeof DeleteQueuedSavingsPlanRequestSchema
>

export const SavingsPlanRateFilterListSchema = v.pipe(
  v.array(SavingsPlanRateFilterSchema),
  v.metadata({ ref: 'SavingsPlanRateFilterList' }),
)

export type SavingsPlanRateFilterList = v.InferOutput<typeof SavingsPlanRateFilterListSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const DescribeSavingsPlanRatesRequestSchema = v.pipe(
  v.object({
    savingsPlanId: v.intersect([
      SavingsPlanIdSchema,
      v.pipe(v.any(), v.description('The ID of the Savings Plan.')),
    ]),
    filters: v.optional(
      v.intersect([
        SavingsPlanRateFilterListSchema,
        v.pipe(v.any(), v.description('The filters.')),
      ]),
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
  }),
  v.metadata({ ref: 'DescribeSavingsPlanRatesRequest' }),
)

export type DescribeSavingsPlanRatesRequest = v.InferOutput<
  typeof DescribeSavingsPlanRatesRequestSchema
>

export const UUIDsSchema = v.pipe(v.array(UUIDSchema), v.metadata({ ref: 'UUIDs' }))

export type UUIDs = v.InferOutput<typeof UUIDsSchema>

export const SavingsPlanPaymentOptionListSchema = v.pipe(
  v.array(SavingsPlanPaymentOptionSchema),
  v.metadata({ ref: 'SavingsPlanPaymentOptionList' }),
)

export type SavingsPlanPaymentOptionList = v.InferOutput<typeof SavingsPlanPaymentOptionListSchema>

export const SavingsPlanTypeListSchema = v.pipe(
  v.array(SavingsPlanTypeSchema),
  v.metadata({ ref: 'SavingsPlanTypeList' }),
)

export type SavingsPlanTypeList = v.InferOutput<typeof SavingsPlanTypeListSchema>

export const SavingsPlanRateServiceCodeListSchema = v.pipe(
  v.array(SavingsPlanRateServiceCodeSchema),
  v.metadata({ ref: 'SavingsPlanRateServiceCodeList' }),
)

export type SavingsPlanRateServiceCodeList = v.InferOutput<
  typeof SavingsPlanRateServiceCodeListSchema
>

export const SavingsPlanRateUsageTypeListSchema = v.pipe(
  v.array(SavingsPlanRateUsageTypeSchema),
  v.metadata({ ref: 'SavingsPlanRateUsageTypeList' }),
)

export type SavingsPlanRateUsageTypeList = v.InferOutput<typeof SavingsPlanRateUsageTypeListSchema>

export const SavingsPlanRateOperationListSchema = v.pipe(
  v.array(SavingsPlanRateOperationSchema),
  v.metadata({ ref: 'SavingsPlanRateOperationList' }),
)

export type SavingsPlanRateOperationList = v.InferOutput<typeof SavingsPlanRateOperationListSchema>

export const SavingsPlanOfferingRateFiltersListSchema = v.pipe(
  v.array(SavingsPlanOfferingRateFilterElementSchema),
  v.metadata({ ref: 'SavingsPlanOfferingRateFiltersList' }),
)

export type SavingsPlanOfferingRateFiltersList = v.InferOutput<
  typeof SavingsPlanOfferingRateFiltersListSchema
>

export const PageSizeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
  v.metadata({ ref: 'PageSize' }),
)

export type PageSize = v.InferOutput<typeof PageSizeSchema>

export const DescribeSavingsPlansOfferingRatesRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeSavingsPlansOfferingRatesRequest' }),
)

export type DescribeSavingsPlansOfferingRatesRequest = v.InferOutput<
  typeof DescribeSavingsPlansOfferingRatesRequestSchema
>

export const DurationsListSchema = v.pipe(
  v.array(SavingsPlansDurationSchema),
  v.metadata({ ref: 'DurationsList' }),
)

export type DurationsList = v.InferOutput<typeof DurationsListSchema>

export const SavingsPlanDescriptionsListSchema = v.pipe(
  v.array(SavingsPlanDescriptionSchema),
  v.metadata({ ref: 'SavingsPlanDescriptionsList' }),
)

export type SavingsPlanDescriptionsList = v.InferOutput<typeof SavingsPlanDescriptionsListSchema>

export const SavingsPlanServiceCodeListSchema = v.pipe(
  v.array(SavingsPlanServiceCodeSchema),
  v.metadata({ ref: 'SavingsPlanServiceCodeList' }),
)

export type SavingsPlanServiceCodeList = v.InferOutput<typeof SavingsPlanServiceCodeListSchema>

export const SavingsPlanUsageTypeListSchema = v.pipe(
  v.array(SavingsPlanUsageTypeSchema),
  v.metadata({ ref: 'SavingsPlanUsageTypeList' }),
)

export type SavingsPlanUsageTypeList = v.InferOutput<typeof SavingsPlanUsageTypeListSchema>

export const SavingsPlanOperationListSchema = v.pipe(
  v.array(SavingsPlanOperationSchema),
  v.metadata({ ref: 'SavingsPlanOperationList' }),
)

export type SavingsPlanOperationList = v.InferOutput<typeof SavingsPlanOperationListSchema>

export const SavingsPlanOfferingFiltersListSchema = v.pipe(
  v.array(SavingsPlanOfferingFilterElementSchema),
  v.metadata({ ref: 'SavingsPlanOfferingFiltersList' }),
)

export type SavingsPlanOfferingFiltersList = v.InferOutput<
  typeof SavingsPlanOfferingFiltersListSchema
>

export const DescribeSavingsPlansOfferingsRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeSavingsPlansOfferingsRequest' }),
)

export type DescribeSavingsPlansOfferingsRequest = v.InferOutput<
  typeof DescribeSavingsPlansOfferingsRequestSchema
>

export const SavingsPlanArnListSchema = v.pipe(
  v.pipe(v.array(SavingsPlanArnSchema), v.maxLength(100)),
  v.metadata({ ref: 'SavingsPlanArnList' }),
)

export type SavingsPlanArnList = v.InferOutput<typeof SavingsPlanArnListSchema>

export const SavingsPlanIdListSchema = v.pipe(
  v.array(SavingsPlanIdSchema),
  v.metadata({ ref: 'SavingsPlanIdList' }),
)

export type SavingsPlanIdList = v.InferOutput<typeof SavingsPlanIdListSchema>

export const SavingsPlanStateListSchema = v.pipe(
  v.array(SavingsPlanStateSchema),
  v.metadata({ ref: 'SavingsPlanStateList' }),
)

export type SavingsPlanStateList = v.InferOutput<typeof SavingsPlanStateListSchema>

export const SavingsPlanFilterListSchema = v.pipe(
  v.array(SavingsPlanFilterSchema),
  v.metadata({ ref: 'SavingsPlanFilterList' }),
)

export type SavingsPlanFilterList = v.InferOutput<typeof SavingsPlanFilterListSchema>

export const DescribeSavingsPlansRequestSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DescribeSavingsPlansRequest' }),
)

export type DescribeSavingsPlansRequest = v.InferOutput<typeof DescribeSavingsPlansRequestSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.object({
    resourceArn: v.intersect([
      SavingsPlanArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
    ]),
  }),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const SavingsPlanOfferingPropertyKeySchema = v.pipe(
  v.picklist(['region', 'instanceFamily']),
  v.metadata({ ref: 'SavingsPlanOfferingPropertyKey' }),
)

export type SavingsPlanOfferingPropertyKey = v.InferOutput<
  typeof SavingsPlanOfferingPropertyKeySchema
>

export const SavingsPlanOfferingPropertySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SavingsPlanOfferingProperty' }),
)

export type SavingsPlanOfferingProperty = v.InferOutput<typeof SavingsPlanOfferingPropertySchema>

export const SavingsPlanOfferingPropertyListSchema = v.pipe(
  v.array(SavingsPlanOfferingPropertySchema),
  v.metadata({ ref: 'SavingsPlanOfferingPropertyList' }),
)

export type SavingsPlanOfferingPropertyList = v.InferOutput<
  typeof SavingsPlanOfferingPropertyListSchema
>

export const SavingsPlanOfferingRatePropertySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SavingsPlanOfferingRateProperty' }),
)

export type SavingsPlanOfferingRateProperty = v.InferOutput<
  typeof SavingsPlanOfferingRatePropertySchema
>

export const SavingsPlanOfferingRatePropertyListSchema = v.pipe(
  v.array(SavingsPlanOfferingRatePropertySchema),
  v.metadata({ ref: 'SavingsPlanOfferingRatePropertyList' }),
)

export type SavingsPlanOfferingRatePropertyList = v.InferOutput<
  typeof SavingsPlanOfferingRatePropertyListSchema
>

export const SavingsPlanRatePropertyKeySchema = v.pipe(
  v.picklist(['region', 'instanceType', 'instanceFamily', 'productDescription', 'tenancy']),
  v.metadata({ ref: 'SavingsPlanRatePropertyKey' }),
)

export type SavingsPlanRatePropertyKey = v.InferOutput<typeof SavingsPlanRatePropertyKeySchema>

export const SavingsPlanRatePropertySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SavingsPlanRateProperty' }),
)

export type SavingsPlanRateProperty = v.InferOutput<typeof SavingsPlanRatePropertySchema>

export const SavingsPlanRatePropertyListSchema = v.pipe(
  v.array(SavingsPlanRatePropertySchema),
  v.metadata({ ref: 'SavingsPlanRatePropertyList' }),
)

export type SavingsPlanRatePropertyList = v.InferOutput<typeof SavingsPlanRatePropertyListSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.metadata({ ref: 'TagKeyList' }))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.object({
    resourceArn: v.intersect([
      SavingsPlanArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the resource.')),
    ]),
    tagKeys: v.intersect([TagKeyListSchema, v.pipe(v.any(), v.description('The tag keys.'))]),
  }),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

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
