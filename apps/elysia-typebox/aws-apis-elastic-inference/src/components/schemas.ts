import { t } from 'elysia'

export const AcceleratorTypeNameSchema = t.String({
  pattern: '^\\S+$',
  minLength: 1,
  maxLength: 256,
})

export const LocationTypeSchema = t.UnionEnum(
  ['region', 'availability-zone', 'availability-zone-id'],
  { default: undefined },
)

export const LocationSchema = t.String({ minLength: 1, maxLength: 256 })

export const AcceleratorTypeOfferingSchema = t.Object(
  {
    acceleratorType: t.Optional(t.Intersect([AcceleratorTypeNameSchema, t.Unknown()])),
    locationType: t.Optional(t.Intersect([LocationTypeSchema, t.Unknown()])),
    location: t.Optional(t.Intersect([LocationSchema, t.Unknown()])),
  },
  { description: ' The offering for an Elastic Inference Accelerator type. ' },
)

export const AcceleratorTypeOfferingListSchema = t.Array(AcceleratorTypeOfferingSchema, {
  minItems: 0,
  maxItems: 100,
})

export const DescribeAcceleratorOfferingsResponseSchema = t.Object({
  acceleratorTypeOfferings: t.Optional(
    t.Intersect([AcceleratorTypeOfferingListSchema, t.Unknown()]),
  ),
})

export const BadRequestExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const MemoryInfoSchema = t.Object(
  { sizeInMiB: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])) },
  { description: ' The memory information of an Elastic Inference Accelerator type. ' },
)

export const KeySchema = t.String({ pattern: '^\\S+$', minLength: 1, maxLength: 256 })

export const ValueSchema = t.Integer({ maximum: 9007199254740991 })

export const KeyValuePairSchema = t.Object(
  {
    key: t.Optional(t.Intersect([KeySchema, t.Unknown()])),
    value: t.Optional(t.Intersect([ValueSchema, t.Unknown()])),
  },
  { description: ' A throughput entry for an Elastic Inference Accelerator type. ' },
)

export const ThroughputInfoListSchema = t.Array(KeyValuePairSchema, { minItems: 0, maxItems: 100 })

export const AcceleratorTypeSchema = t.Object(
  {
    acceleratorTypeName: t.Optional(t.Intersect([AcceleratorTypeNameSchema, t.Unknown()])),
    memoryInfo: t.Optional(t.Intersect([MemoryInfoSchema, t.Unknown()])),
    throughputInfo: t.Optional(t.Intersect([ThroughputInfoListSchema, t.Unknown()])),
  },
  { description: ' The details of an Elastic Inference Accelerator type. ' },
)

export const AcceleratorTypeListSchema = t.Array(AcceleratorTypeSchema, {
  minItems: 0,
  maxItems: 100,
})

export const DescribeAcceleratorTypesResponseSchema = t.Object({
  acceleratorTypes: t.Optional(t.Intersect([AcceleratorTypeListSchema, t.Unknown()])),
})

export const AcceleratorHealthStatusSchema = t.String({ minLength: 1, maxLength: 256 })

export const ElasticInferenceAcceleratorHealthSchema = t.Object(
  { status: t.Optional(t.Intersect([AcceleratorHealthStatusSchema, t.Unknown()])) },
  { description: ' The health details of an Elastic Inference Accelerator. ' },
)

export const AcceleratorIdSchema = t.String({
  pattern: '^eia-[0-9a-f]+$',
  minLength: 1,
  maxLength: 256,
})

export const AvailabilityZoneSchema = t.String({ minLength: 1, maxLength: 256 })

export const ResourceArnSchema = t.String({ minLength: 1, maxLength: 1283 })

export const ElasticInferenceAcceleratorSchema = t.Object(
  {
    acceleratorHealth: t.Optional(
      t.Intersect([ElasticInferenceAcceleratorHealthSchema, t.Unknown()]),
    ),
    acceleratorType: t.Optional(t.Intersect([AcceleratorTypeNameSchema, t.Unknown()])),
    acceleratorId: t.Optional(t.Intersect([AcceleratorIdSchema, t.Unknown()])),
    availabilityZone: t.Optional(t.Intersect([AvailabilityZoneSchema, t.Unknown()])),
    attachedResource: t.Optional(t.Intersect([ResourceArnSchema, t.Unknown()])),
  },
  { description: ' The details of an Elastic Inference Accelerator. ' },
)

export const ElasticInferenceAcceleratorSetSchema = t.Array(ElasticInferenceAcceleratorSchema)

export const NextTokenSchema = t.String({
  pattern: '^[A-Za-z0-9+/]+={0,2}$',
  minLength: 1,
  maxLength: 2048,
})

export const DescribeAcceleratorsResponseSchema = t.Object({
  acceleratorSet: t.Optional(t.Intersect([ElasticInferenceAcceleratorSetSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const FilterNameSchema = t.String({ pattern: '^\\S+$', minLength: 1, maxLength: 128 })

export const StringSchema = t.String({ pattern: '^.*$', maxLength: 500000 })

export const ValueStringListSchema = t.Array(StringSchema, { minItems: 0, maxItems: 100 })

export const FilterSchema = t.Object(
  {
    name: t.Optional(t.Intersect([FilterNameSchema, t.Unknown()])),
    values: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
  },
  { description: ' A filter expression for the Elastic Inference Accelerator list. ' },
)

export const TagValueSchema = t.String({ pattern: '.*', maxLength: 256 })

export const TagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export const ListTagsForResourceResultSchema = t.Object({
  tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const TagResourceResultSchema = t.Object({})

export const UntagResourceResultSchema = t.Object({})

export const TagKeySchema = t.String({ pattern: '^\\S$', minLength: 1, maxLength: 128 })

export const AcceleratorIdListSchema = t.Array(AcceleratorIdSchema, { minItems: 0, maxItems: 1000 })

export const AcceleratorTypeNameListSchema = t.Array(AcceleratorTypeNameSchema, {
  minItems: 0,
  maxItems: 100,
})

export const DescribeAcceleratorOfferingsRequestSchema = t.Object(
  {
    locationType: t.Intersect([LocationTypeSchema, t.Unknown()]),
    acceleratorTypes: t.Optional(t.Intersect([AcceleratorTypeNameListSchema, t.Unknown()])),
  },
  { title: 'DescribeAcceleratorOfferingsRequest' },
)

export const DescribeAcceleratorTypesRequestSchema = t.Object(
  {},
  { title: 'DescribeAcceleratorTypesRequest' },
)

export const FilterListSchema = t.Array(FilterSchema, { minItems: 0, maxItems: 100 })

export const MaxResultsSchema = t.Integer({ minimum: 0, maximum: 100 })

export const DescribeAcceleratorsRequestSchema = t.Object(
  {
    acceleratorIds: t.Optional(t.Intersect([AcceleratorIdListSchema, t.Unknown()])),
    filters: t.Optional(t.Intersect([FilterListSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeAcceleratorsRequest' },
)

export const ResourceARNSchema = t.String({
  pattern:
    '^arn:aws[^\\s:]*:elastic-inference:[^\\s:]+:\\d{12}:elastic-inference-accelerator/eia-[0-9a-f]+$',
  minLength: 1,
  maxLength: 1011,
})

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export const TagResourceRequestSchema = t.Object(
  { tags: t.Intersect([TagMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })
