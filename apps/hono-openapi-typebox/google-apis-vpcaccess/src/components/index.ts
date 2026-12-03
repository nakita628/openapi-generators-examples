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

export const SubnetSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Subnet name (relative, not fully qualified). E.g. if the full subnet selfLink is https://compute.googleapis.com/compute/v1/projects/{project}/regions/{region}/subnetworks/{subnetName} the correct input for this field would be {subnetName}',
      }),
    ),
    projectId: Type.Optional(
      Type.String({
        description:
          'Project in which the subnet exists. If not set, this project is assumed to be the project for which the connector create request was issued.',
      }),
    ),
  },
  { ref: 'Subnet', description: 'The subnet in which to house the connector' },
)

export type Subnet = Static<typeof SubnetSchema>

export const ConnectorSchema = Type.Object(
  {
    connectedProjects: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Output only. List of projects using the connector.',
        readOnly: true,
      }),
    ),
    ipCidrRange: Type.Optional(
      Type.String({
        description:
          'The range of internal addresses that follows RFC 4632 notation. Example: `10.132.0.0/28`.',
      }),
    ),
    machineType: Type.Optional(
      Type.String({
        description: 'Machine type of VM Instance underlying connector. Default is e2-micro',
      }),
    ),
    maxInstances: Type.Optional(
      Type.Integer({
        description: 'Maximum value of instances in autoscaling group underlying the connector.',
      }),
    ),
    maxThroughput: Type.Optional(
      Type.Integer({
        description: 'Maximum throughput of the connector in Mbps. Default is 300, max is 1000.',
      }),
    ),
    minInstances: Type.Optional(
      Type.Integer({
        description: 'Minimum value of instances in autoscaling group underlying the connector.',
      }),
    ),
    minThroughput: Type.Optional(
      Type.Integer({
        description: 'Minimum throughput of the connector in Mbps. Default and min is 200.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'The resource name in the format `projects/*/locations/*/connectors/*`.',
      }),
    ),
    network: Type.Optional(Type.String({ description: 'Name of a VPC network.' })),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('READY'),
          Type.Literal('CREATING'),
          Type.Literal('DELETING'),
          Type.Literal('ERROR'),
          Type.Literal('UPDATING'),
        ],
        { description: 'Output only. State of the VPC access connector.', readOnly: true },
      ),
    ),
    subnet: Type.Optional(SubnetSchema),
  },
  { ref: 'Connector', description: 'Definition of a Serverless VPC Access connector.' },
)

export type Connector = Static<typeof ConnectorSchema>

export const ListConnectorsResponseSchema = Type.Object(
  {
    connectors: Type.Optional(
      Type.Array(ConnectorSchema, { description: 'List of Serverless VPC Access connectors.' }),
    ),
    nextPageToken: Type.Optional(Type.String({ description: 'Continuation token.' })),
  },
  {
    ref: 'ListConnectorsResponse',
    description: 'Response for listing Serverless VPC Access connectors.',
  },
)

export type ListConnectorsResponse = Static<typeof ListConnectorsResponseSchema>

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
  { ref: 'Location', description: 'A resource that represents Google Cloud Platform location.' },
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
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Time when the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. Time when the operation completed.',
        readOnly: true,
      }),
    ),
    method: Type.Optional(
      Type.String({
        description:
          'Output only. Method that initiated the operation e.g. google.cloud.vpcaccess.v1.Connectors.CreateConnector.',
        readOnly: true,
      }),
    ),
    target: Type.Optional(
      Type.String({
        description:
          'Output only. Name of the resource that this operation is acting on e.g. projects/my-project/locations/us-central1/connectors/v1.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'OperationMetadata', description: 'Metadata for google.longrunning.Operation.' },
)

export type OperationMetadata = Static<typeof OperationMetadataSchema>

export const OperationMetadataV1Alpha1Schema = Type.Object(
  {
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. Time when the operation completed.',
        readOnly: true,
      }),
    ),
    insertTime: Type.Optional(
      Type.String({
        description: 'Output only. Time when the operation was created.',
        readOnly: true,
      }),
    ),
    method: Type.Optional(
      Type.String({
        description:
          'Output only. Method that initiated the operation e.g. google.cloud.vpcaccess.v1alpha1.Connectors.CreateConnector.',
        readOnly: true,
      }),
    ),
    target: Type.Optional(
      Type.String({
        description:
          'Output only. Name of the resource that this operation is acting on e.g. projects/my-project/locations/us-central1/connectors/v1.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'OperationMetadataV1Alpha1', description: 'Metadata for google.longrunning.Operation.' },
)

export type OperationMetadataV1Alpha1 = Static<typeof OperationMetadataV1Alpha1Schema>

export const OperationMetadataV1Beta1Schema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. Time when the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description: 'Output only. Time when the operation completed.',
        readOnly: true,
      }),
    ),
    method: Type.Optional(
      Type.String({
        description:
          'Output only. Method that initiated the operation e.g. google.cloud.vpcaccess.v1beta1.Connectors.CreateConnector.',
        readOnly: true,
      }),
    ),
    target: Type.Optional(
      Type.String({
        description:
          'Output only. Name of the resource that this operation is acting on e.g. projects/my-project/locations/us-central1/connectors/v1.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'OperationMetadataV1Beta1', description: 'Metadata for google.longrunning.Operation.' },
)

export type OperationMetadataV1Beta1 = Static<typeof OperationMetadataV1Beta1Schema>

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
