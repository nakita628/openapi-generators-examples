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

export const SavingsPlanIdSchema = Type.String({ ref: 'SavingsPlanId' })

export type SavingsPlanId = Static<typeof SavingsPlanIdSchema>

export const CreateSavingsPlanResponseSchema = Type.Object(
  {
    savingsPlanId: Type.Optional(
      Type.Intersect([
        SavingsPlanIdSchema,
        Type.Any({ description: 'The ID of the Savings Plan.' }),
      ]),
    ),
  },
  { ref: 'CreateSavingsPlanResponse' },
)

export type CreateSavingsPlanResponse = Static<typeof CreateSavingsPlanResponseSchema>

export const TagValueSchema = Type.String({ ref: 'TagValue' })

export type TagValue = Static<typeof TagValueSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const DeleteQueuedSavingsPlanResponseSchema = Type.Object(
  {},
  { ref: 'DeleteQueuedSavingsPlanResponse' },
)

export type DeleteQueuedSavingsPlanResponse = Static<typeof DeleteQueuedSavingsPlanResponseSchema>

export const AmountSchema = Type.String({ ref: 'Amount' })

export type Amount = Static<typeof AmountSchema>

export const CurrencyCodeSchema = Type.Union([Type.Literal('CNY'), Type.Literal('USD')], {
  ref: 'CurrencyCode',
})

export type CurrencyCode = Static<typeof CurrencyCodeSchema>

export const SavingsPlanRateUnitSchema = Type.Union(
  [Type.Literal('Hrs'), Type.Literal('Lambda-GB-Second'), Type.Literal('Request')],
  { ref: 'SavingsPlanRateUnit' },
)

export type SavingsPlanRateUnit = Static<typeof SavingsPlanRateUnitSchema>

export const SavingsPlanProductTypeSchema = Type.Union(
  [Type.Literal('EC2'), Type.Literal('Fargate'), Type.Literal('Lambda'), Type.Literal('SageMaker')],
  { ref: 'SavingsPlanProductType' },
)

export type SavingsPlanProductType = Static<typeof SavingsPlanProductTypeSchema>

export const SavingsPlanRateServiceCodeSchema = Type.Union(
  [
    Type.Literal('AmazonEC2'),
    Type.Literal('AmazonECS'),
    Type.Literal('AmazonEKS'),
    Type.Literal('AWSLambda'),
    Type.Literal('AmazonSageMaker'),
  ],
  { ref: 'SavingsPlanRateServiceCode' },
)

export type SavingsPlanRateServiceCode = Static<typeof SavingsPlanRateServiceCodeSchema>

export const SavingsPlanRateUsageTypeSchema = Type.String({
  ref: 'SavingsPlanRateUsageType',
  pattern: '^[a-zA-Z0-9_ \\/.:-]+$',
  maxLength: 255,
})

export type SavingsPlanRateUsageType = Static<typeof SavingsPlanRateUsageTypeSchema>

export const SavingsPlanRateOperationSchema = Type.String({
  ref: 'SavingsPlanRateOperation',
  pattern: '^[a-zA-Z0-9_ \\/.:-]*$',
  maxLength: 255,
})

export type SavingsPlanRateOperation = Static<typeof SavingsPlanRateOperationSchema>

export const SavingsPlanRateSchema = Type.Object(
  {
    rate: Type.Optional(Type.Intersect([AmountSchema, Type.Any({ description: 'The rate.' })])),
    currency: Type.Optional(
      Type.Intersect([CurrencyCodeSchema, Type.Any({ description: 'The currency.' })]),
    ),
    unit: Type.Optional(
      Type.Intersect([SavingsPlanRateUnitSchema, Type.Any({ description: 'The unit.' })]),
    ),
    productType: Type.Optional(
      Type.Intersect([
        SavingsPlanProductTypeSchema,
        Type.Any({ description: 'The product type.' }),
      ]),
    ),
    serviceCode: Type.Optional(
      Type.Intersect([SavingsPlanRateServiceCodeSchema, Type.Any({ description: 'The service.' })]),
    ),
    usageType: Type.Optional(
      Type.Intersect([
        SavingsPlanRateUsageTypeSchema,
        Type.Any({ description: 'The usage details of the line item in the billing report.' }),
      ]),
    ),
    operation: Type.Optional(
      Type.Intersect([
        SavingsPlanRateOperationSchema,
        Type.Any({
          description: 'The specific AWS operation for the line item in the billing report.',
        }),
      ]),
    ),
    properties: Type.Optional(Type.Any({ description: 'The properties.' })),
  },
  { ref: 'SavingsPlanRate', description: 'Information about a Savings Plan rate.' },
)

export type SavingsPlanRate = Static<typeof SavingsPlanRateSchema>

export const SavingsPlanRateListSchema = Type.Array(SavingsPlanRateSchema, {
  ref: 'SavingsPlanRateList',
})

export type SavingsPlanRateList = Static<typeof SavingsPlanRateListSchema>

export const PaginationTokenSchema = Type.String({
  ref: 'PaginationToken',
  pattern: '^[A-Za-z0-9/=\\+]+$',
  maxLength: 1024,
})

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const DescribeSavingsPlanRatesResponseSchema = Type.Object(
  {
    savingsPlanId: Type.Optional(
      Type.Intersect([
        SavingsPlanIdSchema,
        Type.Any({ description: 'The ID of the Savings Plan.' }),
      ]),
    ),
    searchResults: Type.Optional(
      Type.Intersect([
        SavingsPlanRateListSchema,
        Type.Any({ description: 'Information about the Savings Plans rates.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeSavingsPlanRatesResponse' },
)

export type DescribeSavingsPlanRatesResponse = Static<typeof DescribeSavingsPlanRatesResponseSchema>

export const SavingsPlanRateFilterNameSchema = Type.Union(
  [
    Type.Literal('region'),
    Type.Literal('instanceType'),
    Type.Literal('productDescription'),
    Type.Literal('tenancy'),
    Type.Literal('productType'),
    Type.Literal('serviceCode'),
    Type.Literal('usageType'),
    Type.Literal('operation'),
  ],
  { ref: 'SavingsPlanRateFilterName' },
)

export type SavingsPlanRateFilterName = Static<typeof SavingsPlanRateFilterNameSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const ListOfStringsSchema = Type.Array(StringSchema, { ref: 'ListOfStrings' })

export type ListOfStrings = Static<typeof ListOfStringsSchema>

export const SavingsPlanRateFilterSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        SavingsPlanRateFilterNameSchema,
        Type.Any({ description: 'The filter name.' }),
      ]),
    ),
    values: Type.Optional(
      Type.Intersect([ListOfStringsSchema, Type.Any({ description: 'The filter values.' })]),
    ),
  },
  { ref: 'SavingsPlanRateFilter', description: 'Information about a filter.' },
)

export type SavingsPlanRateFilter = Static<typeof SavingsPlanRateFilterSchema>

export const SavingsPlanOfferingIdSchema = Type.String({ ref: 'SavingsPlanOfferingId' })

export type SavingsPlanOfferingId = Static<typeof SavingsPlanOfferingIdSchema>

export const SavingsPlanArnSchema = Type.String({
  ref: 'SavingsPlanArn',
  pattern:
    'arn:aws:[a-z]+:([a-z]{2}-[a-z]+-\\d{1}|):(\\d{12}):savingsplan\\/([0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$',
})

export type SavingsPlanArn = Static<typeof SavingsPlanArnSchema>

export const SavingsPlanStateSchema = Type.Union(
  [
    Type.Literal('payment-pending'),
    Type.Literal('payment-failed'),
    Type.Literal('active'),
    Type.Literal('retired'),
    Type.Literal('queued'),
    Type.Literal('queued-deleted'),
  ],
  { ref: 'SavingsPlanState' },
)

export type SavingsPlanState = Static<typeof SavingsPlanStateSchema>

export const RegionSchema = Type.String({ ref: 'Region' })

export type Region = Static<typeof RegionSchema>

export const EC2InstanceFamilySchema = Type.String({ ref: 'EC2InstanceFamily' })

export type EC2InstanceFamily = Static<typeof EC2InstanceFamilySchema>

export const SavingsPlanTypeSchema = Type.Union(
  [Type.Literal('Compute'), Type.Literal('EC2Instance'), Type.Literal('SageMaker')],
  { ref: 'SavingsPlanType' },
)

export type SavingsPlanType = Static<typeof SavingsPlanTypeSchema>

export const SavingsPlanPaymentOptionSchema = Type.Union(
  [Type.Literal('All Upfront'), Type.Literal('Partial Upfront'), Type.Literal('No Upfront')],
  { ref: 'SavingsPlanPaymentOption' },
)

export type SavingsPlanPaymentOption = Static<typeof SavingsPlanPaymentOptionSchema>

export const SavingsPlanProductTypeListSchema = Type.Array(SavingsPlanProductTypeSchema, {
  ref: 'SavingsPlanProductTypeList',
})

export type SavingsPlanProductTypeList = Static<typeof SavingsPlanProductTypeListSchema>

export const TermDurationInSecondsSchema = Type.Integer({ ref: 'TermDurationInSeconds' })

export type TermDurationInSeconds = Static<typeof TermDurationInSecondsSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, { ref: 'TagMap' })

export type TagMap = Static<typeof TagMapSchema>

export const SavingsPlanSchema = Type.Object(
  {
    offeringId: Type.Optional(
      Type.Intersect([
        SavingsPlanOfferingIdSchema,
        Type.Any({ description: 'The ID of the offering.' }),
      ]),
    ),
    savingsPlanId: Type.Optional(
      Type.Intersect([
        SavingsPlanIdSchema,
        Type.Any({ description: 'The ID of the Savings Plan.' }),
      ]),
    ),
    savingsPlanArn: Type.Optional(
      Type.Intersect([
        SavingsPlanArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the Savings Plan.' }),
      ]),
    ),
    description: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The description.' })]),
    ),
    start: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The start time.' })]),
    ),
    end: Type.Optional(Type.Intersect([StringSchema, Type.Any({ description: 'The end time.' })])),
    state: Type.Optional(
      Type.Intersect([SavingsPlanStateSchema, Type.Any({ description: 'The state.' })]),
    ),
    region: Type.Optional(
      Type.Intersect([RegionSchema, Type.Any({ description: 'The AWS Region.' })]),
    ),
    ec2InstanceFamily: Type.Optional(
      Type.Intersect([
        EC2InstanceFamilySchema,
        Type.Any({ description: 'The EC2 instance family.' }),
      ]),
    ),
    savingsPlanType: Type.Optional(
      Type.Intersect([SavingsPlanTypeSchema, Type.Any({ description: 'The plan type.' })]),
    ),
    paymentOption: Type.Optional(
      Type.Intersect([
        SavingsPlanPaymentOptionSchema,
        Type.Any({ description: 'The payment option.' }),
      ]),
    ),
    productTypes: Type.Optional(
      Type.Intersect([
        SavingsPlanProductTypeListSchema,
        Type.Any({ description: 'The product types.' }),
      ]),
    ),
    currency: Type.Optional(
      Type.Intersect([CurrencyCodeSchema, Type.Any({ description: 'The currency.' })]),
    ),
    commitment: Type.Optional(
      Type.Intersect([AmountSchema, Type.Any({ description: 'The hourly commitment, in USD.' })]),
    ),
    upfrontPaymentAmount: Type.Optional(
      Type.Intersect([AmountSchema, Type.Any({ description: 'The up-front payment amount.' })]),
    ),
    recurringPaymentAmount: Type.Optional(
      Type.Intersect([AmountSchema, Type.Any({ description: 'The recurring payment amount.' })]),
    ),
    termDurationInSeconds: Type.Optional(
      Type.Intersect([
        TermDurationInSecondsSchema,
        Type.Any({ description: 'The duration of the term, in seconds.' }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([TagMapSchema, Type.Any({ description: 'One or more tags.' })]),
    ),
  },
  { ref: 'SavingsPlan', description: 'Information about a Savings Plan.' },
)

export type SavingsPlan = Static<typeof SavingsPlanSchema>

export const SavingsPlanListSchema = Type.Array(SavingsPlanSchema, { ref: 'SavingsPlanList' })

export type SavingsPlanList = Static<typeof SavingsPlanListSchema>

export const DescribeSavingsPlansResponseSchema = Type.Object(
  {
    savingsPlans: Type.Optional(
      Type.Intersect([
        SavingsPlanListSchema,
        Type.Any({ description: 'Information about the Savings Plans.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeSavingsPlansResponse' },
)

export type DescribeSavingsPlansResponse = Static<typeof DescribeSavingsPlansResponseSchema>

export const SavingsPlansFilterNameSchema = Type.Union(
  [
    Type.Literal('region'),
    Type.Literal('ec2-instance-family'),
    Type.Literal('commitment'),
    Type.Literal('upfront'),
    Type.Literal('term'),
    Type.Literal('savings-plan-type'),
    Type.Literal('payment-option'),
    Type.Literal('start'),
    Type.Literal('end'),
  ],
  { ref: 'SavingsPlansFilterName' },
)

export type SavingsPlansFilterName = Static<typeof SavingsPlansFilterNameSchema>

export const SavingsPlanFilterSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([SavingsPlansFilterNameSchema, Type.Any({ description: 'The filter name.' })]),
    ),
    values: Type.Optional(
      Type.Intersect([ListOfStringsSchema, Type.Any({ description: 'The filter value.' })]),
    ),
  },
  { ref: 'SavingsPlanFilter', description: 'Information about a filter.' },
)

export type SavingsPlanFilter = Static<typeof SavingsPlanFilterSchema>

export const UUIDSchema = Type.String({ ref: 'UUID', pattern: '[a-f0-9]+(-[a-f0-9]+)*' })

export type UUID = Static<typeof UUIDSchema>

export const SavingsPlansDurationSchema = Type.Integer({ ref: 'SavingsPlansDuration', minimum: 0 })

export type SavingsPlansDuration = Static<typeof SavingsPlansDurationSchema>

export const SavingsPlanDescriptionSchema = Type.String({
  ref: 'SavingsPlanDescription',
  pattern: '^[a-zA-Z0-9_\\- ]+$',
})

export type SavingsPlanDescription = Static<typeof SavingsPlanDescriptionSchema>

export const ParentSavingsPlanOfferingSchema = Type.Object(
  {
    offeringId: Type.Optional(
      Type.Intersect([UUIDSchema, Type.Any({ description: 'The ID of the offering.' })]),
    ),
    paymentOption: Type.Optional(
      Type.Intersect([
        SavingsPlanPaymentOptionSchema,
        Type.Any({ description: 'The payment option.' }),
      ]),
    ),
    planType: Type.Optional(
      Type.Intersect([SavingsPlanTypeSchema, Type.Any({ description: 'The plan type.' })]),
    ),
    durationSeconds: Type.Optional(
      Type.Intersect([
        SavingsPlansDurationSchema,
        Type.Any({ description: 'The duration, in seconds.' }),
      ]),
    ),
    currency: Type.Optional(
      Type.Intersect([CurrencyCodeSchema, Type.Any({ description: 'The currency.' })]),
    ),
    planDescription: Type.Optional(
      Type.Intersect([SavingsPlanDescriptionSchema, Type.Any({ description: 'The description.' })]),
    ),
  },
  { ref: 'ParentSavingsPlanOffering', description: 'Information about a Savings Plan offering.' },
)

export type ParentSavingsPlanOffering = Static<typeof ParentSavingsPlanOfferingSchema>

export const SavingsPlanRatePricePerUnitSchema = Type.String({ ref: 'SavingsPlanRatePricePerUnit' })

export type SavingsPlanRatePricePerUnit = Static<typeof SavingsPlanRatePricePerUnitSchema>

export const SavingsPlanOfferingRateSchema = Type.Object(
  {
    savingsPlanOffering: Type.Optional(
      Type.Intersect([
        ParentSavingsPlanOfferingSchema,
        Type.Any({ description: 'The Savings Plan offering.' }),
      ]),
    ),
    rate: Type.Optional(
      Type.Intersect([
        SavingsPlanRatePricePerUnitSchema,
        Type.Any({ description: 'The Savings Plan rate.' }),
      ]),
    ),
    unit: Type.Optional(
      Type.Intersect([SavingsPlanRateUnitSchema, Type.Any({ description: 'The unit.' })]),
    ),
    productType: Type.Optional(
      Type.Intersect([
        SavingsPlanProductTypeSchema,
        Type.Any({ description: 'The product type.' }),
      ]),
    ),
    serviceCode: Type.Optional(
      Type.Intersect([SavingsPlanRateServiceCodeSchema, Type.Any({ description: 'The service.' })]),
    ),
    usageType: Type.Optional(
      Type.Intersect([
        SavingsPlanRateUsageTypeSchema,
        Type.Any({ description: 'The usage details of the line item in the billing report.' }),
      ]),
    ),
    operation: Type.Optional(
      Type.Intersect([
        SavingsPlanRateOperationSchema,
        Type.Any({
          description: 'The specific AWS operation for the line item in the billing report.',
        }),
      ]),
    ),
    properties: Type.Optional(Type.Any({ description: 'The properties.' })),
  },
  {
    ref: 'SavingsPlanOfferingRate',
    description: 'Information about a Savings Plan offering rate.',
  },
)

export type SavingsPlanOfferingRate = Static<typeof SavingsPlanOfferingRateSchema>

export const SavingsPlanOfferingRatesListSchema = Type.Array(SavingsPlanOfferingRateSchema, {
  ref: 'SavingsPlanOfferingRatesList',
})

export type SavingsPlanOfferingRatesList = Static<typeof SavingsPlanOfferingRatesListSchema>

export const DescribeSavingsPlansOfferingRatesResponseSchema = Type.Object(
  {
    searchResults: Type.Optional(
      Type.Intersect([
        SavingsPlanOfferingRatesListSchema,
        Type.Any({ description: 'Information about the Savings Plans offering rates.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeSavingsPlansOfferingRatesResponse' },
)

export type DescribeSavingsPlansOfferingRatesResponse = Static<
  typeof DescribeSavingsPlansOfferingRatesResponseSchema
>

export const SavingsPlanRateFilterAttributeSchema = Type.Union(
  [
    Type.Literal('region'),
    Type.Literal('instanceFamily'),
    Type.Literal('instanceType'),
    Type.Literal('productDescription'),
    Type.Literal('tenancy'),
    Type.Literal('productId'),
  ],
  { ref: 'SavingsPlanRateFilterAttribute' },
)

export type SavingsPlanRateFilterAttribute = Static<typeof SavingsPlanRateFilterAttributeSchema>

export const JsonSafeFilterValueStringSchema = Type.String({
  ref: 'JsonSafeFilterValueString',
  pattern: '^[a-zA-Z0-9_ \\/.\\:\\-\\(\\)]+$',
})

export type JsonSafeFilterValueString = Static<typeof JsonSafeFilterValueStringSchema>

export const FilterValuesListSchema = Type.Array(JsonSafeFilterValueStringSchema, {
  ref: 'FilterValuesList',
})

export type FilterValuesList = Static<typeof FilterValuesListSchema>

export const SavingsPlanOfferingRateFilterElementSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        SavingsPlanRateFilterAttributeSchema,
        Type.Any({ description: 'The filter name.' }),
      ]),
    ),
    values: Type.Optional(
      Type.Intersect([FilterValuesListSchema, Type.Any({ description: 'The filter values.' })]),
    ),
  },
  { ref: 'SavingsPlanOfferingRateFilterElement', description: 'Information about a filter.' },
)

export type SavingsPlanOfferingRateFilterElement = Static<
  typeof SavingsPlanOfferingRateFilterElementSchema
>

export const SavingsPlanServiceCodeSchema = Type.String({
  ref: 'SavingsPlanServiceCode',
  pattern: '^[a-zA-Z]+$',
  maxLength: 255,
})

export type SavingsPlanServiceCode = Static<typeof SavingsPlanServiceCodeSchema>

export const SavingsPlanUsageTypeSchema = Type.String({
  ref: 'SavingsPlanUsageType',
  pattern: '^[a-zA-Z0-9_ \\/.:-]+$',
  maxLength: 255,
})

export type SavingsPlanUsageType = Static<typeof SavingsPlanUsageTypeSchema>

export const SavingsPlanOperationSchema = Type.String({
  ref: 'SavingsPlanOperation',
  pattern: '^[a-zA-Z0-9_ \\/.:-]*$',
  maxLength: 255,
})

export type SavingsPlanOperation = Static<typeof SavingsPlanOperationSchema>

export const SavingsPlanOfferingSchema = Type.Object(
  {
    offeringId: Type.Optional(
      Type.Intersect([UUIDSchema, Type.Any({ description: 'The ID of the offering.' })]),
    ),
    productTypes: Type.Optional(
      Type.Intersect([
        SavingsPlanProductTypeListSchema,
        Type.Any({ description: 'The product type.' }),
      ]),
    ),
    planType: Type.Optional(
      Type.Intersect([SavingsPlanTypeSchema, Type.Any({ description: 'The plan type.' })]),
    ),
    description: Type.Optional(
      Type.Intersect([SavingsPlanDescriptionSchema, Type.Any({ description: 'The description.' })]),
    ),
    paymentOption: Type.Optional(
      Type.Intersect([
        SavingsPlanPaymentOptionSchema,
        Type.Any({ description: 'The payment option.' }),
      ]),
    ),
    durationSeconds: Type.Optional(
      Type.Intersect([
        SavingsPlansDurationSchema,
        Type.Any({ description: 'The duration, in seconds.' }),
      ]),
    ),
    currency: Type.Optional(
      Type.Intersect([CurrencyCodeSchema, Type.Any({ description: 'The currency.' })]),
    ),
    serviceCode: Type.Optional(
      Type.Intersect([SavingsPlanServiceCodeSchema, Type.Any({ description: 'The service.' })]),
    ),
    usageType: Type.Optional(
      Type.Intersect([
        SavingsPlanUsageTypeSchema,
        Type.Any({ description: 'The usage details of the line item in the billing report.' }),
      ]),
    ),
    operation: Type.Optional(
      Type.Intersect([
        SavingsPlanOperationSchema,
        Type.Any({
          description: 'The specific AWS operation for the line item in the billing report.',
        }),
      ]),
    ),
    properties: Type.Optional(Type.Any({ description: 'The properties.' })),
  },
  { ref: 'SavingsPlanOffering', description: 'Information about a Savings Plan offering.' },
)

export type SavingsPlanOffering = Static<typeof SavingsPlanOfferingSchema>

export const SavingsPlanOfferingsListSchema = Type.Array(SavingsPlanOfferingSchema, {
  ref: 'SavingsPlanOfferingsList',
})

export type SavingsPlanOfferingsList = Static<typeof SavingsPlanOfferingsListSchema>

export const DescribeSavingsPlansOfferingsResponseSchema = Type.Object(
  {
    searchResults: Type.Optional(
      Type.Intersect([
        SavingsPlanOfferingsListSchema,
        Type.Any({ description: 'Information about the Savings Plans offerings.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The token to use to retrieve the next page of results. This value is null when there are no more results to return.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeSavingsPlansOfferingsResponse' },
)

export type DescribeSavingsPlansOfferingsResponse = Static<
  typeof DescribeSavingsPlansOfferingsResponseSchema
>

export const SavingsPlanOfferingFilterAttributeSchema = Type.Union(
  [Type.Literal('region'), Type.Literal('instanceFamily')],
  { ref: 'SavingsPlanOfferingFilterAttribute' },
)

export type SavingsPlanOfferingFilterAttribute = Static<
  typeof SavingsPlanOfferingFilterAttributeSchema
>

export const SavingsPlanOfferingFilterElementSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        SavingsPlanOfferingFilterAttributeSchema,
        Type.Any({ description: 'The filter name.' }),
      ]),
    ),
    values: Type.Optional(
      Type.Intersect([FilterValuesListSchema, Type.Any({ description: 'The filter values.' })]),
    ),
  },
  { ref: 'SavingsPlanOfferingFilterElement', description: 'Information about a filter.' },
)

export type SavingsPlanOfferingFilterElement = Static<typeof SavingsPlanOfferingFilterElementSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([TagMapSchema, Type.Any({ description: 'Information about the tags.' })]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey' })

export type TagKey = Static<typeof TagKeySchema>

export const ClientTokenSchema = Type.String({ ref: 'ClientToken' })

export type ClientToken = Static<typeof ClientTokenSchema>

export const DateTimeSchema = Type.String({ ref: 'DateTime', format: 'date-time' })

export type DateTime = Static<typeof DateTimeSchema>

export const CreateSavingsPlanRequestSchema = Type.Object(
  {
    savingsPlanOfferingId: Type.Intersect([
      SavingsPlanOfferingIdSchema,
      Type.Any({ description: 'The ID of the offering.' }),
    ]),
    commitment: Type.Intersect([
      AmountSchema,
      Type.Any({
        description:
          'The hourly commitment, in USD. This is a value between 0.001 and 1 million. You cannot specify more than five digits after the decimal point.',
      }),
    ]),
    upfrontPaymentAmount: Type.Optional(
      Type.Intersect([
        AmountSchema,
        Type.Any({
          description:
            'The up-front payment amount. This is a whole number between 50 and 99 percent of the total value of the Savings Plan. This parameter is supported only if the payment option is <code>Partial Upfront</code>.',
        }),
      ]),
    ),
    purchaseTime: Type.Optional(
      Type.Intersect([
        DateTimeSchema,
        Type.Any({
          description:
            'The time at which to purchase the Savings Plan, in UTC format (YYYY-MM-DDTHH:MM:SSZ).',
        }),
      ]),
    ),
    clientToken: Type.Optional(
      Type.Intersect([
        ClientTokenSchema,
        Type.Any({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([TagMapSchema, Type.Any({ description: 'One or more tags.' })]),
    ),
  },
  { ref: 'CreateSavingsPlanRequest' },
)

export type CreateSavingsPlanRequest = Static<typeof CreateSavingsPlanRequestSchema>

export const CurrencyListSchema = Type.Array(CurrencyCodeSchema, { ref: 'CurrencyList' })

export type CurrencyList = Static<typeof CurrencyListSchema>

export const DeleteQueuedSavingsPlanRequestSchema = Type.Object(
  {
    savingsPlanId: Type.Intersect([
      SavingsPlanIdSchema,
      Type.Any({ description: 'The ID of the Savings Plan.' }),
    ]),
  },
  { ref: 'DeleteQueuedSavingsPlanRequest' },
)

export type DeleteQueuedSavingsPlanRequest = Static<typeof DeleteQueuedSavingsPlanRequestSchema>

export const SavingsPlanRateFilterListSchema = Type.Array(SavingsPlanRateFilterSchema, {
  ref: 'SavingsPlanRateFilterList',
})

export type SavingsPlanRateFilterList = Static<typeof SavingsPlanRateFilterListSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 1000 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const DescribeSavingsPlanRatesRequestSchema = Type.Object(
  {
    savingsPlanId: Type.Intersect([
      SavingsPlanIdSchema,
      Type.Any({ description: 'The ID of the Savings Plan.' }),
    ]),
    filters: Type.Optional(
      Type.Intersect([SavingsPlanRateFilterListSchema, Type.Any({ description: 'The filters.' })]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'The token for the next page of results.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeSavingsPlanRatesRequest' },
)

export type DescribeSavingsPlanRatesRequest = Static<typeof DescribeSavingsPlanRatesRequestSchema>

export const UUIDsSchema = Type.Array(UUIDSchema, { ref: 'UUIDs' })

export type UUIDs = Static<typeof UUIDsSchema>

export const SavingsPlanPaymentOptionListSchema = Type.Array(SavingsPlanPaymentOptionSchema, {
  ref: 'SavingsPlanPaymentOptionList',
})

export type SavingsPlanPaymentOptionList = Static<typeof SavingsPlanPaymentOptionListSchema>

export const SavingsPlanTypeListSchema = Type.Array(SavingsPlanTypeSchema, {
  ref: 'SavingsPlanTypeList',
})

export type SavingsPlanTypeList = Static<typeof SavingsPlanTypeListSchema>

export const SavingsPlanRateServiceCodeListSchema = Type.Array(SavingsPlanRateServiceCodeSchema, {
  ref: 'SavingsPlanRateServiceCodeList',
})

export type SavingsPlanRateServiceCodeList = Static<typeof SavingsPlanRateServiceCodeListSchema>

export const SavingsPlanRateUsageTypeListSchema = Type.Array(SavingsPlanRateUsageTypeSchema, {
  ref: 'SavingsPlanRateUsageTypeList',
})

export type SavingsPlanRateUsageTypeList = Static<typeof SavingsPlanRateUsageTypeListSchema>

export const SavingsPlanRateOperationListSchema = Type.Array(SavingsPlanRateOperationSchema, {
  ref: 'SavingsPlanRateOperationList',
})

export type SavingsPlanRateOperationList = Static<typeof SavingsPlanRateOperationListSchema>

export const SavingsPlanOfferingRateFiltersListSchema = Type.Array(
  SavingsPlanOfferingRateFilterElementSchema,
  { ref: 'SavingsPlanOfferingRateFiltersList' },
)

export type SavingsPlanOfferingRateFiltersList = Static<
  typeof SavingsPlanOfferingRateFiltersListSchema
>

export const PageSizeSchema = Type.Integer({ ref: 'PageSize', minimum: 0, maximum: 1000 })

export type PageSize = Static<typeof PageSizeSchema>

export const DescribeSavingsPlansOfferingRatesRequestSchema = Type.Object(
  {
    savingsPlanOfferingIds: Type.Optional(
      Type.Intersect([UUIDsSchema, Type.Any({ description: 'The IDs of the offerings.' })]),
    ),
    savingsPlanPaymentOptions: Type.Optional(
      Type.Intersect([
        SavingsPlanPaymentOptionListSchema,
        Type.Any({ description: 'The payment options.' }),
      ]),
    ),
    savingsPlanTypes: Type.Optional(
      Type.Intersect([SavingsPlanTypeListSchema, Type.Any({ description: 'The plan types.' })]),
    ),
    products: Type.Optional(
      Type.Intersect([
        SavingsPlanProductTypeListSchema,
        Type.Any({ description: 'The AWS products.' }),
      ]),
    ),
    serviceCodes: Type.Optional(
      Type.Intersect([
        SavingsPlanRateServiceCodeListSchema,
        Type.Any({ description: 'The services.' }),
      ]),
    ),
    usageTypes: Type.Optional(
      Type.Intersect([
        SavingsPlanRateUsageTypeListSchema,
        Type.Any({ description: 'The usage details of the line item in the billing report.' }),
      ]),
    ),
    operations: Type.Optional(
      Type.Intersect([
        SavingsPlanRateOperationListSchema,
        Type.Any({
          description: 'The specific AWS operation for the line item in the billing report.',
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        SavingsPlanOfferingRateFiltersListSchema,
        Type.Any({ description: 'The filters.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'The token for the next page of results.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({
          description:
            'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeSavingsPlansOfferingRatesRequest' },
)

export type DescribeSavingsPlansOfferingRatesRequest = Static<
  typeof DescribeSavingsPlansOfferingRatesRequestSchema
>

export const DurationsListSchema = Type.Array(SavingsPlansDurationSchema, { ref: 'DurationsList' })

export type DurationsList = Static<typeof DurationsListSchema>

export const SavingsPlanDescriptionsListSchema = Type.Array(SavingsPlanDescriptionSchema, {
  ref: 'SavingsPlanDescriptionsList',
})

export type SavingsPlanDescriptionsList = Static<typeof SavingsPlanDescriptionsListSchema>

export const SavingsPlanServiceCodeListSchema = Type.Array(SavingsPlanServiceCodeSchema, {
  ref: 'SavingsPlanServiceCodeList',
})

export type SavingsPlanServiceCodeList = Static<typeof SavingsPlanServiceCodeListSchema>

export const SavingsPlanUsageTypeListSchema = Type.Array(SavingsPlanUsageTypeSchema, {
  ref: 'SavingsPlanUsageTypeList',
})

export type SavingsPlanUsageTypeList = Static<typeof SavingsPlanUsageTypeListSchema>

export const SavingsPlanOperationListSchema = Type.Array(SavingsPlanOperationSchema, {
  ref: 'SavingsPlanOperationList',
})

export type SavingsPlanOperationList = Static<typeof SavingsPlanOperationListSchema>

export const SavingsPlanOfferingFiltersListSchema = Type.Array(
  SavingsPlanOfferingFilterElementSchema,
  { ref: 'SavingsPlanOfferingFiltersList' },
)

export type SavingsPlanOfferingFiltersList = Static<typeof SavingsPlanOfferingFiltersListSchema>

export const DescribeSavingsPlansOfferingsRequestSchema = Type.Object(
  {
    offeringIds: Type.Optional(
      Type.Intersect([UUIDsSchema, Type.Any({ description: 'The IDs of the offerings.' })]),
    ),
    paymentOptions: Type.Optional(
      Type.Intersect([
        SavingsPlanPaymentOptionListSchema,
        Type.Any({ description: 'The payment options.' }),
      ]),
    ),
    productType: Type.Optional(
      Type.Intersect([
        SavingsPlanProductTypeSchema,
        Type.Any({ description: 'The product type.' }),
      ]),
    ),
    planTypes: Type.Optional(
      Type.Intersect([SavingsPlanTypeListSchema, Type.Any({ description: 'The plan type.' })]),
    ),
    durations: Type.Optional(
      Type.Intersect([
        DurationsListSchema,
        Type.Any({ description: 'The durations, in seconds.' }),
      ]),
    ),
    currencies: Type.Optional(
      Type.Intersect([CurrencyListSchema, Type.Any({ description: 'The currencies.' })]),
    ),
    descriptions: Type.Optional(
      Type.Intersect([
        SavingsPlanDescriptionsListSchema,
        Type.Any({ description: 'The descriptions.' }),
      ]),
    ),
    serviceCodes: Type.Optional(
      Type.Intersect([
        SavingsPlanServiceCodeListSchema,
        Type.Any({ description: 'The services.' }),
      ]),
    ),
    usageTypes: Type.Optional(
      Type.Intersect([
        SavingsPlanUsageTypeListSchema,
        Type.Any({ description: 'The usage details of the line item in the billing report.' }),
      ]),
    ),
    operations: Type.Optional(
      Type.Intersect([
        SavingsPlanOperationListSchema,
        Type.Any({
          description: 'The specific AWS operation for the line item in the billing report.',
        }),
      ]),
    ),
    filters: Type.Optional(
      Type.Intersect([
        SavingsPlanOfferingFiltersListSchema,
        Type.Any({ description: 'The filters.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'The token for the next page of results.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        PageSizeSchema,
        Type.Any({
          description:
            'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeSavingsPlansOfferingsRequest' },
)

export type DescribeSavingsPlansOfferingsRequest = Static<
  typeof DescribeSavingsPlansOfferingsRequestSchema
>

export const SavingsPlanArnListSchema = Type.Array(SavingsPlanArnSchema, {
  ref: 'SavingsPlanArnList',
  maxItems: 100,
})

export type SavingsPlanArnList = Static<typeof SavingsPlanArnListSchema>

export const SavingsPlanIdListSchema = Type.Array(SavingsPlanIdSchema, { ref: 'SavingsPlanIdList' })

export type SavingsPlanIdList = Static<typeof SavingsPlanIdListSchema>

export const SavingsPlanStateListSchema = Type.Array(SavingsPlanStateSchema, {
  ref: 'SavingsPlanStateList',
})

export type SavingsPlanStateList = Static<typeof SavingsPlanStateListSchema>

export const SavingsPlanFilterListSchema = Type.Array(SavingsPlanFilterSchema, {
  ref: 'SavingsPlanFilterList',
})

export type SavingsPlanFilterList = Static<typeof SavingsPlanFilterListSchema>

export const DescribeSavingsPlansRequestSchema = Type.Object(
  {
    savingsPlanArns: Type.Optional(
      Type.Intersect([
        SavingsPlanArnListSchema,
        Type.Any({ description: 'The Amazon Resource Names (ARN) of the Savings Plans.' }),
      ]),
    ),
    savingsPlanIds: Type.Optional(
      Type.Intersect([
        SavingsPlanIdListSchema,
        Type.Any({ description: 'The IDs of the Savings Plans.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({ description: 'The token for the next page of results.' }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
        }),
      ]),
    ),
    states: Type.Optional(
      Type.Intersect([SavingsPlanStateListSchema, Type.Any({ description: 'The states.' })]),
    ),
    filters: Type.Optional(
      Type.Intersect([SavingsPlanFilterListSchema, Type.Any({ description: 'The filters.' })]),
    ),
  },
  { ref: 'DescribeSavingsPlansRequest' },
)

export type DescribeSavingsPlansRequest = Static<typeof DescribeSavingsPlansRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      SavingsPlanArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const SavingsPlanOfferingPropertyKeySchema = Type.Union(
  [Type.Literal('region'), Type.Literal('instanceFamily')],
  { ref: 'SavingsPlanOfferingPropertyKey' },
)

export type SavingsPlanOfferingPropertyKey = Static<typeof SavingsPlanOfferingPropertyKeySchema>

export const SavingsPlanOfferingPropertySchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        SavingsPlanOfferingPropertyKeySchema,
        Type.Any({ description: 'The property name.' }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        JsonSafeFilterValueStringSchema,
        Type.Any({ description: 'The property value.' }),
      ]),
    ),
  },
  { ref: 'SavingsPlanOfferingProperty', description: 'Information about a property.' },
)

export type SavingsPlanOfferingProperty = Static<typeof SavingsPlanOfferingPropertySchema>

export const SavingsPlanOfferingPropertyListSchema = Type.Array(SavingsPlanOfferingPropertySchema, {
  ref: 'SavingsPlanOfferingPropertyList',
})

export type SavingsPlanOfferingPropertyList = Static<typeof SavingsPlanOfferingPropertyListSchema>

export const SavingsPlanOfferingRatePropertySchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        JsonSafeFilterValueStringSchema,
        Type.Any({ description: 'The property name.' }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        JsonSafeFilterValueStringSchema,
        Type.Any({ description: 'The property value.' }),
      ]),
    ),
  },
  { ref: 'SavingsPlanOfferingRateProperty', description: 'Information about a property.' },
)

export type SavingsPlanOfferingRateProperty = Static<typeof SavingsPlanOfferingRatePropertySchema>

export const SavingsPlanOfferingRatePropertyListSchema = Type.Array(
  SavingsPlanOfferingRatePropertySchema,
  { ref: 'SavingsPlanOfferingRatePropertyList' },
)

export type SavingsPlanOfferingRatePropertyList = Static<
  typeof SavingsPlanOfferingRatePropertyListSchema
>

export const SavingsPlanRatePropertyKeySchema = Type.Union(
  [
    Type.Literal('region'),
    Type.Literal('instanceType'),
    Type.Literal('instanceFamily'),
    Type.Literal('productDescription'),
    Type.Literal('tenancy'),
  ],
  { ref: 'SavingsPlanRatePropertyKey' },
)

export type SavingsPlanRatePropertyKey = Static<typeof SavingsPlanRatePropertyKeySchema>

export const SavingsPlanRatePropertySchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        SavingsPlanRatePropertyKeySchema,
        Type.Any({ description: 'The property name.' }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        JsonSafeFilterValueStringSchema,
        Type.Any({ description: 'The property value.' }),
      ]),
    ),
  },
  { ref: 'SavingsPlanRateProperty', description: 'Information about a property.' },
)

export type SavingsPlanRateProperty = Static<typeof SavingsPlanRatePropertySchema>

export const SavingsPlanRatePropertyListSchema = Type.Array(SavingsPlanRatePropertySchema, {
  ref: 'SavingsPlanRatePropertyList',
})

export type SavingsPlanRatePropertyList = Static<typeof SavingsPlanRatePropertyListSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { ref: 'TagKeyList' })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      SavingsPlanArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
    ]),
    tags: Type.Intersect([
      TagMapSchema,
      Type.Any({
        description:
          'One or more tags. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    resourceArn: Type.Intersect([
      SavingsPlanArnSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
    ]),
    tagKeys: Type.Intersect([TagKeyListSchema, Type.Any({ description: 'The tag keys.' })]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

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
