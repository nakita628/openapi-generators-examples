import { t } from 'elysia'

export const AdminUserSchema = t.Object(
  {
    familyName: t.Optional(
      t.String({ description: 'Optional. Last/family name of the first admin user.' }),
    ),
    givenName: t.Optional(
      t.String({ description: 'Optional. First/given name of the first admin user.' }),
    ),
  },
  { description: 'Message storing info about the first admin user. Next ID: 3' },
)

export const CancelOperationRequestSchema = t.Object(
  {},
  { description: 'The request message for Operations.CancelOperation.' },
)

export const InstanceConfigSchema = t.Object(
  {
    instanceSize: t.Optional(
      t.UnionEnum(
        [
          'INSTANCE_SIZE_UNSPECIFIED',
          'STANDARD_SMALL',
          'STANDARD_MEDIUM',
          'STANDARD_LARGE',
          'STANDARD_XLARGE',
          'STANDARD_2XLARGE',
          'STANDARD_3XLARGE',
        ],
        {
          description: 'The instance size of this the instance configuration.',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Message storing the instance configuration.' },
)

export const SAMLParamsSchema = t.Object(
  {
    certificate: t.Optional(t.String({ description: 'SAML certificate' })),
    entityId: t.Optional(t.String({ description: 'Entity id URL' })),
    ssoUri: t.Optional(t.String({ description: 'Single sign-on URL' })),
    userEmail: t.Optional(t.String({ description: 'Email address of the first admin users.' })),
  },
  { description: 'Message storing SAML params to enable Google as IDP.' },
)

export const URIsSchema = t.Object(
  {
    chatBotUri: t.Optional(t.String({ description: 'Chat Bot Uri of the ContactCenter' })),
    mediaUri: t.Optional(t.String({ description: 'Media Uri of the ContactCenter.' })),
    rootUri: t.Optional(t.String({ description: 'Root Uri of the ContactCenter.' })),
    virtualAgentStreamingServiceUri: t.Optional(
      t.String({ description: 'Virtual Agent Streaming Service Uri of the ContactCenter.' }),
    ),
  },
  { description: 'Message storing the URIs of the ContactCenter.' },
)

export const ContactCenterSchema = t.Object(
  {
    adminUser: t.Optional(AdminUserSchema),
    ccaipManagedUsers: t.Optional(
      t.Boolean({
        description:
          'Optional. Whether to enable users to be created in the CCAIP-instance concurrently to having users in Cloud identity',
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. [Output only] Create time stamp', readOnly: true }),
    ),
    customerDomainPrefix: t.Optional(
      t.String({
        description:
          'Required. Immutable. At least 2 and max 16 char long, must conform to [RFC 1035](https://www.ietf.org/rfc/rfc1035.txt).',
      }),
    ),
    displayName: t.Optional(
      t.String({ description: 'Required. A user friendly name for the ContactCenter.' }),
    ),
    instanceConfig: t.Optional(InstanceConfigSchema),
    labels: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Labels as key value pairs' }),
    ),
    name: t.Optional(t.String({ description: 'name of resource' })),
    samlParams: t.Optional(SAMLParamsSchema),
    state: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'STATE_DEPLOYING',
          'STATE_DEPLOYED',
          'STATE_TERMINATING',
          'STATE_FAILED',
          'STATE_TERMINATING_FAILED',
          'STATE_TERMINATED',
        ],
        {
          description: 'Output only. The state of this contact center.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. [Output only] Update time stamp', readOnly: true }),
    ),
    uris: t.ReadonlyOptional(URIsSchema),
    userEmail: t.Optional(
      t.String({ description: 'Optional. Email address of the first admin user.' }),
    ),
  },
  { description: 'Message describing ContactCenter object Next ID: 14' },
)

export const ContactCenterQuotaSchema = t.Object(
  {
    contactCenterCountLimit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Reflects the count limit of contact centers on a billing account.',
      }),
    ),
    contactCenterCountSum: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Reflects the count sum of contact centers on a billing account.',
      }),
    ),
  },
  { description: 'Represents a quota for contact centers.' },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const ListContactCentersResponseSchema = t.Object(
  {
    contactCenters: t.Optional(
      t.Array(ContactCenterSchema, { description: 'The list of ContactCenter' }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'A token identifying a page of results the server should return.' }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'Message for response to listing ContactCenters' },
)

export const LocationSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      }),
    ),
    locationId: t.Optional(
      t.String({ description: 'The canonical id for this location. For example: `"us-east1"`.' }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      }),
    ),
  },
  { description: 'A resource that represents Google Cloud location.' },
)

export const ListLocationsResponseSchema = t.Object(
  {
    locations: t.Optional(
      t.Array(LocationSchema, {
        description: 'A list of locations that matches the specified filter in the request.',
      }),
    ),
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
  },
  { description: 'The response message for Locations.ListLocations.' },
)

export const StatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const OperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(StatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const ListOperationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
    operations: t.Optional(
      t.Array(OperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  { description: 'The response message for Operations.ListOperations.' },
)

export const OperationMetadataSchema = t.Object(
  {
    apiVersion: t.ReadonlyOptional(
      t.String({
        description: 'Output only. API version used to start the operation.',
        readOnly: true,
      }),
    ),
    contactCenter: t.Optional(ContactCenterSchema),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the operation was created.', readOnly: true }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time the operation finished running.',
        readOnly: true,
      }),
    ),
    requestedCancellation: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Output only. Identifies whether the user has requested cancellation of the operation. Operations that have been cancelled successfully have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.',
        readOnly: true,
      }),
    ),
    statusMessage: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Human-readable status of the operation, if any.',
        readOnly: true,
      }),
    ),
    target: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Server-defined resource path for the target of the operation.',
        readOnly: true,
      }),
    ),
    verb: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Name of the verb executed by the operation.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Represents the metadata of the long-running operation.' },
)
