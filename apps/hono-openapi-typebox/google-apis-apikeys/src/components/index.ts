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

export const StatusSchema = Type.Object(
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
    ref: 'Status',
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export type Status = Static<typeof StatusSchema>

export const OperationSchema = Type.Object(
  {
    done: Type.Optional(
      Type.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: Type.Optional(StatusSchema),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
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
    ref: 'Operation',
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export type Operation = Static<typeof OperationSchema>

export const V2AndroidApplicationSchema = Type.Object(
  {
    packageName: Type.Optional(
      Type.String({ description: 'The package name of the application.' }),
    ),
    sha1Fingerprint: Type.Optional(
      Type.String({
        description:
          'The SHA1 fingerprint of the application. For example, both sha1 formats are acceptable : DA:39:A3:EE:5E:6B:4B:0D:32:55:BF:EF:95:60:18:90:AF:D8:07:09 or DA39A3EE5E6B4B0D3255BFEF95601890AFD80709. Output format is the latter.',
      }),
    ),
  },
  { ref: 'V2AndroidApplication', description: 'Identifier of an Android application for key use.' },
)

export type V2AndroidApplication = Static<typeof V2AndroidApplicationSchema>

export const V2AndroidKeyRestrictionsSchema = Type.Object(
  {
    allowedApplications: Type.Optional(
      Type.Array(V2AndroidApplicationSchema, {
        description:
          'A list of Android applications that are allowed to make API calls with this key.',
      }),
    ),
  },
  {
    ref: 'V2AndroidKeyRestrictions',
    description: 'The Android apps that are allowed to use the key.',
  },
)

export type V2AndroidKeyRestrictions = Static<typeof V2AndroidKeyRestrictionsSchema>

export const V2ApiTargetSchema = Type.Object(
  {
    methods: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. List of one or more methods that can be called. If empty, all methods for the service are allowed. A wildcard (*) can be used as the last symbol. Valid examples: `google.cloud.translate.v2.TranslateService.GetSupportedLanguage` `TranslateText` `Get*` `translate.googleapis.com.Get*`',
      }),
    ),
    service: Type.Optional(
      Type.String({
        description:
          'The service for this restriction. It should be the canonical service name, for example: `translate.googleapis.com`. You can use [`gcloud services list`](/sdk/gcloud/reference/services/list) to get a list of services that are enabled in the project.',
      }),
    ),
  },
  {
    ref: 'V2ApiTarget',
    description:
      'A restriction for a specific service and optionally one or multiple specific methods. Both fields are case insensitive.',
  },
)

export type V2ApiTarget = Static<typeof V2ApiTargetSchema>

export const V2BrowserKeyRestrictionsSchema = Type.Object(
  {
    allowedReferrers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of regular expressions for the referrer URLs that are allowed to make API calls with this key.',
      }),
    ),
  },
  {
    ref: 'V2BrowserKeyRestrictions',
    description: 'The HTTP referrers (websites) that are allowed to use the key.',
  },
)

export type V2BrowserKeyRestrictions = Static<typeof V2BrowserKeyRestrictionsSchema>

export const V2GetKeyStringResponseSchema = Type.Object(
  {
    keyString: Type.Optional(
      Type.String({ description: 'An encrypted and signed value of the key.' }),
    ),
  },
  { ref: 'V2GetKeyStringResponse', description: 'Response message for `GetKeyString` method.' },
)

export type V2GetKeyStringResponse = Static<typeof V2GetKeyStringResponseSchema>

export const V2IosKeyRestrictionsSchema = Type.Object(
  {
    allowedBundleIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of bundle IDs that are allowed when making API calls with this key.',
      }),
    ),
  },
  { ref: 'V2IosKeyRestrictions', description: 'The iOS apps that are allowed to use the key.' },
)

export type V2IosKeyRestrictions = Static<typeof V2IosKeyRestrictionsSchema>

export const V2ServerKeyRestrictionsSchema = Type.Object(
  {
    allowedIps: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'A list of the caller IP addresses that are allowed to make API calls with this key.',
      }),
    ),
  },
  {
    ref: 'V2ServerKeyRestrictions',
    description: 'The IP addresses of callers that are allowed to use the key.',
  },
)

export type V2ServerKeyRestrictions = Static<typeof V2ServerKeyRestrictionsSchema>

export const V2RestrictionsSchema = Type.Object(
  {
    androidKeyRestrictions: Type.Optional(V2AndroidKeyRestrictionsSchema),
    apiTargets: Type.Optional(
      Type.Array(V2ApiTargetSchema, {
        description:
          'A restriction for a specific service and optionally one or more specific methods. Requests are allowed if they match any of these restrictions. If no restrictions are specified, all targets are allowed.',
      }),
    ),
    browserKeyRestrictions: Type.Optional(V2BrowserKeyRestrictionsSchema),
    iosKeyRestrictions: Type.Optional(V2IosKeyRestrictionsSchema),
    serverKeyRestrictions: Type.Optional(V2ServerKeyRestrictionsSchema),
  },
  { ref: 'V2Restrictions', description: 'Describes the restrictions on the key.' },
)

export type V2Restrictions = Static<typeof V2RestrictionsSchema>

export const V2KeySchema = Type.Object(
  {
    annotations: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Annotations is an unstructured key-value map stored with a policy that may be set by external tools to store and retrieve arbitrary metadata. They are not queryable and should be preserved when modifying objects.',
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description:
          'Output only. A timestamp identifying the time this key was originally created.',
        readOnly: true,
      }),
    ),
    deleteTime: Type.Optional(
      Type.String({
        description:
          'Output only. A timestamp when this key was deleted. If the resource is not deleted, this must be empty.',
        readOnly: true,
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Human-readable display name of this key that you can modify. The maximum length is 63 characters.',
      }),
    ),
    etag: Type.Optional(
      Type.String({
        description:
          'Output only. A checksum computed by the server based on the current value of the Key resource. This may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding. See https://google.aip.dev/154.',
        readOnly: true,
      }),
    ),
    keyString: Type.Optional(
      Type.String({
        description:
          'Output only. An encrypted and signed value held by this key. This field can be accessed only through the `GetKeyString` method.',
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Output only. The resource name of the key. The `name` has the form: `projects//locations/global/keys/`. For example: `projects/123456867718/locations/global/keys/b7ff1f9f-8275-410a-94dd-3855ee9b5dd2` NOTE: Key is a global resource; hence the only supported value for location is `global`.',
        readOnly: true,
      }),
    ),
    restrictions: Type.Optional(V2RestrictionsSchema),
    uid: Type.Optional(
      Type.String({ description: 'Output only. Unique id in UUID4 format.', readOnly: true }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. A timestamp identifying the time this key was last updated.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'V2Key', description: 'The representation of a key managed by the API Keys API.' },
)

export type V2Key = Static<typeof V2KeySchema>

export const V2ListKeysResponseSchema = Type.Object(
  {
    keys: Type.Optional(Type.Array(V2KeySchema, { description: 'A list of API keys.' })),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The pagination token for the next page of results.' }),
    ),
  },
  { ref: 'V2ListKeysResponse', description: 'Response message for `ListKeys` method.' },
)

export type V2ListKeysResponse = Static<typeof V2ListKeysResponseSchema>

export const V2LookupKeyResponseSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'The resource name of the API key. If the API key has been purged, resource name is empty.',
      }),
    ),
    parent: Type.Optional(
      Type.String({
        description: 'The project that owns the key with the value specified in the request.',
      }),
    ),
  },
  { ref: 'V2LookupKeyResponse', description: 'Response message for `LookupKey` method.' },
)

export type V2LookupKeyResponse = Static<typeof V2LookupKeyResponseSchema>

export const V2UndeleteKeyRequestSchema = Type.Object(
  {},
  { ref: 'V2UndeleteKeyRequest', description: 'Request message for `UndeleteKey` method.' },
)

export type V2UndeleteKeyRequest = Static<typeof V2UndeleteKeyRequestSchema>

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
        'https://www.googleapis.com/auth/cloud-platform.read-only':
          'View your data across Google Cloud services and see the email address of your Google Account',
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
        'https://www.googleapis.com/auth/cloud-platform.read-only':
          'View your data across Google Cloud services and see the email address of your Google Account',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
