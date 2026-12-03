import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const SubnetSchema = type({
  'name?': type('string').describe(
    'Subnet name (relative, not fully qualified). E.g. if the full subnet selfLink is https://compute.googleapis.com/compute/v1/projects/{project}/regions/{region}/subnetworks/{subnetName} the correct input for this field would be {subnetName}',
  ),
  'projectId?': type('string').describe(
    'Project in which the subnet exists. If not set, this project is assumed to be the project for which the connector create request was issued.',
  ),
})
  .describe('The subnet in which to house the connector')
  .configure({ ref: 'Subnet' })

export type Subnet = typeof SubnetSchema.infer

export const ConnectorSchema = type({
  'connectedProjects?': type('string[]').describe(
    'Output only. List of projects using the connector.',
  ),
  'ipCidrRange?': type('string').describe(
    'The range of internal addresses that follows RFC 4632 notation. Example: `10.132.0.0/28`.',
  ),
  'machineType?': type('string').describe(
    'Machine type of VM Instance underlying connector. Default is e2-micro',
  ),
  'maxInstances?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum value of instances in autoscaling group underlying the connector.',
  ),
  'maxThroughput?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum throughput of the connector in Mbps. Default is 300, max is 1000.',
  ),
  'minInstances?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Minimum value of instances in autoscaling group underlying the connector.',
  ),
  'minThroughput?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Minimum throughput of the connector in Mbps. Default and min is 200.',
  ),
  'name?': type('string').describe(
    'The resource name in the format `projects/*/locations/*/connectors/*`.',
  ),
  'network?': type('string').describe('Name of a VPC network.'),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'READY' | 'CREATING' | 'DELETING' | 'ERROR' | 'UPDATING'",
  ).describe('Output only. State of the VPC access connector.'),
  'subnet?': SubnetSchema.describe('The subnet in which to house the VPC Access Connector.'),
})
  .describe('Definition of a Serverless VPC Access connector.')
  .configure({ ref: 'Connector' })

export type Connector = typeof ConnectorSchema.infer

export const ListConnectorsResponseSchema = type({
  'connectors?': type(ConnectorSchema)
    .array()
    .describe('List of Serverless VPC Access connectors.'),
  'nextPageToken?': type('string').describe('Continuation token.'),
})
  .describe('Response for listing Serverless VPC Access connectors.')
  .configure({ ref: 'ListConnectorsResponse' })

export type ListConnectorsResponse = typeof ListConnectorsResponseSchema.infer

export const LocationSchema = type({
  'displayName?': type('string').describe(
    'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
  ),
  'labels?': type({ '[string]': 'string' }).describe(
    'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
  ),
  'locationId?': type('string').describe(
    'The canonical id for this location. For example: `"us-east1"`.',
  ),
  'metadata?': type({
    '[string]': type('unknown').describe(
      'Properties of the object. Contains field @type with type URL.',
    ),
  }).describe(
    'Service-specific metadata. For example the available capacity at the given location.',
  ),
  'name?': type('string').describe(
    'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
  ),
})
  .describe('A resource that represents Google Cloud Platform location.')
  .configure({ ref: 'Location' })

export type Location = typeof LocationSchema.infer

export const ListLocationsResponseSchema = type({
  'locations?': type(LocationSchema)
    .array()
    .describe('A list of locations that matches the specified filter in the request.'),
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
})
  .describe('The response message for Locations.ListLocations.')
  .configure({ ref: 'ListLocationsResponse' })

export type ListLocationsResponse = typeof ListLocationsResponseSchema.infer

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
})
  .describe(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  )
  .configure({ ref: 'Status' })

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
})
  .describe(
    'This resource represents a long-running operation that is the result of a network API call.',
  )
  .configure({ ref: 'Operation' })

export type Operation = typeof OperationSchema.infer

export const ListOperationsResponseSchema = type({
  'nextPageToken?': type('string').describe('The standard List next-page token.'),
  'operations?': type(OperationSchema)
    .array()
    .describe('A list of operations that matches the specified filter in the request.'),
})
  .describe('The response message for Operations.ListOperations.')
  .configure({ ref: 'ListOperationsResponse' })

export type ListOperationsResponse = typeof ListOperationsResponseSchema.infer

export const OperationMetadataSchema = type({
  'createTime?': type('string').describe('Output only. Time when the operation was created.'),
  'endTime?': type('string').describe('Output only. Time when the operation completed.'),
  'method?': type('string').describe(
    'Output only. Method that initiated the operation e.g. google.cloud.vpcaccess.v1.Connectors.CreateConnector.',
  ),
  'target?': type('string').describe(
    'Output only. Name of the resource that this operation is acting on e.g. projects/my-project/locations/us-central1/connectors/v1.',
  ),
})
  .describe('Metadata for google.longrunning.Operation.')
  .configure({ ref: 'OperationMetadata' })

export type OperationMetadata = typeof OperationMetadataSchema.infer

export const OperationMetadataV1Alpha1Schema = type({
  'endTime?': type('string').describe('Output only. Time when the operation completed.'),
  'insertTime?': type('string').describe('Output only. Time when the operation was created.'),
  'method?': type('string').describe(
    'Output only. Method that initiated the operation e.g. google.cloud.vpcaccess.v1alpha1.Connectors.CreateConnector.',
  ),
  'target?': type('string').describe(
    'Output only. Name of the resource that this operation is acting on e.g. projects/my-project/locations/us-central1/connectors/v1.',
  ),
})
  .describe('Metadata for google.longrunning.Operation.')
  .configure({ ref: 'OperationMetadataV1Alpha1' })

export type OperationMetadataV1Alpha1 = typeof OperationMetadataV1Alpha1Schema.infer

export const OperationMetadataV1Beta1Schema = type({
  'createTime?': type('string').describe('Output only. Time when the operation was created.'),
  'endTime?': type('string').describe('Output only. Time when the operation completed.'),
  'method?': type('string').describe(
    'Output only. Method that initiated the operation e.g. google.cloud.vpcaccess.v1beta1.Connectors.CreateConnector.',
  ),
  'target?': type('string').describe(
    'Output only. Name of the resource that this operation is acting on e.g. projects/my-project/locations/us-central1/connectors/v1.',
  ),
})
  .describe('Metadata for google.longrunning.Operation.')
  .configure({ ref: 'OperationMetadataV1Beta1' })

export type OperationMetadataV1Beta1 = typeof OperationMetadataV1Beta1Schema.infer

export const XgafvParamsSchema = resolver(type("'1' | '2'"))
export const AccessTokenParamsSchema = resolver(type('string'))
export const AltParamsSchema = resolver(type("'json' | 'media' | 'proto'"))
export const CallbackParamsSchema = resolver(type('string'))
export const FieldsParamsSchema = resolver(type('string'))
export const KeyParamsSchema = resolver(type('string'))
export const OauthTokenParamsSchema = resolver(type('string'))
export const PrettyPrintParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const QuotaUserParamsSchema = resolver(type('string'))
export const UploadTypeParamsSchema = resolver(type('string'))
export const UploadProtocolParamsSchema = resolver(type('string'))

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
