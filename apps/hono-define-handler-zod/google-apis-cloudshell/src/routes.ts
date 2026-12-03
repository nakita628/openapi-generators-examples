import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AddPublicKeyMetadataSchema = z
  .object({})
  .meta({
    description: 'Message included in the metadata field of operations returned from AddPublicKey.',
  })

export type AddPublicKeyMetadata = z.infer<typeof AddPublicKeyMetadataSchema>

export const AddPublicKeyRequestSchema = z
  .object({
    key: z
      .string()
      .meta({
        description:
          'Key that should be added to the environment. Supported formats are `ssh-dss` (see RFC4253), `ssh-rsa` (see RFC4253), `ecdsa-sha2-nistp256` (see RFC5656), `ecdsa-sha2-nistp384` (see RFC5656) and `ecdsa-sha2-nistp521` (see RFC5656). It should be structured as <format> <content>, where <content> part is encoded with Base64.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for AddPublicKey.' })

export type AddPublicKeyRequest = z.infer<typeof AddPublicKeyRequestSchema>

export const AddPublicKeyResponseSchema = z
  .object({
    key: z.string().meta({ description: 'Key that was added to the environment.' }).exactOptional(),
  })
  .meta({ description: 'Response message for AddPublicKey.' })

export type AddPublicKeyResponse = z.infer<typeof AddPublicKeyResponseSchema>

export const AuthorizeEnvironmentMetadataSchema = z
  .object({})
  .meta({
    description:
      'Message included in the metadata field of operations returned from AuthorizeEnvironment.',
  })

export type AuthorizeEnvironmentMetadata = z.infer<typeof AuthorizeEnvironmentMetadataSchema>

export const AuthorizeEnvironmentRequestSchema = z
  .object({
    accessToken: z
      .string()
      .meta({ description: 'The OAuth access token that should be sent to the environment.' })
      .exactOptional(),
    expireTime: z
      .string()
      .meta({
        description:
          'The time when the credentials expire. If not set, defaults to one hour from when the server received the request.',
      })
      .exactOptional(),
    idToken: z
      .string()
      .meta({ description: 'The OAuth ID token that should be sent to the environment.' })
      .exactOptional(),
  })
  .meta({ description: 'Request message for AuthorizeEnvironment.' })

export type AuthorizeEnvironmentRequest = z.infer<typeof AuthorizeEnvironmentRequestSchema>

export const AuthorizeEnvironmentResponseSchema = z
  .object({})
  .meta({ description: 'Response message for AuthorizeEnvironment.' })

export type AuthorizeEnvironmentResponse = z.infer<typeof AuthorizeEnvironmentResponseSchema>

export const CancelOperationRequestSchema = z
  .object({})
  .meta({ description: 'The request message for Operations.CancelOperation.' })

export type CancelOperationRequest = z.infer<typeof CancelOperationRequestSchema>

export const CreateEnvironmentMetadataSchema = z
  .object({})
  .meta({
    description:
      'Message included in the metadata field of operations returned from CreateEnvironment.',
  })

export type CreateEnvironmentMetadata = z.infer<typeof CreateEnvironmentMetadataSchema>

export const DeleteEnvironmentMetadataSchema = z
  .object({})
  .meta({
    description:
      'Message included in the metadata field of operations returned from DeleteEnvironment.',
  })

export type DeleteEnvironmentMetadata = z.infer<typeof DeleteEnvironmentMetadataSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const EnvironmentSchema = z
  .object({
    dockerImage: z
      .string()
      .meta({
        description:
          'Required. Immutable. Full path to the Docker image used to run this environment, e.g. "gcr.io/dev-con/cloud-devshell:latest".',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          "Output only. The environment's identifier, unique among the user's environments.",
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Immutable. Full name of this resource, in the format `users/{owner_email}/environments/{environment_id}`. `{owner_email}` is the email address of the user to whom this environment belongs, and `{environment_id}` is the identifier of this environment. For example, `users/someone@example.com/environments/default`.',
      })
      .exactOptional(),
    publicKeys: z
      .array(z.string())
      .meta({
        description:
          'Output only. Public keys associated with the environment. Clients can connect to this environment via SSH only if they possess a private key corresponding to at least one of these public keys. Keys can be added to or removed from the environment using the AddPublicKey and RemovePublicKey methods.',
        readOnly: true,
      })
      .exactOptional(),
    sshHost: z
      .string()
      .meta({
        description:
          'Output only. Host to which clients can connect to initiate SSH sessions with the environment.',
        readOnly: true,
      })
      .exactOptional(),
    sshPort: z
      .int32()
      .meta({
        description:
          'Output only. Port to which clients can connect to initiate SSH sessions with the environment.',
        readOnly: true,
      })
      .exactOptional(),
    sshUsername: z
      .string()
      .meta({
        description:
          'Output only. Username that clients should use when initiating SSH sessions with the environment.',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'SUSPENDED', 'PENDING', 'RUNNING', 'DELETING'])
      .meta({
        description: 'Output only. Current execution state of this environment.',
        readOnly: true,
      })
      .exactOptional(),
    webHost: z
      .string()
      .meta({
        description:
          'Output only. Host to which clients can connect to initiate HTTPS or WSS connections with the environment.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A Cloud Shell environment, which is defined as the combination of a Docker image specifying what is installed on the environment and a home directory containing the user\'s data that will remain across sessions. Each user has at least an environment with the ID "default".',
  })

export type Environment = z.infer<typeof EnvironmentSchema>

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

export type Operation = z.infer<typeof OperationSchema>

export const ListOperationsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
    operations: z
      .array(OperationSchema)
      .meta({
        description: 'A list of operations that matches the specified filter in the request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = z.infer<typeof ListOperationsResponseSchema>

export const RemovePublicKeyMetadataSchema = z
  .object({})
  .meta({
    description:
      'Message included in the metadata field of operations returned from RemovePublicKey.',
  })

export type RemovePublicKeyMetadata = z.infer<typeof RemovePublicKeyMetadataSchema>

export const RemovePublicKeyRequestSchema = z
  .object({
    key: z
      .string()
      .meta({ description: 'Key that should be removed from the environment.' })
      .exactOptional(),
  })
  .meta({ description: 'Request message for RemovePublicKey.' })

export type RemovePublicKeyRequest = z.infer<typeof RemovePublicKeyRequestSchema>

export const RemovePublicKeyResponseSchema = z
  .object({})
  .meta({ description: 'Response message for RemovePublicKey.' })

export type RemovePublicKeyResponse = z.infer<typeof RemovePublicKeyResponseSchema>

export const StartEnvironmentMetadataSchema = z
  .object({
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'STARTING',
        'UNARCHIVING_DISK',
        'AWAITING_COMPUTE_RESOURCES',
        'FINISHED',
      ])
      .meta({ description: 'Current state of the environment being started.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Message included in the metadata field of operations returned from StartEnvironment.',
  })

export type StartEnvironmentMetadata = z.infer<typeof StartEnvironmentMetadataSchema>

export const StartEnvironmentRequestSchema = z
  .object({
    accessToken: z
      .string()
      .meta({
        description:
          'The initial access token passed to the environment. If this is present and valid, the environment will be pre-authenticated with gcloud so that the user can run gcloud commands in Cloud Shell without having to log in. This code can be updated later by calling AuthorizeEnvironment.',
      })
      .exactOptional(),
    publicKeys: z
      .array(z.string())
      .meta({
        description: 'Public keys that should be added to the environment before it is started.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for StartEnvironment.' })

export type StartEnvironmentRequest = z.infer<typeof StartEnvironmentRequestSchema>

export const StartEnvironmentResponseSchema = z
  .object({
    environment: EnvironmentSchema.meta({
      description: 'Environment that was started.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Message included in the response field of operations returned from StartEnvironment once the operation is complete.',
  })

export type StartEnvironmentResponse = z.infer<typeof StartEnvironmentResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  param: z.object({ environment: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AddPublicKeyRequestSchema,
  response: OperationSchema,
})

export const postV1EnvironmentRemovePublicKeyHandler = defineHandler({
  param: z.object({ environment: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: RemovePublicKeyRequestSchema,
  response: OperationSchema,
})

export const getV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: EnvironmentSchema,
})

export const deleteV1NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const postV1NameAuthorizeHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AuthorizeEnvironmentRequestSchema,
  response: OperationSchema,
})

export const postV1NameCancelHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: CancelOperationRequestSchema,
  response: EmptySchema,
})

export const postV1NameStartHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: StartEnvironmentRequestSchema,
  response: OperationSchema,
})
