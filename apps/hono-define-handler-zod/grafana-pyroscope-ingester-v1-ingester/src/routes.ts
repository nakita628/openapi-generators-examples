import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ConnectProtocolVersionSchema = z
  .literal(1)
  .meta({ description: 'Define the version of the Connect protocol' })

export type ConnectProtocolVersion = z.infer<typeof ConnectProtocolVersionSchema>

export const ConnectTimeoutHeaderSchema = z
  .number()
  .meta({ description: 'Define the timeout, in ms' })

export type ConnectTimeoutHeader = z.infer<typeof ConnectTimeoutHeaderSchema>

export const ConnectErrorDetailsAnySchema = z
  .looseObject({
    type: z
      .string()
      .meta({
        description:
          'A URL that acts as a globally unique identifier for the type of the serialized message. For example: `type.googleapis.com/google.rpc.ErrorInfo`. This is used to determine the schema of the data in the `value` field and is the discriminator for the `debug` field.',
      })
      .exactOptional(),
    value: z
      .file()
      .meta({
        description:
          'The Protobuf message, serialized as bytes and base64-encoded. The specific message type is identified by the `type` field.',
      })
      .exactOptional(),
    debug: z
      .discriminatedUnion('type', [z.any().meta({ description: 'Detailed error information.' })])
      .meta({
        description:
          "Deserialized error detail payload. The 'type' field indicates the schema. This field is for easier debugging and should not be relied upon for application logic.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message, with an additional debug field for ConnectRPC error details.',
  })

export type ConnectErrorDetailsAny = z.infer<typeof ConnectErrorDetailsAnySchema>

export const ConnectErrorSchema = z
  .looseObject({
    code: z
      .enum([
        'canceled',
        'unknown',
        'invalid_argument',
        'deadline_exceeded',
        'not_found',
        'already_exists',
        'permission_denied',
        'resource_exhausted',
        'failed_precondition',
        'aborted',
        'out_of_range',
        'unimplemented',
        'internal',
        'unavailable',
        'data_loss',
        'unauthenticated',
      ])
      .meta({
        description:
          'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
        examples: ['not_found'],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
      })
      .exactOptional(),
    details: z
      .array(ConnectErrorDetailsAnySchema)
      .meta({
        description:
          'A list of messages that carry the error details. There is no limit on the number of messages.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Error type returned by Connect: https://connectrpc.com/docs/go/errors/#http-representation',
  })

export type ConnectError = z.infer<typeof ConnectErrorSchema>

export const IngesterV1BlockHintsSchema = z.strictObject({
  ulids: z.array(z.string()).meta({ description: 'The ULID of blocks to query' }).exactOptional(),
  deduplication: z
    .boolean()
    .meta({
      description:
        'When all blocks are compacted, there is no effect of the replication factor, hence we do not need to run deduplication.',
    })
    .exactOptional(),
})

export type IngesterV1BlockHints = z.infer<typeof IngesterV1BlockHintsSchema>

export const IngesterV1BlockMetadataRequestSchema = z.strictObject({
  start: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({
      description:
        'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
    })
    .exactOptional(),
  end: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({
      description:
        'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
    })
    .exactOptional(),
})

export type IngesterV1BlockMetadataRequest = z.infer<typeof IngesterV1BlockMetadataRequestSchema>

export const TypesV1BlockCompactionSchema = z.strictObject({
  level: z.int32().exactOptional(),
  sources: z.array(z.string()).exactOptional(),
  parents: z.array(z.string()).exactOptional(),
})

export type TypesV1BlockCompaction = z.infer<typeof TypesV1BlockCompactionSchema>

export const TypesV1LabelPairSchema = z.strictObject({
  name: z
    .string()
    .meta({ description: 'Label name', examples: ['service_name'] })
    .exactOptional(),
  value: z
    .string()
    .meta({ description: 'Label value', examples: ['my_service'] })
    .exactOptional(),
})

export type TypesV1LabelPair = z.infer<typeof TypesV1LabelPairSchema>

export const TypesV1BlockInfoSchema = z.strictObject({
  ulid: z.string().exactOptional(),
  minTime: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .exactOptional(),
  maxTime: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .exactOptional(),
  compaction: TypesV1BlockCompactionSchema.exactOptional(),
  labels: z.array(TypesV1LabelPairSchema).exactOptional(),
})

export type TypesV1BlockInfo = z.infer<typeof TypesV1BlockInfoSchema>

export const IngesterV1BlockMetadataResponseSchema = z.strictObject({
  blocks: z
    .array(TypesV1BlockInfoSchema)
    .meta({ description: 'Blocks that are present on the instance for the start to end period' })
    .exactOptional(),
})

export type IngesterV1BlockMetadataResponse = z.infer<typeof IngesterV1BlockMetadataResponseSchema>

export const IngesterV1BlockStatsSchema = z.strictObject({
  seriesCount: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .exactOptional(),
  profileCount: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .exactOptional(),
  sampleCount: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .exactOptional(),
  indexBytes: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .exactOptional(),
  profileBytes: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .exactOptional(),
  symbolBytes: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .exactOptional(),
})

export type IngesterV1BlockStats = z.infer<typeof IngesterV1BlockStatsSchema>

export const IngesterV1FlushRequestSchema = z.strictObject({})

export type IngesterV1FlushRequest = z.infer<typeof IngesterV1FlushRequestSchema>

export const IngesterV1FlushResponseSchema = z.strictObject({})

export type IngesterV1FlushResponse = z.infer<typeof IngesterV1FlushResponseSchema>

export const IngesterV1GetBlockStatsRequestSchema = z.strictObject({
  ulids: z.array(z.string()).exactOptional(),
})

export type IngesterV1GetBlockStatsRequest = z.infer<typeof IngesterV1GetBlockStatsRequestSchema>

export const IngesterV1GetBlockStatsResponseSchema = z.strictObject({
  blockStats: z.array(IngesterV1BlockStatsSchema).exactOptional(),
})

export type IngesterV1GetBlockStatsResponse = z.infer<typeof IngesterV1GetBlockStatsResponseSchema>

export const IngesterV1HintsSchema = z
  .strictObject({ block: IngesterV1BlockHintsSchema.exactOptional() })
  .meta({ description: 'Hints are used to propagate information about querying' })

export type IngesterV1Hints = z.infer<typeof IngesterV1HintsSchema>

export const TypesV1ProfileTypeSchema = z.strictObject({
  ID: z.string().exactOptional(),
  name: z.string().exactOptional(),
  sampleType: z.string().exactOptional(),
  sampleUnit: z.string().exactOptional(),
  periodType: z.string().exactOptional(),
  periodUnit: z.string().exactOptional(),
})

export type TypesV1ProfileType = z.infer<typeof TypesV1ProfileTypeSchema>

export const TypesV1TimeSeriesAggregationTypeSchema = z.enum([
  'TIME_SERIES_AGGREGATION_TYPE_SUM',
  'TIME_SERIES_AGGREGATION_TYPE_AVERAGE',
])

export type TypesV1TimeSeriesAggregationType = z.infer<
  typeof TypesV1TimeSeriesAggregationTypeSchema
>

export const IngesterV1SelectProfilesRequestSchema = z.strictObject({
  labelSelector: z.string().exactOptional(),
  type: TypesV1ProfileTypeSchema.exactOptional(),
  start: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Milliseconds since epoch.' })
    .exactOptional(),
  end: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Milliseconds since epoch.' })
    .exactOptional(),
  hints: IngesterV1HintsSchema.nullable()
    .meta({ description: 'Optional: Hints for querying' })
    .exactOptional(),
  aggregation: TypesV1TimeSeriesAggregationTypeSchema.nullable()
    .meta({ description: 'Optional: Aggregation' })
    .exactOptional(),
})

export type IngesterV1SelectProfilesRequest = z.infer<typeof IngesterV1SelectProfilesRequestSchema>

export const TypesV1LocationSchema = z.strictObject({ name: z.string().exactOptional() })

export type TypesV1Location = z.infer<typeof TypesV1LocationSchema>

export const TypesV1GoPGOSchema = z.strictObject({
  keepLocations: z
    .int()
    .meta({ description: 'Specifies the number of leaf locations to keep.' })
    .exactOptional(),
  aggregateCallees: z
    .boolean()
    .meta({
      description:
        'Aggregate callees causes the leaf location line number to be ignored,\n thus aggregating all callee samples (but not callers).',
    })
    .exactOptional(),
})

export type TypesV1GoPGO = z.infer<typeof TypesV1GoPGOSchema>

export const TypesV1StackTraceSelectorSchema = z
  .strictObject({
    callSite: z
      .array(TypesV1LocationSchema)
      .meta({
        description:
          'Stack trace of the call site. Root at call_site[0].\n Only stack traces having the prefix provided will be selected.\n If empty, the filter is ignored.',
      })
      .exactOptional(),
    goPgo: TypesV1GoPGOSchema.meta({
      description:
        'Stack trace selector for profiles purposed for Go PGO.\n If set, call_site is ignored.',
    }).exactOptional(),
  })
  .meta({ description: 'StackTraceSelector is used for filtering stack traces by locations.' })

export type TypesV1StackTraceSelector = z.infer<typeof TypesV1StackTraceSelectorSchema>

export const IngesterV1MergeProfilesLabelsRequestSchema = z.strictObject({
  request: IngesterV1SelectProfilesRequestSchema.meta({
    description:
      'The client starts the stream with a request containing the profile type and the labels.',
  }).exactOptional(),
  by: z.array(z.string()).meta({ description: 'The labels to merge by' }).exactOptional(),
  stackTraceSelector: TypesV1StackTraceSelectorSchema.nullable()
    .meta({ description: 'Select stack traces that match the provided selector.' })
    .exactOptional(),
  profiles: z
    .array(z.boolean())
    .meta({
      description: 'On a batch of profiles, the client sends the profiles to keep for merging.',
    })
    .exactOptional(),
})

export type IngesterV1MergeProfilesLabelsRequest = z.infer<
  typeof IngesterV1MergeProfilesLabelsRequestSchema
>

export const TypesV1LabelsSchema = z.strictObject({
  labels: z
    .array(TypesV1LabelPairSchema)
    .meta({ description: 'LabelPair is the key value pairs to identify the corresponding profile' })
    .exactOptional(),
})

export type TypesV1Labels = z.infer<typeof TypesV1LabelsSchema>

export const IngesterV1SeriesProfileSchema = z.strictObject({
  labelIndex: z.int32().meta({ description: 'The labels index of the series' }).exactOptional(),
  timestamp: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'timestamp in milliseconds' })
    .exactOptional(),
})

export type IngesterV1SeriesProfile = z.infer<typeof IngesterV1SeriesProfileSchema>

export const IngesterV1ProfileSetsSchema = z.strictObject({
  labelsSets: z
    .array(TypesV1LabelsSchema)
    .meta({ description: 'DEPRECATED: Use fingerprints instead.' })
    .exactOptional(),
  profiles: z.array(IngesterV1SeriesProfileSchema).exactOptional(),
  fingerprints: z
    .array(
      z.union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ]),
    )
    .exactOptional(),
})

export type IngesterV1ProfileSets = z.infer<typeof IngesterV1ProfileSetsSchema>

export const TypesV1ProfileAnnotationSchema = z
  .strictObject({
    key: z.string().meta({ description: 'Annotation key [hidden]' }).exactOptional(),
    value: z.string().meta({ description: 'Annotation value [hidden]' }).exactOptional(),
  })
  .meta({
    description:
      "Annotations provide additional metadata for a profile.\n\n The main differences between labels and annotations are:\n   - annotations cannot be used in query selectors\n   - annotation keys don't have to be unique\n\n Currently annotations are applied internally by distributors,\n any annotation passed via the push API will be dropped.",
  })

export type TypesV1ProfileAnnotation = z.infer<typeof TypesV1ProfileAnnotationSchema>

export const TypesV1ExemplarSchema = z
  .strictObject({
    timestamp: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({
        description: 'Milliseconds since epoch when the profile was captured.',
        examples: ['1730000023000'],
      })
      .exactOptional(),
    profileId: z
      .string()
      .meta({
        description: 'Unique identifier for the profile (UUID).',
        examples: ['7c9e6679-7425-40de-944b-e07fc1f90ae7'],
      })
      .exactOptional(),
    spanId: z
      .string()
      .meta({
        description: 'Span ID if this profile was split by span during ingestion.',
        examples: ['00f067aa0ba902b7'],
      })
      .exactOptional(),
    value: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({
        description:
          'Total sample value for this profile (e.g., CPU nanoseconds, bytes allocated).',
        examples: ['2450000000'],
      })
      .exactOptional(),
    labels: z
      .array(TypesV1LabelPairSchema)
      .meta({
        description:
          'Labels specific to this exemplar (e.g., pod name, node name). When an exemplar\n label overlaps with the series label, it is not included here.',
      })
      .exactOptional(),
    traceId: z
      .string()
      .meta({
        description:
          'Trace ID associated with the span, encoded as 32 lowercase hexadecimal characters.',
        examples: ['4bf92f3577b34da6a3ce929d0e0e4736'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Exemplar represents metadata for an individual profile sample.\n Exemplars allow users to drill down from aggregated timeline views\n to specific profile instances.',
  })

export type TypesV1Exemplar = z.infer<typeof TypesV1ExemplarSchema>

export const TypesV1PointSchema = z.strictObject({
  value: z.number().exactOptional(),
  timestamp: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Milliseconds unix timestamp' })
    .exactOptional(),
  annotations: z.array(TypesV1ProfileAnnotationSchema).exactOptional(),
  exemplars: z
    .array(TypesV1ExemplarSchema)
    .meta({
      description:
        'Exemplars are samples of individual profiles that contributed to this aggregated point',
    })
    .exactOptional(),
})

export type TypesV1Point = z.infer<typeof TypesV1PointSchema>

export const TypesV1SeriesSchema = z.strictObject({
  labels: z.array(TypesV1LabelPairSchema).exactOptional(),
  points: z.array(TypesV1PointSchema).exactOptional(),
})

export type TypesV1Series = z.infer<typeof TypesV1SeriesSchema>

export const IngesterV1MergeProfilesLabelsResponseSchema = z.strictObject({
  selectedProfiles: IngesterV1ProfileSetsSchema.meta({
    description:
      'The server replies batch of profiles.\n A last message without profiles signals the next message will be the result of the merge.',
  }).exactOptional(),
  series: z
    .array(TypesV1SeriesSchema)
    .meta({ description: 'The list of series for the profile with their respective value' })
    .exactOptional(),
})

export type IngesterV1MergeProfilesLabelsResponse = z.infer<
  typeof IngesterV1MergeProfilesLabelsResponseSchema
>

export const IngesterV1MergeProfilesPprofRequestSchema = z.strictObject({
  request: IngesterV1SelectProfilesRequestSchema.meta({
    description:
      'The client starts the stream with a request containing the profile type and the labels.',
  }).exactOptional(),
  maxNodes: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .nullable()
    .meta({ description: 'Max nodes in the resulting profile.' })
    .exactOptional(),
  stackTraceSelector: TypesV1StackTraceSelectorSchema.nullable()
    .meta({ description: 'Select stack traces that match the provided selector.' })
    .exactOptional(),
  profiles: z
    .array(z.boolean())
    .meta({
      description: 'On a batch of profiles, the client sends the profiles to keep for merging.',
    })
    .exactOptional(),
})

export type IngesterV1MergeProfilesPprofRequest = z.infer<
  typeof IngesterV1MergeProfilesPprofRequestSchema
>

export const IngesterV1MergeProfilesPprofResponseSchema = z.strictObject({
  selectedProfiles: IngesterV1ProfileSetsSchema.meta({
    description:
      'The server replies batch of profiles.\n A last message without profiles signals the next message will be the result of the merge.',
  }).exactOptional(),
  result: z.string().meta({ description: 'The merge result in the pprof format.' }).exactOptional(),
})

export type IngesterV1MergeProfilesPprofResponse = z.infer<
  typeof IngesterV1MergeProfilesPprofResponseSchema
>

export const IngesterV1MergeProfilesStacktracesRequestSchema = z.strictObject({
  request: IngesterV1SelectProfilesRequestSchema.meta({
    description:
      'The client starts the stream with a request containing the profile type and the labels.',
  }).exactOptional(),
  maxNodes: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .nullable()
    .meta({ description: 'Max nodes in the resulting tree.' })
    .exactOptional(),
  profiles: z
    .array(z.boolean())
    .meta({
      description: 'On a batch of profiles, the client sends the profiles to keep for merging.',
    })
    .exactOptional(),
})

export type IngesterV1MergeProfilesStacktracesRequest = z.infer<
  typeof IngesterV1MergeProfilesStacktracesRequestSchema
>

export const IngesterV1StacktracesMergeFormatSchema = z.enum([
  'MERGE_FORMAT_UNSPECIFIED',
  'MERGE_FORMAT_STACKTRACES',
  'MERGE_FORMAT_TREE',
])

export type IngesterV1StacktracesMergeFormat = z.infer<
  typeof IngesterV1StacktracesMergeFormatSchema
>

export const IngesterV1StacktraceSampleSchema = z.strictObject({
  functionIds: z.array(z.int32()).exactOptional(),
  value: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .exactOptional(),
})

export type IngesterV1StacktraceSample = z.infer<typeof IngesterV1StacktraceSampleSchema>

export const IngesterV1MergeProfilesStacktracesResultSchema = z.strictObject({
  format: IngesterV1StacktracesMergeFormatSchema.exactOptional(),
  stacktraces: z
    .array(IngesterV1StacktraceSampleSchema)
    .meta({ description: 'The list of stracktraces with their respective value' })
    .exactOptional(),
  functionNames: z.array(z.string()).exactOptional(),
  treeBytes: z
    .string()
    .meta({ description: 'Merge result marshaled to pyroscope tree bytes.' })
    .exactOptional(),
})

export type IngesterV1MergeProfilesStacktracesResult = z.infer<
  typeof IngesterV1MergeProfilesStacktracesResultSchema
>

export const IngesterV1MergeProfilesStacktracesResponseSchema = z.strictObject({
  selectedProfiles: IngesterV1ProfileSetsSchema.meta({
    description:
      'The server replies batch of profiles.\n A last message without profiles signals the next message will be the result of the merge.',
  }).exactOptional(),
  result: IngesterV1MergeProfilesStacktracesResultSchema.meta({
    description: 'The list of stracktraces for the profile with their respective value',
  }).exactOptional(),
})

export type IngesterV1MergeProfilesStacktracesResponse = z.infer<
  typeof IngesterV1MergeProfilesStacktracesResponseSchema
>

export const IngesterV1SelectSpanProfileRequestSchema = z.strictObject({
  labelSelector: z.string().exactOptional(),
  type: TypesV1ProfileTypeSchema.exactOptional(),
  start: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Milliseconds since epoch.' })
    .exactOptional(),
  end: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Milliseconds since epoch.' })
    .exactOptional(),
  spanSelector: z
    .array(z.string())
    .meta({ description: 'List of span identifiers.' })
    .exactOptional(),
  hints: IngesterV1HintsSchema.nullable()
    .meta({ description: 'Optional: Hints for querying' })
    .exactOptional(),
})

export type IngesterV1SelectSpanProfileRequest = z.infer<
  typeof IngesterV1SelectSpanProfileRequestSchema
>

export const IngesterV1MergeSpanProfileRequestSchema = z.strictObject({
  request: IngesterV1SelectSpanProfileRequestSchema.meta({
    description:
      'The client starts the stream with a request containing the profile type and the labels.',
  }).exactOptional(),
  maxNodes: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .nullable()
    .meta({ description: 'Max nodes in the resulting tree.' })
    .exactOptional(),
  profiles: z
    .array(z.boolean())
    .meta({
      description: 'On a batch of profiles, the client sends the profiles to keep for merging.',
    })
    .exactOptional(),
})

export type IngesterV1MergeSpanProfileRequest = z.infer<
  typeof IngesterV1MergeSpanProfileRequestSchema
>

export const IngesterV1MergeSpanProfileResultSchema = z.strictObject({
  treeBytes: z.string().exactOptional(),
})

export type IngesterV1MergeSpanProfileResult = z.infer<
  typeof IngesterV1MergeSpanProfileResultSchema
>

export const IngesterV1MergeSpanProfileResponseSchema = z.strictObject({
  selectedProfiles: IngesterV1ProfileSetsSchema.meta({
    description:
      'The server replies batch of profiles.\n A last message without profiles signals the next message will be the result of the merge.',
  }).exactOptional(),
  result: IngesterV1MergeSpanProfileResultSchema.meta({
    description: 'The list of stracktraces for the profile with their respective value',
  }).exactOptional(),
})

export type IngesterV1MergeSpanProfileResponse = z.infer<
  typeof IngesterV1MergeSpanProfileResponseSchema
>

export const IngesterV1ProfileTypesRequestSchema = z.strictObject({
  start: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Milliseconds since epoch.' })
    .exactOptional(),
  end: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Milliseconds since epoch.' })
    .exactOptional(),
})

export type IngesterV1ProfileTypesRequest = z.infer<typeof IngesterV1ProfileTypesRequestSchema>

export const IngesterV1ProfileTypesResponseSchema = z.strictObject({
  profileTypes: z.array(TypesV1ProfileTypeSchema).exactOptional(),
})

export type IngesterV1ProfileTypesResponse = z.infer<typeof IngesterV1ProfileTypesResponseSchema>

export const IngesterV1SeriesRequestSchema = z.strictObject({
  matchers: z.array(z.string()).exactOptional(),
  labelNames: z.array(z.string()).exactOptional(),
  start: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({
      description:
        'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
    })
    .exactOptional(),
  end: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({
      description:
        'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
    })
    .exactOptional(),
})

export type IngesterV1SeriesRequest = z.infer<typeof IngesterV1SeriesRequestSchema>

export const IngesterV1SeriesResponseSchema = z.strictObject({
  labelsSet: z.array(TypesV1LabelsSchema).exactOptional(),
})

export type IngesterV1SeriesResponse = z.infer<typeof IngesterV1SeriesResponseSchema>

export const PushV1RawSampleSchema = z
  .strictObject({
    rawProfile: z
      .string()
      .meta({
        description: 'raw_profile is the set of bytes of the pprof profile',
        examples: ['PROFILE_BASE64'],
      })
      .exactOptional(),
    ID: z
      .string()
      .meta({
        description: 'UUID of the profile',
        examples: ['734FD599-6865-419E-9475-932762D8F469'],
      })
      .exactOptional(),
  })
  .meta({ description: 'RawSample is the set of bytes that correspond to a pprof profile' })

export type PushV1RawSample = z.infer<typeof PushV1RawSampleSchema>

export const PushV1RawProfileSeriesSchema = z
  .strictObject({
    labels: z
      .array(TypesV1LabelPairSchema)
      .meta({
        description: 'LabelPair is the key value pairs to identify the corresponding profile',
      })
      .exactOptional(),
    samples: z
      .array(PushV1RawSampleSchema)
      .meta({ description: 'samples are the set of profile bytes' })
      .exactOptional(),
    annotations: z
      .array(TypesV1ProfileAnnotationSchema)
      .meta({
        description:
          "Annotations provide additional metadata for a profile.\n\n The main differences between labels and annotations are:\n  - annotations cannot be used in query selectors\n  - annotation keys don't have to be unique\n\n Currently annotations are applied internally by distributors,\n any annotation passed via the push API will be dropped.",
      })
      .exactOptional(),
  })
  .meta({ description: 'RawProfileSeries represents the pprof profile and its associated labels' })

export type PushV1RawProfileSeries = z.infer<typeof PushV1RawProfileSeriesSchema>

export const PushV1PushRequestSchema = z
  .strictObject({
    series: z
      .array(PushV1RawProfileSeriesSchema)
      .meta({ description: 'series is a set raw pprof profiles and accompanying labels' })
      .exactOptional(),
  })
  .meta({ description: 'WriteRawRequest writes a pprof profile' })

export type PushV1PushRequest = z.infer<typeof PushV1PushRequestSchema>

export const PushV1PushResponseSchema = z.strictObject({})

export type PushV1PushResponse = z.infer<typeof PushV1PushResponseSchema>

export const TypesV1GetProfileStatsRequestSchema = z.strictObject({})

export type TypesV1GetProfileStatsRequest = z.infer<typeof TypesV1GetProfileStatsRequestSchema>

export const TypesV1GetProfileStatsResponseSchema = z.strictObject({
  dataIngested: z
    .boolean()
    .meta({ description: 'Whether we received any data at any time in the past.' })
    .exactOptional(),
  oldestProfileTime: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Milliseconds since epoch.' })
    .exactOptional(),
  newestProfileTime: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Milliseconds since epoch.' })
    .exactOptional(),
})

export type TypesV1GetProfileStatsResponse = z.infer<typeof TypesV1GetProfileStatsResponseSchema>

export const TypesV1LabelNamesRequestSchema = z.strictObject({
  matchers: z.array(z.string()).meta({ description: 'List of Label selectors' }).exactOptional(),
  start: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({
      description: 'Query from this point in time, given in Milliseconds since epoch.',
      examples: ['1676282400000'],
    })
    .exactOptional(),
  end: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({
      description: 'Query to this point in time, given in Milliseconds since epoch.',
      examples: ['1676289600000'],
    })
    .exactOptional(),
})

export type TypesV1LabelNamesRequest = z.infer<typeof TypesV1LabelNamesRequestSchema>

export const TypesV1LabelNamesResponseSchema = z.strictObject({
  names: z.array(z.string()).exactOptional(),
})

export type TypesV1LabelNamesResponse = z.infer<typeof TypesV1LabelNamesResponseSchema>

export const TypesV1LabelValuesRequestSchema = z.strictObject({
  name: z
    .string()
    .meta({ description: 'Name of the label', examples: ['service_name'] })
    .exactOptional(),
  matchers: z.array(z.string()).meta({ description: 'List of Label selectors' }).exactOptional(),
  start: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({
      description: 'Query from this point in time, given in Milliseconds since epoch.',
      examples: ['1676282400000'],
    })
    .exactOptional(),
  end: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({
      description: 'Query to this point in time, given in Milliseconds since epoch.',
      examples: ['1676289600000'],
    })
    .exactOptional(),
})

export type TypesV1LabelValuesRequest = z.infer<typeof TypesV1LabelValuesRequestSchema>

export const TypesV1LabelValuesResponseSchema = z.strictObject({
  names: z.array(z.string()).exactOptional(),
})

export type TypesV1LabelValuesResponse = z.infer<typeof TypesV1LabelValuesResponseSchema>

export const postIngesterV1IngesterServiceBlockMetadataHandler = defineHandler({
  header: z.object({
    'connect-protocol-version': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.literal(1),
      )
      .meta({ description: 'Define the version of the Connect protocol' }),
    'connect-timeout-ms': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Define the timeout, in ms' })
      .exactOptional(),
  }),
  json: IngesterV1BlockMetadataRequestSchema,
  response: IngesterV1BlockMetadataResponseSchema,
})

export const postIngesterV1IngesterServiceFlushHandler = defineHandler({
  header: z.object({
    'connect-protocol-version': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.literal(1),
      )
      .meta({ description: 'Define the version of the Connect protocol' }),
    'connect-timeout-ms': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Define the timeout, in ms' })
      .exactOptional(),
  }),
  json: IngesterV1FlushRequestSchema,
  response: IngesterV1FlushResponseSchema,
})

export const postIngesterV1IngesterServiceGetBlockStatsHandler = defineHandler({
  header: z.object({
    'connect-protocol-version': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.literal(1),
      )
      .meta({ description: 'Define the version of the Connect protocol' }),
    'connect-timeout-ms': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Define the timeout, in ms' })
      .exactOptional(),
  }),
  json: IngesterV1GetBlockStatsRequestSchema,
  response: IngesterV1GetBlockStatsResponseSchema,
})

export const postIngesterV1IngesterServiceGetProfileStatsHandler = defineHandler({
  header: z.object({
    'connect-protocol-version': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.literal(1),
      )
      .meta({ description: 'Define the version of the Connect protocol' }),
    'connect-timeout-ms': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Define the timeout, in ms' })
      .exactOptional(),
  }),
  json: TypesV1GetProfileStatsRequestSchema,
  response: TypesV1GetProfileStatsResponseSchema,
})

export const postIngesterV1IngesterServiceLabelNamesHandler = defineHandler({
  header: z.object({
    'connect-protocol-version': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.literal(1),
      )
      .meta({ description: 'Define the version of the Connect protocol' }),
    'connect-timeout-ms': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Define the timeout, in ms' })
      .exactOptional(),
  }),
  json: TypesV1LabelNamesRequestSchema,
  response: TypesV1LabelNamesResponseSchema,
})

export const postIngesterV1IngesterServiceLabelValuesHandler = defineHandler({
  header: z.object({
    'connect-protocol-version': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.literal(1),
      )
      .meta({ description: 'Define the version of the Connect protocol' }),
    'connect-timeout-ms': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Define the timeout, in ms' })
      .exactOptional(),
  }),
  json: TypesV1LabelValuesRequestSchema,
  response: TypesV1LabelValuesResponseSchema,
})

export const postIngesterV1IngesterServiceProfileTypesHandler = defineHandler({
  header: z.object({
    'connect-protocol-version': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.literal(1),
      )
      .meta({ description: 'Define the version of the Connect protocol' }),
    'connect-timeout-ms': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Define the timeout, in ms' })
      .exactOptional(),
  }),
  json: IngesterV1ProfileTypesRequestSchema,
  response: IngesterV1ProfileTypesResponseSchema,
})

export const postIngesterV1IngesterServicePushHandler = defineHandler({
  header: z.object({
    'connect-protocol-version': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.literal(1),
      )
      .meta({ description: 'Define the version of the Connect protocol' }),
    'connect-timeout-ms': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Define the timeout, in ms' })
      .exactOptional(),
  }),
  json: PushV1PushRequestSchema,
  response: PushV1PushResponseSchema,
})

export const postIngesterV1IngesterServiceSeriesHandler = defineHandler({
  header: z.object({
    'connect-protocol-version': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.literal(1),
      )
      .meta({ description: 'Define the version of the Connect protocol' }),
    'connect-timeout-ms': z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'Define the timeout, in ms' })
      .exactOptional(),
  }),
  json: IngesterV1SeriesRequestSchema,
  response: IngesterV1SeriesResponseSchema,
})
