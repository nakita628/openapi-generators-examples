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

export const MetastoreV1DatasetSchema = z.strictObject({
  format: z.int().exactOptional(),
  tenant: z.int32().exactOptional(),
  name: z.int32().exactOptional(),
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
  tableOfContents: z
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
        'Table of contents lists data sections within the tenant\n service region. The offsets are absolute.\n\n The interpretation of the table of contents is specific\n to the format.\n\n By default (format 0), the sections are:\n  - 0: profiles.parquet\n  - 1: index.tsdb\n  - 2: symbols.symdb\n\n Format 1 corresponds to the tenant-wide index:\n  - 0: index.tsdb (dataset index)',
    })
    .exactOptional(),
  size: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .meta({ description: 'Size of the dataset in bytes.' })
    .exactOptional(),
  labels: z
    .array(z.int32())
    .meta({
      description:
        "Length prefixed label key-value pairs.\n\n Multiple label sets can be associated with a dataset to denote relationships\n across multiple dimensions. For example, each dataset currently stores data\n for multiple profile types:\n   - service_name=A, profile_type=cpu\n   - service_name=A, profile_type=memory\n\n Labels are primarily used to filter datasets based on their attributes.\n For instance, labels can be used to select datasets containing a specific\n service.\n\n The set of attributes is extensible and can grow over time. For example, a\n namespace attribute could be added to datasets:\n   - service_name=A, profile_type=cpu\n   - service_name=A, profile_type=memory\n   - service_name=B, namespace=N, profile_type=cpu\n   - service_name=B, namespace=N, profile_type=memory\n   - service_name=C, namespace=N, profile_type=cpu\n   - service_name=C, namespace=N, profile_type=memory\n\n This organization enables querying datasets by namespace without accessing\n the block contents, which significantly improves performance.\n\n Metadata labels are not required to be included in the block's TSDB index\n and may be orthogonal to the data dimensions. Generally, attributes serve\n two primary purposes:\n   - To create data scopes that span multiple service, reducing the need to\n     scan the entire set of block satisfying the query expression, i.e.,\n     the time range and tenant ID.\n   - To provide additional information about datasets without altering the\n     storage schema or access methods.\n\n For example, this approach can support cost attribution or similar breakdown\n analyses. It can also handle data dependencies (e.g., links to external data)\n using labels.\n\n The cardinality of the labels is expected to remain relatively low (fewer\n than a million unique combinations globally). However, this depends on the\n metadata storage system.\n\n Metadata labels are represented as a slice of `int32` values that refer to\n strings in the metadata entry's string table. The slice is a sequence of\n length-prefixed key-value (KV) pairs:\n\n len(2) | k1 | v1 | k2 | v2 | len(3) | k1 | v3 | k2 | v4 | k3 | v5\n\n The order of KV pairs is not defined. The format is optimized for indexing\n rather than querying, and it is not intended to be the most space-efficient\n representation. Since entries are supposed to be indexed, the redundancy of\n denormalized relationships is not a concern.",
    })
    .exactOptional(),
})

export type MetastoreV1Dataset = z.infer<typeof MetastoreV1DatasetSchema>

export const MetastoreV1BlockMetaSchema = z
  .strictObject({
    formatVersion: z.int().exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Block ID is a unique identifier for the block.\n This is the only field that is not included into\n the string table.',
      })
      .exactOptional(),
    tenant: z
      .int32()
      .meta({ description: 'If empty, datasets belong to distinct tenants.' })
      .exactOptional(),
    shard: z.int().exactOptional(),
    compactionLevel: z.int().exactOptional(),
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
    createdBy: z.int32().exactOptional(),
    metadataOffset: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .exactOptional(),
    size: z
      .union([
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        z.string(),
      ])
      .exactOptional(),
    datasets: z.array(MetastoreV1DatasetSchema).exactOptional(),
    stringTable: z
      .array(z.string())
      .meta({
        description:
          'String table contains strings of the block.\n By convention, the first string is always an empty string.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "BlockMeta is a metadata entry that describes the block's contents. A block\n is a collection of datasets that share certain properties, such as shard ID,\n compaction level, tenant ID, time range, creation time, and more.\n\n The block content's format denotes the binary format of the datasets and the\n metadata entry (to address logical dependencies). Each dataset has its own\n table of contents that lists the sections within the dataset. Each dataset\n has its own set of attributes (labels) that describe its specific contents.",
  })

export type MetastoreV1BlockMeta = z.infer<typeof MetastoreV1BlockMetaSchema>

export const MetastoreV1QueryMetadataLabelsRequestSchema = z.strictObject({
  tenantId: z.array(z.string()).exactOptional(),
  startTime: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .exactOptional(),
  endTime: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .exactOptional(),
  query: z.string().exactOptional(),
  labels: z.array(z.string()).exactOptional(),
})

export type MetastoreV1QueryMetadataLabelsRequest = z.infer<
  typeof MetastoreV1QueryMetadataLabelsRequestSchema
>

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

export const TypesV1LabelsSchema = z.strictObject({
  labels: z
    .array(TypesV1LabelPairSchema)
    .meta({ description: 'LabelPair is the key value pairs to identify the corresponding profile' })
    .exactOptional(),
})

export type TypesV1Labels = z.infer<typeof TypesV1LabelsSchema>

export const MetastoreV1QueryMetadataLabelsResponseSchema = z.strictObject({
  labels: z.array(TypesV1LabelsSchema).exactOptional(),
})

export type MetastoreV1QueryMetadataLabelsResponse = z.infer<
  typeof MetastoreV1QueryMetadataLabelsResponseSchema
>

export const MetastoreV1QueryMetadataRequestSchema = z.strictObject({
  tenantId: z.array(z.string()).exactOptional(),
  startTime: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .exactOptional(),
  endTime: z
    .union([
      z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      z.string(),
    ])
    .exactOptional(),
  query: z.string().exactOptional(),
  labels: z.array(z.string()).exactOptional(),
  shardSelector: z
    .string()
    .meta({
      description:
        'Optional pruning hint, not a filter: the metastore may skip shards whose\n string table lacks a name or value of an equality matcher. Returned blocks\n and datasets are selected by query alone and may not match the selector;\n metastores that predate the field ignore it.',
    })
    .exactOptional(),
})

export type MetastoreV1QueryMetadataRequest = z.infer<typeof MetastoreV1QueryMetadataRequestSchema>

export const MetastoreV1QueryMetadataResponseSchema = z.strictObject({
  blocks: z.array(MetastoreV1BlockMetaSchema).exactOptional(),
})

export type MetastoreV1QueryMetadataResponse = z.infer<
  typeof MetastoreV1QueryMetadataResponseSchema
>

export const postMetastoreV1MetadataQueryServiceQueryMetadataHandler = defineHandler({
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
  json: MetastoreV1QueryMetadataRequestSchema,
  response: MetastoreV1QueryMetadataResponseSchema,
})

export const postMetastoreV1MetadataQueryServiceQueryMetadataLabelsHandler = defineHandler({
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
  json: MetastoreV1QueryMetadataLabelsRequestSchema,
  response: MetastoreV1QueryMetadataLabelsResponseSchema,
})
