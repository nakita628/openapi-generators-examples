import { Type, type Static } from 'typebox'

export const SavingsPlanIdSchema = Type.String()

export type SavingsPlanId = Static<typeof SavingsPlanIdSchema>

export const CreateSavingsPlanResponseSchema = Type.Object({
  savingsPlanId: Type.Optional(
    Type.Intersect([SavingsPlanIdSchema, Type.Any({ description: 'The ID of the Savings Plan.' })]),
  ),
})

export type CreateSavingsPlanResponse = Static<typeof CreateSavingsPlanResponseSchema>

export const TagValueSchema = Type.String()

export type TagValue = Static<typeof TagValueSchema>

export const ResourceNotFoundExceptionSchema = Type.Any()

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ValidationExceptionSchema = Type.Any()

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const InternalServerExceptionSchema = Type.Any()

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any()

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const DeleteQueuedSavingsPlanResponseSchema = Type.Object({})

export type DeleteQueuedSavingsPlanResponse = Static<typeof DeleteQueuedSavingsPlanResponseSchema>

export const AmountSchema = Type.String()

export type Amount = Static<typeof AmountSchema>

export const CurrencyCodeSchema = Type.Union([Type.Literal('CNY'), Type.Literal('USD')])

export type CurrencyCode = Static<typeof CurrencyCodeSchema>

export const SavingsPlanRateUnitSchema = Type.Union([
  Type.Literal('Hrs'),
  Type.Literal('Lambda-GB-Second'),
  Type.Literal('Request'),
])

export type SavingsPlanRateUnit = Static<typeof SavingsPlanRateUnitSchema>

export const SavingsPlanProductTypeSchema = Type.Union([
  Type.Literal('EC2'),
  Type.Literal('Fargate'),
  Type.Literal('Lambda'),
  Type.Literal('SageMaker'),
])

export type SavingsPlanProductType = Static<typeof SavingsPlanProductTypeSchema>

export const SavingsPlanRateServiceCodeSchema = Type.Union([
  Type.Literal('AmazonEC2'),
  Type.Literal('AmazonECS'),
  Type.Literal('AmazonEKS'),
  Type.Literal('AWSLambda'),
  Type.Literal('AmazonSageMaker'),
])

export type SavingsPlanRateServiceCode = Static<typeof SavingsPlanRateServiceCodeSchema>

export const SavingsPlanRateUsageTypeSchema = Type.String({
  pattern: '^[a-zA-Z0-9_ \\/.:-]+$',
  maxLength: 255,
})

export type SavingsPlanRateUsageType = Static<typeof SavingsPlanRateUsageTypeSchema>

export const SavingsPlanRateOperationSchema = Type.String({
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
  { description: 'Information about a Savings Plan rate.' },
)

export type SavingsPlanRate = Static<typeof SavingsPlanRateSchema>

export const SavingsPlanRateListSchema = Type.Array(SavingsPlanRateSchema)

export type SavingsPlanRateList = Static<typeof SavingsPlanRateListSchema>

export const PaginationTokenSchema = Type.String({
  pattern: '^[A-Za-z0-9/=\\+]+$',
  maxLength: 1024,
})

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const DescribeSavingsPlanRatesResponseSchema = Type.Object({
  savingsPlanId: Type.Optional(
    Type.Intersect([SavingsPlanIdSchema, Type.Any({ description: 'The ID of the Savings Plan.' })]),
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
})

export type DescribeSavingsPlanRatesResponse = Static<typeof DescribeSavingsPlanRatesResponseSchema>

export const SavingsPlanRateFilterNameSchema = Type.Union([
  Type.Literal('region'),
  Type.Literal('instanceType'),
  Type.Literal('productDescription'),
  Type.Literal('tenancy'),
  Type.Literal('productType'),
  Type.Literal('serviceCode'),
  Type.Literal('usageType'),
  Type.Literal('operation'),
])

export type SavingsPlanRateFilterName = Static<typeof SavingsPlanRateFilterNameSchema>

export const StringSchema = Type.String()

export type String = Static<typeof StringSchema>

export const ListOfStringsSchema = Type.Array(StringSchema)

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
  { description: 'Information about a filter.' },
)

export type SavingsPlanRateFilter = Static<typeof SavingsPlanRateFilterSchema>

export const SavingsPlanOfferingIdSchema = Type.String()

export type SavingsPlanOfferingId = Static<typeof SavingsPlanOfferingIdSchema>

export const SavingsPlanArnSchema = Type.String({
  pattern:
    'arn:aws:[a-z]+:([a-z]{2}-[a-z]+-\\d{1}|):(\\d{12}):savingsplan\\/([0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$',
})

export type SavingsPlanArn = Static<typeof SavingsPlanArnSchema>

export const SavingsPlanStateSchema = Type.Union([
  Type.Literal('payment-pending'),
  Type.Literal('payment-failed'),
  Type.Literal('active'),
  Type.Literal('retired'),
  Type.Literal('queued'),
  Type.Literal('queued-deleted'),
])

export type SavingsPlanState = Static<typeof SavingsPlanStateSchema>

export const RegionSchema = Type.String()

export type Region = Static<typeof RegionSchema>

export const EC2InstanceFamilySchema = Type.String()

export type EC2InstanceFamily = Static<typeof EC2InstanceFamilySchema>

export const SavingsPlanTypeSchema = Type.Union([
  Type.Literal('Compute'),
  Type.Literal('EC2Instance'),
  Type.Literal('SageMaker'),
])

export type SavingsPlanType = Static<typeof SavingsPlanTypeSchema>

export const SavingsPlanPaymentOptionSchema = Type.Union([
  Type.Literal('All Upfront'),
  Type.Literal('Partial Upfront'),
  Type.Literal('No Upfront'),
])

export type SavingsPlanPaymentOption = Static<typeof SavingsPlanPaymentOptionSchema>

export const SavingsPlanProductTypeListSchema = Type.Array(SavingsPlanProductTypeSchema)

export type SavingsPlanProductTypeList = Static<typeof SavingsPlanProductTypeListSchema>

export const TermDurationInSecondsSchema = Type.Integer()

export type TermDurationInSeconds = Static<typeof TermDurationInSecondsSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema)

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
  { description: 'Information about a Savings Plan.' },
)

export type SavingsPlan = Static<typeof SavingsPlanSchema>

export const SavingsPlanListSchema = Type.Array(SavingsPlanSchema)

export type SavingsPlanList = Static<typeof SavingsPlanListSchema>

export const DescribeSavingsPlansResponseSchema = Type.Object({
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
})

export type DescribeSavingsPlansResponse = Static<typeof DescribeSavingsPlansResponseSchema>

export const SavingsPlansFilterNameSchema = Type.Union([
  Type.Literal('region'),
  Type.Literal('ec2-instance-family'),
  Type.Literal('commitment'),
  Type.Literal('upfront'),
  Type.Literal('term'),
  Type.Literal('savings-plan-type'),
  Type.Literal('payment-option'),
  Type.Literal('start'),
  Type.Literal('end'),
])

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
  { description: 'Information about a filter.' },
)

export type SavingsPlanFilter = Static<typeof SavingsPlanFilterSchema>

export const UUIDSchema = Type.String({ pattern: '[a-f0-9]+(-[a-f0-9]+)*' })

export type UUID = Static<typeof UUIDSchema>

export const SavingsPlansDurationSchema = Type.Integer({ minimum: 0 })

export type SavingsPlansDuration = Static<typeof SavingsPlansDurationSchema>

export const SavingsPlanDescriptionSchema = Type.String({ pattern: '^[a-zA-Z0-9_\\- ]+$' })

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
  { description: 'Information about a Savings Plan offering.' },
)

export type ParentSavingsPlanOffering = Static<typeof ParentSavingsPlanOfferingSchema>

export const SavingsPlanRatePricePerUnitSchema = Type.String()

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
  { description: 'Information about a Savings Plan offering rate.' },
)

export type SavingsPlanOfferingRate = Static<typeof SavingsPlanOfferingRateSchema>

export const SavingsPlanOfferingRatesListSchema = Type.Array(SavingsPlanOfferingRateSchema)

export type SavingsPlanOfferingRatesList = Static<typeof SavingsPlanOfferingRatesListSchema>

export const DescribeSavingsPlansOfferingRatesResponseSchema = Type.Object({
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
})

export type DescribeSavingsPlansOfferingRatesResponse = Static<
  typeof DescribeSavingsPlansOfferingRatesResponseSchema
>

export const SavingsPlanRateFilterAttributeSchema = Type.Union([
  Type.Literal('region'),
  Type.Literal('instanceFamily'),
  Type.Literal('instanceType'),
  Type.Literal('productDescription'),
  Type.Literal('tenancy'),
  Type.Literal('productId'),
])

export type SavingsPlanRateFilterAttribute = Static<typeof SavingsPlanRateFilterAttributeSchema>

export const JsonSafeFilterValueStringSchema = Type.String({
  pattern: '^[a-zA-Z0-9_ \\/.\\:\\-\\(\\)]+$',
})

export type JsonSafeFilterValueString = Static<typeof JsonSafeFilterValueStringSchema>

export const FilterValuesListSchema = Type.Array(JsonSafeFilterValueStringSchema)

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
  { description: 'Information about a filter.' },
)

export type SavingsPlanOfferingRateFilterElement = Static<
  typeof SavingsPlanOfferingRateFilterElementSchema
>

export const SavingsPlanServiceCodeSchema = Type.String({ pattern: '^[a-zA-Z]+$', maxLength: 255 })

export type SavingsPlanServiceCode = Static<typeof SavingsPlanServiceCodeSchema>

export const SavingsPlanUsageTypeSchema = Type.String({
  pattern: '^[a-zA-Z0-9_ \\/.:-]+$',
  maxLength: 255,
})

export type SavingsPlanUsageType = Static<typeof SavingsPlanUsageTypeSchema>

export const SavingsPlanOperationSchema = Type.String({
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
  { description: 'Information about a Savings Plan offering.' },
)

export type SavingsPlanOffering = Static<typeof SavingsPlanOfferingSchema>

export const SavingsPlanOfferingsListSchema = Type.Array(SavingsPlanOfferingSchema)

export type SavingsPlanOfferingsList = Static<typeof SavingsPlanOfferingsListSchema>

export const DescribeSavingsPlansOfferingsResponseSchema = Type.Object({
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
})

export type DescribeSavingsPlansOfferingsResponse = Static<
  typeof DescribeSavingsPlansOfferingsResponseSchema
>

export const SavingsPlanOfferingFilterAttributeSchema = Type.Union([
  Type.Literal('region'),
  Type.Literal('instanceFamily'),
])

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
  { description: 'Information about a filter.' },
)

export type SavingsPlanOfferingFilterElement = Static<typeof SavingsPlanOfferingFilterElementSchema>

export const ListTagsForResourceResponseSchema = Type.Object({
  tags: Type.Optional(
    Type.Intersect([TagMapSchema, Type.Any({ description: 'Information about the tags.' })]),
  ),
})

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const TagResourceResponseSchema = Type.Object({})

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({})

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String()

export type TagKey = Static<typeof TagKeySchema>

export const ClientTokenSchema = Type.String()

export type ClientToken = Static<typeof ClientTokenSchema>

export const DateTimeSchema = Type.String({ format: 'date-time' })

export type DateTime = Static<typeof DateTimeSchema>

export const CreateSavingsPlanRequestSchema = Type.Object({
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
})

export type CreateSavingsPlanRequest = Static<typeof CreateSavingsPlanRequestSchema>

export const CurrencyListSchema = Type.Array(CurrencyCodeSchema)

export type CurrencyList = Static<typeof CurrencyListSchema>

export const DeleteQueuedSavingsPlanRequestSchema = Type.Object({
  savingsPlanId: Type.Intersect([
    SavingsPlanIdSchema,
    Type.Any({ description: 'The ID of the Savings Plan.' }),
  ]),
})

export type DeleteQueuedSavingsPlanRequest = Static<typeof DeleteQueuedSavingsPlanRequestSchema>

export const SavingsPlanRateFilterListSchema = Type.Array(SavingsPlanRateFilterSchema)

export type SavingsPlanRateFilterList = Static<typeof SavingsPlanRateFilterListSchema>

export const MaxResultsSchema = Type.Integer({ minimum: 1, maximum: 1000 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const DescribeSavingsPlanRatesRequestSchema = Type.Object({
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
})

export type DescribeSavingsPlanRatesRequest = Static<typeof DescribeSavingsPlanRatesRequestSchema>

export const UUIDsSchema = Type.Array(UUIDSchema)

export type UUIDs = Static<typeof UUIDsSchema>

export const SavingsPlanPaymentOptionListSchema = Type.Array(SavingsPlanPaymentOptionSchema)

export type SavingsPlanPaymentOptionList = Static<typeof SavingsPlanPaymentOptionListSchema>

export const SavingsPlanTypeListSchema = Type.Array(SavingsPlanTypeSchema)

export type SavingsPlanTypeList = Static<typeof SavingsPlanTypeListSchema>

export const SavingsPlanRateServiceCodeListSchema = Type.Array(SavingsPlanRateServiceCodeSchema)

export type SavingsPlanRateServiceCodeList = Static<typeof SavingsPlanRateServiceCodeListSchema>

export const SavingsPlanRateUsageTypeListSchema = Type.Array(SavingsPlanRateUsageTypeSchema)

export type SavingsPlanRateUsageTypeList = Static<typeof SavingsPlanRateUsageTypeListSchema>

export const SavingsPlanRateOperationListSchema = Type.Array(SavingsPlanRateOperationSchema)

export type SavingsPlanRateOperationList = Static<typeof SavingsPlanRateOperationListSchema>

export const SavingsPlanOfferingRateFiltersListSchema = Type.Array(
  SavingsPlanOfferingRateFilterElementSchema,
)

export type SavingsPlanOfferingRateFiltersList = Static<
  typeof SavingsPlanOfferingRateFiltersListSchema
>

export const PageSizeSchema = Type.Integer({ minimum: 0, maximum: 1000 })

export type PageSize = Static<typeof PageSizeSchema>

export const DescribeSavingsPlansOfferingRatesRequestSchema = Type.Object({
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
})

export type DescribeSavingsPlansOfferingRatesRequest = Static<
  typeof DescribeSavingsPlansOfferingRatesRequestSchema
>

export const DurationsListSchema = Type.Array(SavingsPlansDurationSchema)

export type DurationsList = Static<typeof DurationsListSchema>

export const SavingsPlanDescriptionsListSchema = Type.Array(SavingsPlanDescriptionSchema)

export type SavingsPlanDescriptionsList = Static<typeof SavingsPlanDescriptionsListSchema>

export const SavingsPlanServiceCodeListSchema = Type.Array(SavingsPlanServiceCodeSchema)

export type SavingsPlanServiceCodeList = Static<typeof SavingsPlanServiceCodeListSchema>

export const SavingsPlanUsageTypeListSchema = Type.Array(SavingsPlanUsageTypeSchema)

export type SavingsPlanUsageTypeList = Static<typeof SavingsPlanUsageTypeListSchema>

export const SavingsPlanOperationListSchema = Type.Array(SavingsPlanOperationSchema)

export type SavingsPlanOperationList = Static<typeof SavingsPlanOperationListSchema>

export const SavingsPlanOfferingFiltersListSchema = Type.Array(
  SavingsPlanOfferingFilterElementSchema,
)

export type SavingsPlanOfferingFiltersList = Static<typeof SavingsPlanOfferingFiltersListSchema>

export const DescribeSavingsPlansOfferingsRequestSchema = Type.Object({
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
    Type.Intersect([SavingsPlanProductTypeSchema, Type.Any({ description: 'The product type.' })]),
  ),
  planTypes: Type.Optional(
    Type.Intersect([SavingsPlanTypeListSchema, Type.Any({ description: 'The plan type.' })]),
  ),
  durations: Type.Optional(
    Type.Intersect([DurationsListSchema, Type.Any({ description: 'The durations, in seconds.' })]),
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
    Type.Intersect([SavingsPlanServiceCodeListSchema, Type.Any({ description: 'The services.' })]),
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
})

export type DescribeSavingsPlansOfferingsRequest = Static<
  typeof DescribeSavingsPlansOfferingsRequestSchema
>

export const SavingsPlanArnListSchema = Type.Array(SavingsPlanArnSchema, { maxItems: 100 })

export type SavingsPlanArnList = Static<typeof SavingsPlanArnListSchema>

export const SavingsPlanIdListSchema = Type.Array(SavingsPlanIdSchema)

export type SavingsPlanIdList = Static<typeof SavingsPlanIdListSchema>

export const SavingsPlanStateListSchema = Type.Array(SavingsPlanStateSchema)

export type SavingsPlanStateList = Static<typeof SavingsPlanStateListSchema>

export const SavingsPlanFilterListSchema = Type.Array(SavingsPlanFilterSchema)

export type SavingsPlanFilterList = Static<typeof SavingsPlanFilterListSchema>

export const DescribeSavingsPlansRequestSchema = Type.Object({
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
})

export type DescribeSavingsPlansRequest = Static<typeof DescribeSavingsPlansRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object({
  resourceArn: Type.Intersect([
    SavingsPlanArnSchema,
    Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
  ]),
})

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const SavingsPlanOfferingPropertyKeySchema = Type.Union([
  Type.Literal('region'),
  Type.Literal('instanceFamily'),
])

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
  { description: 'Information about a property.' },
)

export type SavingsPlanOfferingProperty = Static<typeof SavingsPlanOfferingPropertySchema>

export const SavingsPlanOfferingPropertyListSchema = Type.Array(SavingsPlanOfferingPropertySchema)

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
  { description: 'Information about a property.' },
)

export type SavingsPlanOfferingRateProperty = Static<typeof SavingsPlanOfferingRatePropertySchema>

export const SavingsPlanOfferingRatePropertyListSchema = Type.Array(
  SavingsPlanOfferingRatePropertySchema,
)

export type SavingsPlanOfferingRatePropertyList = Static<
  typeof SavingsPlanOfferingRatePropertyListSchema
>

export const SavingsPlanRatePropertyKeySchema = Type.Union([
  Type.Literal('region'),
  Type.Literal('instanceType'),
  Type.Literal('instanceFamily'),
  Type.Literal('productDescription'),
  Type.Literal('tenancy'),
])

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
  { description: 'Information about a property.' },
)

export type SavingsPlanRateProperty = Static<typeof SavingsPlanRatePropertySchema>

export const SavingsPlanRatePropertyListSchema = Type.Array(SavingsPlanRatePropertySchema)

export type SavingsPlanRatePropertyList = Static<typeof SavingsPlanRatePropertyListSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema)

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object({
  resourceArn: Type.Intersect([
    SavingsPlanArnSchema,
    Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
  ]),
  tags: Type.Intersect([
    TagMapSchema,
    Type.Any({
      description: 'One or more tags. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
    }),
  ]),
})

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({
  resourceArn: Type.Intersect([
    SavingsPlanArnSchema,
    Type.Any({ description: 'The Amazon Resource Name (ARN) of the resource.' }),
  ]),
  tagKeys: Type.Intersect([TagKeyListSchema, Type.Any({ description: 'The tag keys.' })]),
})

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const XAmzContentSha256ParamsSchema = Type.String()
export const XAmzDateParamsSchema = Type.String()
export const XAmzAlgorithmParamsSchema = Type.String()
export const XAmzCredentialParamsSchema = Type.String()
export const XAmzSecurityTokenParamsSchema = Type.String()
export const XAmzSignatureParamsSchema = Type.String()
export const XAmzSignedHeadersParamsSchema = Type.String()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
