import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const GoogleCloudWebriskV1RawHashesSchema = Type.Object(
  {
    prefixSize: Type.Optional(
      Type.Integer({
        description:
          'The number of bytes for each prefix encoded below. This field can be anywhere from 4 (shortest prefix) to 32 (full SHA256 hash). In practice this is almost always 4, except in exceptional circumstances.',
      }),
    ),
    rawHashes: Type.Optional(
      Type.String({
        description:
          'The hashes, in binary format, concatenated into one long string. Hashes are sorted in lexicographic order. For JSON API users, hashes are base64-encoded.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudWebriskV1RawHashes',
    description:
      'The uncompressed threat entries in hash format. Hashes can be anywhere from 4 to 32 bytes in size. A large majority are 4 bytes, but some hashes are lengthened if they collide with the hash of a popular URI. Used for sending ThreatEntryAdditons to clients that do not support compression, or when sending non-4-byte hashes to clients that do support compression.',
  },
)

export type GoogleCloudWebriskV1RawHashes = Static<typeof GoogleCloudWebriskV1RawHashesSchema>

export const GoogleCloudWebriskV1RiceDeltaEncodingSchema = Type.Object(
  {
    encodedData: Type.Optional(
      Type.String({
        description: 'The encoded deltas that are encoded using the Golomb-Rice coder.',
      }),
    ),
    entryCount: Type.Optional(
      Type.Integer({
        description:
          'The number of entries that are delta encoded in the encoded data. If only a single integer was encoded, this will be zero and the single value will be stored in `first_value`.',
      }),
    ),
    firstValue: Type.Optional(
      Type.String({
        description:
          "The offset of the first entry in the encoded data, or, if only a single integer was encoded, that single integer's value. If the field is empty or missing, assume zero.",
      }),
    ),
    riceParameter: Type.Optional(
      Type.Integer({
        description:
          'The Golomb-Rice parameter, which is a number between 2 and 28. This field is missing (that is, zero) if `num_entries` is zero.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudWebriskV1RiceDeltaEncoding',
    description:
      'The Rice-Golomb encoded data. Used for sending compressed 4-byte hashes or compressed removal indices.',
  },
)

export type GoogleCloudWebriskV1RiceDeltaEncoding = Static<
  typeof GoogleCloudWebriskV1RiceDeltaEncodingSchema
>

export const GoogleCloudWebriskV1ThreatEntryAdditionsSchema = Type.Object(
  {
    rawHashes: Type.Optional(
      Type.Array(GoogleCloudWebriskV1RawHashesSchema, {
        description:
          'The raw SHA256-formatted entries. Repeated to allow returning sets of hashes with different prefix sizes.',
      }),
    ),
    riceHashes: Type.Optional(GoogleCloudWebriskV1RiceDeltaEncodingSchema),
  },
  {
    ref: 'GoogleCloudWebriskV1ThreatEntryAdditions',
    description:
      'Contains the set of entries to add to a local database. May contain a combination of compressed and raw data in a single response.',
  },
)

export type GoogleCloudWebriskV1ThreatEntryAdditions = Static<
  typeof GoogleCloudWebriskV1ThreatEntryAdditionsSchema
>

export const GoogleCloudWebriskV1ComputeThreatListDiffResponseChecksumSchema = Type.Object(
  {
    sha256: Type.Optional(
      Type.String({
        description:
          'The SHA256 hash of the client state; that is, of the sorted list of all hashes present in the database.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudWebriskV1ComputeThreatListDiffResponseChecksum',
    description: "The expected state of a client's local database.",
  },
)

export type GoogleCloudWebriskV1ComputeThreatListDiffResponseChecksum = Static<
  typeof GoogleCloudWebriskV1ComputeThreatListDiffResponseChecksumSchema
>

export const GoogleCloudWebriskV1RawIndicesSchema = Type.Object(
  {
    indices: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'The indices to remove from a lexicographically-sorted local list.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudWebriskV1RawIndices',
    description: 'A set of raw indices to remove from a local list.',
  },
)

export type GoogleCloudWebriskV1RawIndices = Static<typeof GoogleCloudWebriskV1RawIndicesSchema>

export const GoogleCloudWebriskV1ThreatEntryRemovalsSchema = Type.Object(
  {
    rawIndices: Type.Optional(GoogleCloudWebriskV1RawIndicesSchema),
    riceIndices: Type.Optional(GoogleCloudWebriskV1RiceDeltaEncodingSchema),
  },
  {
    ref: 'GoogleCloudWebriskV1ThreatEntryRemovals',
    description: 'Contains the set of entries to remove from a local database.',
  },
)

export type GoogleCloudWebriskV1ThreatEntryRemovals = Static<
  typeof GoogleCloudWebriskV1ThreatEntryRemovalsSchema
>

export const GoogleCloudWebriskV1ComputeThreatListDiffResponseSchema = Type.Object(
  {
    additions: Type.Optional(GoogleCloudWebriskV1ThreatEntryAdditionsSchema),
    checksum: Type.Optional(GoogleCloudWebriskV1ComputeThreatListDiffResponseChecksumSchema),
    newVersionToken: Type.Optional(
      Type.String({
        description:
          "The new opaque client version token. This should be retained by the client and passed into the next call of ComputeThreatListDiff as 'version_token'. A separate version token should be stored and used for each threatList.",
      }),
    ),
    recommendedNextDiff: Type.Optional(
      Type.String({
        description:
          'The soonest the client should wait before issuing any diff request. Querying sooner is unlikely to produce a meaningful diff. Waiting longer is acceptable considering the use case. If this field is not set clients may update as soon as they want.',
      }),
    ),
    removals: Type.Optional(GoogleCloudWebriskV1ThreatEntryRemovalsSchema),
    responseType: Type.Optional(
      Type.Union(
        [Type.Literal('RESPONSE_TYPE_UNSPECIFIED'), Type.Literal('DIFF'), Type.Literal('RESET')],
        {
          description:
            'The type of response. This may indicate that an action must be taken by the client when the response is received.',
        },
      ),
    ),
  },
  { ref: 'GoogleCloudWebriskV1ComputeThreatListDiffResponse' },
)

export type GoogleCloudWebriskV1ComputeThreatListDiffResponse = Static<
  typeof GoogleCloudWebriskV1ComputeThreatListDiffResponseSchema
>

export const GoogleCloudWebriskV1SearchHashesResponseThreatHashSchema = Type.Object(
  {
    expireTime: Type.Optional(
      Type.String({
        description:
          'The cache lifetime for the returned match. Clients must not cache this response past this timestamp to avoid false positives.',
      }),
    ),
    hash: Type.Optional(
      Type.String({
        description:
          'A 32 byte SHA256 hash. This field is in binary format. For JSON requests, hashes are base64-encoded.',
      }),
    ),
    threatTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('THREAT_TYPE_UNSPECIFIED'),
          Type.Literal('MALWARE'),
          Type.Literal('SOCIAL_ENGINEERING'),
          Type.Literal('UNWANTED_SOFTWARE'),
          Type.Literal('SOCIAL_ENGINEERING_EXTENDED_COVERAGE'),
        ]),
        {
          description:
            'The ThreatList this threat belongs to. This must contain at least one entry.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleCloudWebriskV1SearchHashesResponseThreatHash',
    description: 'Contains threat information on a matching hash.',
  },
)

export type GoogleCloudWebriskV1SearchHashesResponseThreatHash = Static<
  typeof GoogleCloudWebriskV1SearchHashesResponseThreatHashSchema
>

export const GoogleCloudWebriskV1SearchHashesResponseSchema = Type.Object(
  {
    negativeExpireTime: Type.Optional(
      Type.String({
        description:
          'For requested entities that did not match the threat list, how long to cache the response until.',
      }),
    ),
    threats: Type.Optional(
      Type.Array(GoogleCloudWebriskV1SearchHashesResponseThreatHashSchema, {
        description:
          'The full hashes that matched the requested prefixes. The hash will be populated in the key.',
      }),
    ),
  },
  { ref: 'GoogleCloudWebriskV1SearchHashesResponse' },
)

export type GoogleCloudWebriskV1SearchHashesResponse = Static<
  typeof GoogleCloudWebriskV1SearchHashesResponseSchema
>

export const GoogleCloudWebriskV1SearchUrisResponseThreatUriSchema = Type.Object(
  {
    expireTime: Type.Optional(
      Type.String({
        description:
          'The cache lifetime for the returned match. Clients must not cache this response past this timestamp to avoid false positives.',
      }),
    ),
    threatTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('THREAT_TYPE_UNSPECIFIED'),
          Type.Literal('MALWARE'),
          Type.Literal('SOCIAL_ENGINEERING'),
          Type.Literal('UNWANTED_SOFTWARE'),
          Type.Literal('SOCIAL_ENGINEERING_EXTENDED_COVERAGE'),
        ]),
        { description: 'The ThreatList this threat belongs to.' },
      ),
    ),
  },
  {
    ref: 'GoogleCloudWebriskV1SearchUrisResponseThreatUri',
    description: 'Contains threat information on a matching uri.',
  },
)

export type GoogleCloudWebriskV1SearchUrisResponseThreatUri = Static<
  typeof GoogleCloudWebriskV1SearchUrisResponseThreatUriSchema
>

export const GoogleCloudWebriskV1SearchUrisResponseSchema = Type.Object(
  { threat: Type.Optional(GoogleCloudWebriskV1SearchUrisResponseThreatUriSchema) },
  { ref: 'GoogleCloudWebriskV1SearchUrisResponse' },
)

export type GoogleCloudWebriskV1SearchUrisResponse = Static<
  typeof GoogleCloudWebriskV1SearchUrisResponseSchema
>

export const GoogleCloudWebriskV1SubmissionSchema = Type.Object(
  {
    uri: Type.Optional(
      Type.String({
        description:
          'Required. The URI that is being reported for malicious content to be analyzed.',
      }),
    ),
  },
  {
    ref: 'GoogleCloudWebriskV1Submission',
    description: 'Wraps a URI that might be displaying malicious content.',
  },
)

export type GoogleCloudWebriskV1Submission = Static<typeof GoogleCloudWebriskV1SubmissionSchema>

export const GoogleLongrunningCancelOperationRequestSchema = Type.Object(
  {},
  {
    ref: 'GoogleLongrunningCancelOperationRequest',
    description: 'The request message for Operations.CancelOperation.',
  },
)

export type GoogleLongrunningCancelOperationRequest = Static<
  typeof GoogleLongrunningCancelOperationRequestSchema
>

export const GoogleRpcStatusSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: Type.Optional(
      Type.Array(
        Type.Record(
          Type.String(),
          Type.Any({
            description: 'Properties of the object. Contains field @type with type URL.',
          }),
        ),
        {
          description:
            'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        },
      ),
    ),
    message: Type.Optional(
      Type.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    ref: 'GoogleRpcStatus',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type GoogleRpcStatus = Static<typeof GoogleRpcStatusSchema>

export const GoogleLongrunningOperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(GoogleRpcStatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        { description: 'Contains a `SubmitUriMetadata` object.' },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Matches the `/v1/{project-name}/operations/{operation-id}` pattern.',
      }),
    ),
    response: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        },
      ),
    ),
  },
  {
    ref: 'GoogleLongrunningOperation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type GoogleLongrunningOperation = Static<typeof GoogleLongrunningOperationSchema>

export const GoogleLongrunningListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(GoogleLongrunningOperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'GoogleLongrunningListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type GoogleLongrunningListOperationsResponse = Static<
  typeof GoogleLongrunningListOperationsResponseSchema
>

export const GoogleProtobufEmptySchema = Type.Object(
  {},
  {
    ref: 'GoogleProtobufEmpty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type GoogleProtobufEmpty = Static<typeof GoogleProtobufEmptySchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
