import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const GoogleCloudWebriskV1RawHashesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        prefixSize: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The number of bytes for each prefix encoded below. This field can be anywhere from 4 (shortest prefix) to 32 (full SHA256 hash). In practice this is almost always 4, except in exceptional circumstances.',
          ),
        ),
        rawHashes: v.pipe(
          v.string(),
          v.description(
            'The hashes, in binary format, concatenated into one long string. Hashes are sorted in lexicographic order. For JSON API users, hashes are base64-encoded.',
          ),
        ),
      }),
    ),
    v.description(
      'The uncompressed threat entries in hash format. Hashes can be anywhere from 4 to 32 bytes in size. A large majority are 4 bytes, but some hashes are lengthened if they collide with the hash of a popular URI. Used for sending ThreatEntryAdditons to clients that do not support compression, or when sending non-4-byte hashes to clients that do support compression.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudWebriskV1RawHashes' }),
)

export type GoogleCloudWebriskV1RawHashes = v.InferOutput<
  typeof GoogleCloudWebriskV1RawHashesSchema
>

export const GoogleCloudWebriskV1RiceDeltaEncodingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        encodedData: v.pipe(
          v.string(),
          v.description('The encoded deltas that are encoded using the Golomb-Rice coder.'),
        ),
        entryCount: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The number of entries that are delta encoded in the encoded data. If only a single integer was encoded, this will be zero and the single value will be stored in `first_value`.',
          ),
        ),
        firstValue: v.pipe(
          v.string(),
          v.description(
            "The offset of the first entry in the encoded data, or, if only a single integer was encoded, that single integer's value. If the field is empty or missing, assume zero.",
          ),
        ),
        riceParameter: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The Golomb-Rice parameter, which is a number between 2 and 28. This field is missing (that is, zero) if `num_entries` is zero.',
          ),
        ),
      }),
    ),
    v.description(
      'The Rice-Golomb encoded data. Used for sending compressed 4-byte hashes or compressed removal indices.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudWebriskV1RiceDeltaEncoding' }),
)

export type GoogleCloudWebriskV1RiceDeltaEncoding = v.InferOutput<
  typeof GoogleCloudWebriskV1RiceDeltaEncodingSchema
>

export const GoogleCloudWebriskV1ThreatEntryAdditionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        rawHashes: v.pipe(
          v.array(GoogleCloudWebriskV1RawHashesSchema),
          v.description(
            'The raw SHA256-formatted entries. Repeated to allow returning sets of hashes with different prefix sizes.',
          ),
        ),
        riceHashes: v.pipe(
          GoogleCloudWebriskV1RiceDeltaEncodingSchema,
          v.description(
            'The encoded 4-byte prefixes of SHA256-formatted entries, using a Golomb-Rice encoding. The hashes are converted to uint32, sorted in ascending order, then delta encoded and stored as encoded_data.',
          ),
        ),
      }),
    ),
    v.description(
      'Contains the set of entries to add to a local database. May contain a combination of compressed and raw data in a single response.',
    ),
  ),
  v.metadata({ ref: 'GoogleCloudWebriskV1ThreatEntryAdditions' }),
)

export type GoogleCloudWebriskV1ThreatEntryAdditions = v.InferOutput<
  typeof GoogleCloudWebriskV1ThreatEntryAdditionsSchema
>

export const GoogleCloudWebriskV1ComputeThreatListDiffResponseChecksumSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        sha256: v.pipe(
          v.string(),
          v.description(
            'The SHA256 hash of the client state; that is, of the sorted list of all hashes present in the database.',
          ),
        ),
      }),
    ),
    v.description("The expected state of a client's local database."),
  ),
  v.metadata({ ref: 'GoogleCloudWebriskV1ComputeThreatListDiffResponseChecksum' }),
)

export type GoogleCloudWebriskV1ComputeThreatListDiffResponseChecksum = v.InferOutput<
  typeof GoogleCloudWebriskV1ComputeThreatListDiffResponseChecksumSchema
>

export const GoogleCloudWebriskV1RawIndicesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        indices: v.pipe(
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
          v.description('The indices to remove from a lexicographically-sorted local list.'),
        ),
      }),
    ),
    v.description('A set of raw indices to remove from a local list.'),
  ),
  v.metadata({ ref: 'GoogleCloudWebriskV1RawIndices' }),
)

export type GoogleCloudWebriskV1RawIndices = v.InferOutput<
  typeof GoogleCloudWebriskV1RawIndicesSchema
>

export const GoogleCloudWebriskV1ThreatEntryRemovalsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        rawIndices: v.pipe(
          GoogleCloudWebriskV1RawIndicesSchema,
          v.description('The raw removal indices for a local list.'),
        ),
        riceIndices: v.pipe(
          GoogleCloudWebriskV1RiceDeltaEncodingSchema,
          v.description(
            'The encoded local, lexicographically-sorted list indices, using a Golomb-Rice encoding. Used for sending compressed removal indices. The removal indices (uint32) are sorted in ascending order, then delta encoded and stored as encoded_data.',
          ),
        ),
      }),
    ),
    v.description('Contains the set of entries to remove from a local database.'),
  ),
  v.metadata({ ref: 'GoogleCloudWebriskV1ThreatEntryRemovals' }),
)

export type GoogleCloudWebriskV1ThreatEntryRemovals = v.InferOutput<
  typeof GoogleCloudWebriskV1ThreatEntryRemovalsSchema
>

export const GoogleCloudWebriskV1ComputeThreatListDiffResponseSchema = v.pipe(
  v.partial(
    v.object({
      additions: v.pipe(
        GoogleCloudWebriskV1ThreatEntryAdditionsSchema,
        v.description("A set of entries to add to a local threat type's list."),
      ),
      checksum: v.pipe(
        GoogleCloudWebriskV1ComputeThreatListDiffResponseChecksumSchema,
        v.description(
          "The expected SHA256 hash of the client state; that is, of the sorted list of all hashes present in the database after applying the provided diff. If the client state doesn't match the expected state, the client must discard this diff and retry later.",
        ),
      ),
      newVersionToken: v.pipe(
        v.string(),
        v.description(
          "The new opaque client version token. This should be retained by the client and passed into the next call of ComputeThreatListDiff as 'version_token'. A separate version token should be stored and used for each threatList.",
        ),
      ),
      recommendedNextDiff: v.pipe(
        v.string(),
        v.description(
          'The soonest the client should wait before issuing any diff request. Querying sooner is unlikely to produce a meaningful diff. Waiting longer is acceptable considering the use case. If this field is not set clients may update as soon as they want.',
        ),
      ),
      removals: v.pipe(
        GoogleCloudWebriskV1ThreatEntryRemovalsSchema,
        v.description(
          "A set of entries to remove from a local threat type's list. This field may be empty.",
        ),
      ),
      responseType: v.pipe(
        v.picklist(['RESPONSE_TYPE_UNSPECIFIED', 'DIFF', 'RESET']),
        v.description(
          'The type of response. This may indicate that an action must be taken by the client when the response is received.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'GoogleCloudWebriskV1ComputeThreatListDiffResponse' }),
)

export type GoogleCloudWebriskV1ComputeThreatListDiffResponse = v.InferOutput<
  typeof GoogleCloudWebriskV1ComputeThreatListDiffResponseSchema
>

export const GoogleCloudWebriskV1SearchHashesResponseThreatHashSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        expireTime: v.pipe(
          v.string(),
          v.description(
            'The cache lifetime for the returned match. Clients must not cache this response past this timestamp to avoid false positives.',
          ),
        ),
        hash: v.pipe(
          v.string(),
          v.description(
            'A 32 byte SHA256 hash. This field is in binary format. For JSON requests, hashes are base64-encoded.',
          ),
        ),
        threatTypes: v.pipe(
          v.array(
            v.picklist([
              'THREAT_TYPE_UNSPECIFIED',
              'MALWARE',
              'SOCIAL_ENGINEERING',
              'UNWANTED_SOFTWARE',
              'SOCIAL_ENGINEERING_EXTENDED_COVERAGE',
            ]),
          ),
          v.description(
            'The ThreatList this threat belongs to. This must contain at least one entry.',
          ),
        ),
      }),
    ),
    v.description('Contains threat information on a matching hash.'),
  ),
  v.metadata({ ref: 'GoogleCloudWebriskV1SearchHashesResponseThreatHash' }),
)

export type GoogleCloudWebriskV1SearchHashesResponseThreatHash = v.InferOutput<
  typeof GoogleCloudWebriskV1SearchHashesResponseThreatHashSchema
>

export const GoogleCloudWebriskV1SearchHashesResponseSchema = v.pipe(
  v.partial(
    v.object({
      negativeExpireTime: v.pipe(
        v.string(),
        v.description(
          'For requested entities that did not match the threat list, how long to cache the response until.',
        ),
      ),
      threats: v.pipe(
        v.array(GoogleCloudWebriskV1SearchHashesResponseThreatHashSchema),
        v.description(
          'The full hashes that matched the requested prefixes. The hash will be populated in the key.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'GoogleCloudWebriskV1SearchHashesResponse' }),
)

export type GoogleCloudWebriskV1SearchHashesResponse = v.InferOutput<
  typeof GoogleCloudWebriskV1SearchHashesResponseSchema
>

export const GoogleCloudWebriskV1SearchUrisResponseThreatUriSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        expireTime: v.pipe(
          v.string(),
          v.description(
            'The cache lifetime for the returned match. Clients must not cache this response past this timestamp to avoid false positives.',
          ),
        ),
        threatTypes: v.pipe(
          v.array(
            v.picklist([
              'THREAT_TYPE_UNSPECIFIED',
              'MALWARE',
              'SOCIAL_ENGINEERING',
              'UNWANTED_SOFTWARE',
              'SOCIAL_ENGINEERING_EXTENDED_COVERAGE',
            ]),
          ),
          v.description('The ThreatList this threat belongs to.'),
        ),
      }),
    ),
    v.description('Contains threat information on a matching uri.'),
  ),
  v.metadata({ ref: 'GoogleCloudWebriskV1SearchUrisResponseThreatUri' }),
)

export type GoogleCloudWebriskV1SearchUrisResponseThreatUri = v.InferOutput<
  typeof GoogleCloudWebriskV1SearchUrisResponseThreatUriSchema
>

export const GoogleCloudWebriskV1SearchUrisResponseSchema = v.pipe(
  v.partial(
    v.object({
      threat: v.pipe(
        GoogleCloudWebriskV1SearchUrisResponseThreatUriSchema,
        v.description('The threat list matches. This might be empty if the URI is on no list.'),
      ),
    }),
  ),
  v.metadata({ ref: 'GoogleCloudWebriskV1SearchUrisResponse' }),
)

export type GoogleCloudWebriskV1SearchUrisResponse = v.InferOutput<
  typeof GoogleCloudWebriskV1SearchUrisResponseSchema
>

export const GoogleCloudWebriskV1SubmissionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        uri: v.pipe(
          v.string(),
          v.description(
            'Required. The URI that is being reported for malicious content to be analyzed.',
          ),
        ),
      }),
    ),
    v.description('Wraps a URI that might be displaying malicious content.'),
  ),
  v.metadata({ ref: 'GoogleCloudWebriskV1Submission' }),
)

export type GoogleCloudWebriskV1Submission = v.InferOutput<
  typeof GoogleCloudWebriskV1SubmissionSchema
>

export const GoogleLongrunningCancelOperationRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The request message for Operations.CancelOperation.'),
  ),
  v.metadata({ ref: 'GoogleLongrunningCancelOperationRequest' }),
)

export type GoogleLongrunningCancelOperationRequest = v.InferOutput<
  typeof GoogleLongrunningCancelOperationRequestSchema
>

export const GoogleRpcStatusSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The status code, which should be an enum value of google.rpc.Code.'),
        ),
        details: v.pipe(
          v.array(
            v.record(
              v.string(),
              v.pipe(
                v.any(),
                v.description('Properties of the object. Contains field @type with type URL.'),
              ),
            ),
          ),
          v.description(
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
          ),
        ),
        message: v.pipe(
          v.string(),
          v.description(
            'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
          ),
        ),
      }),
    ),
    v.description(
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
    ),
  ),
  v.metadata({ ref: 'GoogleRpcStatus' }),
)

export type GoogleRpcStatus = v.InferOutput<typeof GoogleRpcStatusSchema>

export const GoogleLongrunningOperationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        done: v.pipe(
          v.boolean(),
          v.description(
            'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
          ),
        ),
        error: v.pipe(
          GoogleRpcStatusSchema,
          v.description('The error result of the operation in case of failure or cancellation.'),
        ),
        metadata: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
          v.description('Contains a `SubmitUriMetadata` object.'),
        ),
        name: v.pipe(
          v.string(),
          v.description('Matches the `/v1/{project-name}/operations/{operation-id}` pattern.'),
        ),
        response: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
          v.description(
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
          ),
        ),
      }),
    ),
    v.description(
      'This resource represents a long-running operation that is the result of a network API call.',
    ),
  ),
  v.metadata({ ref: 'GoogleLongrunningOperation' }),
)

export type GoogleLongrunningOperation = v.InferOutput<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
        operations: v.pipe(
          v.array(GoogleLongrunningOperationSchema),
          v.description('A list of operations that matches the specified filter in the request.'),
        ),
      }),
    ),
    v.description('The response message for Operations.ListOperations.'),
  ),
  v.metadata({ ref: 'GoogleLongrunningListOperationsResponse' }),
)

export type GoogleLongrunningListOperationsResponse = v.InferOutput<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
    ),
  ),
  v.metadata({ ref: 'GoogleProtobufEmpty' }),
)

export type GoogleProtobufEmpty = v.InferOutput<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())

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
