import { Type, type Static } from 'typebox'

export const ConnectProtocolVersionSchema = Type.Literal(1, {
  ref: 'connect-protocol-version',
  description: 'Define the version of the Connect protocol',
})

export type ConnectProtocolVersion = Static<typeof ConnectProtocolVersionSchema>

export const ConnectTimeoutHeaderSchema = Type.Number({
  ref: 'connect-timeout-header',
  description: 'Define the timeout, in ms',
})

export type ConnectTimeoutHeader = Static<typeof ConnectTimeoutHeaderSchema>

export const ConnectErrorDetailsAnySchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description:
          'A URL that acts as a globally unique identifier for the type of the serialized message. For example: `type.googleapis.com/google.rpc.ErrorInfo`. This is used to determine the schema of the data in the `value` field and is the discriminator for the `debug` field.',
      }),
    ),
    value: Type.Optional(
      Type.String({
        description:
          'The Protobuf message, serialized as bytes and base64-encoded. The specific message type is identified by the `type` field.',
      }),
    ),
    debug: Type.Optional(
      Type.Union([Type.Any({ description: 'Detailed error information.' })], {
        description:
          "Deserialized error detail payload. The 'type' field indicates the schema. This field is for easier debugging and should not be relied upon for application logic.",
      }),
    ),
  },
  {
    ref: 'connect.error_details.Any',
    description:
      'Contains an arbitrary serialized message along with a @type that describes the type of the serialized message, with an additional debug field for ConnectRPC error details.',
  },
)

export type ConnectErrorDetailsAny = Static<typeof ConnectErrorDetailsAnySchema>

export const ConnectErrorSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union(
        [
          Type.Literal('canceled'),
          Type.Literal('unknown'),
          Type.Literal('invalid_argument'),
          Type.Literal('deadline_exceeded'),
          Type.Literal('not_found'),
          Type.Literal('already_exists'),
          Type.Literal('permission_denied'),
          Type.Literal('resource_exhausted'),
          Type.Literal('failed_precondition'),
          Type.Literal('aborted'),
          Type.Literal('out_of_range'),
          Type.Literal('unimplemented'),
          Type.Literal('internal'),
          Type.Literal('unavailable'),
          Type.Literal('data_loss'),
          Type.Literal('unauthenticated'),
        ],
        {
          description:
            'The status code, which should be an enum value of [google.rpc.Code][google.rpc.Code].',
          examples: ['not_found'],
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the [google.rpc.Status.details][google.rpc.Status.details] field, or localized by the client.',
      }),
    ),
    details: Type.Optional(
      Type.Array(ConnectErrorDetailsAnySchema, {
        description:
          'A list of messages that carry the error details. There is no limit on the number of messages.',
      }),
    ),
  },
  {
    ref: 'connect.error',
    description:
      'Error type returned by Connect: https://connectrpc.com/docs/go/errors/#http-representation',
  },
)

export type ConnectError = Static<typeof ConnectErrorSchema>

export const MetastoreV1DatasetSchema = Type.Object(
  {
    format: Type.Optional(Type.Integer()),
    tenant: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.Integer()),
    minTime: Type.Optional(Type.String()),
    maxTime: Type.Optional(Type.String()),
    tableOfContents: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Table of contents lists data sections within the tenant\n service region. The offsets are absolute.\n\n The interpretation of the table of contents is specific\n to the format.\n\n By default (format 0), the sections are:\n  - 0: profiles.parquet\n  - 1: index.tsdb\n  - 2: symbols.symdb\n\n Format 1 corresponds to the tenant-wide index:\n  - 0: index.tsdb (dataset index)',
      }),
    ),
    size: Type.Optional(Type.String({ description: 'Size of the dataset in bytes.' })),
    labels: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          "Length prefixed label key-value pairs.\n\n Multiple label sets can be associated with a dataset to denote relationships\n across multiple dimensions. For example, each dataset currently stores data\n for multiple profile types:\n   - service_name=A, profile_type=cpu\n   - service_name=A, profile_type=memory\n\n Labels are primarily used to filter datasets based on their attributes.\n For instance, labels can be used to select datasets containing a specific\n service.\n\n The set of attributes is extensible and can grow over time. For example, a\n namespace attribute could be added to datasets:\n   - service_name=A, profile_type=cpu\n   - service_name=A, profile_type=memory\n   - service_name=B, namespace=N, profile_type=cpu\n   - service_name=B, namespace=N, profile_type=memory\n   - service_name=C, namespace=N, profile_type=cpu\n   - service_name=C, namespace=N, profile_type=memory\n\n This organization enables querying datasets by namespace without accessing\n the block contents, which significantly improves performance.\n\n Metadata labels are not required to be included in the block's TSDB index\n and may be orthogonal to the data dimensions. Generally, attributes serve\n two primary purposes:\n   - To create data scopes that span multiple service, reducing the need to\n     scan the entire set of block satisfying the query expression, i.e.,\n     the time range and tenant ID.\n   - To provide additional information about datasets without altering the\n     storage schema or access methods.\n\n For example, this approach can support cost attribution or similar breakdown\n analyses. It can also handle data dependencies (e.g., links to external data)\n using labels.\n\n The cardinality of the labels is expected to remain relatively low (fewer\n than a million unique combinations globally). However, this depends on the\n metadata storage system.\n\n Metadata labels are represented as a slice of `int32` values that refer to\n strings in the metadata entry's string table. The slice is a sequence of\n length-prefixed key-value (KV) pairs:\n\n len(2) | k1 | v1 | k2 | v2 | len(3) | k1 | v3 | k2 | v4 | k3 | v5\n\n The order of KV pairs is not defined. The format is optimized for indexing\n rather than querying, and it is not intended to be the most space-efficient\n representation. Since entries are supposed to be indexed, the redundancy of\n denormalized relationships is not a concern.",
      }),
    ),
  },
  { ref: 'metastore.v1.Dataset', additionalProperties: false },
)

export type MetastoreV1Dataset = Static<typeof MetastoreV1DatasetSchema>

export const MetastoreV1BlockMetaSchema = Type.Object(
  {
    formatVersion: Type.Optional(Type.Integer()),
    id: Type.Optional(
      Type.String({
        description:
          'Block ID is a unique identifier for the block.\n This is the only field that is not included into\n the string table.',
      }),
    ),
    tenant: Type.Optional(
      Type.Integer({ description: 'If empty, datasets belong to distinct tenants.' }),
    ),
    shard: Type.Optional(Type.Integer()),
    compactionLevel: Type.Optional(Type.Integer()),
    minTime: Type.Optional(Type.String()),
    maxTime: Type.Optional(Type.String()),
    createdBy: Type.Optional(Type.Integer()),
    metadataOffset: Type.Optional(Type.String()),
    size: Type.Optional(Type.String()),
    datasets: Type.Optional(Type.Array(MetastoreV1DatasetSchema)),
    stringTable: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'String table contains strings of the block.\n By convention, the first string is always an empty string.',
      }),
    ),
  },
  {
    ref: 'metastore.v1.BlockMeta',
    additionalProperties: false,
    description:
      "BlockMeta is a metadata entry that describes the block's contents. A block\n is a collection of datasets that share certain properties, such as shard ID,\n compaction level, tenant ID, time range, creation time, and more.\n\n The block content's format denotes the binary format of the datasets and the\n metadata entry (to address logical dependencies). Each dataset has its own\n table of contents that lists the sections within the dataset. Each dataset\n has its own set of attributes (labels) that describe its specific contents.",
  },
)

export type MetastoreV1BlockMeta = Static<typeof MetastoreV1BlockMetaSchema>

export const MetastoreV1QueryMetadataLabelsRequestSchema = Type.Object(
  {
    tenantId: Type.Optional(Type.Array(Type.String())),
    startTime: Type.Optional(Type.String()),
    endTime: Type.Optional(Type.String()),
    query: Type.Optional(Type.String()),
    labels: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'metastore.v1.QueryMetadataLabelsRequest', additionalProperties: false },
)

export type MetastoreV1QueryMetadataLabelsRequest = Static<
  typeof MetastoreV1QueryMetadataLabelsRequestSchema
>

export const TypesV1LabelPairSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Label name', examples: ['service_name'] })),
    value: Type.Optional(Type.String({ description: 'Label value', examples: ['my_service'] })),
  },
  { ref: 'types.v1.LabelPair', additionalProperties: false },
)

export type TypesV1LabelPair = Static<typeof TypesV1LabelPairSchema>

export const TypesV1LabelsSchema = Type.Object(
  {
    labels: Type.Optional(
      Type.Array(TypesV1LabelPairSchema, {
        description: 'LabelPair is the key value pairs to identify the corresponding profile',
      }),
    ),
  },
  { ref: 'types.v1.Labels', additionalProperties: false },
)

export type TypesV1Labels = Static<typeof TypesV1LabelsSchema>

export const MetastoreV1QueryMetadataLabelsResponseSchema = Type.Object(
  { labels: Type.Optional(Type.Array(TypesV1LabelsSchema)) },
  { ref: 'metastore.v1.QueryMetadataLabelsResponse', additionalProperties: false },
)

export type MetastoreV1QueryMetadataLabelsResponse = Static<
  typeof MetastoreV1QueryMetadataLabelsResponseSchema
>

export const MetastoreV1QueryMetadataRequestSchema = Type.Object(
  {
    tenantId: Type.Optional(Type.Array(Type.String())),
    startTime: Type.Optional(Type.String()),
    endTime: Type.Optional(Type.String()),
    query: Type.Optional(Type.String()),
    labels: Type.Optional(Type.Array(Type.String())),
    shardSelector: Type.Optional(
      Type.String({
        description:
          'Optional pruning hint, not a filter: the metastore may skip shards whose\n string table lacks a name or value of an equality matcher. Returned blocks\n and datasets are selected by query alone and may not match the selector;\n metastores that predate the field ignore it.',
      }),
    ),
  },
  { ref: 'metastore.v1.QueryMetadataRequest', additionalProperties: false },
)

export type MetastoreV1QueryMetadataRequest = Static<typeof MetastoreV1QueryMetadataRequestSchema>

export const MetastoreV1QueryMetadataResponseSchema = Type.Object(
  { blocks: Type.Optional(Type.Array(MetastoreV1BlockMetaSchema)) },
  { ref: 'metastore.v1.QueryMetadataResponse', additionalProperties: false },
)

export type MetastoreV1QueryMetadataResponse = Static<typeof MetastoreV1QueryMetadataResponseSchema>
