import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StatusSchema = type({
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

export type Status = typeof StatusSchema.infer

export const OperationSchema = type({
  'done?': type('boolean').describe(
    'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
  ),
  'error?': StatusSchema.describe(
    'The error result of the operation in case of failure or cancellation.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
  ),
  'name?': type('string').describe(
    'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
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

export type Operation = typeof OperationSchema.infer

export const V2AndroidApplicationSchema = type({
  'packageName?': type('string').describe('The package name of the application.'),
  'sha1Fingerprint?': type('string').describe(
    'The SHA1 fingerprint of the application. For example, both sha1 formats are acceptable : DA:39:A3:EE:5E:6B:4B:0D:32:55:BF:EF:95:60:18:90:AF:D8:07:09 or DA39A3EE5E6B4B0D3255BFEF95601890AFD80709. Output format is the latter.',
  ),
}).describe('Identifier of an Android application for key use.')

export type V2AndroidApplication = typeof V2AndroidApplicationSchema.infer

export const V2AndroidKeyRestrictionsSchema = type({
  'allowedApplications?': type(V2AndroidApplicationSchema)
    .array()
    .describe('A list of Android applications that are allowed to make API calls with this key.'),
}).describe('The Android apps that are allowed to use the key.')

export type V2AndroidKeyRestrictions = typeof V2AndroidKeyRestrictionsSchema.infer

export const V2ApiTargetSchema = type({
  'methods?': type('string[]').describe(
    'Optional. List of one or more methods that can be called. If empty, all methods for the service are allowed. A wildcard (*) can be used as the last symbol. Valid examples: `google.cloud.translate.v2.TranslateService.GetSupportedLanguage` `TranslateText` `Get*` `translate.googleapis.com.Get*`',
  ),
  'service?': type('string').describe(
    'The service for this restriction. It should be the canonical service name, for example: `translate.googleapis.com`. You can use [`gcloud services list`](/sdk/gcloud/reference/services/list) to get a list of services that are enabled in the project.',
  ),
}).describe(
  'A restriction for a specific service and optionally one or multiple specific methods. Both fields are case insensitive.',
)

export type V2ApiTarget = typeof V2ApiTargetSchema.infer

export const V2BrowserKeyRestrictionsSchema = type({
  'allowedReferrers?': type('string[]').describe(
    'A list of regular expressions for the referrer URLs that are allowed to make API calls with this key.',
  ),
}).describe('The HTTP referrers (websites) that are allowed to use the key.')

export type V2BrowserKeyRestrictions = typeof V2BrowserKeyRestrictionsSchema.infer

export const V2GetKeyStringResponseSchema = type({
  'keyString?': type('string').describe('An encrypted and signed value of the key.'),
}).describe('Response message for `GetKeyString` method.')

export type V2GetKeyStringResponse = typeof V2GetKeyStringResponseSchema.infer

export const V2IosKeyRestrictionsSchema = type({
  'allowedBundleIds?': type('string[]').describe(
    'A list of bundle IDs that are allowed when making API calls with this key.',
  ),
}).describe('The iOS apps that are allowed to use the key.')

export type V2IosKeyRestrictions = typeof V2IosKeyRestrictionsSchema.infer

export const V2ServerKeyRestrictionsSchema = type({
  'allowedIps?': type('string[]').describe(
    'A list of the caller IP addresses that are allowed to make API calls with this key.',
  ),
}).describe('The IP addresses of callers that are allowed to use the key.')

export type V2ServerKeyRestrictions = typeof V2ServerKeyRestrictionsSchema.infer

export const V2RestrictionsSchema = type({
  'androidKeyRestrictions?': V2AndroidKeyRestrictionsSchema.describe(
    'The Android apps that are allowed to use the key.',
  ),
  'apiTargets?': type(V2ApiTargetSchema)
    .array()
    .describe(
      'A restriction for a specific service and optionally one or more specific methods. Requests are allowed if they match any of these restrictions. If no restrictions are specified, all targets are allowed.',
    ),
  'browserKeyRestrictions?': V2BrowserKeyRestrictionsSchema.describe(
    'The HTTP referrers (websites) that are allowed to use the key.',
  ),
  'iosKeyRestrictions?': V2IosKeyRestrictionsSchema.describe(
    'The iOS apps that are allowed to use the key.',
  ),
  'serverKeyRestrictions?': V2ServerKeyRestrictionsSchema.describe(
    'The IP addresses of callers that are allowed to use the key.',
  ),
}).describe('Describes the restrictions on the key.')

export type V2Restrictions = typeof V2RestrictionsSchema.infer

export const V2KeySchema = type({
  'annotations?': type({ '[string]': 'string' }).describe(
    'Annotations is an unstructured key-value map stored with a policy that may be set by external tools to store and retrieve arbitrary metadata. They are not queryable and should be preserved when modifying objects.',
  ),
  'createTime?': type('string').describe(
    'Output only. A timestamp identifying the time this key was originally created.',
  ),
  'deleteTime?': type('string').describe(
    'Output only. A timestamp when this key was deleted. If the resource is not deleted, this must be empty.',
  ),
  'displayName?': type('string').describe(
    'Human-readable display name of this key that you can modify. The maximum length is 63 characters.',
  ),
  'etag?': type('string').describe(
    'Output only. A checksum computed by the server based on the current value of the Key resource. This may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding. See https://google.aip.dev/154.',
  ),
  'keyString?': type('string').describe(
    'Output only. An encrypted and signed value held by this key. This field can be accessed only through the `GetKeyString` method.',
  ),
  'name?': type('string').describe(
    'Output only. The resource name of the key. The `name` has the form: `projects//locations/global/keys/`. For example: `projects/123456867718/locations/global/keys/b7ff1f9f-8275-410a-94dd-3855ee9b5dd2` NOTE: Key is a global resource; hence the only supported value for location is `global`.',
  ),
  'restrictions?': V2RestrictionsSchema.describe('Key restrictions.'),
  'uid?': type('string').describe('Output only. Unique id in UUID4 format.'),
  'updateTime?': type('string').describe(
    'Output only. A timestamp identifying the time this key was last updated.',
  ),
}).describe('The representation of a key managed by the API Keys API.')

export type V2Key = typeof V2KeySchema.infer

export const V2ListKeysResponseSchema = type({
  'keys?': type(V2KeySchema).array().describe('A list of API keys.'),
  'nextPageToken?': type('string').describe('The pagination token for the next page of results.'),
}).describe('Response message for `ListKeys` method.')

export type V2ListKeysResponse = typeof V2ListKeysResponseSchema.infer

export const V2LookupKeyResponseSchema = type({
  'name?': type('string').describe(
    'The resource name of the API key. If the API key has been purged, resource name is empty.',
  ),
  'parent?': type('string').describe(
    'The project that owns the key with the value specified in the request.',
  ),
}).describe('Response message for `LookupKey` method.')

export type V2LookupKeyResponse = typeof V2LookupKeyResponseSchema.infer

export const V2UndeleteKeyRequestSchema = type({}).describe(
  'Request message for `UndeleteKey` method.',
)

export type V2UndeleteKeyRequest = typeof V2UndeleteKeyRequestSchema.infer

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
      'keyString?': 'string',
    })['~standard'],
  },
  response: { '~standard': V2LookupKeyResponseSchema['~standard'] },
})

export const getV2NameHandler = defineHandler({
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
  response: { '~standard': V2KeySchema['~standard'] },
})

export const deleteV2NameHandler = defineHandler({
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
      'etag?': 'string',
    })['~standard'],
  },
  response: { '~standard': OperationSchema['~standard'] },
})

export const patchV2NameHandler = defineHandler({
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
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': V2KeySchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV2NameKeyStringHandler = defineHandler({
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
  response: { '~standard': V2GetKeyStringResponseSchema['~standard'] },
})

export const postV2NameUndeleteHandler = defineHandler({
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
  json: { '~standard': V2UndeleteKeyRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const getV2ParentKeysHandler = defineHandler({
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
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'showDeleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': V2ListKeysResponseSchema['~standard'] },
})

export const postV2ParentKeysHandler = defineHandler({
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
      'keyId?': 'string',
    })['~standard'],
  },
  json: { '~standard': V2KeySchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})
