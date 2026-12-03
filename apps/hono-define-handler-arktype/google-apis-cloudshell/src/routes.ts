import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AddPublicKeyMetadataSchema = type({}).describe(
  'Message included in the metadata field of operations returned from AddPublicKey.',
)

export type AddPublicKeyMetadata = typeof AddPublicKeyMetadataSchema.infer

export const AddPublicKeyRequestSchema = type({
  'key?': type('string').describe(
    'Key that should be added to the environment. Supported formats are `ssh-dss` (see RFC4253), `ssh-rsa` (see RFC4253), `ecdsa-sha2-nistp256` (see RFC5656), `ecdsa-sha2-nistp384` (see RFC5656) and `ecdsa-sha2-nistp521` (see RFC5656). It should be structured as <format> <content>, where <content> part is encoded with Base64.',
  ),
}).describe('Request message for AddPublicKey.')

export type AddPublicKeyRequest = typeof AddPublicKeyRequestSchema.infer

export const AddPublicKeyResponseSchema = type({
  'key?': type('string').describe('Key that was added to the environment.'),
}).describe('Response message for AddPublicKey.')

export type AddPublicKeyResponse = typeof AddPublicKeyResponseSchema.infer

export const AuthorizeEnvironmentMetadataSchema = type({}).describe(
  'Message included in the metadata field of operations returned from AuthorizeEnvironment.',
)

export type AuthorizeEnvironmentMetadata = typeof AuthorizeEnvironmentMetadataSchema.infer

export const AuthorizeEnvironmentRequestSchema = type({
  'accessToken?': type('string').describe(
    'The OAuth access token that should be sent to the environment.',
  ),
  'expireTime?': type('string').describe(
    'The time when the credentials expire. If not set, defaults to one hour from when the server received the request.',
  ),
  'idToken?': type('string').describe('The OAuth ID token that should be sent to the environment.'),
}).describe('Request message for AuthorizeEnvironment.')

export type AuthorizeEnvironmentRequest = typeof AuthorizeEnvironmentRequestSchema.infer

export const AuthorizeEnvironmentResponseSchema = type({}).describe(
  'Response message for AuthorizeEnvironment.',
)

export type AuthorizeEnvironmentResponse = typeof AuthorizeEnvironmentResponseSchema.infer

export const CancelOperationRequestSchema = type({}).describe(
  'The request message for Operations.CancelOperation.',
)

export type CancelOperationRequest = typeof CancelOperationRequestSchema.infer

export const CreateEnvironmentMetadataSchema = type({}).describe(
  'Message included in the metadata field of operations returned from CreateEnvironment.',
)

export type CreateEnvironmentMetadata = typeof CreateEnvironmentMetadataSchema.infer

export const DeleteEnvironmentMetadataSchema = type({}).describe(
  'Message included in the metadata field of operations returned from DeleteEnvironment.',
)

export type DeleteEnvironmentMetadata = typeof DeleteEnvironmentMetadataSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const EnvironmentSchema = type({
  'dockerImage?': type('string').describe(
    'Required. Immutable. Full path to the Docker image used to run this environment, e.g. "gcr.io/dev-con/cloud-devshell:latest".',
  ),
  'id?': type('string').describe(
    "Output only. The environment's identifier, unique among the user's environments.",
  ),
  'name?': type('string').describe(
    'Immutable. Full name of this resource, in the format `users/{owner_email}/environments/{environment_id}`. `{owner_email}` is the email address of the user to whom this environment belongs, and `{environment_id}` is the identifier of this environment. For example, `users/someone@example.com/environments/default`.',
  ),
  'publicKeys?': type('string[]').describe(
    'Output only. Public keys associated with the environment. Clients can connect to this environment via SSH only if they possess a private key corresponding to at least one of these public keys. Keys can be added to or removed from the environment using the AddPublicKey and RemovePublicKey methods.',
  ),
  'sshHost?': type('string').describe(
    'Output only. Host to which clients can connect to initiate SSH sessions with the environment.',
  ),
  'sshPort?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Output only. Port to which clients can connect to initiate SSH sessions with the environment.',
  ),
  'sshUsername?': type('string').describe(
    'Output only. Username that clients should use when initiating SSH sessions with the environment.',
  ),
  'state?': type("'STATE_UNSPECIFIED' | 'SUSPENDED' | 'PENDING' | 'RUNNING' | 'DELETING'").describe(
    'Output only. Current execution state of this environment.',
  ),
  'webHost?': type('string').describe(
    'Output only. Host to which clients can connect to initiate HTTPS or WSS connections with the environment.',
  ),
}).describe(
  'A Cloud Shell environment, which is defined as the combination of a Docker image specifying what is installed on the environment and a home directory containing the user\'s data that will remain across sessions. Each user has at least an environment with the ID "default".',
)

export type Environment = typeof EnvironmentSchema.infer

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

export const ListOperationsResponseSchema = type({
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
  'operations?': type(OperationSchema)
    .array()
    .describe('A list of operations that matches the specified filter in the request.'),
}).describe('The response message for Operations.ListOperations.')

export type ListOperationsResponse = typeof ListOperationsResponseSchema.infer

export const RemovePublicKeyMetadataSchema = type({}).describe(
  'Message included in the metadata field of operations returned from RemovePublicKey.',
)

export type RemovePublicKeyMetadata = typeof RemovePublicKeyMetadataSchema.infer

export const RemovePublicKeyRequestSchema = type({
  'key?': type('string').describe('Key that should be removed from the environment.'),
}).describe('Request message for RemovePublicKey.')

export type RemovePublicKeyRequest = typeof RemovePublicKeyRequestSchema.infer

export const RemovePublicKeyResponseSchema = type({}).describe(
  'Response message for RemovePublicKey.',
)

export type RemovePublicKeyResponse = typeof RemovePublicKeyResponseSchema.infer

export const StartEnvironmentMetadataSchema = type({
  'state?': type(
    "'STATE_UNSPECIFIED' | 'STARTING' | 'UNARCHIVING_DISK' | 'AWAITING_COMPUTE_RESOURCES' | 'FINISHED'",
  ).describe('Current state of the environment being started.'),
}).describe('Message included in the metadata field of operations returned from StartEnvironment.')

export type StartEnvironmentMetadata = typeof StartEnvironmentMetadataSchema.infer

export const StartEnvironmentRequestSchema = type({
  'accessToken?': type('string').describe(
    'The initial access token passed to the environment. If this is present and valid, the environment will be pre-authenticated with gcloud so that the user can run gcloud commands in Cloud Shell without having to log in. This code can be updated later by calling AuthorizeEnvironment.',
  ),
  'publicKeys?': type('string[]').describe(
    'Public keys that should be added to the environment before it is started.',
  ),
}).describe('Request message for StartEnvironment.')

export type StartEnvironmentRequest = typeof StartEnvironmentRequestSchema.infer

export const StartEnvironmentResponseSchema = type({
  'environment?': EnvironmentSchema.describe('Environment that was started.'),
}).describe(
  'Message included in the response field of operations returned from StartEnvironment once the operation is complete.',
)

export type StartEnvironmentResponse = typeof StartEnvironmentResponseSchema.infer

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

export const postV1EnvironmentAddPublicKeyHandler = defineHandler({
  param: { '~standard': type({ environment: 'string' })['~standard'] },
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
  json: { '~standard': AddPublicKeyRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})

export const postV1EnvironmentRemovePublicKeyHandler = defineHandler({
  param: { '~standard': type({ environment: 'string' })['~standard'] },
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
  json: { '~standard': RemovePublicKeyRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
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
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': EnvironmentSchema['~standard'] },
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
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV1NameAuthorizeHandler = defineHandler({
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
  json: { '~standard': AuthorizeEnvironmentRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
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
  json: { '~standard': CancelOperationRequestSchema['~standard'] },
  response: { '~standard': EmptySchema['~standard'] },
})

export const postV1NameStartHandler = defineHandler({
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
  json: { '~standard': StartEnvironmentRequestSchema['~standard'] },
  response: { '~standard': OperationSchema['~standard'] },
})
