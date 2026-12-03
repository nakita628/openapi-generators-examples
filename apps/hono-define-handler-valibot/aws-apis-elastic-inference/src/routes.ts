import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AcceleratorTypeNameSchema = v.pipe(
  v.string(),
  v.regex(/^\S+$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type AcceleratorTypeName = v.InferOutput<typeof AcceleratorTypeNameSchema>

export const LocationTypeSchema = v.picklist([
  'region',
  'availability-zone',
  'availability-zone-id',
])

export type LocationType = v.InferOutput<typeof LocationTypeSchema>

export const LocationSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type Location = v.InferOutput<typeof LocationSchema>

export const AcceleratorTypeOfferingSchema = v.pipe(
  v.partial(
    v.object({
      acceleratorType: v.intersect([
        AcceleratorTypeNameSchema,
        v.pipe(v.any(), v.description(' The name of the Elastic Inference Accelerator type. ')),
      ]),
      locationType: v.intersect([
        LocationTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The location type for the offering. It can assume the following values: region: defines that the offering is at the regional level. availability-zone: defines that the offering is at the availability zone level. availability-zone-id: defines that the offering is at the availability zone level, defined by the availability zone id. ',
          ),
        ),
      ]),
      location: v.intersect([
        LocationSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The location for the offering. It will return either the region, availability zone or availability zone id for the offering depending on the locationType value. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(' The offering for an Elastic Inference Accelerator type. '),
)

export type AcceleratorTypeOffering = v.InferOutput<typeof AcceleratorTypeOfferingSchema>

export const AcceleratorTypeOfferingListSchema = v.pipe(
  v.array(AcceleratorTypeOfferingSchema),
  v.minLength(0),
  v.maxLength(100),
)

export type AcceleratorTypeOfferingList = v.InferOutput<typeof AcceleratorTypeOfferingListSchema>

export const DescribeAcceleratorOfferingsResponseSchema = v.partial(
  v.object({
    acceleratorTypeOfferings: v.intersect([
      AcceleratorTypeOfferingListSchema,
      v.pipe(
        v.any(),
        v.description(' The list of accelerator type offerings for a specific location. '),
      ),
    ]),
  }),
)

export type DescribeAcceleratorOfferingsResponse = v.InferOutput<
  typeof DescribeAcceleratorOfferingsResponseSchema
>

export const BadRequestExceptionSchema = v.any()

export type BadRequestException = v.InferOutput<typeof BadRequestExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const MemoryInfoSchema = v.pipe(
  v.partial(
    v.object({
      sizeInMiB: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(' The size in mebibytes of the Elastic Inference Accelerator type. '),
        ),
      ]),
    }),
  ),
  v.description(' The memory information of an Elastic Inference Accelerator type. '),
)

export type MemoryInfo = v.InferOutput<typeof MemoryInfoSchema>

export const KeySchema = v.pipe(
  v.string(),
  v.regex(/^\S+$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type Key = v.InferOutput<typeof KeySchema>

export const ValueSchema = v.pipe(v.number(), v.integer())

export type Value = v.InferOutput<typeof ValueSchema>

export const KeyValuePairSchema = v.pipe(
  v.partial(
    v.object({
      key: v.intersect([
        KeySchema,
        v.pipe(
          v.any(),
          v.description(
            ' The throughput value of the Elastic Inference Accelerator type. It can assume the following values: TFLOPS16bit: the throughput expressed in 16bit TeraFLOPS. TFLOPS32bit: the throughput expressed in 32bit TeraFLOPS. ',
          ),
        ),
      ]),
      value: v.intersect([
        ValueSchema,
        v.pipe(
          v.any(),
          v.description(' The throughput value of the Elastic Inference Accelerator type. '),
        ),
      ]),
    }),
  ),
  v.description(' A throughput entry for an Elastic Inference Accelerator type. '),
)

export type KeyValuePair = v.InferOutput<typeof KeyValuePairSchema>

export const ThroughputInfoListSchema = v.pipe(
  v.array(KeyValuePairSchema),
  v.minLength(0),
  v.maxLength(100),
)

export type ThroughputInfoList = v.InferOutput<typeof ThroughputInfoListSchema>

export const AcceleratorTypeSchema = v.pipe(
  v.partial(
    v.object({
      acceleratorTypeName: v.intersect([
        AcceleratorTypeNameSchema,
        v.pipe(v.any(), v.description(' The name of the Elastic Inference Accelerator type. ')),
      ]),
      memoryInfo: v.intersect([
        MemoryInfoSchema,
        v.pipe(
          v.any(),
          v.description(' The memory information of the Elastic Inference Accelerator type. '),
        ),
      ]),
      throughputInfo: v.intersect([
        ThroughputInfoListSchema,
        v.pipe(
          v.any(),
          v.description(' The throughput information of the Elastic Inference Accelerator type. '),
        ),
      ]),
    }),
  ),
  v.description(' The details of an Elastic Inference Accelerator type. '),
)

export type AcceleratorType = v.InferOutput<typeof AcceleratorTypeSchema>

export const AcceleratorTypeListSchema = v.pipe(
  v.array(AcceleratorTypeSchema),
  v.minLength(0),
  v.maxLength(100),
)

export type AcceleratorTypeList = v.InferOutput<typeof AcceleratorTypeListSchema>

export const DescribeAcceleratorTypesResponseSchema = v.partial(
  v.object({
    acceleratorTypes: v.intersect([
      AcceleratorTypeListSchema,
      v.pipe(v.any(), v.description(' The available accelerator types. ')),
    ]),
  }),
)

export type DescribeAcceleratorTypesResponse = v.InferOutput<
  typeof DescribeAcceleratorTypesResponseSchema
>

export const AcceleratorHealthStatusSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type AcceleratorHealthStatus = v.InferOutput<typeof AcceleratorHealthStatusSchema>

export const ElasticInferenceAcceleratorHealthSchema = v.pipe(
  v.partial(
    v.object({
      status: v.intersect([
        AcceleratorHealthStatusSchema,
        v.pipe(v.any(), v.description(' The health status of the Elastic Inference Accelerator. ')),
      ]),
    }),
  ),
  v.description(' The health details of an Elastic Inference Accelerator. '),
)

export type ElasticInferenceAcceleratorHealth = v.InferOutput<
  typeof ElasticInferenceAcceleratorHealthSchema
>

export const AcceleratorIdSchema = v.pipe(
  v.string(),
  v.regex(/^eia-[0-9a-f]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(256),
)

export type AcceleratorId = v.InferOutput<typeof AcceleratorIdSchema>

export const AvailabilityZoneSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type AvailabilityZone = v.InferOutput<typeof AvailabilityZoneSchema>

export const ResourceArnSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1283))

export type ResourceArn = v.InferOutput<typeof ResourceArnSchema>

export const ElasticInferenceAcceleratorSchema = v.pipe(
  v.partial(
    v.object({
      acceleratorHealth: v.intersect([
        ElasticInferenceAcceleratorHealthSchema,
        v.pipe(v.any(), v.description(' The health of the Elastic Inference Accelerator. ')),
      ]),
      acceleratorType: v.intersect([
        AcceleratorTypeNameSchema,
        v.pipe(v.any(), v.description(' The type of the Elastic Inference Accelerator. ')),
      ]),
      acceleratorId: v.intersect([
        AcceleratorIdSchema,
        v.pipe(v.any(), v.description(' The ID of the Elastic Inference Accelerator. ')),
      ]),
      availabilityZone: v.intersect([
        AvailabilityZoneSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The availability zone where the Elastic Inference Accelerator is present. ',
          ),
        ),
      ]),
      attachedResource: v.intersect([
        ResourceArnSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The ARN of the resource that the Elastic Inference Accelerator is attached to. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(' The details of an Elastic Inference Accelerator. '),
)

export type ElasticInferenceAccelerator = v.InferOutput<typeof ElasticInferenceAcceleratorSchema>

export const ElasticInferenceAcceleratorSetSchema = v.array(ElasticInferenceAcceleratorSchema)

export type ElasticInferenceAcceleratorSet = v.InferOutput<
  typeof ElasticInferenceAcceleratorSetSchema
>

export const NextTokenSchema = v.pipe(
  v.string(),
  v.regex(/^[A-Za-z0-9+\/]+={0,2}$/),
  v.minCodePoints(1),
  v.maxCodePoints(2048),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const DescribeAcceleratorsResponseSchema = v.partial(
  v.object({
    acceleratorSet: v.intersect([
      ElasticInferenceAcceleratorSetSchema,
      v.pipe(v.any(), v.description(' The details of the Elastic Inference Accelerators. ')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A token to specify where to start paginating. This is the NextToken from a previously truncated response. ',
        ),
      ),
    ]),
  }),
)

export type DescribeAcceleratorsResponse = v.InferOutput<typeof DescribeAcceleratorsResponseSchema>

export const FilterNameSchema = v.pipe(
  v.string(),
  v.regex(/^\S+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type FilterName = v.InferOutput<typeof FilterNameSchema>

export const StringSchema = v.pipe(v.string(), v.regex(/^.*$/), v.maxCodePoints(500000))

export type String = v.InferOutput<typeof StringSchema>

export const ValueStringListSchema = v.pipe(v.array(StringSchema), v.minLength(0), v.maxLength(100))

export type ValueStringList = v.InferOutput<typeof ValueStringListSchema>

export const FilterSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        FilterNameSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The filter name for the Elastic Inference Accelerator list. It can assume the following values: accelerator-type: the type of Elastic Inference Accelerator to filter for. instance-id: an EC2 instance id to filter for. ',
          ),
        ),
      ]),
      values: v.intersect([
        ValueStringListSchema,
        v.pipe(
          v.any(),
          v.description(' The values for the filter of the Elastic Inference Accelerator list. '),
        ),
      ]),
    }),
  ),
  v.description(' A filter expression for the Elastic Inference Accelerator list. '),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const TagValueSchema = v.pipe(v.string(), v.regex(/.*/), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagMapSchema = v.record(v.string(), TagValueSchema)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const ListTagsForResourceResultSchema = v.partial(
  v.object({
    tags: v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description(' The tags of the Elastic Inference Accelerator. ')),
    ]),
  }),
)

export type ListTagsForResourceResult = v.InferOutput<typeof ListTagsForResourceResultSchema>

export const TagResourceResultSchema = v.partial(v.object({}))

export type TagResourceResult = v.InferOutput<typeof TagResourceResultSchema>

export const UntagResourceResultSchema = v.partial(v.object({}))

export type UntagResourceResult = v.InferOutput<typeof UntagResourceResultSchema>

export const TagKeySchema = v.pipe(
  v.string(),
  v.regex(/^\S$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const AcceleratorIdListSchema = v.pipe(
  v.array(AcceleratorIdSchema),
  v.minLength(0),
  v.maxLength(1000),
)

export type AcceleratorIdList = v.InferOutput<typeof AcceleratorIdListSchema>

export const AcceleratorTypeNameListSchema = v.pipe(
  v.array(AcceleratorTypeNameSchema),
  v.minLength(0),
  v.maxLength(100),
)

export type AcceleratorTypeNameList = v.InferOutput<typeof AcceleratorTypeNameListSchema>

export const DescribeAcceleratorOfferingsRequestSchema = v.object({
  locationType: v.intersect([
    LocationTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        ' The location type that you want to describe accelerator type offerings for. It can assume the following values: region: will return the accelerator type offering at the regional level. availability-zone: will return the accelerator type offering at the availability zone level. availability-zone-id: will return the accelerator type offering at the availability zone level returning the availability zone id. ',
      ),
    ),
  ]),
  acceleratorTypes: v.optional(
    v.intersect([
      AcceleratorTypeNameListSchema,
      v.pipe(v.any(), v.description(' The list of accelerator types to describe. ')),
    ]),
  ),
})

export type DescribeAcceleratorOfferingsRequest = v.InferOutput<
  typeof DescribeAcceleratorOfferingsRequestSchema
>

export const DescribeAcceleratorTypesRequestSchema = v.partial(v.object({}))

export type DescribeAcceleratorTypesRequest = v.InferOutput<
  typeof DescribeAcceleratorTypesRequestSchema
>

export const FilterListSchema = v.pipe(v.array(FilterSchema), v.minLength(0), v.maxLength(100))

export type FilterList = v.InferOutput<typeof FilterListSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const DescribeAcceleratorsRequestSchema = v.partial(
  v.object({
    acceleratorIds: v.intersect([
      AcceleratorIdListSchema,
      v.pipe(v.any(), v.description(' The IDs of the accelerators to describe. ')),
    ]),
    filters: v.intersect([
      FilterListSchema,
      v.pipe(
        v.any(),
        v.description(
          ' One or more filters. Filter names and values are case-sensitive. Valid filter names are: accelerator-types: can provide a list of accelerator type names to filter for. instance-id: can provide a list of EC2 instance ids to filter for. ',
        ),
      ),
    ]),
    maxResults: v.intersect([
      MaxResultsSchema,
      v.pipe(
        v.any(),
        v.description(
          " The total number of items to return in the command's output. If the total number of items available is more than the value specified, a NextToken is provided in the command's output. To resume pagination, provide the NextToken value in the starting-token argument of a subsequent command. Do not use the NextToken response element directly outside of the AWS CLI. ",
        ),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A token to specify where to start paginating. This is the NextToken from a previously truncated response. ',
        ),
      ),
    ]),
  }),
)

export type DescribeAcceleratorsRequest = v.InferOutput<typeof DescribeAcceleratorsRequestSchema>

export const ResourceARNSchema = v.pipe(
  v.string(),
  v.regex(
    /^arn:aws[^\s:]*:elastic-inference:[^\s:]+:\d{12}:elastic-inference-accelerator\/eia-[0-9a-f]+$/,
  ),
  v.minCodePoints(1),
  v.maxCodePoints(1011),
)

export type ResourceARN = v.InferOutput<typeof ResourceARNSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  tags: v.intersect([
    TagMapSchema,
    v.pipe(v.any(), v.description(' The tags to add to the Elastic Inference Accelerator. ')),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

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

export const postDescribeAcceleratorOfferingsHandler = defineHandler({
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
    locationType: v.pipe(
      v.picklist(['region', 'availability-zone', 'availability-zone-id']),
      v.description(
        ' The location type that you want to describe accelerator type offerings for. It can assume the following values: region: will return the accelerator type offering at the regional level. availability-zone: will return the accelerator type offering at the availability zone level. availability-zone-id: will return the accelerator type offering at the availability zone level returning the availability zone id. ',
      ),
    ),
    acceleratorTypes: v.optional(
      v.pipe(
        v.pipe(v.array(AcceleratorTypeNameSchema), v.minLength(0), v.maxLength(100)),
        v.description(' The list of accelerator types to describe. '),
      ),
    ),
  }),
  response: DescribeAcceleratorOfferingsResponseSchema,
})

export const getDescribeAcceleratorTypesHandler = defineHandler({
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
  response: DescribeAcceleratorTypesResponseSchema,
})

export const postDescribeAcceleratorsHandler = defineHandler({
  query: v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })),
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
      acceleratorIds: v.pipe(
        v.pipe(v.array(AcceleratorIdSchema), v.minLength(0), v.maxLength(1000)),
        v.description(' The IDs of the accelerators to describe. '),
      ),
      filters: v.pipe(
        v.pipe(v.array(FilterSchema), v.minLength(0), v.maxLength(100)),
        v.description(
          ' One or more filters. Filter names and values are case-sensitive. Valid filter names are: accelerator-types: can provide a list of accelerator type names to filter for. instance-id: can provide a list of EC2 instance ids to filter for. ',
        ),
      ),
      maxResults: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
        v.description(
          " The total number of items to return in the command's output. If the total number of items available is more than the value specified, a NextToken is provided in the command's output. To resume pagination, provide the NextToken value in the starting-token argument of a subsequent command. Do not use the NextToken response element directly outside of the AWS CLI. ",
        ),
      ),
      nextToken: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9+\/]+={0,2}$/),
          v.minCodePoints(1),
          v.maxCodePoints(2048),
        ),
        v.description(
          ' A token to specify where to start paginating. This is the NextToken from a previously truncated response. ',
        ),
      ),
    }),
  ),
  response: DescribeAcceleratorsResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(
      v.string(),
      v.regex(
        /^arn:aws[^\s:]*:elastic-inference:[^\s:]+:\d{12}:elastic-inference-accelerator\/eia-[0-9a-f]+$/,
      ),
      v.minCodePoints(1),
      v.maxCodePoints(1011),
    ),
  }),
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
  response: ListTagsForResourceResultSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(
      v.string(),
      v.regex(
        /^arn:aws[^\s:]*:elastic-inference:[^\s:]+:\d{12}:elastic-inference-accelerator\/eia-[0-9a-f]+$/,
      ),
      v.minCodePoints(1),
      v.maxCodePoints(1011),
    ),
  }),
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
    tags: v.pipe(
      v.record(v.string(), TagValueSchema),
      v.description(' The tags to add to the Elastic Inference Accelerator. '),
    ),
  }),
  response: TagResourceResultSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: v.object({
    resourceArn: v.pipe(
      v.string(),
      v.regex(
        /^arn:aws[^\s:]*:elastic-inference:[^\s:]+:\d{12}:elastic-inference-accelerator\/eia-[0-9a-f]+$/,
      ),
      v.minCodePoints(1),
      v.maxCodePoints(1011),
    ),
  }),
  query: v.object({
    tagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagKeySchema),
      v.minLength(1),
      v.maxLength(50),
    ),
  }),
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
  response: UntagResourceResultSchema,
})
