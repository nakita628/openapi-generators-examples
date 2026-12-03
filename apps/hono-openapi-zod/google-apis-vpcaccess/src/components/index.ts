import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const SubnetSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Subnet name (relative, not fully qualified). E.g. if the full subnet selfLink is https://compute.googleapis.com/compute/v1/projects/{project}/regions/{region}/subnetworks/{subnetName} the correct input for this field would be {subnetName}',
      })
      .exactOptional(),
    projectId: z
      .string()
      .meta({
        description:
          'Project in which the subnet exists. If not set, this project is assumed to be the project for which the connector create request was issued.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The subnet in which to house the connector' })
  .meta({ ref: 'Subnet' })

export type Subnet = z.infer<typeof SubnetSchema>

export const ConnectorSchema = z
  .object({
    connectedProjects: z
      .array(z.string())
      .meta({ description: 'Output only. List of projects using the connector.', readOnly: true })
      .exactOptional(),
    ipCidrRange: z
      .string()
      .meta({
        description:
          'The range of internal addresses that follows RFC 4632 notation. Example: `10.132.0.0/28`.',
      })
      .exactOptional(),
    machineType: z
      .string()
      .meta({
        description: 'Machine type of VM Instance underlying connector. Default is e2-micro',
      })
      .exactOptional(),
    maxInstances: z
      .int32()
      .meta({
        description: 'Maximum value of instances in autoscaling group underlying the connector.',
      })
      .exactOptional(),
    maxThroughput: z
      .int32()
      .meta({
        description: 'Maximum throughput of the connector in Mbps. Default is 300, max is 1000.',
      })
      .exactOptional(),
    minInstances: z
      .int32()
      .meta({
        description: 'Minimum value of instances in autoscaling group underlying the connector.',
      })
      .exactOptional(),
    minThroughput: z
      .int32()
      .meta({ description: 'Minimum throughput of the connector in Mbps. Default and min is 200.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The resource name in the format `projects/*/locations/*/connectors/*`.',
      })
      .exactOptional(),
    network: z.string().meta({ description: 'Name of a VPC network.' }).exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'READY', 'CREATING', 'DELETING', 'ERROR', 'UPDATING'])
      .meta({ description: 'Output only. State of the VPC access connector.', readOnly: true })
      .exactOptional(),
    subnet: SubnetSchema.meta({
      description: 'The subnet in which to house the VPC Access Connector.',
    }).exactOptional(),
  })
  .meta({ description: 'Definition of a Serverless VPC Access connector.' })
  .meta({ ref: 'Connector' })

export type Connector = z.infer<typeof ConnectorSchema>

export const ListConnectorsResponseSchema = z
  .object({
    connectors: z
      .array(ConnectorSchema)
      .meta({ description: 'List of Serverless VPC Access connectors.' })
      .exactOptional(),
    nextPageToken: z.string().meta({ description: 'Continuation token.' }).exactOptional(),
  })
  .meta({ description: 'Response for listing Serverless VPC Access connectors.' })
  .meta({ ref: 'ListConnectorsResponse' })

export type ListConnectorsResponse = z.infer<typeof ListConnectorsResponseSchema>

export const LocationSchema = z
  .object({
    displayName: z
      .string()
      .meta({
        description:
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
      })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
      })
      .exactOptional(),
    locationId: z
      .string()
      .meta({ description: 'The canonical id for this location. For example: `"us-east1"`.' })
      .exactOptional(),
    metadata: z
      .record(
        z.string(),
        z
          .any()
          .meta({ description: 'Properties of the object. Contains field @type with type URL.' }),
      )
      .meta({
        description:
          'Service-specific metadata. For example the available capacity at the given location.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
      })
      .exactOptional(),
  })
  .meta({ description: 'A resource that represents Google Cloud Platform location.' })
  .meta({ ref: 'Location' })

export type Location = z.infer<typeof LocationSchema>

export const ListLocationsResponseSchema = z
  .object({
    locations: z
      .array(LocationSchema)
      .meta({
        description: 'A list of locations that matches the specified filter in the request.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The standard List next-page token.' })
      .exactOptional(),
  })
  .meta({ description: 'The response message for Locations.ListLocations.' })
  .meta({ ref: 'ListLocationsResponse' })

export type ListLocationsResponse = z.infer<typeof ListLocationsResponseSchema>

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
  .meta({ ref: 'Status' })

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
  .meta({ ref: 'Operation' })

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
  .meta({ ref: 'ListOperationsResponse' })

export type ListOperationsResponse = z.infer<typeof ListOperationsResponseSchema>

export const OperationMetadataSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. Time when the operation was created.', readOnly: true })
      .exactOptional(),
    endTime: z
      .string()
      .meta({ description: 'Output only. Time when the operation completed.', readOnly: true })
      .exactOptional(),
    method: z
      .string()
      .meta({
        description:
          'Output only. Method that initiated the operation e.g. google.cloud.vpcaccess.v1.Connectors.CreateConnector.',
        readOnly: true,
      })
      .exactOptional(),
    target: z
      .string()
      .meta({
        description:
          'Output only. Name of the resource that this operation is acting on e.g. projects/my-project/locations/us-central1/connectors/v1.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for google.longrunning.Operation.' })
  .meta({ ref: 'OperationMetadata' })

export type OperationMetadata = z.infer<typeof OperationMetadataSchema>

export const OperationMetadataV1Alpha1Schema = z
  .object({
    endTime: z
      .string()
      .meta({ description: 'Output only. Time when the operation completed.', readOnly: true })
      .exactOptional(),
    insertTime: z
      .string()
      .meta({ description: 'Output only. Time when the operation was created.', readOnly: true })
      .exactOptional(),
    method: z
      .string()
      .meta({
        description:
          'Output only. Method that initiated the operation e.g. google.cloud.vpcaccess.v1alpha1.Connectors.CreateConnector.',
        readOnly: true,
      })
      .exactOptional(),
    target: z
      .string()
      .meta({
        description:
          'Output only. Name of the resource that this operation is acting on e.g. projects/my-project/locations/us-central1/connectors/v1.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for google.longrunning.Operation.' })
  .meta({ ref: 'OperationMetadataV1Alpha1' })

export type OperationMetadataV1Alpha1 = z.infer<typeof OperationMetadataV1Alpha1Schema>

export const OperationMetadataV1Beta1Schema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Output only. Time when the operation was created.', readOnly: true })
      .exactOptional(),
    endTime: z
      .string()
      .meta({ description: 'Output only. Time when the operation completed.', readOnly: true })
      .exactOptional(),
    method: z
      .string()
      .meta({
        description:
          'Output only. Method that initiated the operation e.g. google.cloud.vpcaccess.v1beta1.Connectors.CreateConnector.',
        readOnly: true,
      })
      .exactOptional(),
    target: z
      .string()
      .meta({
        description:
          'Output only. Name of the resource that this operation is acting on e.g. projects/my-project/locations/us-central1/connectors/v1.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'Metadata for google.longrunning.Operation.' })
  .meta({ ref: 'OperationMetadataV1Beta1' })

export type OperationMetadataV1Beta1 = z.infer<typeof OperationMetadataV1Beta1Schema>

export const XgafvParamsSchema = resolver(z.enum(['1', '2']))
export const AccessTokenParamsSchema = resolver(z.string())
export const AltParamsSchema = resolver(z.enum(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(z.string())
export const FieldsParamsSchema = resolver(z.string())
export const KeyParamsSchema = resolver(z.string())
export const OauthTokenParamsSchema = resolver(z.string())
export const PrettyPrintParamsSchema = resolver(z.stringbool())
export const QuotaUserParamsSchema = resolver(z.string())
export const UploadTypeParamsSchema = resolver(z.string())
export const UploadProtocolParamsSchema = resolver(z.string())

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
