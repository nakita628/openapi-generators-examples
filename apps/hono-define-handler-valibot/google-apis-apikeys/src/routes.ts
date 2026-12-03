import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const StatusSchema = v.pipe(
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
)

export type Status = v.InferOutput<typeof StatusSchema>

export const OperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
        ),
      ),
      error: v.pipe(
        StatusSchema,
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
        v.description(
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
        ),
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
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const V2AndroidApplicationSchema = v.pipe(
  v.partial(
    v.object({
      packageName: v.pipe(v.string(), v.description('The package name of the application.')),
      sha1Fingerprint: v.pipe(
        v.string(),
        v.description(
          'The SHA1 fingerprint of the application. For example, both sha1 formats are acceptable : DA:39:A3:EE:5E:6B:4B:0D:32:55:BF:EF:95:60:18:90:AF:D8:07:09 or DA39A3EE5E6B4B0D3255BFEF95601890AFD80709. Output format is the latter.',
        ),
      ),
    }),
  ),
  v.description('Identifier of an Android application for key use.'),
)

export type V2AndroidApplication = v.InferOutput<typeof V2AndroidApplicationSchema>

export const V2AndroidKeyRestrictionsSchema = v.pipe(
  v.partial(
    v.object({
      allowedApplications: v.pipe(
        v.array(V2AndroidApplicationSchema),
        v.description(
          'A list of Android applications that are allowed to make API calls with this key.',
        ),
      ),
    }),
  ),
  v.description('The Android apps that are allowed to use the key.'),
)

export type V2AndroidKeyRestrictions = v.InferOutput<typeof V2AndroidKeyRestrictionsSchema>

export const V2ApiTargetSchema = v.pipe(
  v.partial(
    v.object({
      methods: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. List of one or more methods that can be called. If empty, all methods for the service are allowed. A wildcard (*) can be used as the last symbol. Valid examples: `google.cloud.translate.v2.TranslateService.GetSupportedLanguage` `TranslateText` `Get*` `translate.googleapis.com.Get*`',
        ),
      ),
      service: v.pipe(
        v.string(),
        v.description(
          'The service for this restriction. It should be the canonical service name, for example: `translate.googleapis.com`. You can use [`gcloud services list`](/sdk/gcloud/reference/services/list) to get a list of services that are enabled in the project.',
        ),
      ),
    }),
  ),
  v.description(
    'A restriction for a specific service and optionally one or multiple specific methods. Both fields are case insensitive.',
  ),
)

export type V2ApiTarget = v.InferOutput<typeof V2ApiTargetSchema>

export const V2BrowserKeyRestrictionsSchema = v.pipe(
  v.partial(
    v.object({
      allowedReferrers: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of regular expressions for the referrer URLs that are allowed to make API calls with this key.',
        ),
      ),
    }),
  ),
  v.description('The HTTP referrers (websites) that are allowed to use the key.'),
)

export type V2BrowserKeyRestrictions = v.InferOutput<typeof V2BrowserKeyRestrictionsSchema>

export const V2GetKeyStringResponseSchema = v.pipe(
  v.partial(
    v.object({
      keyString: v.pipe(v.string(), v.description('An encrypted and signed value of the key.')),
    }),
  ),
  v.description('Response message for `GetKeyString` method.'),
)

export type V2GetKeyStringResponse = v.InferOutput<typeof V2GetKeyStringResponseSchema>

export const V2IosKeyRestrictionsSchema = v.pipe(
  v.partial(
    v.object({
      allowedBundleIds: v.pipe(
        v.array(v.string()),
        v.description('A list of bundle IDs that are allowed when making API calls with this key.'),
      ),
    }),
  ),
  v.description('The iOS apps that are allowed to use the key.'),
)

export type V2IosKeyRestrictions = v.InferOutput<typeof V2IosKeyRestrictionsSchema>

export const V2ServerKeyRestrictionsSchema = v.pipe(
  v.partial(
    v.object({
      allowedIps: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of the caller IP addresses that are allowed to make API calls with this key.',
        ),
      ),
    }),
  ),
  v.description('The IP addresses of callers that are allowed to use the key.'),
)

export type V2ServerKeyRestrictions = v.InferOutput<typeof V2ServerKeyRestrictionsSchema>

export const V2RestrictionsSchema = v.pipe(
  v.partial(
    v.object({
      androidKeyRestrictions: v.pipe(
        V2AndroidKeyRestrictionsSchema,
        v.description('The Android apps that are allowed to use the key.'),
      ),
      apiTargets: v.pipe(
        v.array(V2ApiTargetSchema),
        v.description(
          'A restriction for a specific service and optionally one or more specific methods. Requests are allowed if they match any of these restrictions. If no restrictions are specified, all targets are allowed.',
        ),
      ),
      browserKeyRestrictions: v.pipe(
        V2BrowserKeyRestrictionsSchema,
        v.description('The HTTP referrers (websites) that are allowed to use the key.'),
      ),
      iosKeyRestrictions: v.pipe(
        V2IosKeyRestrictionsSchema,
        v.description('The iOS apps that are allowed to use the key.'),
      ),
      serverKeyRestrictions: v.pipe(
        V2ServerKeyRestrictionsSchema,
        v.description('The IP addresses of callers that are allowed to use the key.'),
      ),
    }),
  ),
  v.description('Describes the restrictions on the key.'),
)

export type V2Restrictions = v.InferOutput<typeof V2RestrictionsSchema>

export const V2KeySchema = v.pipe(
  v.partial(
    v.object({
      annotations: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Annotations is an unstructured key-value map stored with a policy that may be set by external tools to store and retrieve arbitrary metadata. They are not queryable and should be preserved when modifying objects.',
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description(
          'Output only. A timestamp identifying the time this key was originally created.',
        ),
        v.metadata({ readOnly: true }),
      ),
      deleteTime: v.pipe(
        v.string(),
        v.description(
          'Output only. A timestamp when this key was deleted. If the resource is not deleted, this must be empty.',
        ),
        v.metadata({ readOnly: true }),
      ),
      displayName: v.pipe(
        v.string(),
        v.description(
          'Human-readable display name of this key that you can modify. The maximum length is 63 characters.',
        ),
      ),
      etag: v.pipe(
        v.string(),
        v.description(
          'Output only. A checksum computed by the server based on the current value of the Key resource. This may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding. See https://google.aip.dev/154.',
        ),
        v.metadata({ readOnly: true }),
      ),
      keyString: v.pipe(
        v.string(),
        v.description(
          'Output only. An encrypted and signed value held by this key. This field can be accessed only through the `GetKeyString` method.',
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Output only. The resource name of the key. The `name` has the form: `projects//locations/global/keys/`. For example: `projects/123456867718/locations/global/keys/b7ff1f9f-8275-410a-94dd-3855ee9b5dd2` NOTE: Key is a global resource; hence the only supported value for location is `global`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      restrictions: v.pipe(V2RestrictionsSchema, v.description('Key restrictions.')),
      uid: v.pipe(
        v.string(),
        v.description('Output only. Unique id in UUID4 format.'),
        v.metadata({ readOnly: true }),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. A timestamp identifying the time this key was last updated.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The representation of a key managed by the API Keys API.'),
)

export type V2Key = v.InferOutput<typeof V2KeySchema>

export const V2ListKeysResponseSchema = v.pipe(
  v.partial(
    v.object({
      keys: v.pipe(v.array(V2KeySchema), v.description('A list of API keys.')),
      nextPageToken: v.pipe(
        v.string(),
        v.description('The pagination token for the next page of results.'),
      ),
    }),
  ),
  v.description('Response message for `ListKeys` method.'),
)

export type V2ListKeysResponse = v.InferOutput<typeof V2ListKeysResponseSchema>

export const V2LookupKeyResponseSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'The resource name of the API key. If the API key has been purged, resource name is empty.',
        ),
      ),
      parent: v.pipe(
        v.string(),
        v.description('The project that owns the key with the value specified in the request.'),
      ),
    }),
  ),
  v.description('Response message for `LookupKey` method.'),
)

export type V2LookupKeyResponse = v.InferOutput<typeof V2LookupKeyResponseSchema>

export const V2UndeleteKeyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request message for `UndeleteKey` method.'),
)

export type V2UndeleteKeyRequest = v.InferOutput<typeof V2UndeleteKeyRequestSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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

export const getV2KeysLookupKeyHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      keyString: v.string(),
    }),
  ),
  response: V2LookupKeyResponseSchema,
})

export const getV2NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: V2KeySchema,
})

export const deleteV2NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      etag: v.string(),
    }),
  ),
  response: OperationSchema,
})

export const patchV2NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: V2KeySchema,
  response: OperationSchema,
})

export const getV2NameKeyStringHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: V2GetKeyStringResponseSchema,
})

export const postV2NameUndeleteHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: V2UndeleteKeyRequestSchema,
  response: OperationSchema,
})

export const getV2ParentKeysHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
      showDeleted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: V2ListKeysResponseSchema,
})

export const postV2ParentKeysHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      keyId: v.string(),
    }),
  ),
  json: V2KeySchema,
  response: OperationSchema,
})
