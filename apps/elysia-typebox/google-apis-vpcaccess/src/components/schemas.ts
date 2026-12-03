import { t } from 'elysia'

export const SubnetSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Subnet name (relative, not fully qualified). E.g. if the full subnet selfLink is https://compute.googleapis.com/compute/v1/projects/{project}/regions/{region}/subnetworks/{subnetName} the correct input for this field would be {subnetName}',
      }),
    ),
    projectId: t.Optional(
      t.String({
        description:
          'Project in which the subnet exists. If not set, this project is assumed to be the project for which the connector create request was issued.',
      }),
    ),
  },
  { description: 'The subnet in which to house the connector' },
)

export const ConnectorSchema = t.Object(
  {
    connectedProjects: t.ReadonlyOptional(
      t.Array(t.String(), {
        description: 'Output only. List of projects using the connector.',
        readOnly: true,
      }),
    ),
    ipCidrRange: t.Optional(
      t.String({
        description:
          'The range of internal addresses that follows RFC 4632 notation. Example: `10.132.0.0/28`.',
      }),
    ),
    machineType: t.Optional(
      t.String({
        description: 'Machine type of VM Instance underlying connector. Default is e2-micro',
      }),
    ),
    maxInstances: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum value of instances in autoscaling group underlying the connector.',
      }),
    ),
    maxThroughput: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum throughput of the connector in Mbps. Default is 300, max is 1000.',
      }),
    ),
    minInstances: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minimum value of instances in autoscaling group underlying the connector.',
      }),
    ),
    minThroughput: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minimum throughput of the connector in Mbps. Default and min is 200.',
      }),
    ),
    name: t.Optional(
      t.String({
        description: 'The resource name in the format `projects/*/locations/*/connectors/*`.',
      }),
    ),
    network: t.Optional(t.String({ description: 'Name of a VPC network.' })),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'READY', 'CREATING', 'DELETING', 'ERROR', 'UPDATING'], {
        description: 'Output only. State of the VPC access connector.',
        readOnly: true,
        default: undefined,
      }),
    ),
    subnet: t.Optional(SubnetSchema),
  },
  { description: 'Definition of a Serverless VPC Access connector.' },
)

export const ListConnectorsResponseSchema = t.Object(
  {
    connectors: t.Optional(
      t.Array(ConnectorSchema, { description: 'List of Serverless VPC Access connectors.' }),
    ),
    nextPageToken: t.Optional(t.String({ description: 'Continuation token.' })),
  },
  { description: 'Response for listing Serverless VPC Access connectors.' },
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
  { description: 'A resource that represents Google Cloud Platform location.' },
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
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time when the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Time when the operation completed.', readOnly: true }),
    ),
    method: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Method that initiated the operation e.g. google.cloud.vpcaccess.v1.Connectors.CreateConnector.',
        readOnly: true,
      }),
    ),
    target: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Name of the resource that this operation is acting on e.g. projects/my-project/locations/us-central1/connectors/v1.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Metadata for google.longrunning.Operation.' },
)

export const OperationMetadataV1Alpha1Schema = t.Object(
  {
    endTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Time when the operation completed.', readOnly: true }),
    ),
    insertTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time when the operation was created.',
        readOnly: true,
      }),
    ),
    method: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Method that initiated the operation e.g. google.cloud.vpcaccess.v1alpha1.Connectors.CreateConnector.',
        readOnly: true,
      }),
    ),
    target: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Name of the resource that this operation is acting on e.g. projects/my-project/locations/us-central1/connectors/v1.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Metadata for google.longrunning.Operation.' },
)

export const OperationMetadataV1Beta1Schema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. Time when the operation was created.',
        readOnly: true,
      }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. Time when the operation completed.', readOnly: true }),
    ),
    method: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Method that initiated the operation e.g. google.cloud.vpcaccess.v1beta1.Connectors.CreateConnector.',
        readOnly: true,
      }),
    ),
    target: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Name of the resource that this operation is acting on e.g. projects/my-project/locations/us-central1/connectors/v1.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Metadata for google.longrunning.Operation.' },
)
