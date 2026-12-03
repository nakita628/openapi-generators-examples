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

export const AdminUserSchema = Type.Object(
  {
    familyName: Type.Optional(
      Type.String({ description: 'Optional. Last/family name of the first admin user.' }),
    ),
    givenName: Type.Optional(
      Type.String({ description: 'Optional. First/given name of the first admin user.' }),
    ),
  },
  { ref: 'AdminUser', description: 'Message storing info about the first admin user. Next ID: 3' },
)

export type AdminUser = Static<typeof AdminUserSchema>

export const CancelOperationRequestSchema = Type.Object(
  {},
  {
    ref: 'CancelOperationRequest',
    description: 'The request message for Operations.CancelOperation.',
  },
)

export type CancelOperationRequest = Static<typeof CancelOperationRequestSchema>

export const InstanceConfigSchema = Type.Object(
  {
    instanceSize: Type.Optional(
      Type.Union(
        [
          Type.Literal('INSTANCE_SIZE_UNSPECIFIED'),
          Type.Literal('STANDARD_SMALL'),
          Type.Literal('STANDARD_MEDIUM'),
          Type.Literal('STANDARD_LARGE'),
          Type.Literal('STANDARD_XLARGE'),
          Type.Literal('STANDARD_2XLARGE'),
          Type.Literal('STANDARD_3XLARGE'),
        ],
        { description: 'The instance size of this the instance configuration.' },
      ),
    ),
  },
  { ref: 'InstanceConfig', description: 'Message storing the instance configuration.' },
)

export type InstanceConfig = Static<typeof InstanceConfigSchema>

export const SAMLParamsSchema = Type.Object(
  {
    certificate: Type.Optional(Type.String({ description: 'SAML certificate' })),
    entityId: Type.Optional(Type.String({ description: 'Entity id URL' })),
    ssoUri: Type.Optional(Type.String({ description: 'Single sign-on URL' })),
    userEmail: Type.Optional(
      Type.String({ description: 'Email address of the first admin users.' }),
    ),
  },
  { ref: 'SAMLParams', description: 'Message storing SAML params to enable Google as IDP.' },
)

export type SAMLParams = Static<typeof SAMLParamsSchema>

export const URIsSchema = Type.Object(
  {
    chatBotUri: Type.Optional(Type.String({ description: 'Chat Bot Uri of the ContactCenter' })),
    mediaUri: Type.Optional(Type.String({ description: 'Media Uri of the ContactCenter.' })),
    rootUri: Type.Optional(Type.String({ description: 'Root Uri of the ContactCenter.' })),
    virtualAgentStreamingServiceUri: Type.Optional(
      Type.String({ description: 'Virtual Agent Streaming Service Uri of the ContactCenter.' }),
    ),
  },
  { ref: 'URIs', description: 'Message storing the URIs of the ContactCenter.' },
)

export type URIs = Static<typeof URIsSchema>

export const ContactCenterSchema = Type.Object(
  {
    adminUser: Type.Optional(AdminUserSchema),
    ccaipManagedUsers: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Whether to enable users to be created in the CCAIP-instance concurrently to having users in Cloud identity',
      }),
    ),
    createTime: Type.Optional(
      Type.String({ description: 'Output only. [Output only] Create time stamp', readOnly: true }),
    ),
    customerDomainPrefix: Type.Optional(
      Type.String({
        description:
          'Required. Immutable. At least 2 and max 16 char long, must conform to [RFC 1035](https://www.ietf.org/rfc/rfc1035.txt).',
      }),
    ),
    displayName: Type.Optional(
      Type.String({ description: 'Required. A user friendly name for the ContactCenter.' }),
    ),
    instanceConfig: Type.Optional(InstanceConfigSchema),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'Labels as key value pairs' }),
    ),
    name: Type.Optional(Type.String({ description: 'name of resource' })),
    samlParams: Type.Optional(SAMLParamsSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('STATE_DEPLOYING'),
          Type.Literal('STATE_DEPLOYED'),
          Type.Literal('STATE_TERMINATING'),
          Type.Literal('STATE_FAILED'),
          Type.Literal('STATE_TERMINATING_FAILED'),
          Type.Literal('STATE_TERMINATED'),
        ],
        { description: 'Output only. The state of this contact center.', readOnly: true },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'Output only. [Output only] Update time stamp', readOnly: true }),
    ),
    uris: Type.Optional(URIsSchema),
    userEmail: Type.Optional(
      Type.String({ description: 'Optional. Email address of the first admin user.' }),
    ),
  },
  { ref: 'ContactCenter', description: 'Message describing ContactCenter object Next ID: 14' },
)

export type ContactCenter = Static<typeof ContactCenterSchema>

export const ContactCenterQuotaSchema = Type.Object(
  {
    contactCenterCountLimit: Type.Optional(
      Type.Integer({
        description: 'Reflects the count limit of contact centers on a billing account.',
      }),
    ),
    contactCenterCountSum: Type.Optional(
      Type.Integer({
        description: 'Reflects the count sum of contact centers on a billing account.',
      }),
    ),
  },
  { ref: 'ContactCenterQuota', description: 'Represents a quota for contact centers.' },
)

export type ContactCenterQuota = Static<typeof ContactCenterQuotaSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const ListContactCentersResponseSchema = Type.Object(
  {
    contactCenters: Type.Optional(
      Type.Array(ContactCenterSchema, { description: 'The list of ContactCenter' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description: 'A token identifying a page of results the server should return.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  {
    ref: 'ListContactCentersResponse',
    description: 'Message for response to listing ContactCenters',
  },
)

export type ListContactCentersResponse = Static<typeof ListContactCentersResponseSchema>

export const LocationSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: Type.Optional(
      Type.String({
        description: 'The canonical id for this location. For example: `"us-east1"`.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Service-specific metadata. For example the available capacity at the given location.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  { ref: 'Location', description: 'A resource that represents Google Cloud location.' },
)

export type Location = Static<typeof LocationSchema>

export const ListLocationsResponseSchema = Type.Object(
  {
    locations: Type.Optional(
      Type.Array(LocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The standard List next-page token.' }),
    ),
  },
  {
    ref: 'ListLocationsResponse',
    description: 'The response message for Locations.ListLocations.',
  },
)

export type ListLocationsResponse = Static<typeof ListLocationsResponseSchema>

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

export const OperationMetadataSchema = Type.Object(
  {
    apiVersion: Type.Optional(
      Type.String({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      }),
    ),
    contactCenter: Type.Optional(ContactCenterSchema),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    requestedCancellation: Type.Optional(
      Type.Boolean({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      }),
    ),
    statusMessage: Type.Optional(
      Type.String({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      }),
    ),
    target: Type.Optional(
      Type.String({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      }),
    ),
    verb: Type.Optional(
      Type.String({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'OperationMetadata',
    description: 'Represents the metadata of the long-running operation.',
  },
)

export type OperationMetadata = Static<typeof OperationMetadataSchema>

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
