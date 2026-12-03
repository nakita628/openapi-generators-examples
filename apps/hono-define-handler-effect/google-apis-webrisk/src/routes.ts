import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const GoogleCloudWebriskV1RawHashesSchema = Schema.Struct({
  prefixSize: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of bytes for each prefix encoded below. This field can be anywhere from 4 (shortest prefix) to 32 (full SHA256 hash). In practice this is almost always 4, except in exceptional circumstances.',
    }),
  ),
  rawHashes: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The hashes, in binary format, concatenated into one long string. Hashes are sorted in lexicographic order. For JSON API users, hashes are base64-encoded.',
    }),
  ),
}).annotate({
  description:
    'The uncompressed threat entries in hash format. Hashes can be anywhere from 4 to 32 bytes in size. A large majority are 4 bytes, but some hashes are lengthened if they collide with the hash of a popular URI. Used for sending ThreatEntryAdditons to clients that do not support compression, or when sending non-4-byte hashes to clients that do support compression.',
})

export type GoogleCloudWebriskV1RawHashes = Schema.Schema.Type<
  typeof GoogleCloudWebriskV1RawHashesSchema
>

export const GoogleCloudWebriskV1RiceDeltaEncodingSchema = Schema.Struct({
  encodedData: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The encoded deltas that are encoded using the Golomb-Rice coder.',
    }),
  ),
  entryCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of entries that are delta encoded in the encoded data. If only a single integer was encoded, this will be zero and the single value will be stored in `first_value`.',
    }),
  ),
  firstValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The offset of the first entry in the encoded data, or, if only a single integer was encoded, that single integer's value. If the field is empty or missing, assume zero.",
    }),
  ),
  riceParameter: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The Golomb-Rice parameter, which is a number between 2 and 28. This field is missing (that is, zero) if `num_entries` is zero.',
    }),
  ),
}).annotate({
  description:
    'The Rice-Golomb encoded data. Used for sending compressed 4-byte hashes or compressed removal indices.',
})

export type GoogleCloudWebriskV1RiceDeltaEncoding = Schema.Schema.Type<
  typeof GoogleCloudWebriskV1RiceDeltaEncodingSchema
>

export const GoogleCloudWebriskV1ThreatEntryAdditionsSchema = Schema.Struct({
  rawHashes: Schema.optionalKey(
    Schema.Array(GoogleCloudWebriskV1RawHashesSchema).annotate({
      description:
        'The raw SHA256-formatted entries. Repeated to allow returning sets of hashes with different prefix sizes.',
    }),
  ),
  riceHashes: Schema.optionalKey(
    GoogleCloudWebriskV1RiceDeltaEncodingSchema.annotate({
      description:
        'The encoded 4-byte prefixes of SHA256-formatted entries, using a Golomb-Rice encoding. The hashes are converted to uint32, sorted in ascending order, then delta encoded and stored as encoded_data.',
    }),
  ),
}).annotate({
  description:
    'Contains the set of entries to add to a local database. May contain a combination of compressed and raw data in a single response.',
})

export type GoogleCloudWebriskV1ThreatEntryAdditions = Schema.Schema.Type<
  typeof GoogleCloudWebriskV1ThreatEntryAdditionsSchema
>

export const GoogleCloudWebriskV1ComputeThreatListDiffResponseChecksumSchema = Schema.Struct({
  sha256: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The SHA256 hash of the client state; that is, of the sorted list of all hashes present in the database.',
    }),
  ),
}).annotate({ description: "The expected state of a client's local database." })

export type GoogleCloudWebriskV1ComputeThreatListDiffResponseChecksum = Schema.Schema.Type<
  typeof GoogleCloudWebriskV1ComputeThreatListDiffResponseChecksumSchema
>

export const GoogleCloudWebriskV1RawIndicesSchema = Schema.Struct({
  indices: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
      description: 'The indices to remove from a lexicographically-sorted local list.',
    }),
  ),
}).annotate({ description: 'A set of raw indices to remove from a local list.' })

export type GoogleCloudWebriskV1RawIndices = Schema.Schema.Type<
  typeof GoogleCloudWebriskV1RawIndicesSchema
>

export const GoogleCloudWebriskV1ThreatEntryRemovalsSchema = Schema.Struct({
  rawIndices: Schema.optionalKey(
    GoogleCloudWebriskV1RawIndicesSchema.annotate({
      description: 'The raw removal indices for a local list.',
    }),
  ),
  riceIndices: Schema.optionalKey(
    GoogleCloudWebriskV1RiceDeltaEncodingSchema.annotate({
      description:
        'The encoded local, lexicographically-sorted list indices, using a Golomb-Rice encoding. Used for sending compressed removal indices. The removal indices (uint32) are sorted in ascending order, then delta encoded and stored as encoded_data.',
    }),
  ),
}).annotate({ description: 'Contains the set of entries to remove from a local database.' })

export type GoogleCloudWebriskV1ThreatEntryRemovals = Schema.Schema.Type<
  typeof GoogleCloudWebriskV1ThreatEntryRemovalsSchema
>

export const GoogleCloudWebriskV1ComputeThreatListDiffResponseSchema = Schema.Struct({
  additions: Schema.optionalKey(
    GoogleCloudWebriskV1ThreatEntryAdditionsSchema.annotate({
      description: "A set of entries to add to a local threat type's list.",
    }),
  ),
  checksum: Schema.optionalKey(
    GoogleCloudWebriskV1ComputeThreatListDiffResponseChecksumSchema.annotate({
      description:
        "The expected SHA256 hash of the client state; that is, of the sorted list of all hashes present in the database after applying the provided diff. If the client state doesn't match the expected state, the client must discard this diff and retry later.",
    }),
  ),
  newVersionToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The new opaque client version token. This should be retained by the client and passed into the next call of ComputeThreatListDiff as 'version_token'. A separate version token should be stored and used for each threatList.",
    }),
  ),
  recommendedNextDiff: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The soonest the client should wait before issuing any diff request. Querying sooner is unlikely to produce a meaningful diff. Waiting longer is acceptable considering the use case. If this field is not set clients may update as soon as they want.',
    }),
  ),
  removals: Schema.optionalKey(
    GoogleCloudWebriskV1ThreatEntryRemovalsSchema.annotate({
      description:
        "A set of entries to remove from a local threat type's list. This field may be empty.",
    }),
  ),
  responseType: Schema.optionalKey(
    Schema.Literals(['RESPONSE_TYPE_UNSPECIFIED', 'DIFF', 'RESET']).annotate({
      description:
        'The type of response. This may indicate that an action must be taken by the client when the response is received.',
    }),
  ),
})

export type GoogleCloudWebriskV1ComputeThreatListDiffResponse = Schema.Schema.Type<
  typeof GoogleCloudWebriskV1ComputeThreatListDiffResponseSchema
>

export const GoogleCloudWebriskV1SearchHashesResponseThreatHashSchema = Schema.Struct({
  expireTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The cache lifetime for the returned match. Clients must not cache this response past this timestamp to avoid false positives.',
    }),
  ),
  hash: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A 32 byte SHA256 hash. This field is in binary format. For JSON requests, hashes are base64-encoded.',
    }),
  ),
  threatTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'THREAT_TYPE_UNSPECIFIED',
        'MALWARE',
        'SOCIAL_ENGINEERING',
        'UNWANTED_SOFTWARE',
        'SOCIAL_ENGINEERING_EXTENDED_COVERAGE',
      ]),
    ).annotate({
      description: 'The ThreatList this threat belongs to. This must contain at least one entry.',
    }),
  ),
}).annotate({ description: 'Contains threat information on a matching hash.' })

export type GoogleCloudWebriskV1SearchHashesResponseThreatHash = Schema.Schema.Type<
  typeof GoogleCloudWebriskV1SearchHashesResponseThreatHashSchema
>

export const GoogleCloudWebriskV1SearchHashesResponseSchema = Schema.Struct({
  negativeExpireTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For requested entities that did not match the threat list, how long to cache the response until.',
    }),
  ),
  threats: Schema.optionalKey(
    Schema.Array(GoogleCloudWebriskV1SearchHashesResponseThreatHashSchema).annotate({
      description:
        'The full hashes that matched the requested prefixes. The hash will be populated in the key.',
    }),
  ),
})

export type GoogleCloudWebriskV1SearchHashesResponse = Schema.Schema.Type<
  typeof GoogleCloudWebriskV1SearchHashesResponseSchema
>

export const GoogleCloudWebriskV1SearchUrisResponseThreatUriSchema = Schema.Struct({
  expireTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The cache lifetime for the returned match. Clients must not cache this response past this timestamp to avoid false positives.',
    }),
  ),
  threatTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'THREAT_TYPE_UNSPECIFIED',
        'MALWARE',
        'SOCIAL_ENGINEERING',
        'UNWANTED_SOFTWARE',
        'SOCIAL_ENGINEERING_EXTENDED_COVERAGE',
      ]),
    ).annotate({ description: 'The ThreatList this threat belongs to.' }),
  ),
}).annotate({ description: 'Contains threat information on a matching uri.' })

export type GoogleCloudWebriskV1SearchUrisResponseThreatUri = Schema.Schema.Type<
  typeof GoogleCloudWebriskV1SearchUrisResponseThreatUriSchema
>

export const GoogleCloudWebriskV1SearchUrisResponseSchema = Schema.Struct({
  threat: Schema.optionalKey(
    GoogleCloudWebriskV1SearchUrisResponseThreatUriSchema.annotate({
      description: 'The threat list matches. This might be empty if the URI is on no list.',
    }),
  ),
})

export type GoogleCloudWebriskV1SearchUrisResponse = Schema.Schema.Type<
  typeof GoogleCloudWebriskV1SearchUrisResponseSchema
>

export const GoogleCloudWebriskV1SubmissionSchema = Schema.Struct({
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The URI that is being reported for malicious content to be analyzed.',
    }),
  ),
}).annotate({ description: 'Wraps a URI that might be displaying malicious content.' })

export type GoogleCloudWebriskV1Submission = Schema.Schema.Type<
  typeof GoogleCloudWebriskV1SubmissionSchema
>

export const GoogleLongrunningCancelOperationRequestSchema = Schema.Struct({}).annotate({
  description: 'The request message for Operations.CancelOperation.',
})

export type GoogleLongrunningCancelOperationRequest = Schema.Schema.Type<
  typeof GoogleLongrunningCancelOperationRequestSchema
>

export const GoogleRpcStatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type GoogleRpcStatus = Schema.Schema.Type<typeof GoogleRpcStatusSchema>

export const GoogleLongrunningOperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    GoogleRpcStatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({ description: 'Contains a `SubmitUriMetadata` object.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Matches the `/v1/{project-name}/operations/{operation-id}` pattern.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type GoogleLongrunningOperation = Schema.Schema.Type<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(GoogleLongrunningOperationSchema).annotate({
      description: 'A list of operations that matches the specified filter in the request.',
    }),
  ),
}).annotate({ description: 'The response message for Operations.ListOperations.' })

export type GoogleLongrunningListOperationsResponse = Schema.Schema.Type<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type GoogleProtobufEmpty = Schema.Schema.Type<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1HashesSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      hashPrefix: Schema.optionalKey(Schema.String),
      threatTypes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'THREAT_TYPE_UNSPECIFIED',
                'MALWARE',
                'SOCIAL_ENGINEERING',
                'UNWANTED_SOFTWARE',
                'SOCIAL_ENGINEERING_EXTENDED_COVERAGE',
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudWebriskV1SearchHashesResponseSchema),
})

export const getV1ThreatListsComputeDiffHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      'constraints.maxDatabaseEntries': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      'constraints.maxDiffEntries': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      'constraints.supportedCompressions': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['COMPRESSION_TYPE_UNSPECIFIED', 'RAW', 'RICE'])),
          ),
        ),
      ),
      threatType: Schema.optionalKey(
        Schema.Literals([
          'THREAT_TYPE_UNSPECIFIED',
          'MALWARE',
          'SOCIAL_ENGINEERING',
          'UNWANTED_SOFTWARE',
          'SOCIAL_ENGINEERING_EXTENDED_COVERAGE',
        ]),
      ),
      versionToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudWebriskV1ComputeThreatListDiffResponseSchema),
})

export const getV1UrisSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      threatTypes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'THREAT_TYPE_UNSPECIFIED',
                'MALWARE',
                'SOCIAL_ENGINEERING',
                'UNWANTED_SOFTWARE',
                'SOCIAL_ENGINEERING_EXTENDED_COVERAGE',
              ]),
            ),
          ),
        ),
      ),
      uri: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleCloudWebriskV1SearchUrisResponseSchema),
})

export const getV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleLongrunningOperationSchema),
})

export const deleteV1NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const getV1NameOperationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GoogleLongrunningListOperationsResponseSchema),
})

export const postV1NameCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleLongrunningCancelOperationRequestSchema),
  response: Schema.toStandardSchemaV1(GoogleProtobufEmptySchema),
})

export const postV1ParentSubmissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GoogleCloudWebriskV1SubmissionSchema),
  response: Schema.toStandardSchemaV1(GoogleCloudWebriskV1SubmissionSchema),
})
