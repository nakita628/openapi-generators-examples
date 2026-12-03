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

export const GoogleV1FunctionSchema = z.strictObject({
  id: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Unique nonzero id for the function.' })
    .exactOptional(),
  name: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({
      description:
        'Name of the function, in human-readable form if available. Index into string table',
    })
    .exactOptional(),
  systemName: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({
      description:
        'Name of the function, as identified by the system.\n For instance, it can be a C++ mangled name. Index into string table',
    })
    .exactOptional(),
  filename: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Source file containing the function. Index into string table' })
    .exactOptional(),
  startLine: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Line number in source file.' })
    .exactOptional(),
})

export type GoogleV1Function = z.infer<typeof GoogleV1FunctionSchema>

export const GoogleV1LabelSchema = z.strictObject({
  key: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Index into string table' })
    .exactOptional(),
  str: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'At most one of the following must be present Index into string table' })
    .exactOptional(),
  num: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .exactOptional(),
  numUnit: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({
      description:
        'Should only be present when num is present.\n Specifies the units of num.\n Use arbitrary string (for example, "requests") as a custom count unit.\n If no unit is specified, consumer may apply heuristic to deduce the unit.\n Consumers may also  interpret units like "bytes" and "kilobytes" as memory\n units and units like "seconds" and "nanoseconds" as time units,\n and apply appropriate unit conversions to these. Index into string table',
    })
    .exactOptional(),
})

export type GoogleV1Label = z.infer<typeof GoogleV1LabelSchema>

export const GoogleV1LineSchema = z.strictObject({
  functionId: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'The id of the corresponding profile.Function for this line.' })
    .exactOptional(),
  line: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Line number in source code.' })
    .exactOptional(),
})

export type GoogleV1Line = z.infer<typeof GoogleV1LineSchema>

export const GoogleV1LocationSchema = z
  .strictObject({
    id: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({
        description:
          'Unique nonzero id for the location.  A profile could use\n instruction addresses or any integer sequence as ids.',
      })
      .exactOptional(),
    mappingId: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({
        description:
          'The id of the corresponding profile.Mapping for this location.\n It can be unset if the mapping is unknown or not applicable for\n this profile type.',
      })
      .exactOptional(),
    address: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({
        description:
          'The instruction address for this location, if available.  It\n should be within [Mapping.memory_start...Mapping.memory_limit]\n for the corresponding mapping. A non-leaf address may be in the\n middle of a call instruction. It is up to display tools to find\n the beginning of the instruction if necessary.',
      })
      .exactOptional(),
    line: z
      .array(GoogleV1LineSchema)
      .meta({
        description:
          'Multiple line indicates this location has inlined functions,\n where the last entry represents the caller into which the\n preceding entries were inlined.\n\n E.g., if memcpy() is inlined into printf:\n    line[0].function_name == "memcpy"\n    line[1].function_name == "printf"',
      })
      .exactOptional(),
    isFolded: z
      .boolean()
      .meta({
        description:
          "Provides an indication that multiple symbols map to this location's\n address, for example due to identical code folding by the linker. In that\n case the line information above represents one of the multiple\n symbols. This field must be recomputed when the symbolization state of the\n profile changes.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Describes function and line table debug information.' })

export type GoogleV1Location = z.infer<typeof GoogleV1LocationSchema>

export const GoogleV1MappingSchema = z.strictObject({
  id: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Unique nonzero id for the mapping.' })
    .exactOptional(),
  memoryStart: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Address at which the binary (or DLL) is loaded into memory.' })
    .exactOptional(),
  memoryLimit: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'The limit of the address range occupied by this mapping.' })
    .exactOptional(),
  fileOffset: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Offset in the binary that corresponds to the first mapped address.' })
    .exactOptional(),
  filename: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({
      description:
        'The object this entry is loaded from.  This can be a filename on\n disk for the main binary and shared libraries, or virtual\n abstractions like "[vdso]". Index into string table',
    })
    .exactOptional(),
  buildId: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({
      description:
        'A string that uniquely identifies a particular program version\n with high probability. E.g., for binaries generated by GNU tools,\n it could be the contents of the .note.gnu.build-id field. Index into string table',
    })
    .exactOptional(),
  hasFunctions: z
    .boolean()
    .meta({ description: 'The following fields indicate the resolution of symbolic info.' })
    .exactOptional(),
  hasFilenames: z.boolean().exactOptional(),
  hasLineNumbers: z.boolean().exactOptional(),
  hasInlineFrames: z.boolean().exactOptional(),
})

export type GoogleV1Mapping = z.infer<typeof GoogleV1MappingSchema>

export const GoogleV1ValueTypeSchema = z
  .strictObject({
    type: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({ description: 'Index into string table.' })
      .exactOptional(),
    unit: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .meta({ description: 'Index into string table.' })
      .exactOptional(),
  })
  .meta({ description: 'ValueType describes the semantics and measurement units of a value.' })

export type GoogleV1ValueType = z.infer<typeof GoogleV1ValueTypeSchema>

export const GoogleV1SampleSchema = z
  .strictObject({
    locationId: z
      .array(
        z.union([
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          z.string(),
        ]),
      )
      .meta({
        description:
          'The ids recorded here correspond to a Profile.location.id.\n The leaf is at location_id[0].',
      })
      .exactOptional(),
    value: z
      .array(
        z.union([
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          z.string(),
        ]),
      )
      .meta({
        description:
          'The type and unit of each value is defined by the corresponding\n entry in Profile.sample_type. All samples must have the same\n number of values, the same as the length of Profile.sample_type.\n When aggregating multiple samples into a single sample, the\n result has a list of values that is the element-wise sum of the\n lists of the originals.',
      })
      .exactOptional(),
    label: z
      .array(GoogleV1LabelSchema)
      .meta({
        description:
          'label includes additional context for this sample. It can include\n things like a thread id, allocation size, etc',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Each Sample records values encountered in some program\n context. The program context is typically a stack trace, perhaps\n augmented with auxiliary information like the thread-id, some\n indicator of a higher level request being handled etc.',
  })

export type GoogleV1Sample = z.infer<typeof GoogleV1SampleSchema>

export const GoogleV1ProfileSchema = z.strictObject({
  sampleType: z
    .array(GoogleV1ValueTypeSchema)
    .meta({
      description:
        'A description of the samples associated with each Sample.value.\n For a cpu profile this might be:\n   [["cpu","nanoseconds"]] or [["wall","seconds"]] or [["syscall","count"]]\n For a heap profile, this might be:\n   [["allocations","count"], ["space","bytes"]],\n If one of the values represents the number of events represented\n by the sample, by convention it should be at index 0 and use\n sample_type.unit == "count".',
    })
    .exactOptional(),
  sample: z
    .array(GoogleV1SampleSchema)
    .meta({ description: 'The set of samples recorded in this profile.' })
    .exactOptional(),
  mapping: z
    .array(GoogleV1MappingSchema)
    .meta({
      description:
        'Mapping from address ranges to the image/binary/library mapped\n into that address range.  mapping[0] will be the main binary.',
    })
    .exactOptional(),
  location: z
    .array(GoogleV1LocationSchema)
    .meta({ description: 'Useful program location' })
    .exactOptional(),
  function: z
    .array(GoogleV1FunctionSchema)
    .meta({ description: 'Functions referenced by locations' })
    .exactOptional(),
  stringTable: z
    .array(z.string())
    .meta({
      description:
        'A common table for strings referenced by various messages.\n string_table[0] must always be "".',
    })
    .exactOptional(),
  dropFrames: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({
      description:
        'frames with Function.function_name fully matching the following\n regexp will be dropped from the samples, along with their successors. Index into string table.',
    })
    .exactOptional(),
  keepFrames: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({
      description:
        'frames with Function.function_name fully matching the following\n regexp will be kept, even if it matches drop_frames. Index into string table.',
    })
    .exactOptional(),
  timeNanos: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Time of collection (UTC) represented as nanoseconds past the epoch.' })
    .exactOptional(),
  durationNanos: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Duration of the profile, if a duration makes sense.' })
    .exactOptional(),
  periodType: GoogleV1ValueTypeSchema.meta({
    description:
      'The kind of events between sampled ocurrences.\n e.g [ "cpu","cycles" ] or [ "heap","bytes" ]',
  }).exactOptional(),
  period: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'The number of events between sampled occurrences.' })
    .exactOptional(),
  comment: z
    .array(
      z.union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ]),
    )
    .meta({ description: 'Freeform text associated to the profile. Indices into string table.' })
    .exactOptional(),
  defaultSampleType: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({
      description:
        'Index into the string table of the type of the preferred sample\n value. If unset, clients should default to the last sample value.',
    })
    .exactOptional(),
})

export type GoogleV1Profile = z.infer<typeof GoogleV1ProfileSchema>

export const QuerierV1AnalyzeQueryRequestSchema = z.strictObject({
  start: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .exactOptional(),
  end: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .exactOptional(),
  query: z.string().exactOptional(),
})

export type QuerierV1AnalyzeQueryRequest = z.infer<typeof QuerierV1AnalyzeQueryRequestSchema>

export const QuerierV1QueryScopeSchema = z.strictObject({
  componentType: z
    .string()
    .meta({ description: 'a descriptive high level name of the component processing one part' })
    .exactOptional(),
  componentCount: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({
      description:
        'of the query (e.g., "short term storage") how many components of this type will process',
    })
    .exactOptional(),
  blockCount: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .exactOptional(),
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

export type QuerierV1QueryScope = z.infer<typeof QuerierV1QueryScopeSchema>

export const QuerierV1QueryImpactSchema = z.strictObject({
  totalBytesInTimeRange: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .exactOptional(),
  totalQueriedSeries: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .exactOptional(),
  deduplicationNeeded: z.boolean().exactOptional(),
})

export type QuerierV1QueryImpact = z.infer<typeof QuerierV1QueryImpactSchema>

export const QuerierV1AnalyzeQueryResponseSchema = z.strictObject({
  queryScopes: z
    .array(QuerierV1QueryScopeSchema)
    .meta({ description: 'detailed view of what the query will require' })
    .exactOptional(),
  queryImpact: QuerierV1QueryImpactSchema.meta({
    description: 'summary of the query impact / performance',
  }).exactOptional(),
})

export type QuerierV1AnalyzeQueryResponse = z.infer<typeof QuerierV1AnalyzeQueryResponseSchema>

export const QuerierV1AnomalyTimeSeriesRequestSchema = z.strictObject({
  groupBy: z
    .array(z.string().meta({ examples: [['pod']] }))
    .meta({
      description:
        'Labels used to group matching profiles into series.\n If empty, all matching profiles are aggregated into a single series.',
      examples: [['pod']],
    })
    .exactOptional(),
  step: z
    .number()
    .meta({
      description:
        'Query resolution step width in seconds. Must be at least 0.001 (1 ms).\n Unset or zero is invalid; there is no default.',
    })
    .exactOptional(),
  limit: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .nullable()
    .meta({
      description:
        'Retain all anomalies from the top N series by highest event priority_score.\n If unset, zero, or negative, no limit is applied.',
    })
    .exactOptional(),
})

export type QuerierV1AnomalyTimeSeriesRequest = z.infer<
  typeof QuerierV1AnomalyTimeSeriesRequestSchema
>

export const QuerierV1AnomalyTypeSchema = z.enum([
  'ANOMALY_TYPE_UNSPECIFIED',
  'ANOMALY_TYPE_STACKTRACE',
  'ANOMALY_TYPE_TIME_SERIES',
])

export type QuerierV1AnomalyType = z.infer<typeof QuerierV1AnomalyTypeSchema>

export const QuerierV1AsyncQueryTypeSchema = z.enum([
  'ASYNC_QUERY_TYPE_DISABLED',
  'ASYNC_QUERY_TYPE_FORCE',
])

export type QuerierV1AsyncQueryType = z.infer<typeof QuerierV1AsyncQueryTypeSchema>

export const QuerierV1AsyncQueryRequestSchema = z.strictObject({
  requestId: z.string().meta({ description: 'If set, this is a polling request.' }).exactOptional(),
  type: QuerierV1AsyncQueryTypeSchema.meta({
    description: 'Sets the kind of async query.',
  }).exactOptional(),
})

export type QuerierV1AsyncQueryRequest = z.infer<typeof QuerierV1AsyncQueryRequestSchema>

export const QuerierV1AsyncQueryStatusSchema = z.enum([
  'ASYNC_QUERY_STATUS_UNKNOWN',
  'ASYNC_QUERY_STATUS_IN_PROGRESS',
  'ASYNC_QUERY_STATUS_SUCCESS',
  'ASYNC_QUERY_STATUS_FAILURE',
])

export type QuerierV1AsyncQueryStatus = z.infer<typeof QuerierV1AsyncQueryStatusSchema>

export const QuerierV1AsyncQueryResponseSchema = z.strictObject({
  requestId: z.string().meta({ description: 'Id of the async query.' }).exactOptional(),
  status: QuerierV1AsyncQueryStatusSchema.meta({
    description: 'Status of the query: unknown, in_progress, success, failed',
  }).exactOptional(),
  errorMessage: z.string().meta({ description: 'Populated on FAILURE.' }).exactOptional(),
})

export type QuerierV1AsyncQueryResponse = z.infer<typeof QuerierV1AsyncQueryResponseSchema>

export const QuerierV1ProfileFormatSchema = z.enum([
  'PROFILE_FORMAT_UNSPECIFIED',
  'PROFILE_FORMAT_FLAMEGRAPH',
  'PROFILE_FORMAT_TREE',
  'PROFILE_FORMAT_DOT',
  'PROFILE_FORMAT_PPROF',
])

export type QuerierV1ProfileFormat = z.infer<typeof QuerierV1ProfileFormatSchema>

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

export const QuerierV1SelectMergeStacktracesRequestSchema = z.strictObject({
  profileTypeID: z
    .string()
    .meta({
      description:
        'Profile Type ID string in the form\n <name>:<type>:<unit>:<period_type>:<period_unit>.',
      examples: ['process_cpu:cpu:nanoseconds:cpu:nanoseconds'],
    })
    .exactOptional(),
  labelSelector: z
    .string()
    .meta({ description: 'Label selector string', examples: ['{namespace="my-namespace"}'] })
    .exactOptional(),
  start: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Milliseconds since epoch.', examples: ['1676282400000'] })
    .exactOptional(),
  end: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Milliseconds since epoch.', examples: ['1676289600000'] })
    .exactOptional(),
  maxNodes: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .nullable()
    .meta({
      description:
        "Limit the nodes returned to only show the node with the max_node's biggest\n total",
    })
    .exactOptional(),
  format: QuerierV1ProfileFormatSchema.meta({
    description:
      'Profile format specifies the format of profile to be returned.\n If not specified, the profile will be returned in flame graph format.',
  }).exactOptional(),
  stackTraceSelector: TypesV1StackTraceSelectorSchema.nullable()
    .meta({ description: 'Select stack traces that match the provided selector.' })
    .exactOptional(),
  profileIdSelector: z
    .array(z.string().meta({ examples: [['7c9e6679-7425-40de-944b-e07fc1f90ae7']] }))
    .meta({
      description: 'List of Profile UUIDs to query',
      examples: [['7c9e6679-7425-40de-944b-e07fc1f90ae7']],
    })
    .exactOptional(),
  async: QuerierV1AsyncQueryRequestSchema.nullable()
    .meta({ description: '(experimental) Used for making and polling async queries.' })
    .exactOptional(),
  traceIdSelector: z
    .array(z.string().meta({ examples: [['7c9e66797425440de944be07fc1f90ae']] }))
    .meta({
      description: 'List of trace IDs (32 hex characters, 128-bit) to filter samples by.',
      examples: [['7c9e66797425440de944be07fc1f90ae']],
    })
    .exactOptional(),
  spanSelector: z
    .array(z.string().meta({ examples: [['9a517183f26a089d', '5a4fe264a9c987fe']] }))
    .meta({
      description: 'List of span IDs (16 hex characters, 64-bit) to filter samples by.',
      examples: [['9a517183f26a089d', '5a4fe264a9c987fe']],
    })
    .exactOptional(),
})

export type QuerierV1SelectMergeStacktracesRequest = z.infer<
  typeof QuerierV1SelectMergeStacktracesRequestSchema
>

export const QuerierV1DiffRequestSchema = z.strictObject({
  left: QuerierV1SelectMergeStacktracesRequestSchema.meta({
    description: 'The format of each request is ignored; diff queries always compare trees.',
  }).exactOptional(),
  right: QuerierV1SelectMergeStacktracesRequestSchema.exactOptional(),
})

export type QuerierV1DiffRequest = z.infer<typeof QuerierV1DiffRequestSchema>

export const QuerierV1LevelSchema = z.strictObject({
  values: z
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

export type QuerierV1Level = z.infer<typeof QuerierV1LevelSchema>

export const QuerierV1FlameGraphDiffSchema = z.strictObject({
  names: z.array(z.string()).exactOptional(),
  levels: z.array(QuerierV1LevelSchema).exactOptional(),
  total: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .exactOptional(),
  maxSelf: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .exactOptional(),
  leftTicks: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .exactOptional(),
  rightTicks: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .exactOptional(),
})

export type QuerierV1FlameGraphDiff = z.infer<typeof QuerierV1FlameGraphDiffSchema>

export const QuerierV1DiffResponseSchema = z.strictObject({
  flamegraph: QuerierV1FlameGraphDiffSchema.exactOptional(),
})

export type QuerierV1DiffResponse = z.infer<typeof QuerierV1DiffResponseSchema>

export const QuerierV1FlameGraphSchema = z.strictObject({
  names: z.array(z.string()).exactOptional(),
  levels: z.array(QuerierV1LevelSchema).exactOptional(),
  total: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .exactOptional(),
  maxSelf: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .exactOptional(),
})

export type QuerierV1FlameGraph = z.infer<typeof QuerierV1FlameGraphSchema>

export const QuerierV1HeatmapQueryTypeSchema = z.enum([
  'HEATMAP_QUERY_TYPE_UNSPECIFIED',
  'HEATMAP_QUERY_TYPE_INDIVIDUAL',
  'HEATMAP_QUERY_TYPE_SPAN',
])

export type QuerierV1HeatmapQueryType = z.infer<typeof QuerierV1HeatmapQueryTypeSchema>

export const QuerierV1PprofProfileSchema = z
  .strictObject({ profile: GoogleV1ProfileSchema.exactOptional() })
  .meta({ description: 'PprofProfile contains pprof output and related response metadata.' })

export type QuerierV1PprofProfile = z.infer<typeof QuerierV1PprofProfileSchema>

export const QuerierV1ProfileTypesRequestSchema = z.strictObject({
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
      description:
        'Milliseconds since epoch. If missing or zero, only the ingesters will be\n queried.',
      examples: ['1676289600000'],
    })
    .exactOptional(),
})

export type QuerierV1ProfileTypesRequest = z.infer<typeof QuerierV1ProfileTypesRequestSchema>

export const TypesV1ProfileTypeSchema = z.strictObject({
  ID: z.string().exactOptional(),
  name: z.string().exactOptional(),
  sampleType: z.string().exactOptional(),
  sampleUnit: z.string().exactOptional(),
  periodType: z.string().exactOptional(),
  periodUnit: z.string().exactOptional(),
})

export type TypesV1ProfileType = z.infer<typeof TypesV1ProfileTypeSchema>

export const QuerierV1ProfileTypesResponseSchema = z.strictObject({
  profileTypes: z.array(TypesV1ProfileTypeSchema).exactOptional(),
})

export type QuerierV1ProfileTypesResponse = z.infer<typeof QuerierV1ProfileTypesResponseSchema>

export const QuerierV1QueryAnomaliesRequestSchema = z.strictObject({
  profileTypeID: z
    .string()
    .meta({
      description:
        'Profile Type ID string in the form\n <name>:<type>:<unit>:<period_type>:<period_unit>.',
      examples: ['process_cpu:cpu:nanoseconds:cpu:nanoseconds'],
    })
    .exactOptional(),
  labelSelector: z
    .string()
    .meta({ description: 'Label selector string', examples: ['{namespace="my-namespace"}'] })
    .exactOptional(),
  start: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Milliseconds since epoch.', examples: ['1676282400000'] })
    .exactOptional(),
  end: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Milliseconds since epoch.', examples: ['1676289600000'] })
    .exactOptional(),
  anomalyTypes: z
    .array(QuerierV1AnomalyTypeSchema)
    .meta({ description: 'Which anomaly sources to consult.' })
    .exactOptional(),
  timeSeries: QuerierV1AnomalyTimeSeriesRequestSchema.nullable()
    .meta({
      description:
        'Required when ANOMALY_TYPE_TIME_SERIES is requested; there is no default step.\n Ignored when ANOMALY_TYPE_TIME_SERIES is not requested.',
    })
    .exactOptional(),
})

export type QuerierV1QueryAnomaliesRequest = z.infer<typeof QuerierV1QueryAnomaliesRequestSchema>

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

export const QuerierV1StacktraceAnomalySchema = z.strictObject({
  profileId: z.string().meta({ description: 'Profile ID (UUID).' }).exactOptional(),
  timestamp: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({
      description: "Milliseconds since epoch: the profile's own timestamp.",
      examples: ['1676282400000'],
    })
    .exactOptional(),
  labels: z
    .array(TypesV1LabelPairSchema)
    .meta({
      description:
        "The profile's own labels (e.g. pod, instance), same convention as\n types.v1.Exemplar.labels.",
    })
    .exactOptional(),
  score: z
    .number()
    .meta({ description: "The anomaly source's score for this profile." })
    .exactOptional(),
})

export type QuerierV1StacktraceAnomaly = z.infer<typeof QuerierV1StacktraceAnomalySchema>

export const QuerierV1TimeSeriesAnomalyTypeSchema = z.enum([
  'TIME_SERIES_ANOMALY_TYPE_UNSPECIFIED',
  'TIME_SERIES_ANOMALY_TYPE_SPIKE',
  'TIME_SERIES_ANOMALY_TYPE_DROP',
  'TIME_SERIES_ANOMALY_TYPE_INCREASE',
  'TIME_SERIES_ANOMALY_TYPE_DECREASE',
])

export type QuerierV1TimeSeriesAnomalyType = z.infer<typeof QuerierV1TimeSeriesAnomalyTypeSchema>

export const QuerierV1TimeSeriesAnomalySchema = z.strictObject({
  type: QuerierV1TimeSeriesAnomalyTypeSchema.exactOptional(),
  labels: z.array(TypesV1LabelPairSchema).exactOptional(),
  timestampStart: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Milliseconds since epoch.' })
    .exactOptional(),
  timestampEnd: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Milliseconds since epoch.' })
    .exactOptional(),
  timestampPeak: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Milliseconds since epoch.' })
    .exactOptional(),
  baseline: z.number().exactOptional(),
  peakValue: z.number().exactOptional(),
  relativeChange: z.number().exactOptional(),
  score: z
    .number()
    .meta({ description: 'Statistical anomaly score relative to pre-event baseline variability.' })
    .exactOptional(),
  priorityScore: z
    .number()
    .meta({
      description:
        'Statistical score weighted by resource usage relative to the largest input\n series (including series without anomalies). Used to rank series for limits.\n Usage is the sum of non-negative finite buckets across the selected window.',
    })
    .exactOptional(),
})

export type QuerierV1TimeSeriesAnomaly = z.infer<typeof QuerierV1TimeSeriesAnomalySchema>

export const QuerierV1QueryAnomaliesResponseSchema = z.strictObject({
  stacktraceAnomalies: z
    .array(QuerierV1StacktraceAnomalySchema)
    .meta({
      description:
        'Profiles flagged by the stacktrace anomaly source and confirmed present for the given\n label selector and time range. Populated when ANOMALY_TYPE_STACKTRACE is requested.',
    })
    .exactOptional(),
  timeSeriesAnomalies: z
    .array(QuerierV1TimeSeriesAnomalySchema)
    .meta({
      description:
        'Detected time-series changes, populated when ANOMALY_TYPE_TIME_SERIES is requested.',
    })
    .exactOptional(),
})

export type QuerierV1QueryAnomaliesResponse = z.infer<typeof QuerierV1QueryAnomaliesResponseSchema>

export const TypesV1ExemplarTypeSchema = z.enum([
  'EXEMPLAR_TYPE_UNSPECIFIED',
  'EXEMPLAR_TYPE_NONE',
  'EXEMPLAR_TYPE_INDIVIDUAL',
  'EXEMPLAR_TYPE_SPAN',
])

export type TypesV1ExemplarType = z.infer<typeof TypesV1ExemplarTypeSchema>

export const QuerierV1SelectHeatmapRequestSchema = z.strictObject({
  profileTypeID: z
    .string()
    .meta({
      description:
        'Profile Type ID string in the form\n <name>:<type>:<unit>:<period_type>:<period_unit>.',
      examples: ['process_cpu:cpu:nanoseconds:cpu:nanoseconds'],
    })
    .exactOptional(),
  labelSelector: z
    .string()
    .meta({ description: 'Label selector string', examples: ['{namespace="my-namespace"}'] })
    .exactOptional(),
  start: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Milliseconds since epoch.', examples: ['1676282400000'] })
    .exactOptional(),
  end: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Milliseconds since epoch.', examples: ['1676289600000'] })
    .exactOptional(),
  step: z.number().meta({ description: 'Query resolution step width in seconds' }).exactOptional(),
  groupBy: z
    .array(z.string().meta({ examples: [['pod']] }))
    .meta({ description: 'Group by labels', examples: [['pod']] })
    .exactOptional(),
  queryType: QuerierV1HeatmapQueryTypeSchema.meta({
    description: 'Query type: individual profiles or span profiles',
    examples: ['HEATMAP_QUERY_TYPE_SPAN'],
  }).exactOptional(),
  exemplarType: TypesV1ExemplarTypeSchema.meta({
    description:
      'Type of exemplars to include in the response. Needs to matching query_type or be NONE',
    examples: ['EXEMPLAR_TYPE_SPAN'],
  }).exactOptional(),
  limit: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .nullable()
    .meta({ description: 'Select the top N series by total value.' })
    .exactOptional(),
})

export type QuerierV1SelectHeatmapRequest = z.infer<typeof QuerierV1SelectHeatmapRequestSchema>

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

export const TypesV1HeatmapSlotSchema = z.strictObject({
  timestamp: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({
      description:
        'Milliseconds unix timestamp of the right edge (x_max) of this slot.\n The slot covers the half-open interval (timestamp - step, timestamp].',
    })
    .exactOptional(),
  yMin: z.array(z.number()).meta({ description: 'Minimum y value' }).exactOptional(),
  counts: z.array(z.int32()).meta({ description: 'How many matches' }).exactOptional(),
  exemplars: z
    .array(TypesV1ExemplarSchema)
    .meta({ description: 'Provide exemplars' })
    .exactOptional(),
})

export type TypesV1HeatmapSlot = z.infer<typeof TypesV1HeatmapSlotSchema>

export const TypesV1HeatmapSeriesSchema = z.strictObject({
  labels: z.array(TypesV1LabelPairSchema).exactOptional(),
  slots: z.array(TypesV1HeatmapSlotSchema).exactOptional(),
})

export type TypesV1HeatmapSeries = z.infer<typeof TypesV1HeatmapSeriesSchema>

export const QuerierV1SelectHeatmapResponseSchema = z.strictObject({
  series: z.array(TypesV1HeatmapSeriesSchema).exactOptional(),
})

export type QuerierV1SelectHeatmapResponse = z.infer<typeof QuerierV1SelectHeatmapResponseSchema>

export const QuerierV1SelectMergeProfileRequestSchema = z.strictObject({
  profileTypeID: z
    .string()
    .meta({
      description:
        'Profile Type ID string in the form\n <name>:<type>:<unit>:<period_type>:<period_unit>.',
      examples: ['process_cpu:cpu:nanoseconds:cpu:nanoseconds'],
    })
    .exactOptional(),
  labelSelector: z
    .string()
    .meta({ description: 'Label selector string', examples: ['{namespace="my-namespace"}'] })
    .exactOptional(),
  start: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Milliseconds since epoch.', examples: ['1676282400000'] })
    .exactOptional(),
  end: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Milliseconds since epoch.', examples: ['1676289600000'] })
    .exactOptional(),
  maxNodes: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .nullable()
    .meta({
      description:
        "Limit the nodes returned to only show the node with the max_node's biggest\n total",
    })
    .exactOptional(),
  stackTraceSelector: TypesV1StackTraceSelectorSchema.nullable()
    .meta({ description: 'Select stack traces that match the provided selector.' })
    .exactOptional(),
  profileIdSelector: z
    .array(z.string().meta({ examples: [['7c9e6679-7425-40de-944b-e07fc1f90ae7']] }))
    .meta({
      description: 'List of Profile UUIDs to query',
      examples: [['7c9e6679-7425-40de-944b-e07fc1f90ae7']],
    })
    .exactOptional(),
  traceIdSelector: z
    .array(z.string().meta({ examples: [['7c9e66797425440de944be07fc1f90ae']] }))
    .meta({
      description: 'List of trace IDs (32 hex characters, 128-bit) to filter samples by.',
      examples: [['7c9e66797425440de944be07fc1f90ae']],
    })
    .exactOptional(),
})

export type QuerierV1SelectMergeProfileRequest = z.infer<
  typeof QuerierV1SelectMergeProfileRequestSchema
>

export const QuerierV1SelectMergeSpanProfileRequestSchema = z.strictObject({
  profileTypeID: z
    .string()
    .meta({
      description:
        'Profile Type ID string in the form\n <name>:<type>:<unit>:<period_type>:<period_unit>.',
      examples: ['process_cpu:cpu:nanoseconds:cpu:nanoseconds'],
    })
    .exactOptional(),
  labelSelector: z
    .string()
    .meta({ description: 'Label selector string', examples: ['{namespace="my-namespace"}'] })
    .exactOptional(),
  spanSelector: z
    .array(z.string().meta({ examples: [['9a517183f26a089d', '5a4fe264a9c987fe']] }))
    .meta({
      description: 'List of Span IDs to query',
      examples: [['9a517183f26a089d', '5a4fe264a9c987fe']],
    })
    .exactOptional(),
  start: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Milliseconds since epoch.', examples: ['1676282400000'] })
    .exactOptional(),
  end: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Milliseconds since epoch.', examples: ['1676289600000'] })
    .exactOptional(),
  maxNodes: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .nullable()
    .meta({
      description:
        "Limit the nodes returned to only show the node with the max_node's biggest\n total",
    })
    .exactOptional(),
  format: QuerierV1ProfileFormatSchema.meta({
    description:
      'Profile format specifies the format of profile to be returned.\n If not specified, the profile will be returned in flame graph format.',
  }).exactOptional(),
})

export type QuerierV1SelectMergeSpanProfileRequest = z.infer<
  typeof QuerierV1SelectMergeSpanProfileRequestSchema
>

export const QuerierV1SelectMergeSpanProfileResponseSchema = z.strictObject({
  flamegraph: QuerierV1FlameGraphSchema.exactOptional(),
  tree: z.string().meta({ description: 'Pyroscope tree bytes.' }).exactOptional(),
})

export type QuerierV1SelectMergeSpanProfileResponse = z.infer<
  typeof QuerierV1SelectMergeSpanProfileResponseSchema
>

export const QuerierV1SelectMergeStacktracesResponseSchema = z.strictObject({
  flamegraph: QuerierV1FlameGraphSchema.exactOptional(),
  tree: z.string().meta({ description: 'Pyroscope tree bytes.' }).exactOptional(),
  dot: z.string().meta({ description: 'DOT graph representation.' }).exactOptional(),
  async: QuerierV1AsyncQueryResponseSchema.nullable()
    .meta({ description: '(experimental) Used for responding to async queries.' })
    .exactOptional(),
  pprof: QuerierV1PprofProfileSchema.meta({
    description: 'Profile in pprof format.',
  }).exactOptional(),
})

export type QuerierV1SelectMergeStacktracesResponse = z.infer<
  typeof QuerierV1SelectMergeStacktracesResponseSchema
>

export const TypesV1TimeSeriesAggregationTypeSchema = z.enum([
  'TIME_SERIES_AGGREGATION_TYPE_SUM',
  'TIME_SERIES_AGGREGATION_TYPE_AVERAGE',
])

export type TypesV1TimeSeriesAggregationType = z.infer<
  typeof TypesV1TimeSeriesAggregationTypeSchema
>

export const QuerierV1SelectSeriesRequestSchema = z.strictObject({
  profileTypeID: z
    .string()
    .meta({
      description:
        'Profile Type ID string in the form\n <name>:<type>:<unit>:<period_type>:<period_unit>.',
      examples: ['process_cpu:cpu:nanoseconds:cpu:nanoseconds'],
    })
    .exactOptional(),
  labelSelector: z
    .string()
    .meta({ description: 'Label selector string', examples: ['{namespace="my-namespace"}'] })
    .exactOptional(),
  start: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Milliseconds since epoch.', examples: ['1676282400000'] })
    .exactOptional(),
  end: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Milliseconds since epoch.', examples: ['1676289600000'] })
    .exactOptional(),
  groupBy: z
    .array(z.string().meta({ examples: [['pod']] }))
    .meta({ examples: [['pod']] })
    .exactOptional(),
  step: z.number().exactOptional(),
  aggregation: TypesV1TimeSeriesAggregationTypeSchema.nullable()
    .meta({ description: 'Query resolution step width in seconds' })
    .exactOptional(),
  stackTraceSelector: TypesV1StackTraceSelectorSchema.nullable()
    .meta({ description: 'Select stack traces that match the provided selector.' })
    .exactOptional(),
  limit: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .nullable()
    .meta({ description: 'Select the top N series by total value.' })
    .exactOptional(),
  exemplarType: TypesV1ExemplarTypeSchema.meta({
    description: 'Type of exemplars to include in the response.',
  }).exactOptional(),
})

export type QuerierV1SelectSeriesRequest = z.infer<typeof QuerierV1SelectSeriesRequestSchema>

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

export const QuerierV1SelectSeriesResponseSchema = z.strictObject({
  series: z.array(TypesV1SeriesSchema).exactOptional(),
})

export type QuerierV1SelectSeriesResponse = z.infer<typeof QuerierV1SelectSeriesResponseSchema>

export const QuerierV1SeriesRequestSchema = z.strictObject({
  matchers: z
    .array(z.string().meta({ examples: [['{namespace="my-namespace"}']] }))
    .meta({
      description: 'List of label selector to apply to the result.',
      examples: [['{namespace="my-namespace"}']],
    })
    .exactOptional(),
  labelNames: z
    .array(z.string())
    .meta({
      description:
        'List of label_names to request. If empty will return all label names in the\n result.',
    })
    .exactOptional(),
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
    .meta({ description: 'queried.', examples: ['1676289600000'] })
    .exactOptional(),
})

export type QuerierV1SeriesRequest = z.infer<typeof QuerierV1SeriesRequestSchema>

export const TypesV1LabelsSchema = z.strictObject({
  labels: z
    .array(TypesV1LabelPairSchema)
    .meta({ description: 'LabelPair is the key value pairs to identify the corresponding profile' })
    .exactOptional(),
})

export type TypesV1Labels = z.infer<typeof TypesV1LabelsSchema>

export const QuerierV1SeriesResponseSchema = z.strictObject({
  labelsSet: z.array(TypesV1LabelsSchema).exactOptional(),
})

export type QuerierV1SeriesResponse = z.infer<typeof QuerierV1SeriesResponseSchema>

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

export const postQuerierV1QuerierServiceAnalyzeQueryHandler = defineHandler({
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
  json: QuerierV1AnalyzeQueryRequestSchema,
  response: QuerierV1AnalyzeQueryResponseSchema,
})

export const postQuerierV1QuerierServiceDiffHandler = defineHandler({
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
  json: QuerierV1DiffRequestSchema,
  response: QuerierV1DiffResponseSchema,
})

export const postQuerierV1QuerierServiceGetProfileStatsHandler = defineHandler({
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

export const postQuerierV1QuerierServiceLabelNamesHandler = defineHandler({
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

export const postQuerierV1QuerierServiceLabelValuesHandler = defineHandler({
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

export const postQuerierV1QuerierServiceProfileTypesHandler = defineHandler({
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
  json: QuerierV1ProfileTypesRequestSchema,
  response: QuerierV1ProfileTypesResponseSchema,
})

export const postQuerierV1QuerierServiceQueryAnomaliesHandler = defineHandler({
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
  json: QuerierV1QueryAnomaliesRequestSchema,
  response: QuerierV1QueryAnomaliesResponseSchema,
})

export const postQuerierV1QuerierServiceSelectHeatmapHandler = defineHandler({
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
  json: QuerierV1SelectHeatmapRequestSchema,
  response: QuerierV1SelectHeatmapResponseSchema,
})

export const postQuerierV1QuerierServiceSelectMergeProfileHandler = defineHandler({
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
  json: QuerierV1SelectMergeProfileRequestSchema,
  response: GoogleV1ProfileSchema,
})

export const postQuerierV1QuerierServiceSelectMergeSpanProfileHandler = defineHandler({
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
  json: QuerierV1SelectMergeSpanProfileRequestSchema,
  response: QuerierV1SelectMergeSpanProfileResponseSchema,
})

export const postQuerierV1QuerierServiceSelectMergeStacktracesHandler = defineHandler({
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
  json: QuerierV1SelectMergeStacktracesRequestSchema,
  response: QuerierV1SelectMergeStacktracesResponseSchema,
})

export const postQuerierV1QuerierServiceSelectSeriesHandler = defineHandler({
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
  json: QuerierV1SelectSeriesRequestSchema,
  response: QuerierV1SelectSeriesResponseSchema,
})

export const postQuerierV1QuerierServiceSeriesHandler = defineHandler({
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
  json: QuerierV1SeriesRequestSchema,
  response: QuerierV1SeriesResponseSchema,
})
