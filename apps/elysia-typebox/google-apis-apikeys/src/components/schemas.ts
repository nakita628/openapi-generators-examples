import { t } from 'elysia'

export const StatusSchema = t.Object(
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

export const OperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(StatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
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

export const V2AndroidApplicationSchema = t.Object(
  {
    packageName: t.Optional(t.String({ description: 'The package name of the application.' })),
    sha1Fingerprint: t.Optional(
      t.String({
        description:
          'The SHA1 fingerprint of the application. For example, both sha1 formats are acceptable : DA:39:A3:EE:5E:6B:4B:0D:32:55:BF:EF:95:60:18:90:AF:D8:07:09 or DA39A3EE5E6B4B0D3255BFEF95601890AFD80709. Output format is the latter.',
      }),
    ),
  },
  { description: 'Identifier of an Android application for key use.' },
)

export const V2AndroidKeyRestrictionsSchema = t.Object(
  {
    allowedApplications: t.Optional(
      t.Array(V2AndroidApplicationSchema, {
        description:
          'A list of Android applications that are allowed to make API calls with this key.',
      }),
    ),
  },
  { description: 'The Android apps that are allowed to use the key.' },
)

export const V2ApiTargetSchema = t.Object(
  {
    methods: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. List of one or more methods that can be called. If empty, all methods for the service are allowed. A wildcard (*) can be used as the last symbol. Valid examples: `google.cloud.translate.v2.TranslateService.GetSupportedLanguage` `TranslateText` `Get*` `translate.googleapis.com.Get*`',
      }),
    ),
    service: t.Optional(
      t.String({
        description:
          'The service for this restriction. It should be the canonical service name, for example: `translate.googleapis.com`. You can use [`gcloud services list`](/sdk/gcloud/reference/services/list) to get a list of services that are enabled in the project.',
      }),
    ),
  },
  {
    description:
      'A restriction for a specific service and optionally one or multiple specific methods. Both fields are case insensitive.',
  },
)

export const V2BrowserKeyRestrictionsSchema = t.Object(
  {
    allowedReferrers: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of regular expressions for the referrer URLs that are allowed to make API calls with this key.',
      }),
    ),
  },
  { description: 'The HTTP referrers (websites) that are allowed to use the key.' },
)

export const V2GetKeyStringResponseSchema = t.Object(
  { keyString: t.Optional(t.String({ description: 'An encrypted and signed value of the key.' })) },
  { description: 'Response message for `GetKeyString` method.' },
)

export const V2IosKeyRestrictionsSchema = t.Object(
  {
    allowedBundleIds: t.Optional(
      t.Array(t.String(), {
        description: 'A list of bundle IDs that are allowed when making API calls with this key.',
      }),
    ),
  },
  { description: 'The iOS apps that are allowed to use the key.' },
)

export const V2ServerKeyRestrictionsSchema = t.Object(
  {
    allowedIps: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of the caller IP addresses that are allowed to make API calls with this key.',
      }),
    ),
  },
  { description: 'The IP addresses of callers that are allowed to use the key.' },
)

export const V2RestrictionsSchema = t.Object(
  {
    androidKeyRestrictions: t.Optional(V2AndroidKeyRestrictionsSchema),
    apiTargets: t.Optional(
      t.Array(V2ApiTargetSchema, {
        description:
          'A restriction for a specific service and optionally one or more specific methods. Requests are allowed if they match any of these restrictions. If no restrictions are specified, all targets are allowed.',
      }),
    ),
    browserKeyRestrictions: t.Optional(V2BrowserKeyRestrictionsSchema),
    iosKeyRestrictions: t.Optional(V2IosKeyRestrictionsSchema),
    serverKeyRestrictions: t.Optional(V2ServerKeyRestrictionsSchema),
  },
  { description: 'Describes the restrictions on the key.' },
)

export const V2KeySchema = t.Object(
  {
    annotations: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Annotations is an unstructured key-value map stored with a policy that may be set by external tools to store and retrieve arbitrary metadata. They are not queryable and should be preserved when modifying objects.',
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A timestamp identifying the time this key was originally created.',
        readOnly: true,
      }),
    ),
    deleteTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A timestamp when this key was deleted. If the resource is not deleted, this must be empty.',
        readOnly: true,
      }),
    ),
    displayName: t.Optional(
      t.String({
        description:
          'Human-readable display name of this key that you can modify. The maximum length is 63 characters.',
      }),
    ),
    etag: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A checksum computed by the server based on the current value of the Key resource. This may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding. See https://google.aip.dev/154.',
        readOnly: true,
      }),
    ),
    keyString: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. An encrypted and signed value held by this key. This field can be accessed only through the `GetKeyString` method.',
        readOnly: true,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name of the key. The `name` has the form: `projects//locations/global/keys/`. For example: `projects/123456867718/locations/global/keys/b7ff1f9f-8275-410a-94dd-3855ee9b5dd2` NOTE: Key is a global resource; hence the only supported value for location is `global`.',
        readOnly: true,
      }),
    ),
    restrictions: t.Optional(V2RestrictionsSchema),
    uid: t.ReadonlyOptional(
      t.String({ description: 'Output only. Unique id in UUID4 format.', readOnly: true }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. A timestamp identifying the time this key was last updated.',
        readOnly: true,
      }),
    ),
  },
  { description: 'The representation of a key managed by the API Keys API.' },
)

export const V2ListKeysResponseSchema = t.Object(
  {
    keys: t.Optional(t.Array(V2KeySchema, { description: 'A list of API keys.' })),
    nextPageToken: t.Optional(
      t.String({ description: 'The pagination token for the next page of results.' }),
    ),
  },
  { description: 'Response message for `ListKeys` method.' },
)

export const V2LookupKeyResponseSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'The resource name of the API key. If the API key has been purged, resource name is empty.',
      }),
    ),
    parent: t.Optional(
      t.String({
        description: 'The project that owns the key with the value specified in the request.',
      }),
    ),
  },
  { description: 'Response message for `LookupKey` method.' },
)

export const V2UndeleteKeyRequestSchema = t.Object(
  {},
  { description: 'Request message for `UndeleteKey` method.' },
)
