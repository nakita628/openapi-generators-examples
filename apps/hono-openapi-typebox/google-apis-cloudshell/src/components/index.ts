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

export const AddPublicKeyMetadataSchema = Type.Object(
  {},
  {
    ref: 'AddPublicKeyMetadata',
    description: 'Message included in the metadata field of operations returned from AddPublicKey.',
  },
)

export type AddPublicKeyMetadata = Static<typeof AddPublicKeyMetadataSchema>

export const AddPublicKeyRequestSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({
        description:
          'Key that should be added to the environment. Supported formats are `ssh-dss` (see RFC4253), `ssh-rsa` (see RFC4253), `ecdsa-sha2-nistp256` (see RFC5656), `ecdsa-sha2-nistp384` (see RFC5656) and `ecdsa-sha2-nistp521` (see RFC5656). It should be structured as <format> <content>, where <content> part is encoded with Base64.',
      }),
    ),
  },
  { ref: 'AddPublicKeyRequest', description: 'Request message for AddPublicKey.' },
)

export type AddPublicKeyRequest = Static<typeof AddPublicKeyRequestSchema>

export const AddPublicKeyResponseSchema = Type.Object(
  { key: Type.Optional(Type.String({ description: 'Key that was added to the environment.' })) },
  { ref: 'AddPublicKeyResponse', description: 'Response message for AddPublicKey.' },
)

export type AddPublicKeyResponse = Static<typeof AddPublicKeyResponseSchema>

export const AuthorizeEnvironmentMetadataSchema = Type.Object(
  {},
  {
    ref: 'AuthorizeEnvironmentMetadata',
    description:
      'Message included in the metadata field of operations returned from AuthorizeEnvironment.',
  },
)

export type AuthorizeEnvironmentMetadata = Static<typeof AuthorizeEnvironmentMetadataSchema>

export const AuthorizeEnvironmentRequestSchema = Type.Object(
  {
    accessToken: Type.Optional(
      Type.String({
        description: 'The OAuth access token that should be sent to the environment.',
      }),
    ),
    expireTime: Type.Optional(
      Type.String({
        description:
          'The time when the credentials expire. If not set, defaults to one hour from when the server received the request.',
      }),
    ),
    idToken: Type.Optional(
      Type.String({ description: 'The OAuth ID token that should be sent to the environment.' }),
    ),
  },
  { ref: 'AuthorizeEnvironmentRequest', description: 'Request message for AuthorizeEnvironment.' },
)

export type AuthorizeEnvironmentRequest = Static<typeof AuthorizeEnvironmentRequestSchema>

export const AuthorizeEnvironmentResponseSchema = Type.Object(
  {},
  {
    ref: 'AuthorizeEnvironmentResponse',
    description: 'Response message for AuthorizeEnvironment.',
  },
)

export type AuthorizeEnvironmentResponse = Static<typeof AuthorizeEnvironmentResponseSchema>

export const CancelOperationRequestSchema = Type.Object(
  {},
  {
    ref: 'CancelOperationRequest',
    description: 'The request message for Operations.CancelOperation.',
  },
)

export type CancelOperationRequest = Static<typeof CancelOperationRequestSchema>

export const CreateEnvironmentMetadataSchema = Type.Object(
  {},
  {
    ref: 'CreateEnvironmentMetadata',
    description:
      'Message included in the metadata field of operations returned from CreateEnvironment.',
  },
)

export type CreateEnvironmentMetadata = Static<typeof CreateEnvironmentMetadataSchema>

export const DeleteEnvironmentMetadataSchema = Type.Object(
  {},
  {
    ref: 'DeleteEnvironmentMetadata',
    description:
      'Message included in the metadata field of operations returned from DeleteEnvironment.',
  },
)

export type DeleteEnvironmentMetadata = Static<typeof DeleteEnvironmentMetadataSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const EnvironmentSchema = Type.Object(
  {
    dockerImage: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. Full path to the Docker image used to run this environment, e.g. "gcr.io/dev-con/cloud-devshell:latest".',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          "Output only. The environment's identifier, unique among the user's environments.",
        readOnly: true,
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Immutable. Full name of this resource, in the format `users/{owner_email}/environments/{environment_id}`. `{owner_email}` is the email address of the user to whom this environment belongs, and `{environment_id}` is the identifier of this environment. For example, `users/someone@example.com/environments/default`.',
      }),
    ),
    publicKeys: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Output only. Public keys associated with the environment. Clients can connect to this environment via SSH only if they possess a private key corresponding to at least one of these public keys. Keys can be added to or removed from the environment using the AddPublicKey and RemovePublicKey methods.',
        readOnly: true,
      }),
    ),
    sshHost: Type.Optional(
      Type.String({
        description:
          'Output only. Host to which clients can connect to initiate SSH sessions with the environment.',
        readOnly: true,
      }),
    ),
    sshPort: Type.Optional(
      Type.Integer({
        description:
          'Output only. Port to which clients can connect to initiate SSH sessions with the environment.',
        readOnly: true,
      }),
    ),
    sshUsername: Type.Optional(
      Type.String({
        description:
          'Output only. Username that clients should use when initiating SSH sessions with the environment.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('SUSPENDED'),
          Type.Literal('PENDING'),
          Type.Literal('RUNNING'),
          Type.Literal('DELETING'),
        ],
        {
          description: 'Output only. Current execution state of this environment.',
          readOnly: true,
        },
      ),
    ),
    webHost: Type.Optional(
      Type.String({
        description:
          'Output only. Host to which clients can connect to initiate HTTPS or WSS connections with the environment.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Environment',
    description:
      'A Cloud Shell environment, which is defined as the combination of a Docker image specifying what is installed on the environment and a home directory containing the user\'s data that will remain across sessions. Each user has at least an environment with the ID "default".',
  },
)

export type Environment = Static<typeof EnvironmentSchema>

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

export const ListOperationsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
    operations: Type.Optional(
      Type.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  {
    ref: 'ListOperationsResponse',
    description: 'The response message for Operations.ListOperations.',
  },
)

export type ListOperationsResponse = Static<typeof ListOperationsResponseSchema>

export const RemovePublicKeyMetadataSchema = Type.Object(
  {},
  {
    ref: 'RemovePublicKeyMetadata',
    description:
      'Message included in the metadata field of operations returned from RemovePublicKey.',
  },
)

export type RemovePublicKeyMetadata = Static<typeof RemovePublicKeyMetadataSchema>

export const RemovePublicKeyRequestSchema = Type.Object(
  {
    key: Type.Optional(
      Type.String({ description: 'Key that should be removed from the environment.' }),
    ),
  },
  { ref: 'RemovePublicKeyRequest', description: 'Request message for RemovePublicKey.' },
)

export type RemovePublicKeyRequest = Static<typeof RemovePublicKeyRequestSchema>

export const RemovePublicKeyResponseSchema = Type.Object(
  {},
  { ref: 'RemovePublicKeyResponse', description: 'Response message for RemovePublicKey.' },
)

export type RemovePublicKeyResponse = Static<typeof RemovePublicKeyResponseSchema>

export const StartEnvironmentMetadataSchema = Type.Object(
  {
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('STARTING'),
          Type.Literal('UNARCHIVING_DISK'),
          Type.Literal('AWAITING_COMPUTE_RESOURCES'),
          Type.Literal('FINISHED'),
        ],
        { description: 'Current state of the environment being started.' },
      ),
    ),
  },
  {
    ref: 'StartEnvironmentMetadata',
    description:
      'Message included in the metadata field of operations returned from StartEnvironment.',
  },
)

export type StartEnvironmentMetadata = Static<typeof StartEnvironmentMetadataSchema>

export const StartEnvironmentRequestSchema = Type.Object(
  {
    accessToken: Type.Optional(
      Type.String({
        description:
          'The initial access token passed to the environment. If this is present and valid, the environment will be pre-authenticated with gcloud so that the user can run gcloud commands in Cloud Shell without having to log in. This code can be updated later by calling AuthorizeEnvironment.',
      }),
    ),
    publicKeys: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Public keys that should be added to the environment before it is started.',
      }),
    ),
  },
  { ref: 'StartEnvironmentRequest', description: 'Request message for StartEnvironment.' },
)

export type StartEnvironmentRequest = Static<typeof StartEnvironmentRequestSchema>

export const StartEnvironmentResponseSchema = Type.Object(
  { environment: Type.Optional(EnvironmentSchema) },
  {
    ref: 'StartEnvironmentResponse',
    description:
      'Message included in the response field of operations returned from StartEnvironment once the operation is complete.',
  },
)

export type StartEnvironmentResponse = Static<typeof StartEnvironmentResponseSchema>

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
