import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const AddPublicKeyMetadataSchema = Schema.Struct({})
  .annotate({
    description: 'Message included in the metadata field of operations returned from AddPublicKey.',
  })
  .annotate({ identifier: 'AddPublicKeyMetadata' })

export type AddPublicKeyMetadata = Schema.Schema.Type<typeof AddPublicKeyMetadataSchema>

export const AddPublicKeyRequestSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Key that should be added to the environment. Supported formats are `ssh-dss` (see RFC4253), `ssh-rsa` (see RFC4253), `ecdsa-sha2-nistp256` (see RFC5656), `ecdsa-sha2-nistp384` (see RFC5656) and `ecdsa-sha2-nistp521` (see RFC5656). It should be structured as <format> <content>, where <content> part is encoded with Base64.',
    }),
  ),
})
  .annotate({ description: 'Request message for AddPublicKey.' })
  .annotate({ identifier: 'AddPublicKeyRequest' })

export type AddPublicKeyRequest = Schema.Schema.Type<typeof AddPublicKeyRequestSchema>

export const AddPublicKeyResponseSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({ description: 'Key that was added to the environment.' }),
  ),
})
  .annotate({ description: 'Response message for AddPublicKey.' })
  .annotate({ identifier: 'AddPublicKeyResponse' })

export type AddPublicKeyResponse = Schema.Schema.Type<typeof AddPublicKeyResponseSchema>

export const AuthorizeEnvironmentMetadataSchema = Schema.Struct({})
  .annotate({
    description:
      'Message included in the metadata field of operations returned from AuthorizeEnvironment.',
  })
  .annotate({ identifier: 'AuthorizeEnvironmentMetadata' })

export type AuthorizeEnvironmentMetadata = Schema.Schema.Type<
  typeof AuthorizeEnvironmentMetadataSchema
>

export const AuthorizeEnvironmentRequestSchema = Schema.Struct({
  accessToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The OAuth access token that should be sent to the environment.',
    }),
  ),
  expireTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The time when the credentials expire. If not set, defaults to one hour from when the server received the request.',
    }),
  ),
  idToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The OAuth ID token that should be sent to the environment.',
    }),
  ),
})
  .annotate({ description: 'Request message for AuthorizeEnvironment.' })
  .annotate({ identifier: 'AuthorizeEnvironmentRequest' })

export type AuthorizeEnvironmentRequest = Schema.Schema.Type<
  typeof AuthorizeEnvironmentRequestSchema
>

export const AuthorizeEnvironmentResponseSchema = Schema.Struct({})
  .annotate({ description: 'Response message for AuthorizeEnvironment.' })
  .annotate({ identifier: 'AuthorizeEnvironmentResponse' })

export type AuthorizeEnvironmentResponse = Schema.Schema.Type<
  typeof AuthorizeEnvironmentResponseSchema
>

export const CancelOperationRequestSchema = Schema.Struct({})
  .annotate({ description: 'The request message for Operations.CancelOperation.' })
  .annotate({ identifier: 'CancelOperationRequest' })

export type CancelOperationRequest = Schema.Schema.Type<typeof CancelOperationRequestSchema>

export const CreateEnvironmentMetadataSchema = Schema.Struct({})
  .annotate({
    description:
      'Message included in the metadata field of operations returned from CreateEnvironment.',
  })
  .annotate({ identifier: 'CreateEnvironmentMetadata' })

export type CreateEnvironmentMetadata = Schema.Schema.Type<typeof CreateEnvironmentMetadataSchema>

export const DeleteEnvironmentMetadataSchema = Schema.Struct({})
  .annotate({
    description:
      'Message included in the metadata field of operations returned from DeleteEnvironment.',
  })
  .annotate({ identifier: 'DeleteEnvironmentMetadata' })

export type DeleteEnvironmentMetadata = Schema.Schema.Type<typeof DeleteEnvironmentMetadataSchema>

export const EmptySchema = Schema.Struct({})
  .annotate({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })
  .annotate({ identifier: 'Empty' })

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const EnvironmentSchema = Schema.Struct({
  dockerImage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Immutable. Full path to the Docker image used to run this environment, e.g. "gcr.io/dev-con/cloud-devshell:latest".',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The environment's identifier, unique among the user's environments.",
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Immutable. Full name of this resource, in the format `users/{owner_email}/environments/{environment_id}`. `{owner_email}` is the email address of the user to whom this environment belongs, and `{environment_id}` is the identifier of this environment. For example, `users/someone@example.com/environments/default`.',
    }),
  ),
  publicKeys: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Output only. Public keys associated with the environment. Clients can connect to this environment via SSH only if they possess a private key corresponding to at least one of these public keys. Keys can be added to or removed from the environment using the AddPublicKey and RemovePublicKey methods.',
      readOnly: true,
    }),
  ),
  sshHost: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Host to which clients can connect to initiate SSH sessions with the environment.',
      readOnly: true,
    }),
  ),
  sshPort: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Output only. Port to which clients can connect to initiate SSH sessions with the environment.',
      readOnly: true,
    }),
  ),
  sshUsername: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Username that clients should use when initiating SSH sessions with the environment.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'SUSPENDED', 'PENDING', 'RUNNING', 'DELETING']).annotate({
      description: 'Output only. Current execution state of this environment.',
      readOnly: true,
    }),
  ),
  webHost: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Host to which clients can connect to initiate HTTPS or WSS connections with the environment.',
      readOnly: true,
    }),
  ),
})
  .annotate({
    description:
      'A Cloud Shell environment, which is defined as the combination of a Docker image specifying what is installed on the environment and a home directory containing the user\'s data that will remain across sessions. Each user has at least an environment with the ID "default".',
  })
  .annotate({ identifier: 'Environment' })

export type Environment = Schema.Schema.Type<typeof EnvironmentSchema>

export const StatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
})
  .annotate({
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  })
  .annotate({ identifier: 'Status' })

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const OperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
    }),
  ),
})
  .annotate({
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  })
  .annotate({ identifier: 'Operation' })

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const ListOperationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(OperationSchema).annotate({
      description: 'A list of operations that matches the specified filter in the request.',
    }),
  ),
})
  .annotate({ description: 'The response message for Operations.ListOperations.' })
  .annotate({ identifier: 'ListOperationsResponse' })

export type ListOperationsResponse = Schema.Schema.Type<typeof ListOperationsResponseSchema>

export const RemovePublicKeyMetadataSchema = Schema.Struct({})
  .annotate({
    description:
      'Message included in the metadata field of operations returned from RemovePublicKey.',
  })
  .annotate({ identifier: 'RemovePublicKeyMetadata' })

export type RemovePublicKeyMetadata = Schema.Schema.Type<typeof RemovePublicKeyMetadataSchema>

export const RemovePublicKeyRequestSchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({ description: 'Key that should be removed from the environment.' }),
  ),
})
  .annotate({ description: 'Request message for RemovePublicKey.' })
  .annotate({ identifier: 'RemovePublicKeyRequest' })

export type RemovePublicKeyRequest = Schema.Schema.Type<typeof RemovePublicKeyRequestSchema>

export const RemovePublicKeyResponseSchema = Schema.Struct({})
  .annotate({ description: 'Response message for RemovePublicKey.' })
  .annotate({ identifier: 'RemovePublicKeyResponse' })

export type RemovePublicKeyResponse = Schema.Schema.Type<typeof RemovePublicKeyResponseSchema>

export const StartEnvironmentMetadataSchema = Schema.Struct({
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'STARTING',
      'UNARCHIVING_DISK',
      'AWAITING_COMPUTE_RESOURCES',
      'FINISHED',
    ]).annotate({ description: 'Current state of the environment being started.' }),
  ),
})
  .annotate({
    description:
      'Message included in the metadata field of operations returned from StartEnvironment.',
  })
  .annotate({ identifier: 'StartEnvironmentMetadata' })

export type StartEnvironmentMetadata = Schema.Schema.Type<typeof StartEnvironmentMetadataSchema>

export const StartEnvironmentRequestSchema = Schema.Struct({
  accessToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The initial access token passed to the environment. If this is present and valid, the environment will be pre-authenticated with gcloud so that the user can run gcloud commands in Cloud Shell without having to log in. This code can be updated later by calling AuthorizeEnvironment.',
    }),
  ),
  publicKeys: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Public keys that should be added to the environment before it is started.',
    }),
  ),
})
  .annotate({ description: 'Request message for StartEnvironment.' })
  .annotate({ identifier: 'StartEnvironmentRequest' })

export type StartEnvironmentRequest = Schema.Schema.Type<typeof StartEnvironmentRequestSchema>

export const StartEnvironmentResponseSchema = Schema.Struct({
  environment: Schema.optionalKey(
    EnvironmentSchema.annotate({ description: 'Environment that was started.' }),
  ),
})
  .annotate({
    description:
      'Message included in the response field of operations returned from StartEnvironment once the operation is complete.',
  })
  .annotate({ identifier: 'StartEnvironmentResponse' })

export type StartEnvironmentResponse = Schema.Schema.Type<typeof StartEnvironmentResponseSchema>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['json', 'media', 'proto'])),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadProtocolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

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
