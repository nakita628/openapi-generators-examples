import { Type, type Static } from 'typebox'

export const AcceleratorTypeNameSchema = Type.String({
  pattern: '^\\S+$',
  minLength: 1,
  maxLength: 256,
})

export type AcceleratorTypeName = Static<typeof AcceleratorTypeNameSchema>

export const LocationTypeSchema = Type.Union([
  Type.Literal('region'),
  Type.Literal('availability-zone'),
  Type.Literal('availability-zone-id'),
])

export type LocationType = Static<typeof LocationTypeSchema>

export const LocationSchema = Type.String({ minLength: 1, maxLength: 256 })

export type Location = Static<typeof LocationSchema>

export const AcceleratorTypeOfferingSchema = Type.Object(
  {
    acceleratorType: Type.Optional(
      Type.Intersect([
        AcceleratorTypeNameSchema,
        Type.Any({ description: ' The name of the Elastic Inference Accelerator type. ' }),
      ]),
    ),
    locationType: Type.Optional(
      Type.Intersect([
        LocationTypeSchema,
        Type.Any({
          description:
            ' The location type for the offering. It can assume the following values: region: defines that the offering is at the regional level. availability-zone: defines that the offering is at the availability zone level. availability-zone-id: defines that the offering is at the availability zone level, defined by the availability zone id. ',
        }),
      ]),
    ),
    location: Type.Optional(
      Type.Intersect([
        LocationSchema,
        Type.Any({
          description:
            ' The location for the offering. It will return either the region, availability zone or availability zone id for the offering depending on the locationType value. ',
        }),
      ]),
    ),
  },
  { description: ' The offering for an Elastic Inference Accelerator type. ' },
)

export type AcceleratorTypeOffering = Static<typeof AcceleratorTypeOfferingSchema>

export const AcceleratorTypeOfferingListSchema = Type.Array(AcceleratorTypeOfferingSchema, {
  minItems: 0,
  maxItems: 100,
})

export type AcceleratorTypeOfferingList = Static<typeof AcceleratorTypeOfferingListSchema>

export const DescribeAcceleratorOfferingsResponseSchema = Type.Object({
  acceleratorTypeOfferings: Type.Optional(
    Type.Intersect([
      AcceleratorTypeOfferingListSchema,
      Type.Any({
        description: ' The list of accelerator type offerings for a specific location. ',
      }),
    ]),
  ),
})

export type DescribeAcceleratorOfferingsResponse = Static<
  typeof DescribeAcceleratorOfferingsResponseSchema
>

export const BadRequestExceptionSchema = Type.Any()

export type BadRequestException = Static<typeof BadRequestExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any()

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const InternalServerExceptionSchema = Type.Any()

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const IntegerSchema = Type.Integer()

export type Integer = Static<typeof IntegerSchema>

export const MemoryInfoSchema = Type.Object(
  {
    sizeInMiB: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description: ' The size in mebibytes of the Elastic Inference Accelerator type. ',
        }),
      ]),
    ),
  },
  { description: ' The memory information of an Elastic Inference Accelerator type. ' },
)

export type MemoryInfo = Static<typeof MemoryInfoSchema>

export const KeySchema = Type.String({ pattern: '^\\S+$', minLength: 1, maxLength: 256 })

export type Key = Static<typeof KeySchema>

export const ValueSchema = Type.Integer()

export type Value = Static<typeof ValueSchema>

export const KeyValuePairSchema = Type.Object(
  {
    key: Type.Optional(
      Type.Intersect([
        KeySchema,
        Type.Any({
          description:
            ' The throughput value of the Elastic Inference Accelerator type. It can assume the following values: TFLOPS16bit: the throughput expressed in 16bit TeraFLOPS. TFLOPS32bit: the throughput expressed in 32bit TeraFLOPS. ',
        }),
      ]),
    ),
    value: Type.Optional(
      Type.Intersect([
        ValueSchema,
        Type.Any({
          description: ' The throughput value of the Elastic Inference Accelerator type. ',
        }),
      ]),
    ),
  },
  { description: ' A throughput entry for an Elastic Inference Accelerator type. ' },
)

export type KeyValuePair = Static<typeof KeyValuePairSchema>

export const ThroughputInfoListSchema = Type.Array(KeyValuePairSchema, {
  minItems: 0,
  maxItems: 100,
})

export type ThroughputInfoList = Static<typeof ThroughputInfoListSchema>

export const AcceleratorTypeSchema = Type.Object(
  {
    acceleratorTypeName: Type.Optional(
      Type.Intersect([
        AcceleratorTypeNameSchema,
        Type.Any({ description: ' The name of the Elastic Inference Accelerator type. ' }),
      ]),
    ),
    memoryInfo: Type.Optional(
      Type.Intersect([
        MemoryInfoSchema,
        Type.Any({
          description: ' The memory information of the Elastic Inference Accelerator type. ',
        }),
      ]),
    ),
    throughputInfo: Type.Optional(
      Type.Intersect([
        ThroughputInfoListSchema,
        Type.Any({
          description: ' The throughput information of the Elastic Inference Accelerator type. ',
        }),
      ]),
    ),
  },
  { description: ' The details of an Elastic Inference Accelerator type. ' },
)

export type AcceleratorType = Static<typeof AcceleratorTypeSchema>

export const AcceleratorTypeListSchema = Type.Array(AcceleratorTypeSchema, {
  minItems: 0,
  maxItems: 100,
})

export type AcceleratorTypeList = Static<typeof AcceleratorTypeListSchema>

export const DescribeAcceleratorTypesResponseSchema = Type.Object({
  acceleratorTypes: Type.Optional(
    Type.Intersect([
      AcceleratorTypeListSchema,
      Type.Any({ description: ' The available accelerator types. ' }),
    ]),
  ),
})

export type DescribeAcceleratorTypesResponse = Static<typeof DescribeAcceleratorTypesResponseSchema>

export const AcceleratorHealthStatusSchema = Type.String({ minLength: 1, maxLength: 256 })

export type AcceleratorHealthStatus = Static<typeof AcceleratorHealthStatusSchema>

export const ElasticInferenceAcceleratorHealthSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Intersect([
        AcceleratorHealthStatusSchema,
        Type.Any({ description: ' The health status of the Elastic Inference Accelerator. ' }),
      ]),
    ),
  },
  { description: ' The health details of an Elastic Inference Accelerator. ' },
)

export type ElasticInferenceAcceleratorHealth = Static<
  typeof ElasticInferenceAcceleratorHealthSchema
>

export const AcceleratorIdSchema = Type.String({
  pattern: '^eia-[0-9a-f]+$',
  minLength: 1,
  maxLength: 256,
})

export type AcceleratorId = Static<typeof AcceleratorIdSchema>

export const AvailabilityZoneSchema = Type.String({ minLength: 1, maxLength: 256 })

export type AvailabilityZone = Static<typeof AvailabilityZoneSchema>

export const ResourceArnSchema = Type.String({ minLength: 1, maxLength: 1283 })

export type ResourceArn = Static<typeof ResourceArnSchema>

export const ElasticInferenceAcceleratorSchema = Type.Object(
  {
    acceleratorHealth: Type.Optional(
      Type.Intersect([
        ElasticInferenceAcceleratorHealthSchema,
        Type.Any({ description: ' The health of the Elastic Inference Accelerator. ' }),
      ]),
    ),
    acceleratorType: Type.Optional(
      Type.Intersect([
        AcceleratorTypeNameSchema,
        Type.Any({ description: ' The type of the Elastic Inference Accelerator. ' }),
      ]),
    ),
    acceleratorId: Type.Optional(
      Type.Intersect([
        AcceleratorIdSchema,
        Type.Any({ description: ' The ID of the Elastic Inference Accelerator. ' }),
      ]),
    ),
    availabilityZone: Type.Optional(
      Type.Intersect([
        AvailabilityZoneSchema,
        Type.Any({
          description:
            ' The availability zone where the Elastic Inference Accelerator is present. ',
        }),
      ]),
    ),
    attachedResource: Type.Optional(
      Type.Intersect([
        ResourceArnSchema,
        Type.Any({
          description:
            ' The ARN of the resource that the Elastic Inference Accelerator is attached to. ',
        }),
      ]),
    ),
  },
  { description: ' The details of an Elastic Inference Accelerator. ' },
)

export type ElasticInferenceAccelerator = Static<typeof ElasticInferenceAcceleratorSchema>

export const ElasticInferenceAcceleratorSetSchema = Type.Array(ElasticInferenceAcceleratorSchema)

export type ElasticInferenceAcceleratorSet = Static<typeof ElasticInferenceAcceleratorSetSchema>

export const NextTokenSchema = Type.String({
  pattern: '^[A-Za-z0-9+/]+={0,2}$',
  minLength: 1,
  maxLength: 2048,
})

export type NextToken = Static<typeof NextTokenSchema>

export const DescribeAcceleratorsResponseSchema = Type.Object({
  acceleratorSet: Type.Optional(
    Type.Intersect([
      ElasticInferenceAcceleratorSetSchema,
      Type.Any({ description: ' The details of the Elastic Inference Accelerators. ' }),
    ]),
  ),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          ' A token to specify where to start paginating. This is the NextToken from a previously truncated response. ',
      }),
    ]),
  ),
})

export type DescribeAcceleratorsResponse = Static<typeof DescribeAcceleratorsResponseSchema>

export const FilterNameSchema = Type.String({ pattern: '^\\S+$', minLength: 1, maxLength: 128 })

export type FilterName = Static<typeof FilterNameSchema>

export const StringSchema = Type.String({ pattern: '^.*$', maxLength: 500000 })

export type String = Static<typeof StringSchema>

export const ValueStringListSchema = Type.Array(StringSchema, { minItems: 0, maxItems: 100 })

export type ValueStringList = Static<typeof ValueStringListSchema>

export const FilterSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        FilterNameSchema,
        Type.Any({
          description:
            ' The filter name for the Elastic Inference Accelerator list. It can assume the following values: accelerator-type: the type of Elastic Inference Accelerator to filter for. instance-id: an EC2 instance id to filter for. ',
        }),
      ]),
    ),
    values: Type.Optional(
      Type.Intersect([
        ValueStringListSchema,
        Type.Any({
          description: ' The values for the filter of the Elastic Inference Accelerator list. ',
        }),
      ]),
    ),
  },
  { description: ' A filter expression for the Elastic Inference Accelerator list. ' },
)

export type Filter = Static<typeof FilterSchema>

export const TagValueSchema = Type.String({ pattern: '.*', maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export type TagMap = Static<typeof TagMapSchema>

export const ListTagsForResourceResultSchema = Type.Object({
  tags: Type.Optional(
    Type.Intersect([
      TagMapSchema,
      Type.Any({ description: ' The tags of the Elastic Inference Accelerator. ' }),
    ]),
  ),
})

export type ListTagsForResourceResult = Static<typeof ListTagsForResourceResultSchema>

export const TagResourceResultSchema = Type.Object({})

export type TagResourceResult = Static<typeof TagResourceResultSchema>

export const UntagResourceResultSchema = Type.Object({})

export type UntagResourceResult = Static<typeof UntagResourceResultSchema>

export const TagKeySchema = Type.String({ pattern: '^\\S$', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const AcceleratorIdListSchema = Type.Array(AcceleratorIdSchema, {
  minItems: 0,
  maxItems: 1000,
})

export type AcceleratorIdList = Static<typeof AcceleratorIdListSchema>

export const AcceleratorTypeNameListSchema = Type.Array(AcceleratorTypeNameSchema, {
  minItems: 0,
  maxItems: 100,
})

export type AcceleratorTypeNameList = Static<typeof AcceleratorTypeNameListSchema>

export const DescribeAcceleratorOfferingsRequestSchema = Type.Object({
  locationType: Type.Intersect([
    LocationTypeSchema,
    Type.Any({
      description:
        ' The location type that you want to describe accelerator type offerings for. It can assume the following values: region: will return the accelerator type offering at the regional level. availability-zone: will return the accelerator type offering at the availability zone level. availability-zone-id: will return the accelerator type offering at the availability zone level returning the availability zone id. ',
    }),
  ]),
  acceleratorTypes: Type.Optional(
    Type.Intersect([
      AcceleratorTypeNameListSchema,
      Type.Any({ description: ' The list of accelerator types to describe. ' }),
    ]),
  ),
})

export type DescribeAcceleratorOfferingsRequest = Static<
  typeof DescribeAcceleratorOfferingsRequestSchema
>

export const DescribeAcceleratorTypesRequestSchema = Type.Object({})

export type DescribeAcceleratorTypesRequest = Static<typeof DescribeAcceleratorTypesRequestSchema>

export const FilterListSchema = Type.Array(FilterSchema, { minItems: 0, maxItems: 100 })

export type FilterList = Static<typeof FilterListSchema>

export const MaxResultsSchema = Type.Integer({ minimum: 0, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const DescribeAcceleratorsRequestSchema = Type.Object({
  acceleratorIds: Type.Optional(
    Type.Intersect([
      AcceleratorIdListSchema,
      Type.Any({ description: ' The IDs of the accelerators to describe. ' }),
    ]),
  ),
  filters: Type.Optional(
    Type.Intersect([
      FilterListSchema,
      Type.Any({
        description:
          ' One or more filters. Filter names and values are case-sensitive. Valid filter names are: accelerator-types: can provide a list of accelerator type names to filter for. instance-id: can provide a list of EC2 instance ids to filter for. ',
      }),
    ]),
  ),
  maxResults: Type.Optional(
    Type.Intersect([
      MaxResultsSchema,
      Type.Any({
        description:
          " The total number of items to return in the command's output. If the total number of items available is more than the value specified, a NextToken is provided in the command's output. To resume pagination, provide the NextToken value in the starting-token argument of a subsequent command. Do not use the NextToken response element directly outside of the AWS CLI. ",
      }),
    ]),
  ),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          ' A token to specify where to start paginating. This is the NextToken from a previously truncated response. ',
      }),
    ]),
  ),
})

export type DescribeAcceleratorsRequest = Static<typeof DescribeAcceleratorsRequestSchema>

export const ResourceARNSchema = Type.String({
  pattern:
    '^arn:aws[^\\s:]*:elastic-inference:[^\\s:]+:\\d{12}:elastic-inference-accelerator/eia-[0-9a-f]+$',
  minLength: 1,
  maxLength: 1011,
})

export type ResourceARN = Static<typeof ResourceARNSchema>

export const ListTagsForResourceRequestSchema = Type.Object({})

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object({
  tags: Type.Intersect([
    TagMapSchema,
    Type.Any({ description: ' The tags to add to the Elastic Inference Accelerator. ' }),
  ]),
})

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({})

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
