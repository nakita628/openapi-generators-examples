import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AddPublicKeyMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Message included in the metadata field of operations returned from AddPublicKey.'),
)

export type AddPublicKeyMetadata = v.InferOutput<typeof AddPublicKeyMetadataSchema>

export const AddPublicKeyRequestSchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(
        v.string(),
        v.description(
          'Key that should be added to the environment. Supported formats are `ssh-dss` (see RFC4253), `ssh-rsa` (see RFC4253), `ecdsa-sha2-nistp256` (see RFC5656), `ecdsa-sha2-nistp384` (see RFC5656) and `ecdsa-sha2-nistp521` (see RFC5656). It should be structured as <format> <content>, where <content> part is encoded with Base64.',
        ),
      ),
    }),
  ),
  v.description('Request message for AddPublicKey.'),
)

export type AddPublicKeyRequest = v.InferOutput<typeof AddPublicKeyRequestSchema>

export const AddPublicKeyResponseSchema = v.pipe(
  v.partial(
    v.object({ key: v.pipe(v.string(), v.description('Key that was added to the environment.')) }),
  ),
  v.description('Response message for AddPublicKey.'),
)

export type AddPublicKeyResponse = v.InferOutput<typeof AddPublicKeyResponseSchema>

export const AuthorizeEnvironmentMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Message included in the metadata field of operations returned from AuthorizeEnvironment.',
  ),
)

export type AuthorizeEnvironmentMetadata = v.InferOutput<typeof AuthorizeEnvironmentMetadataSchema>

export const AuthorizeEnvironmentRequestSchema = v.pipe(
  v.partial(
    v.object({
      accessToken: v.pipe(
        v.string(),
        v.description('The OAuth access token that should be sent to the environment.'),
      ),
      expireTime: v.pipe(
        v.string(),
        v.description(
          'The time when the credentials expire. If not set, defaults to one hour from when the server received the request.',
        ),
      ),
      idToken: v.pipe(
        v.string(),
        v.description('The OAuth ID token that should be sent to the environment.'),
      ),
    }),
  ),
  v.description('Request message for AuthorizeEnvironment.'),
)

export type AuthorizeEnvironmentRequest = v.InferOutput<typeof AuthorizeEnvironmentRequestSchema>

export const AuthorizeEnvironmentResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Response message for AuthorizeEnvironment.'),
)

export type AuthorizeEnvironmentResponse = v.InferOutput<typeof AuthorizeEnvironmentResponseSchema>

export const CancelOperationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The request message for Operations.CancelOperation.'),
)

export type CancelOperationRequest = v.InferOutput<typeof CancelOperationRequestSchema>

export const CreateEnvironmentMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Message included in the metadata field of operations returned from CreateEnvironment.',
  ),
)

export type CreateEnvironmentMetadata = v.InferOutput<typeof CreateEnvironmentMetadataSchema>

export const DeleteEnvironmentMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Message included in the metadata field of operations returned from DeleteEnvironment.',
  ),
)

export type DeleteEnvironmentMetadata = v.InferOutput<typeof DeleteEnvironmentMetadataSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const EnvironmentSchema = v.pipe(
  v.partial(
    v.object({
      dockerImage: v.pipe(
        v.string(),
        v.description(
          'Required. Immutable. Full path to the Docker image used to run this environment, e.g. "gcr.io/dev-con/cloud-devshell:latest".',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          "Output only. The environment's identifier, unique among the user's environments.",
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Immutable. Full name of this resource, in the format `users/{owner_email}/environments/{environment_id}`. `{owner_email}` is the email address of the user to whom this environment belongs, and `{environment_id}` is the identifier of this environment. For example, `users/someone@example.com/environments/default`.',
        ),
      ),
      publicKeys: v.pipe(
        v.array(v.string()),
        v.description(
          'Output only. Public keys associated with the environment. Clients can connect to this environment via SSH only if they possess a private key corresponding to at least one of these public keys. Keys can be added to or removed from the environment using the AddPublicKey and RemovePublicKey methods.',
        ),
        v.metadata({ readOnly: true }),
      ),
      sshHost: v.pipe(
        v.string(),
        v.description(
          'Output only. Host to which clients can connect to initiate SSH sessions with the environment.',
        ),
        v.metadata({ readOnly: true }),
      ),
      sshPort: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Output only. Port to which clients can connect to initiate SSH sessions with the environment.',
        ),
        v.metadata({ readOnly: true }),
      ),
      sshUsername: v.pipe(
        v.string(),
        v.description(
          'Output only. Username that clients should use when initiating SSH sessions with the environment.',
        ),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'SUSPENDED', 'PENDING', 'RUNNING', 'DELETING']),
        v.description('Output only. Current execution state of this environment.'),
        v.metadata({ readOnly: true }),
      ),
      webHost: v.pipe(
        v.string(),
        v.description(
          'Output only. Host to which clients can connect to initiate HTTPS or WSS connections with the environment.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'A Cloud Shell environment, which is defined as the combination of a Docker image specifying what is installed on the environment and a home directory containing the user\'s data that will remain across sessions. Each user has at least an environment with the ID "default".',
  ),
)

export type Environment = v.InferOutput<typeof EnvironmentSchema>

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

export const ListOperationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
      operations: v.pipe(
        v.array(OperationSchema),
        v.description('A list of operations that matches the specified filter in the request.'),
      ),
    }),
  ),
  v.description('The response message for Operations.ListOperations.'),
)

export type ListOperationsResponse = v.InferOutput<typeof ListOperationsResponseSchema>

export const RemovePublicKeyMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Message included in the metadata field of operations returned from RemovePublicKey.',
  ),
)

export type RemovePublicKeyMetadata = v.InferOutput<typeof RemovePublicKeyMetadataSchema>

export const RemovePublicKeyRequestSchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(v.string(), v.description('Key that should be removed from the environment.')),
    }),
  ),
  v.description('Request message for RemovePublicKey.'),
)

export type RemovePublicKeyRequest = v.InferOutput<typeof RemovePublicKeyRequestSchema>

export const RemovePublicKeyResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Response message for RemovePublicKey.'),
)

export type RemovePublicKeyResponse = v.InferOutput<typeof RemovePublicKeyResponseSchema>

export const StartEnvironmentMetadataSchema = v.pipe(
  v.partial(
    v.object({
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'STARTING',
          'UNARCHIVING_DISK',
          'AWAITING_COMPUTE_RESOURCES',
          'FINISHED',
        ]),
        v.description('Current state of the environment being started.'),
      ),
    }),
  ),
  v.description(
    'Message included in the metadata field of operations returned from StartEnvironment.',
  ),
)

export type StartEnvironmentMetadata = v.InferOutput<typeof StartEnvironmentMetadataSchema>

export const StartEnvironmentRequestSchema = v.pipe(
  v.partial(
    v.object({
      accessToken: v.pipe(
        v.string(),
        v.description(
          'The initial access token passed to the environment. If this is present and valid, the environment will be pre-authenticated with gcloud so that the user can run gcloud commands in Cloud Shell without having to log in. This code can be updated later by calling AuthorizeEnvironment.',
        ),
      ),
      publicKeys: v.pipe(
        v.array(v.string()),
        v.description('Public keys that should be added to the environment before it is started.'),
      ),
    }),
  ),
  v.description('Request message for StartEnvironment.'),
)

export type StartEnvironmentRequest = v.InferOutput<typeof StartEnvironmentRequestSchema>

export const StartEnvironmentResponseSchema = v.pipe(
  v.partial(
    v.object({
      environment: v.pipe(EnvironmentSchema, v.description('Environment that was started.')),
    }),
  ),
  v.description(
    'Message included in the response field of operations returned from StartEnvironment once the operation is complete.',
  ),
)

export type StartEnvironmentResponse = v.InferOutput<typeof StartEnvironmentResponseSchema>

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
  param: v.object({ environment: v.string() }),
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
  json: AddPublicKeyRequestSchema,
  response: OperationSchema,
})

export const postV1EnvironmentRemovePublicKeyHandler = defineHandler({
  param: v.object({ environment: v.string() }),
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
  json: RemovePublicKeyRequestSchema,
  response: OperationSchema,
})

export const getV1NameHandler = defineHandler({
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
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: EnvironmentSchema,
})

export const deleteV1NameHandler = defineHandler({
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
  response: EmptySchema,
})

export const postV1NameAuthorizeHandler = defineHandler({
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
  json: AuthorizeEnvironmentRequestSchema,
  response: OperationSchema,
})

export const postV1NameCancelHandler = defineHandler({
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
  json: CancelOperationRequestSchema,
  response: EmptySchema,
})

export const postV1NameStartHandler = defineHandler({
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
  json: StartEnvironmentRequestSchema,
  response: OperationSchema,
})
