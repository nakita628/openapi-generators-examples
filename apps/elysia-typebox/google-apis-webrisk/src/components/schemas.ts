import { t } from 'elysia'

export const GoogleCloudWebriskV1RawHashesSchema = t.Object(
  {
    prefixSize: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of bytes for each prefix encoded below. This field can be anywhere from 4 (shortest prefix) to 32 (full SHA256 hash). In practice this is almost always 4, except in exceptional circumstances.',
      }),
    ),
    rawHashes: t.Optional(
      t.String({
        format: 'byte',
        description:
          'The hashes, in binary format, concatenated into one long string. Hashes are sorted in lexicographic order. For JSON API users, hashes are base64-encoded.',
      }),
    ),
  },
  {
    description:
      'The uncompressed threat entries in hash format. Hashes can be anywhere from 4 to 32 bytes in size. A large majority are 4 bytes, but some hashes are lengthened if they collide with the hash of a popular URI. Used for sending ThreatEntryAdditons to clients that do not support compression, or when sending non-4-byte hashes to clients that do support compression.',
  },
)

export const GoogleCloudWebriskV1RiceDeltaEncodingSchema = t.Object(
  {
    encodedData: t.Optional(
      t.String({
        format: 'byte',
        description: 'The encoded deltas that are encoded using the Golomb-Rice coder.',
      }),
    ),
    entryCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of entries that are delta encoded in the encoded data. If only a single integer was encoded, this will be zero and the single value will be stored in `first_value`.',
      }),
    ),
    firstValue: t.Optional(
      t.String({
        description:
          "The offset of the first entry in the encoded data, or, if only a single integer was encoded, that single integer's value. If the field is empty or missing, assume zero.",
      }),
    ),
    riceParameter: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The Golomb-Rice parameter, which is a number between 2 and 28. This field is missing (that is, zero) if `num_entries` is zero.',
      }),
    ),
  },
  {
    description:
      'The Rice-Golomb encoded data. Used for sending compressed 4-byte hashes or compressed removal indices.',
  },
)

export const GoogleCloudWebriskV1ThreatEntryAdditionsSchema = t.Object(
  {
    rawHashes: t.Optional(
      t.Array(GoogleCloudWebriskV1RawHashesSchema, {
        description:
          'The raw SHA256-formatted entries. Repeated to allow returning sets of hashes with different prefix sizes.',
      }),
    ),
    riceHashes: t.Optional(GoogleCloudWebriskV1RiceDeltaEncodingSchema),
  },
  {
    description:
      'Contains the set of entries to add to a local database. May contain a combination of compressed and raw data in a single response.',
  },
)

export const GoogleCloudWebriskV1ComputeThreatListDiffResponseChecksumSchema = t.Object(
  {
    sha256: t.Optional(
      t.String({
        format: 'byte',
        description:
          'The SHA256 hash of the client state; that is, of the sorted list of all hashes present in the database.',
      }),
    ),
  },
  { description: "The expected state of a client's local database." },
)

export const GoogleCloudWebriskV1RawIndicesSchema = t.Object(
  {
    indices: t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
        description: 'The indices to remove from a lexicographically-sorted local list.',
      }),
    ),
  },
  { description: 'A set of raw indices to remove from a local list.' },
)

export const GoogleCloudWebriskV1ThreatEntryRemovalsSchema = t.Object(
  {
    rawIndices: t.Optional(GoogleCloudWebriskV1RawIndicesSchema),
    riceIndices: t.Optional(GoogleCloudWebriskV1RiceDeltaEncodingSchema),
  },
  { description: 'Contains the set of entries to remove from a local database.' },
)

export const GoogleCloudWebriskV1ComputeThreatListDiffResponseSchema = t.Object({
  additions: t.Optional(GoogleCloudWebriskV1ThreatEntryAdditionsSchema),
  checksum: t.Optional(GoogleCloudWebriskV1ComputeThreatListDiffResponseChecksumSchema),
  newVersionToken: t.Optional(
    t.String({
      format: 'byte',
      description:
        "The new opaque client version token. This should be retained by the client and passed into the next call of ComputeThreatListDiff as 'version_token'. A separate version token should be stored and used for each threatList.",
    }),
  ),
  recommendedNextDiff: t.Optional(
    t.String({
      description:
        'The soonest the client should wait before issuing any diff request. Querying sooner is unlikely to produce a meaningful diff. Waiting longer is acceptable considering the use case. If this field is not set clients may update as soon as they want.',
    }),
  ),
  removals: t.Optional(GoogleCloudWebriskV1ThreatEntryRemovalsSchema),
  responseType: t.Optional(
    t.UnionEnum(['RESPONSE_TYPE_UNSPECIFIED', 'DIFF', 'RESET'], {
      description:
        'The type of response. This may indicate that an action must be taken by the client when the response is received.',
      default: undefined,
    }),
  ),
})

export const GoogleCloudWebriskV1SearchHashesResponseThreatHashSchema = t.Object(
  {
    expireTime: t.Optional(
      t.String({
        description:
          'The cache lifetime for the returned match. Clients must not cache this response past this timestamp to avoid false positives.',
      }),
    ),
    hash: t.Optional(
      t.String({
        format: 'byte',
        description:
          'A 32 byte SHA256 hash. This field is in binary format. For JSON requests, hashes are base64-encoded.',
      }),
    ),
    threatTypes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'THREAT_TYPE_UNSPECIFIED',
            'MALWARE',
            'SOCIAL_ENGINEERING',
            'UNWANTED_SOFTWARE',
            'SOCIAL_ENGINEERING_EXTENDED_COVERAGE',
          ],
          { default: undefined },
        ),
        {
          description:
            'The ThreatList this threat belongs to. This must contain at least one entry.',
        },
      ),
    ),
  },
  { description: 'Contains threat information on a matching hash.' },
)

export const GoogleCloudWebriskV1SearchHashesResponseSchema = t.Object({
  negativeExpireTime: t.Optional(
    t.String({
      description:
        'For requested entities that did not match the threat list, how long to cache the response until.',
    }),
  ),
  threats: t.Optional(
    t.Array(GoogleCloudWebriskV1SearchHashesResponseThreatHashSchema, {
      description:
        'The full hashes that matched the requested prefixes. The hash will be populated in the key.',
    }),
  ),
})

export const GoogleCloudWebriskV1SearchUrisResponseThreatUriSchema = t.Object(
  {
    expireTime: t.Optional(
      t.String({
        description:
          'The cache lifetime for the returned match. Clients must not cache this response past this timestamp to avoid false positives.',
      }),
    ),
    threatTypes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'THREAT_TYPE_UNSPECIFIED',
            'MALWARE',
            'SOCIAL_ENGINEERING',
            'UNWANTED_SOFTWARE',
            'SOCIAL_ENGINEERING_EXTENDED_COVERAGE',
          ],
          { default: undefined },
        ),
        { description: 'The ThreatList this threat belongs to.' },
      ),
    ),
  },
  { description: 'Contains threat information on a matching uri.' },
)

export const GoogleCloudWebriskV1SearchUrisResponseSchema = t.Object({
  threat: t.Optional(GoogleCloudWebriskV1SearchUrisResponseThreatUriSchema),
})

export const GoogleCloudWebriskV1SubmissionSchema = t.Object(
  {
    uri: t.Optional(
      t.String({
        description:
          'Required. The URI that is being reported for malicious content to be analyzed.',
      }),
    ),
  },
  { description: 'Wraps a URI that might be displaying malicious content.' },
)

export const GoogleLongrunningCancelOperationRequestSchema = t.Object(
  {},
  { description: 'The request message for Operations.CancelOperation.' },
)

export const GoogleRpcStatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const GoogleLongrunningOperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(GoogleRpcStatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), { description: 'Contains a `SubmitUriMetadata` object.' }),
    ),
    name: t.Optional(
      t.String({
        description: 'Matches the `/v1/{project-name}/operations/{operation-id}` pattern.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const GoogleLongrunningListOperationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
    operations: t.Optional(
      t.Array(GoogleLongrunningOperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  { description: 'The response message for Operations.ListOperations.' },
)

export const GoogleProtobufEmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)
