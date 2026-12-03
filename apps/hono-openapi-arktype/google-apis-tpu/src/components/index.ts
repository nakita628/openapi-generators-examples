import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AcceleratorConfigSchema = type({
  'topology?': type('string').describe('Required. Topology of TPU in chips.'),
  'type?': type("'TYPE_UNSPECIFIED' | 'V2' | 'V3' | 'V4'").describe('Required. Type of TPU.'),
})
  .describe('A TPU accelerator configuration.')
  .configure({ ref: 'AcceleratorConfig' })

export type AcceleratorConfig = typeof AcceleratorConfigSchema.infer

export const AcceleratorTypeSchema = type({
  'acceleratorConfigs?': type(AcceleratorConfigSchema).array().describe('The accelerator config.'),
  'name?': type('string').describe('The resource name.'),
  'type?': type('string').describe('the accelerator type.'),
})
  .describe('A accelerator type that a Node can be configured with.')
  .configure({ ref: 'AcceleratorType' })

export type AcceleratorType = typeof AcceleratorTypeSchema.infer

export const AccessConfigSchema = type({
  'externalIp?': type('string').describe(
    'Output only. An external IP address associated with the TPU worker.',
  ),
})
  .describe('An access config attached to the TPU worker.')
  .configure({ ref: 'AccessConfig' })

export type AccessConfig = typeof AccessConfigSchema.infer

export const AttachedDiskSchema = type({
  'mode?': type("'DISK_MODE_UNSPECIFIED' | 'READ_WRITE' | 'READ_ONLY'").describe(
    'The mode in which to attach this disk. If not specified, the default is READ_WRITE mode. Only applicable to data_disks.',
  ),
  'sourceDisk?': type('string').describe(
    'Specifies the full path to an existing disk. For example: "projects/my-project/zones/us-central1-c/disks/my-disk".',
  ),
})
  .describe('A node-attached disk resource. Next ID: 8;')
  .configure({ ref: 'AttachedDisk' })

export type AttachedDisk = typeof AttachedDiskSchema.infer

export const EmptySchema = type({})
  .describe(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  )
  .configure({ ref: 'Empty' })

export type Empty = typeof EmptySchema.infer

export const GenerateServiceIdentityRequestSchema = type({})
  .describe('Request for GenerateServiceIdentity.')
  .configure({ ref: 'GenerateServiceIdentityRequest' })

export type GenerateServiceIdentityRequest = typeof GenerateServiceIdentityRequestSchema.infer

export const ServiceIdentitySchema = type({
  'email?': type('string').describe('The email address of the service identity.'),
})
  .describe('The per-product per-project service identity for Cloud TPU service.')
  .configure({ ref: 'ServiceIdentity' })

export type ServiceIdentity = typeof ServiceIdentitySchema.infer

export const GenerateServiceIdentityResponseSchema = type({
  'identity?': ServiceIdentitySchema.describe('ServiceIdentity that was created or retrieved.'),
})
  .describe('Response for GenerateServiceIdentity.')
  .configure({ ref: 'GenerateServiceIdentityResponse' })

export type GenerateServiceIdentityResponse = typeof GenerateServiceIdentityResponseSchema.infer

export const GetGuestAttributesRequestSchema = type({
  'queryPath?': type('string').describe('The guest attributes path to be queried.'),
  'workerIds?': type('string[]').describe(
    "The 0-based worker ID. If it is empty, all workers' GuestAttributes will be returned.",
  ),
})
  .describe('Request for GetGuestAttributes.')
  .configure({ ref: 'GetGuestAttributesRequest' })

export type GetGuestAttributesRequest = typeof GetGuestAttributesRequestSchema.infer

export const GuestAttributesEntrySchema = type({
  'key?': type('string').describe('Key for the guest attribute entry.'),
  'namespace?': type('string').describe('Namespace for the guest attribute entry.'),
  'value?': type('string').describe('Value for the guest attribute entry.'),
})
  .describe('A guest attributes namespace/key/value entry.')
  .configure({ ref: 'GuestAttributesEntry' })

export type GuestAttributesEntry = typeof GuestAttributesEntrySchema.infer

export const GuestAttributesValueSchema = type({
  'items?': type(GuestAttributesEntrySchema)
    .array()
    .describe('The list of guest attributes entries.'),
})
  .describe('Array of guest attribute namespace/key/value tuples.')
  .configure({ ref: 'GuestAttributesValue' })

export type GuestAttributesValue = typeof GuestAttributesValueSchema.infer

export const GuestAttributesSchema = type({
  'queryPath?': type('string').describe(
    "The path to be queried. This can be the default namespace ('/') or a nested namespace ('/\\/') or a specified key ('/\\/\\')",
  ),
  'queryValue?': GuestAttributesValueSchema.describe('The value of the requested queried path.'),
})
  .describe('A guest attributes.')
  .configure({ ref: 'GuestAttributes' })

export type GuestAttributes = typeof GuestAttributesSchema.infer

export const GetGuestAttributesResponseSchema = type({
  'guestAttributes?': type(GuestAttributesSchema)
    .array()
    .describe('The guest attributes for the TPU workers.'),
})
  .describe('Response for GetGuestAttributes.')
  .configure({ ref: 'GetGuestAttributesResponse' })

export type GetGuestAttributesResponse = typeof GetGuestAttributesResponseSchema.infer

export const ListAcceleratorTypesResponseSchema = type({
  'acceleratorTypes?': type(AcceleratorTypeSchema).array().describe('The listed nodes.'),
  'nextPageToken?': type('string').describe('The next page token or empty if none.'),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
})
  .describe('Response for ListAcceleratorTypes.')
  .configure({ ref: 'ListAcceleratorTypesResponse' })

export type ListAcceleratorTypesResponse = typeof ListAcceleratorTypesResponseSchema.infer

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

export const NetworkConfigSchema = type({
  'canIpForward?': type('boolean').describe(
    'Allows the TPU node to send and receive packets with non-matching destination or source IPs. This is required if you plan to use the TPU workers to forward routes.',
  ),
  'enableExternalIps?': type('boolean').describe(
    'Indicates that external IP addresses would be associated with the TPU workers. If set to false, the specified subnetwork or network should have Private Google Access enabled.',
  ),
  'network?': type('string').describe(
    'The name of the network for the TPU node. It must be a preexisting Google Compute Engine network. If none is provided, "default" will be used.',
  ),
  'subnetwork?': type('string').describe(
    'The name of the subnetwork for the TPU node. It must be a preexisting Google Compute Engine subnetwork. If none is provided, "default" will be used.',
  ),
})
  .describe('Network related configurations.')
  .configure({ ref: 'NetworkConfig' })

export type NetworkConfig = typeof NetworkConfigSchema.infer

export const NetworkEndpointSchema = type({
  'accessConfig?': AccessConfigSchema.describe('The access config for the TPU worker.'),
  'ipAddress?': type('string').describe('The internal IP address of this network endpoint.'),
  'port?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The port of this network endpoint.',
  ),
})
  .describe('A network endpoint over which a TPU worker can be reached.')
  .configure({ ref: 'NetworkEndpoint' })

export type NetworkEndpoint = typeof NetworkEndpointSchema.infer

export const SchedulingConfigSchema = type({
  'preemptible?': type('boolean').describe('Defines whether the node is preemptible.'),
  'reserved?': type('boolean').describe('Whether the node is created under a reservation.'),
})
  .describe('Sets the scheduling options for this node.')
  .configure({ ref: 'SchedulingConfig' })

export type SchedulingConfig = typeof SchedulingConfigSchema.infer

export const ServiceAccountSchema = type({
  'email?': type('string').describe(
    'Email address of the service account. If empty, default Compute service account will be used.',
  ),
  'scope?': type('string[]').describe(
    'The list of scopes to be made available for this service account. If empty, access to all Cloud APIs will be allowed.',
  ),
})
  .describe('A service account.')
  .configure({ ref: 'ServiceAccount' })

export type ServiceAccount = typeof ServiceAccountSchema.infer

export const ShieldedInstanceConfigSchema = type({
  'enableSecureBoot?': type('boolean').describe(
    'Defines whether the instance has Secure Boot enabled.',
  ),
})
  .describe('A set of Shielded Instance options.')
  .configure({ ref: 'ShieldedInstanceConfig' })

export type ShieldedInstanceConfig = typeof ShieldedInstanceConfigSchema.infer

export const SymptomSchema = type({
  'createTime?': type('string').describe('Timestamp when the Symptom is created.'),
  'details?': type('string').describe('Detailed information of the current Symptom.'),
  'symptomType?': type(
    "'SYMPTOM_TYPE_UNSPECIFIED' | 'LOW_MEMORY' | 'OUT_OF_MEMORY' | 'EXECUTE_TIMED_OUT' | 'MESH_BUILD_FAIL' | 'HBM_OUT_OF_MEMORY' | 'PROJECT_ABUSE'",
  ).describe('Type of the Symptom.'),
  'workerId?': type('string').describe(
    'A string used to uniquely distinguish a worker within a TPU node.',
  ),
})
  .describe('A Symptom instance.')
  .configure({ ref: 'Symptom' })

export type Symptom = typeof SymptomSchema.infer

export const NodeSchema = type({
  'acceleratorConfig?': AcceleratorConfigSchema.describe('The AccleratorConfig for the TPU Node.'),
  'acceleratorType?': type('string').describe(
    'Required. The type of hardware accelerators associated with this node.',
  ),
  'apiVersion?': type(
    "'API_VERSION_UNSPECIFIED' | 'V1_ALPHA1' | 'V1' | 'V2_ALPHA1' | 'V2'",
  ).describe('Output only. The API version that created this Node.'),
  'cidrBlock?': type('string').describe(
    "The CIDR block that the TPU node will use when selecting an IP address. This CIDR block must be a /29 block; the Compute Engine networks API forbids a smaller block, and using a larger block would be wasteful (a node can only consume one IP address). Errors will occur if the CIDR block has already been used for a currently existing TPU node, the CIDR block conflicts with any subnetworks in the user's provided network, or the provided network is peered with another network that is using that CIDR block.",
  ),
  'createTime?': type('string').describe('Output only. The time when the node was created.'),
  'dataDisks?': type(AttachedDiskSchema)
    .array()
    .describe('The additional data disks for the Node.'),
  'description?': type('string').describe(
    'The user-supplied description of the TPU. Maximum of 512 characters.',
  ),
  'health?': type(
    "'HEALTH_UNSPECIFIED' | 'HEALTHY' | 'TIMEOUT' | 'UNHEALTHY_TENSORFLOW' | 'UNHEALTHY_MAINTENANCE'",
  ).describe('The health status of the TPU node.'),
  'healthDescription?': type('string').describe(
    'Output only. If this field is populated, it contains a description of why the TPU Node is unhealthy.',
  ),
  'id?': type('string').describe('Output only. The unique identifier for the TPU Node.'),
  'labels?': type({ '[string]': 'string' }).describe(
    'Resource labels to represent user-provided metadata.',
  ),
  'metadata?': type({ '[string]': 'string' }).describe(
    'Custom metadata to apply to the TPU Node. Can set startup-script and shutdown-script',
  ),
  'name?': type('string').describe('Output only. Immutable. The name of the TPU.'),
  'networkConfig?': NetworkConfigSchema.describe('Network configurations for the TPU node.'),
  'networkEndpoints?': type(NetworkEndpointSchema)
    .array()
    .describe(
      'Output only. The network endpoints where TPU workers can be accessed and sent work. It is recommended that runtime clients of the node reach out to the 0th entry in this map first.',
    ),
  'runtimeVersion?': type('string').describe('Required. The runtime version running in the Node.'),
  'schedulingConfig?': SchedulingConfigSchema.describe('The scheduling options for this node.'),
  'serviceAccount?': ServiceAccountSchema.describe(
    'The Google Cloud Platform Service Account to be used by the TPU node VMs. If None is specified, the default compute service account will be used.',
  ),
  'shieldedInstanceConfig?': ShieldedInstanceConfigSchema.describe('Shielded Instance options.'),
  'state?': type(
    "'STATE_UNSPECIFIED' | 'CREATING' | 'READY' | 'RESTARTING' | 'REIMAGING' | 'DELETING' | 'REPAIRING' | 'STOPPED' | 'STOPPING' | 'STARTING' | 'PREEMPTED' | 'TERMINATED' | 'HIDING' | 'HIDDEN' | 'UNHIDING'",
  ).describe('Output only. The current state for the TPU Node.'),
  'symptoms?': type(SymptomSchema)
    .array()
    .describe('Output only. The Symptoms that have occurred to the TPU Node.'),
  'tags?': type('string[]').describe(
    'Tags to apply to the TPU Node. Tags are used to identify valid sources or targets for network firewalls.',
  ),
})
  .describe('A TPU instance.')
  .configure({ ref: 'Node' })

export type Node = typeof NodeSchema.infer

export const ListNodesResponseSchema = type({
  'nextPageToken?': type('string').describe('The next page token or empty if none.'),
  'nodes?': type(NodeSchema).array().describe('The listed nodes.'),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
})
  .describe('Response for ListNodes.')
  .configure({ ref: 'ListNodesResponse' })

export type ListNodesResponse = typeof ListNodesResponseSchema.infer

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

export const RuntimeVersionSchema = type({
  'name?': type('string').describe('The resource name.'),
  'version?': type('string').describe('The runtime version.'),
})
  .describe('A runtime version that a Node can be configured with.')
  .configure({ ref: 'RuntimeVersion' })

export type RuntimeVersion = typeof RuntimeVersionSchema.infer

export const ListRuntimeVersionsResponseSchema = type({
  'nextPageToken?': type('string').describe('The next page token or empty if none.'),
  'runtimeVersions?': type(RuntimeVersionSchema).array().describe('The listed nodes.'),
  'unreachable?': type('string[]').describe('Locations that could not be reached.'),
})
  .describe('Response for ListRuntimeVersions.')
  .configure({ ref: 'ListRuntimeVersionsResponse' })

export type ListRuntimeVersionsResponse = typeof ListRuntimeVersionsResponseSchema.infer

export const OperationMetadataSchema = type({
  'apiVersion?': type('string').describe('API version.'),
  'cancelRequested?': type('boolean').describe(
    'Specifies if cancellation was requested for the operation.',
  ),
  'createTime?': type('string').describe('The time the operation was created.'),
  'endTime?': type('string').describe('The time the operation finished running.'),
  'statusDetail?': type('string').describe('Human-readable status of the operation, if any.'),
  'target?': type('string').describe(
    'Target of the operation - for example projects/project-1/connectivityTests/test-1',
  ),
  'verb?': type('string').describe('Name of the verb executed by the operation.'),
})
  .describe('Metadata describing an Operation')
  .configure({ ref: 'OperationMetadata' })

export type OperationMetadata = typeof OperationMetadataSchema.infer

export const StartNodeRequestSchema = type({})
  .describe('Request for StartNode.')
  .configure({ ref: 'StartNodeRequest' })

export type StartNodeRequest = typeof StartNodeRequestSchema.infer

export const StopNodeRequestSchema = type({})
  .describe('Request for StopNode.')
  .configure({ ref: 'StopNodeRequest' })

export type StopNodeRequest = typeof StopNodeRequestSchema.infer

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
