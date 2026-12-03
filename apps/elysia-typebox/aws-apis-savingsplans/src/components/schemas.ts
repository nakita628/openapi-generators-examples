import { t } from 'elysia'

export const SavingsPlanIdSchema = t.String()

export const CreateSavingsPlanResponseSchema = t.Object({
  savingsPlanId: t.Optional(t.Intersect([SavingsPlanIdSchema, t.Unknown()])),
})

export const TagValueSchema = t.String()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const DeleteQueuedSavingsPlanResponseSchema = t.Object({})

export const AmountSchema = t.String()

export const CurrencyCodeSchema = t.UnionEnum(['CNY', 'USD'], { default: undefined })

export const SavingsPlanRateUnitSchema = t.UnionEnum(['Hrs', 'Lambda-GB-Second', 'Request'], {
  default: undefined,
})

export const SavingsPlanProductTypeSchema = t.UnionEnum(['EC2', 'Fargate', 'Lambda', 'SageMaker'], {
  default: undefined,
})

export const SavingsPlanRateServiceCodeSchema = t.UnionEnum(
  ['AmazonEC2', 'AmazonECS', 'AmazonEKS', 'AWSLambda', 'AmazonSageMaker'],
  { default: undefined },
)

export const SavingsPlanRateUsageTypeSchema = t.String({
  pattern: '^[a-zA-Z0-9_ \\/.:-]+$',
  maxLength: 255,
})

export const SavingsPlanRateOperationSchema = t.String({
  pattern: '^[a-zA-Z0-9_ \\/.:-]*$',
  maxLength: 255,
})

export const SavingsPlanRateSchema = t.Object(
  {
    rate: t.Optional(t.Intersect([AmountSchema, t.Unknown()])),
    currency: t.Optional(t.Intersect([CurrencyCodeSchema, t.Unknown()])),
    unit: t.Optional(t.Intersect([SavingsPlanRateUnitSchema, t.Unknown()])),
    productType: t.Optional(t.Intersect([SavingsPlanProductTypeSchema, t.Unknown()])),
    serviceCode: t.Optional(t.Intersect([SavingsPlanRateServiceCodeSchema, t.Unknown()])),
    usageType: t.Optional(t.Intersect([SavingsPlanRateUsageTypeSchema, t.Unknown()])),
    operation: t.Optional(t.Intersect([SavingsPlanRateOperationSchema, t.Unknown()])),
    properties: t.Optional(t.Unknown()),
  },
  { description: 'Information about a Savings Plan rate.' },
)

export const SavingsPlanRateListSchema = t.Array(SavingsPlanRateSchema)

export const PaginationTokenSchema = t.String({ pattern: '^[A-Za-z0-9/=\\+]+$', maxLength: 1024 })

export const DescribeSavingsPlanRatesResponseSchema = t.Object({
  savingsPlanId: t.Optional(t.Intersect([SavingsPlanIdSchema, t.Unknown()])),
  searchResults: t.Optional(t.Intersect([SavingsPlanRateListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const SavingsPlanRateFilterNameSchema = t.UnionEnum(
  [
    'region',
    'instanceType',
    'productDescription',
    'tenancy',
    'productType',
    'serviceCode',
    'usageType',
    'operation',
  ],
  { default: undefined },
)

export const StringSchema = t.String()

export const ListOfStringsSchema = t.Array(StringSchema)

export const SavingsPlanRateFilterSchema = t.Object(
  {
    name: t.Optional(t.Intersect([SavingsPlanRateFilterNameSchema, t.Unknown()])),
    values: t.Optional(t.Intersect([ListOfStringsSchema, t.Unknown()])),
  },
  { description: 'Information about a filter.' },
)

export const SavingsPlanOfferingIdSchema = t.String()

export const SavingsPlanArnSchema = t.String({
  pattern:
    'arn:aws:[a-z]+:([a-z]{2}-[a-z]+-\\d{1}|):(\\d{12}):savingsplan\\/([0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$',
})

export const SavingsPlanStateSchema = t.UnionEnum(
  ['payment-pending', 'payment-failed', 'active', 'retired', 'queued', 'queued-deleted'],
  { default: undefined },
)

export const RegionSchema = t.String()

export const EC2InstanceFamilySchema = t.String()

export const SavingsPlanTypeSchema = t.UnionEnum(['Compute', 'EC2Instance', 'SageMaker'], {
  default: undefined,
})

export const SavingsPlanPaymentOptionSchema = t.UnionEnum(
  ['All Upfront', 'Partial Upfront', 'No Upfront'],
  { default: undefined },
)

export const SavingsPlanProductTypeListSchema = t.Array(SavingsPlanProductTypeSchema)

export const TermDurationInSecondsSchema = t.Integer({ maximum: 9007199254740991 })

export const TagMapSchema = t.Record(t.String(), TagValueSchema)

export const SavingsPlanSchema = t.Object(
  {
    offeringId: t.Optional(t.Intersect([SavingsPlanOfferingIdSchema, t.Unknown()])),
    savingsPlanId: t.Optional(t.Intersect([SavingsPlanIdSchema, t.Unknown()])),
    savingsPlanArn: t.Optional(t.Intersect([SavingsPlanArnSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    start: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    end: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    state: t.Optional(t.Intersect([SavingsPlanStateSchema, t.Unknown()])),
    region: t.Optional(t.Intersect([RegionSchema, t.Unknown()])),
    ec2InstanceFamily: t.Optional(t.Intersect([EC2InstanceFamilySchema, t.Unknown()])),
    savingsPlanType: t.Optional(t.Intersect([SavingsPlanTypeSchema, t.Unknown()])),
    paymentOption: t.Optional(t.Intersect([SavingsPlanPaymentOptionSchema, t.Unknown()])),
    productTypes: t.Optional(t.Intersect([SavingsPlanProductTypeListSchema, t.Unknown()])),
    currency: t.Optional(t.Intersect([CurrencyCodeSchema, t.Unknown()])),
    commitment: t.Optional(t.Intersect([AmountSchema, t.Unknown()])),
    upfrontPaymentAmount: t.Optional(t.Intersect([AmountSchema, t.Unknown()])),
    recurringPaymentAmount: t.Optional(t.Intersect([AmountSchema, t.Unknown()])),
    termDurationInSeconds: t.Optional(t.Intersect([TermDurationInSecondsSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { description: 'Information about a Savings Plan.' },
)

export const SavingsPlanListSchema = t.Array(SavingsPlanSchema)

export const DescribeSavingsPlansResponseSchema = t.Object({
  savingsPlans: t.Optional(t.Intersect([SavingsPlanListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const SavingsPlansFilterNameSchema = t.UnionEnum(
  [
    'region',
    'ec2-instance-family',
    'commitment',
    'upfront',
    'term',
    'savings-plan-type',
    'payment-option',
    'start',
    'end',
  ],
  { default: undefined },
)

export const SavingsPlanFilterSchema = t.Object(
  {
    name: t.Optional(t.Intersect([SavingsPlansFilterNameSchema, t.Unknown()])),
    values: t.Optional(t.Intersect([ListOfStringsSchema, t.Unknown()])),
  },
  { description: 'Information about a filter.' },
)

export const UUIDSchema = t.String({ pattern: '[a-f0-9]+(-[a-f0-9]+)*' })

export const SavingsPlansDurationSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const SavingsPlanDescriptionSchema = t.String({ pattern: '^[a-zA-Z0-9_\\- ]+$' })

export const ParentSavingsPlanOfferingSchema = t.Object(
  {
    offeringId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    paymentOption: t.Optional(t.Intersect([SavingsPlanPaymentOptionSchema, t.Unknown()])),
    planType: t.Optional(t.Intersect([SavingsPlanTypeSchema, t.Unknown()])),
    durationSeconds: t.Optional(t.Intersect([SavingsPlansDurationSchema, t.Unknown()])),
    currency: t.Optional(t.Intersect([CurrencyCodeSchema, t.Unknown()])),
    planDescription: t.Optional(t.Intersect([SavingsPlanDescriptionSchema, t.Unknown()])),
  },
  { description: 'Information about a Savings Plan offering.' },
)

export const SavingsPlanRatePricePerUnitSchema = t.String()

export const SavingsPlanOfferingRateSchema = t.Object(
  {
    savingsPlanOffering: t.Optional(t.Intersect([ParentSavingsPlanOfferingSchema, t.Unknown()])),
    rate: t.Optional(t.Intersect([SavingsPlanRatePricePerUnitSchema, t.Unknown()])),
    unit: t.Optional(t.Intersect([SavingsPlanRateUnitSchema, t.Unknown()])),
    productType: t.Optional(t.Intersect([SavingsPlanProductTypeSchema, t.Unknown()])),
    serviceCode: t.Optional(t.Intersect([SavingsPlanRateServiceCodeSchema, t.Unknown()])),
    usageType: t.Optional(t.Intersect([SavingsPlanRateUsageTypeSchema, t.Unknown()])),
    operation: t.Optional(t.Intersect([SavingsPlanRateOperationSchema, t.Unknown()])),
    properties: t.Optional(t.Unknown()),
  },
  { description: 'Information about a Savings Plan offering rate.' },
)

export const SavingsPlanOfferingRatesListSchema = t.Array(SavingsPlanOfferingRateSchema)

export const DescribeSavingsPlansOfferingRatesResponseSchema = t.Object({
  searchResults: t.Optional(t.Intersect([SavingsPlanOfferingRatesListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const SavingsPlanRateFilterAttributeSchema = t.UnionEnum(
  ['region', 'instanceFamily', 'instanceType', 'productDescription', 'tenancy', 'productId'],
  { default: undefined },
)

export const JsonSafeFilterValueStringSchema = t.String({
  pattern: '^[a-zA-Z0-9_ \\/.\\:\\-\\(\\)]+$',
})

export const FilterValuesListSchema = t.Array(JsonSafeFilterValueStringSchema)

export const SavingsPlanOfferingRateFilterElementSchema = t.Object(
  {
    name: t.Optional(t.Intersect([SavingsPlanRateFilterAttributeSchema, t.Unknown()])),
    values: t.Optional(t.Intersect([FilterValuesListSchema, t.Unknown()])),
  },
  { description: 'Information about a filter.' },
)

export const SavingsPlanServiceCodeSchema = t.String({ pattern: '^[a-zA-Z]+$', maxLength: 255 })

export const SavingsPlanUsageTypeSchema = t.String({
  pattern: '^[a-zA-Z0-9_ \\/.:-]+$',
  maxLength: 255,
})

export const SavingsPlanOperationSchema = t.String({
  pattern: '^[a-zA-Z0-9_ \\/.:-]*$',
  maxLength: 255,
})

export const SavingsPlanOfferingSchema = t.Object(
  {
    offeringId: t.Optional(t.Intersect([UUIDSchema, t.Unknown()])),
    productTypes: t.Optional(t.Intersect([SavingsPlanProductTypeListSchema, t.Unknown()])),
    planType: t.Optional(t.Intersect([SavingsPlanTypeSchema, t.Unknown()])),
    description: t.Optional(t.Intersect([SavingsPlanDescriptionSchema, t.Unknown()])),
    paymentOption: t.Optional(t.Intersect([SavingsPlanPaymentOptionSchema, t.Unknown()])),
    durationSeconds: t.Optional(t.Intersect([SavingsPlansDurationSchema, t.Unknown()])),
    currency: t.Optional(t.Intersect([CurrencyCodeSchema, t.Unknown()])),
    serviceCode: t.Optional(t.Intersect([SavingsPlanServiceCodeSchema, t.Unknown()])),
    usageType: t.Optional(t.Intersect([SavingsPlanUsageTypeSchema, t.Unknown()])),
    operation: t.Optional(t.Intersect([SavingsPlanOperationSchema, t.Unknown()])),
    properties: t.Optional(t.Unknown()),
  },
  { description: 'Information about a Savings Plan offering.' },
)

export const SavingsPlanOfferingsListSchema = t.Array(SavingsPlanOfferingSchema)

export const DescribeSavingsPlansOfferingsResponseSchema = t.Object({
  searchResults: t.Optional(t.Intersect([SavingsPlanOfferingsListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const SavingsPlanOfferingFilterAttributeSchema = t.UnionEnum(['region', 'instanceFamily'], {
  default: undefined,
})

export const SavingsPlanOfferingFilterElementSchema = t.Object(
  {
    name: t.Optional(t.Intersect([SavingsPlanOfferingFilterAttributeSchema, t.Unknown()])),
    values: t.Optional(t.Intersect([FilterValuesListSchema, t.Unknown()])),
  },
  { description: 'Information about a filter.' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const TagKeySchema = t.String()

export const ClientTokenSchema = t.String()

export const DateTimeSchema = t.Date()

export const CreateSavingsPlanRequestSchema = t.Object(
  {
    savingsPlanOfferingId: t.Intersect([SavingsPlanOfferingIdSchema, t.Unknown()]),
    commitment: t.Intersect([AmountSchema, t.Unknown()]),
    upfrontPaymentAmount: t.Optional(t.Intersect([AmountSchema, t.Unknown()])),
    purchaseTime: t.Optional(t.Intersect([DateTimeSchema, t.Unknown()])),
    clientToken: t.Optional(t.Intersect([ClientTokenSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateSavingsPlanRequest' },
)

export const CurrencyListSchema = t.Array(CurrencyCodeSchema)

export const DeleteQueuedSavingsPlanRequestSchema = t.Object(
  { savingsPlanId: t.Intersect([SavingsPlanIdSchema, t.Unknown()]) },
  { title: 'DeleteQueuedSavingsPlanRequest' },
)

export const SavingsPlanRateFilterListSchema = t.Array(SavingsPlanRateFilterSchema)

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const DescribeSavingsPlanRatesRequestSchema = t.Object(
  {
    savingsPlanId: t.Intersect([SavingsPlanIdSchema, t.Unknown()]),
    filters: t.Optional(t.Intersect([SavingsPlanRateFilterListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeSavingsPlanRatesRequest' },
)

export const UUIDsSchema = t.Array(UUIDSchema)

export const SavingsPlanPaymentOptionListSchema = t.Array(SavingsPlanPaymentOptionSchema)

export const SavingsPlanTypeListSchema = t.Array(SavingsPlanTypeSchema)

export const SavingsPlanRateServiceCodeListSchema = t.Array(SavingsPlanRateServiceCodeSchema)

export const SavingsPlanRateUsageTypeListSchema = t.Array(SavingsPlanRateUsageTypeSchema)

export const SavingsPlanRateOperationListSchema = t.Array(SavingsPlanRateOperationSchema)

export const SavingsPlanOfferingRateFiltersListSchema = t.Array(
  SavingsPlanOfferingRateFilterElementSchema,
)

export const PageSizeSchema = t.Integer({ minimum: 0, maximum: 1000 })

export const DescribeSavingsPlansOfferingRatesRequestSchema = t.Object(
  {
    savingsPlanOfferingIds: t.Optional(t.Intersect([UUIDsSchema, t.Unknown()])),
    savingsPlanPaymentOptions: t.Optional(
      t.Intersect([SavingsPlanPaymentOptionListSchema, t.Unknown()]),
    ),
    savingsPlanTypes: t.Optional(t.Intersect([SavingsPlanTypeListSchema, t.Unknown()])),
    products: t.Optional(t.Intersect([SavingsPlanProductTypeListSchema, t.Unknown()])),
    serviceCodes: t.Optional(t.Intersect([SavingsPlanRateServiceCodeListSchema, t.Unknown()])),
    usageTypes: t.Optional(t.Intersect([SavingsPlanRateUsageTypeListSchema, t.Unknown()])),
    operations: t.Optional(t.Intersect([SavingsPlanRateOperationListSchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([SavingsPlanOfferingRateFiltersListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
  },
  { title: 'DescribeSavingsPlansOfferingRatesRequest' },
)

export const DurationsListSchema = t.Array(SavingsPlansDurationSchema)

export const SavingsPlanDescriptionsListSchema = t.Array(SavingsPlanDescriptionSchema)

export const SavingsPlanServiceCodeListSchema = t.Array(SavingsPlanServiceCodeSchema)

export const SavingsPlanUsageTypeListSchema = t.Array(SavingsPlanUsageTypeSchema)

export const SavingsPlanOperationListSchema = t.Array(SavingsPlanOperationSchema)

export const SavingsPlanOfferingFiltersListSchema = t.Array(SavingsPlanOfferingFilterElementSchema)

export const DescribeSavingsPlansOfferingsRequestSchema = t.Object(
  {
    offeringIds: t.Optional(t.Intersect([UUIDsSchema, t.Unknown()])),
    paymentOptions: t.Optional(t.Intersect([SavingsPlanPaymentOptionListSchema, t.Unknown()])),
    productType: t.Optional(t.Intersect([SavingsPlanProductTypeSchema, t.Unknown()])),
    planTypes: t.Optional(t.Intersect([SavingsPlanTypeListSchema, t.Unknown()])),
    durations: t.Optional(t.Intersect([DurationsListSchema, t.Unknown()])),
    currencies: t.Optional(t.Intersect([CurrencyListSchema, t.Unknown()])),
    descriptions: t.Optional(t.Intersect([SavingsPlanDescriptionsListSchema, t.Unknown()])),
    serviceCodes: t.Optional(t.Intersect([SavingsPlanServiceCodeListSchema, t.Unknown()])),
    usageTypes: t.Optional(t.Intersect([SavingsPlanUsageTypeListSchema, t.Unknown()])),
    operations: t.Optional(t.Intersect([SavingsPlanOperationListSchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([SavingsPlanOfferingFiltersListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
  },
  { title: 'DescribeSavingsPlansOfferingsRequest' },
)

export const SavingsPlanArnListSchema = t.Array(SavingsPlanArnSchema, { maxItems: 100 })

export const SavingsPlanIdListSchema = t.Array(SavingsPlanIdSchema)

export const SavingsPlanStateListSchema = t.Array(SavingsPlanStateSchema)

export const SavingsPlanFilterListSchema = t.Array(SavingsPlanFilterSchema)

export const DescribeSavingsPlansRequestSchema = t.Object(
  {
    savingsPlanArns: t.Optional(t.Intersect([SavingsPlanArnListSchema, t.Unknown()])),
    savingsPlanIds: t.Optional(t.Intersect([SavingsPlanIdListSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    states: t.Optional(t.Intersect([SavingsPlanStateListSchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([SavingsPlanFilterListSchema, t.Unknown()])),
  },
  { title: 'DescribeSavingsPlansRequest' },
)

export const ListTagsForResourceRequestSchema = t.Object(
  { resourceArn: t.Intersect([SavingsPlanArnSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const SavingsPlanOfferingPropertyKeySchema = t.UnionEnum(['region', 'instanceFamily'], {
  default: undefined,
})

export const SavingsPlanOfferingPropertySchema = t.Object(
  {
    name: t.Optional(t.Intersect([SavingsPlanOfferingPropertyKeySchema, t.Unknown()])),
    value: t.Optional(t.Intersect([JsonSafeFilterValueStringSchema, t.Unknown()])),
  },
  { description: 'Information about a property.' },
)

export const SavingsPlanOfferingPropertyListSchema = t.Array(SavingsPlanOfferingPropertySchema)

export const SavingsPlanOfferingRatePropertySchema = t.Object(
  {
    name: t.Optional(t.Intersect([JsonSafeFilterValueStringSchema, t.Unknown()])),
    value: t.Optional(t.Intersect([JsonSafeFilterValueStringSchema, t.Unknown()])),
  },
  { description: 'Information about a property.' },
)

export const SavingsPlanOfferingRatePropertyListSchema = t.Array(
  SavingsPlanOfferingRatePropertySchema,
)

export const SavingsPlanRatePropertyKeySchema = t.UnionEnum(
  ['region', 'instanceType', 'instanceFamily', 'productDescription', 'tenancy'],
  { default: undefined },
)

export const SavingsPlanRatePropertySchema = t.Object(
  {
    name: t.Optional(t.Intersect([SavingsPlanRatePropertyKeySchema, t.Unknown()])),
    value: t.Optional(t.Intersect([JsonSafeFilterValueStringSchema, t.Unknown()])),
  },
  { description: 'Information about a property.' },
)

export const SavingsPlanRatePropertyListSchema = t.Array(SavingsPlanRatePropertySchema)

export const TagKeyListSchema = t.Array(TagKeySchema)

export const TagResourceRequestSchema = t.Object(
  {
    resourceArn: t.Intersect([SavingsPlanArnSchema, t.Unknown()]),
    tags: t.Intersect([TagMapSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object(
  {
    resourceArn: t.Intersect([SavingsPlanArnSchema, t.Unknown()]),
    tagKeys: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)
