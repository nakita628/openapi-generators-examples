import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const StatusSchema = z
  .object({
    code: z
      .int32()
      .meta({ description: 'The status code, which should be an enum value of google.rpc.Code.' })
      .exactOptional(),
    details: z
      .array(
        z.record(
          z.string(),
          z
            .any()
            .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
        ),
      )
      .meta({
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })
  .meta({ ref: 'Status' })

export type Status = z.infer<typeof StatusSchema>

export const OperationSchema = z
  .object({
    done: z
      .boolean()
      .meta({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      })
      .exactOptional(),
    error: StatusSchema.meta({
      description: 'The error result of the operation in case of failure or cancellation.',
    }).exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      })
      .exactOptional(),
    response: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })
  .meta({ ref: 'Operation' })

export type Operation = z.infer<typeof OperationSchema>

export const V2AndroidApplicationSchema = z
  .object({
    packageName: z
      .string()
      .meta({ description: 'The package name of the application.' })
      .exactOptional(),
    sha1Fingerprint: z
      .string()
      .meta({
        description:
          'The SHA1 fingerprint of the application. For example, both sha1 formats are acceptable : DA:39:A3:EE:5E:6B:4B:0D:32:55:BF:EF:95:60:18:90:AF:D8:07:09 or DA39A3EE5E6B4B0D3255BFEF95601890AFD80709. Output format is the latter.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Identifier of an Android application for key use.' })
  .meta({ ref: 'V2AndroidApplication' })

export type V2AndroidApplication = z.infer<typeof V2AndroidApplicationSchema>

export const V2AndroidKeyRestrictionsSchema = z
  .object({
    allowedApplications: z
      .array(V2AndroidApplicationSchema)
      .meta({
        description:
          'A list of Android applications that are allowed to make API calls with this key.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The Android apps that are allowed to use the key.' })
  .meta({ ref: 'V2AndroidKeyRestrictions' })

export type V2AndroidKeyRestrictions = z.infer<typeof V2AndroidKeyRestrictionsSchema>

export const V2ApiTargetSchema = z
  .object({
    methods: z
      .array(z.string())
      .meta({
        description:
          'Optional. List of one or more methods that can be called. If empty, all methods for the service are allowed. A wildcard (*) can be used as the last symbol. Valid examples: `google.cloud.translate.v2.TranslateService.GetSupportedLanguage` `TranslateText` `Get*` `translate.googleapis.com.Get*`',
      })
      .exactOptional(),
    service: z
      .string()
      .meta({
        description:
          'The service for this restriction. It should be the canonical service name, for example: `translate.googleapis.com`. You can use [`gcloud services list`](/sdk/gcloud/reference/services/list) to get a list of services that are enabled in the project.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A restriction for a specific service and optionally one or multiple specific methods. Both fields are case insensitive.',
  })
  .meta({ ref: 'V2ApiTarget' })

export type V2ApiTarget = z.infer<typeof V2ApiTargetSchema>

export const V2BrowserKeyRestrictionsSchema = z
  .object({
    allowedReferrers: z
      .array(z.string())
      .meta({
        description:
          'A list of regular expressions for the referrer URLs that are allowed to make API calls with this key.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The HTTP referrers (websites) that are allowed to use the key.' })
  .meta({ ref: 'V2BrowserKeyRestrictions' })

export type V2BrowserKeyRestrictions = z.infer<typeof V2BrowserKeyRestrictionsSchema>

export const V2GetKeyStringResponseSchema = z
  .object({
    keyString: z
      .string()
      .meta({ description: 'An encrypted and signed value of the key.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for `GetKeyString` method.' })
  .meta({ ref: 'V2GetKeyStringResponse' })

export type V2GetKeyStringResponse = z.infer<typeof V2GetKeyStringResponseSchema>

export const V2IosKeyRestrictionsSchema = z
  .object({
    allowedBundleIds: z
      .array(z.string())
      .meta({
        description: 'A list of bundle IDs that are allowed when making API calls with this key.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The iOS apps that are allowed to use the key.' })
  .meta({ ref: 'V2IosKeyRestrictions' })

export type V2IosKeyRestrictions = z.infer<typeof V2IosKeyRestrictionsSchema>

export const V2ServerKeyRestrictionsSchema = z
  .object({
    allowedIps: z
      .array(z.string())
      .meta({
        description:
          'A list of the caller IP addresses that are allowed to make API calls with this key.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The IP addresses of callers that are allowed to use the key.' })
  .meta({ ref: 'V2ServerKeyRestrictions' })

export type V2ServerKeyRestrictions = z.infer<typeof V2ServerKeyRestrictionsSchema>

export const V2RestrictionsSchema = z
  .object({
    androidKeyRestrictions: V2AndroidKeyRestrictionsSchema.meta({
      description: 'The Android apps that are allowed to use the key.',
    }).exactOptional(),
    apiTargets: z
      .array(V2ApiTargetSchema)
      .meta({
        description:
          'A restriction for a specific service and optionally one or more specific methods. Requests are allowed if they match any of these restrictions. If no restrictions are specified, all targets are allowed.',
      })
      .exactOptional(),
    browserKeyRestrictions: V2BrowserKeyRestrictionsSchema.meta({
      description: 'The HTTP referrers (websites) that are allowed to use the key.',
    }).exactOptional(),
    iosKeyRestrictions: V2IosKeyRestrictionsSchema.meta({
      description: 'The iOS apps that are allowed to use the key.',
    }).exactOptional(),
    serverKeyRestrictions: V2ServerKeyRestrictionsSchema.meta({
      description: 'The IP addresses of callers that are allowed to use the key.',
    }).exactOptional(),
  })
  .meta({ description: 'Describes the restrictions on the key.' })
  .meta({ ref: 'V2Restrictions' })

export type V2Restrictions = z.infer<typeof V2RestrictionsSchema>

export const V2KeySchema = z
  .object({
    annotations: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Annotations is an unstructured key-value map stored with a policy that may be set by external tools to store and retrieve arbitrary metadata. They are not queryable and should be preserved when modifying objects.',
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({
        description:
          'Output only. A timestamp identifying the time this key was originally created.',
        readOnly: true,
      })
      .exactOptional(),
    deleteTime: z
      .string()
      .meta({
        description:
          'Output only. A timestamp when this key was deleted. If the resource is not deleted, this must be empty.',
        readOnly: true,
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'Human-readable display name of this key that you can modify. The maximum length is 63 characters.',
      })
      .exactOptional(),
    etag: z
      .string()
      .meta({
        description:
          'Output only. A checksum computed by the server based on the current value of the Key resource. This may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding. See https://google.aip.dev/154.',
        readOnly: true,
      })
      .exactOptional(),
    keyString: z
      .string()
      .meta({
        description:
          'Output only. An encrypted and signed value held by this key. This field can be accessed only through the `GetKeyString` method.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the key. The `name` has the form: `projects//locations/global/keys/`. For example: `projects/123456867718/locations/global/keys/b7ff1f9f-8275-410a-94dd-3855ee9b5dd2` NOTE: Key is a global resource; hence the only supported value for location is `global`.',
        readOnly: true,
      })
      .exactOptional(),
    restrictions: V2RestrictionsSchema.meta({ description: 'Key restrictions.' }).exactOptional(),
    uid: z
      .string()
      .meta({ description: 'Output only. Unique id in UUID4 format.', readOnly: true })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({
        description: 'Output only. A timestamp identifying the time this key was last updated.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'The representation of a key managed by the API Keys API.' })
  .meta({ ref: 'V2Key' })

export type V2Key = z.infer<typeof V2KeySchema>

export const V2ListKeysResponseSchema = z
  .object({
    keys: z.array(V2KeySchema).meta({ description: 'A list of API keys.' }).exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The pagination token for the next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for `ListKeys` method.' })
  .meta({ ref: 'V2ListKeysResponse' })

export type V2ListKeysResponse = z.infer<typeof V2ListKeysResponseSchema>

export const V2LookupKeyResponseSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'The resource name of the API key. If the API key has been purged, resource name is empty.',
      })
      .exactOptional(),
    parent: z
      .string()
      .meta({
        description: 'The project that owns the key with the value specified in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for `LookupKey` method.' })
  .meta({ ref: 'V2LookupKeyResponse' })

export type V2LookupKeyResponse = z.infer<typeof V2LookupKeyResponseSchema>

export const V2UndeleteKeyRequestSchema = z
  .object({})
  .meta({ description: 'Request message for `UndeleteKey` method.' })
  .meta({ ref: 'V2UndeleteKeyRequest' })

export type V2UndeleteKeyRequest = z.infer<typeof V2UndeleteKeyRequestSchema>

export const XgafvParamsSchema = resolver(z.enum(['1', '2']))
export const AccessTokenParamsSchema = resolver(z.string())
export const AltParamsSchema = resolver(z.enum(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(z.string())
export const FieldsParamsSchema = resolver(z.string())
export const KeyParamsSchema = resolver(z.string())
export const OauthTokenParamsSchema = resolver(z.string())
export const PrettyPrintParamsSchema = resolver(z.stringbool())
export const QuotaUserParamsSchema = resolver(z.string())
export const UploadTypeParamsSchema = resolver(z.string())
export const UploadProtocolParamsSchema = resolver(z.string())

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
