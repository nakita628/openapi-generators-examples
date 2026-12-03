import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const GoogleCloudWebriskV1RawHashesSchema = type({
  'prefixSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of bytes for each prefix encoded below. This field can be anywhere from 4 (shortest prefix) to 32 (full SHA256 hash). In practice this is almost always 4, except in exceptional circumstances.',
  ),
  'rawHashes?': type('string').describe(
    'The hashes, in binary format, concatenated into one long string. Hashes are sorted in lexicographic order. For JSON API users, hashes are base64-encoded.',
  ),
}).describe(
  'The uncompressed threat entries in hash format. Hashes can be anywhere from 4 to 32 bytes in size. A large majority are 4 bytes, but some hashes are lengthened if they collide with the hash of a popular URI. Used for sending ThreatEntryAdditons to clients that do not support compression, or when sending non-4-byte hashes to clients that do support compression.',
)

export type GoogleCloudWebriskV1RawHashes = typeof GoogleCloudWebriskV1RawHashesSchema.infer

export const GoogleCloudWebriskV1RiceDeltaEncodingSchema = type({
  'encodedData?': type('string').describe(
    'The encoded deltas that are encoded using the Golomb-Rice coder.',
  ),
  'entryCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of entries that are delta encoded in the encoded data. If only a single integer was encoded, this will be zero and the single value will be stored in `first_value`.',
  ),
  'firstValue?': type('string').describe(
    "The offset of the first entry in the encoded data, or, if only a single integer was encoded, that single integer's value. If the field is empty or missing, assume zero.",
  ),
  'riceParameter?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The Golomb-Rice parameter, which is a number between 2 and 28. This field is missing (that is, zero) if `num_entries` is zero.',
  ),
}).describe(
  'The Rice-Golomb encoded data. Used for sending compressed 4-byte hashes or compressed removal indices.',
)

export type GoogleCloudWebriskV1RiceDeltaEncoding =
  typeof GoogleCloudWebriskV1RiceDeltaEncodingSchema.infer

export const GoogleCloudWebriskV1ThreatEntryAdditionsSchema = type({
  'rawHashes?': type(GoogleCloudWebriskV1RawHashesSchema)
    .array()
    .describe(
      'The raw SHA256-formatted entries. Repeated to allow returning sets of hashes with different prefix sizes.',
    ),
  'riceHashes?': GoogleCloudWebriskV1RiceDeltaEncodingSchema.describe(
    'The encoded 4-byte prefixes of SHA256-formatted entries, using a Golomb-Rice encoding. The hashes are converted to uint32, sorted in ascending order, then delta encoded and stored as encoded_data.',
  ),
}).describe(
  'Contains the set of entries to add to a local database. May contain a combination of compressed and raw data in a single response.',
)

export type GoogleCloudWebriskV1ThreatEntryAdditions =
  typeof GoogleCloudWebriskV1ThreatEntryAdditionsSchema.infer

export const GoogleCloudWebriskV1ComputeThreatListDiffResponseChecksumSchema = type({
  'sha256?': type('string').describe(
    'The SHA256 hash of the client state; that is, of the sorted list of all hashes present in the database.',
  ),
}).describe("The expected state of a client's local database.")

export type GoogleCloudWebriskV1ComputeThreatListDiffResponseChecksum =
  typeof GoogleCloudWebriskV1ComputeThreatListDiffResponseChecksumSchema.infer

export const GoogleCloudWebriskV1RawIndicesSchema = type({
  'indices?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe('The indices to remove from a lexicographically-sorted local list.'),
}).describe('A set of raw indices to remove from a local list.')

export type GoogleCloudWebriskV1RawIndices = typeof GoogleCloudWebriskV1RawIndicesSchema.infer

export const GoogleCloudWebriskV1ThreatEntryRemovalsSchema = type({
  'rawIndices?': GoogleCloudWebriskV1RawIndicesSchema.describe(
    'The raw removal indices for a local list.',
  ),
  'riceIndices?': GoogleCloudWebriskV1RiceDeltaEncodingSchema.describe(
    'The encoded local, lexicographically-sorted list indices, using a Golomb-Rice encoding. Used for sending compressed removal indices. The removal indices (uint32) are sorted in ascending order, then delta encoded and stored as encoded_data.',
  ),
}).describe('Contains the set of entries to remove from a local database.')

export type GoogleCloudWebriskV1ThreatEntryRemovals =
  typeof GoogleCloudWebriskV1ThreatEntryRemovalsSchema.infer

export const GoogleCloudWebriskV1ComputeThreatListDiffResponseSchema = type({
  'additions?': GoogleCloudWebriskV1ThreatEntryAdditionsSchema.describe(
    "A set of entries to add to a local threat type's list.",
  ),
  'checksum?': GoogleCloudWebriskV1ComputeThreatListDiffResponseChecksumSchema.describe(
    "The expected SHA256 hash of the client state; that is, of the sorted list of all hashes present in the database after applying the provided diff. If the client state doesn't match the expected state, the client must discard this diff and retry later.",
  ),
  'newVersionToken?': type('string').describe(
    "The new opaque client version token. This should be retained by the client and passed into the next call of ComputeThreatListDiff as 'version_token'. A separate version token should be stored and used for each threatList.",
  ),
  'recommendedNextDiff?': type('string').describe(
    'The soonest the client should wait before issuing any diff request. Querying sooner is unlikely to produce a meaningful diff. Waiting longer is acceptable considering the use case. If this field is not set clients may update as soon as they want.',
  ),
  'removals?': GoogleCloudWebriskV1ThreatEntryRemovalsSchema.describe(
    "A set of entries to remove from a local threat type's list. This field may be empty.",
  ),
  'responseType?': type("'RESPONSE_TYPE_UNSPECIFIED' | 'DIFF' | 'RESET'").describe(
    'The type of response. This may indicate that an action must be taken by the client when the response is received.',
  ),
})

export type GoogleCloudWebriskV1ComputeThreatListDiffResponse =
  typeof GoogleCloudWebriskV1ComputeThreatListDiffResponseSchema.infer

export const GoogleCloudWebriskV1SearchHashesResponseThreatHashSchema = type({
  'expireTime?': type('string').describe(
    'The cache lifetime for the returned match. Clients must not cache this response past this timestamp to avoid false positives.',
  ),
  'hash?': type('string').describe(
    'A 32 byte SHA256 hash. This field is in binary format. For JSON requests, hashes are base64-encoded.',
  ),
  'threatTypes?': type(
    "'THREAT_TYPE_UNSPECIFIED' | 'MALWARE' | 'SOCIAL_ENGINEERING' | 'UNWANTED_SOFTWARE' | 'SOCIAL_ENGINEERING_EXTENDED_COVERAGE'",
  )
    .array()
    .describe('The ThreatList this threat belongs to. This must contain at least one entry.'),
}).describe('Contains threat information on a matching hash.')

export type GoogleCloudWebriskV1SearchHashesResponseThreatHash =
  typeof GoogleCloudWebriskV1SearchHashesResponseThreatHashSchema.infer

export const GoogleCloudWebriskV1SearchHashesResponseSchema = type({
  'negativeExpireTime?': type('string').describe(
    'For requested entities that did not match the threat list, how long to cache the response until.',
  ),
  'threats?': type(GoogleCloudWebriskV1SearchHashesResponseThreatHashSchema)
    .array()
    .describe(
      'The full hashes that matched the requested prefixes. The hash will be populated in the key.',
    ),
})

export type GoogleCloudWebriskV1SearchHashesResponse =
  typeof GoogleCloudWebriskV1SearchHashesResponseSchema.infer

export const GoogleCloudWebriskV1SearchUrisResponseThreatUriSchema = type({
  'expireTime?': type('string').describe(
    'The cache lifetime for the returned match. Clients must not cache this response past this timestamp to avoid false positives.',
  ),
  'threatTypes?': type(
    "'THREAT_TYPE_UNSPECIFIED' | 'MALWARE' | 'SOCIAL_ENGINEERING' | 'UNWANTED_SOFTWARE' | 'SOCIAL_ENGINEERING_EXTENDED_COVERAGE'",
  )
    .array()
    .describe('The ThreatList this threat belongs to.'),
}).describe('Contains threat information on a matching uri.')

export type GoogleCloudWebriskV1SearchUrisResponseThreatUri =
  typeof GoogleCloudWebriskV1SearchUrisResponseThreatUriSchema.infer

export const GoogleCloudWebriskV1SearchUrisResponseSchema = type({
  'threat?': GoogleCloudWebriskV1SearchUrisResponseThreatUriSchema.describe(
    'The threat list matches. This might be empty if the URI is on no list.',
  ),
})

export type GoogleCloudWebriskV1SearchUrisResponse =
  typeof GoogleCloudWebriskV1SearchUrisResponseSchema.infer

export const GoogleCloudWebriskV1SubmissionSchema = type({
  'uri?': type('string').describe(
    'Required. The URI that is being reported for malicious content to be analyzed.',
  ),
}).describe('Wraps a URI that might be displaying malicious content.')

export type GoogleCloudWebriskV1Submission = typeof GoogleCloudWebriskV1SubmissionSchema.infer

export const GoogleLongrunningCancelOperationRequestSchema = type({}).describe(
  'The request message for Operations.CancelOperation.',
)

export type GoogleLongrunningCancelOperationRequest =
  typeof GoogleLongrunningCancelOperationRequestSchema.infer

export const GoogleRpcStatusSchema = type({
  'code?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The status code, which should be an enum value of google.rpc.Code.',
  ),
  'details?': type(
    type({
      '[string]': type('unknown').describe(
        'Properties of the object. Contains field @type with type URL.',
      ),
    }),
  )
    .array()
    .describe(
      'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    ),
  'message?': type('string').describe(
    'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
  ),
}).describe(
  'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
)

export type GoogleRpcStatus = typeof GoogleRpcStatusSchema.infer

export const GoogleLongrunningOperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': GoogleRpcStatusSchema.describe(
    'The error result of the operation in case of failure or cancellation.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe('Contains a `SubmitUriMetadata` object.'),
  'name?': type('string').describe(
    'Matches the `/v1/{project-name}/operations/{operation-id}` pattern.',
  ),
  'response?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
  ),
}).describe(
  'This resource represents a long-running operation that is the result of a network API call.',
)

export type GoogleLongrunningOperation = typeof GoogleLongrunningOperationSchema.infer

export const GoogleLongrunningListOperationsResponseSchema = type({
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
  'operations?': type(GoogleLongrunningOperationSchema)
    .array()
    .describe('A list of operations that matches the specified filter in the request.'),
}).describe('The response message for Operations.ListOperations.')

export type GoogleLongrunningListOperationsResponse =
  typeof GoogleLongrunningListOperationsResponseSchema.infer

export const GoogleProtobufEmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type GoogleProtobufEmpty = typeof GoogleProtobufEmptySchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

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
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'hashPrefix?': 'string',
      'threatTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'THREAT_TYPE_UNSPECIFIED' | 'MALWARE' | 'SOCIAL_ENGINEERING' | 'UNWANTED_SOFTWARE' | 'SOCIAL_ENGINEERING_EXTENDED_COVERAGE'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': GoogleCloudWebriskV1SearchHashesResponseSchema['~standard'] },
})

export const getV1ThreatListsComputeDiffHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'constraints.maxDatabaseEntries?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'constraints.maxDiffEntries?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'constraints.supportedCompressions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'COMPRESSION_TYPE_UNSPECIFIED' | 'RAW' | 'RICE'").array(),
      ),
      'threatType?':
        "'THREAT_TYPE_UNSPECIFIED' | 'MALWARE' | 'SOCIAL_ENGINEERING' | 'UNWANTED_SOFTWARE' | 'SOCIAL_ENGINEERING_EXTENDED_COVERAGE'",
      'versionToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudWebriskV1ComputeThreatListDiffResponseSchema['~standard'] },
})

export const getV1UrisSearchHandler = defineHandler({
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'threatTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'THREAT_TYPE_UNSPECIFIED' | 'MALWARE' | 'SOCIAL_ENGINEERING' | 'UNWANTED_SOFTWARE' | 'SOCIAL_ENGINEERING_EXTENDED_COVERAGE'",
        ).array(),
      ),
      'uri?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleCloudWebriskV1SearchUrisResponseSchema['~standard'] },
})

export const getV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleLongrunningOperationSchema['~standard'] },
})

export const deleteV1NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const getV1NameOperationsHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': GoogleLongrunningListOperationsResponseSchema['~standard'] },
})

export const postV1NameCancelHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleLongrunningCancelOperationRequestSchema['~standard'] },
  response: { '~standard': GoogleProtobufEmptySchema['~standard'] },
})

export const postV1ParentSubmissionsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': GoogleCloudWebriskV1SubmissionSchema['~standard'] },
  response: { '~standard': GoogleCloudWebriskV1SubmissionSchema['~standard'] },
})
