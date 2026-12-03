import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AcceleratorConfigSchema = z
  .object({
    topology: z
      .string()
      .meta({ description: 'Required. Topology of TPU in chips.' })
      .exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'V2', 'V3', 'V4'])
      .meta({ description: 'Required. Type of TPU.' })
      .exactOptional(),
  })
  .meta({ description: 'A TPU accelerator configuration.' })

export type AcceleratorConfig = z.infer<typeof AcceleratorConfigSchema>

export const AcceleratorTypeSchema = z
  .object({
    acceleratorConfigs: z
      .array(AcceleratorConfigSchema)
      .meta({ description: 'The accelerator config.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The resource name.' }).exactOptional(),
    type: z.string().meta({ description: 'the accelerator type.' }).exactOptional(),
  })
  .meta({ description: 'A accelerator type that a Node can be configured with.' })

export type AcceleratorType = z.infer<typeof AcceleratorTypeSchema>

export const AccessConfigSchema = z
  .object({
    externalIp: z
      .string()
      .meta({
        description: 'Output only. An external IP address associated with the TPU worker.',
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({ description: 'An access config attached to the TPU worker.' })

export type AccessConfig = z.infer<typeof AccessConfigSchema>

export const AttachedDiskSchema = z
  .object({
    mode: z
      .enum(['DISK_MODE_UNSPECIFIED', 'READ_WRITE', 'READ_ONLY'])
      .meta({
        description:
          'The mode in which to attach this disk. If not specified, the default is READ_WRITE mode. Only applicable to data_disks.',
      })
      .exactOptional(),
    sourceDisk: z
      .string()
      .meta({
        description:
          'Specifies the full path to an existing disk. For example: "projects/my-project/zones/us-central1-c/disks/my-disk".',
      })
      .exactOptional(),
  })
  .meta({ description: 'A node-attached disk resource. Next ID: 8;' })

export type AttachedDisk = z.infer<typeof AttachedDiskSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const GenerateServiceIdentityRequestSchema = z
  .object({})
  .meta({ description: 'Request for GenerateServiceIdentity.' })

export type GenerateServiceIdentityRequest = z.infer<typeof GenerateServiceIdentityRequestSchema>

export const ServiceIdentitySchema = z
  .object({
    email: z
      .string()
      .meta({ description: 'The email address of the service identity.' })
      .exactOptional(),
  })
  .meta({ description: 'The per-product per-project service identity for Cloud TPU service.' })

export type ServiceIdentity = z.infer<typeof ServiceIdentitySchema>

export const GenerateServiceIdentityResponseSchema = z
  .object({
    identity: ServiceIdentitySchema.meta({
      description: 'ServiceIdentity that was created or retrieved.',
    }).exactOptional(),
  })
  .meta({ description: 'Response for GenerateServiceIdentity.' })

export type GenerateServiceIdentityResponse = z.infer<typeof GenerateServiceIdentityResponseSchema>

export const GetGuestAttributesRequestSchema = z
  .object({
    queryPath: z
      .string()
      .meta({ description: 'The guest attributes path to be queried.' })
      .exactOptional(),
    workerIds: z
      .array(z.string())
      .meta({
        description:
          "The 0-based worker ID. If it is empty, all workers' GuestAttributes will be returned.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Request for GetGuestAttributes.' })

export type GetGuestAttributesRequest = z.infer<typeof GetGuestAttributesRequestSchema>

export const GuestAttributesEntrySchema = z
  .object({
    key: z.string().meta({ description: 'Key for the guest attribute entry.' }).exactOptional(),
    namespace: z
      .string()
      .meta({ description: 'Namespace for the guest attribute entry.' })
      .exactOptional(),
    value: z.string().meta({ description: 'Value for the guest attribute entry.' }).exactOptional(),
  })
  .meta({ description: 'A guest attributes namespace/key/value entry.' })

export type GuestAttributesEntry = z.infer<typeof GuestAttributesEntrySchema>

export const GuestAttributesValueSchema = z
  .object({
    items: z
      .array(GuestAttributesEntrySchema)
      .meta({ description: 'The list of guest attributes entries.' })
      .exactOptional(),
  })
  .meta({ description: 'Array of guest attribute namespace/key/value tuples.' })

export type GuestAttributesValue = z.infer<typeof GuestAttributesValueSchema>

export const GuestAttributesSchema = z
  .object({
    queryPath: z
      .string()
      .meta({
        description:
          "The path to be queried. This can be the default namespace ('/') or a nested namespace ('/\\/') or a specified key ('/\\/\\')",
      })
      .exactOptional(),
    queryValue: GuestAttributesValueSchema.meta({
      description: 'The value of the requested queried path.',
    }).exactOptional(),
  })
  .meta({ description: 'A guest attributes.' })

export type GuestAttributes = z.infer<typeof GuestAttributesSchema>

export const GetGuestAttributesResponseSchema = z
  .object({
    guestAttributes: z
      .array(GuestAttributesSchema)
      .meta({ description: 'The guest attributes for the TPU workers.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for GetGuestAttributes.' })

export type GetGuestAttributesResponse = z.infer<typeof GetGuestAttributesResponseSchema>

export const ListAcceleratorTypesResponseSchema = z
  .object({
    acceleratorTypes: z
      .array(AcceleratorTypeSchema)
      .meta({ description: 'The listed nodes.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'The next page token or empty if none.' })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListAcceleratorTypes.' })

export type ListAcceleratorTypesResponse = z.infer<typeof ListAcceleratorTypesResponseSchema>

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

export type ListLocationsResponse = z.infer<typeof ListLocationsResponseSchema>

export const NetworkConfigSchema = z
  .object({
    canIpForward: z
      .boolean()
      .meta({
        description:
          'Allows the TPU node to send and receive packets with non-matching destination or source IPs. This is required if you plan to use the TPU workers to forward routes.',
      })
      .exactOptional(),
    enableExternalIps: z
      .boolean()
      .meta({
        description:
          'Indicates that external IP addresses would be associated with the TPU workers. If set to false, the specified subnetwork or network should have Private Google Access enabled.',
      })
      .exactOptional(),
    network: z
      .string()
      .meta({
        description:
          'The name of the network for the TPU node. It must be a preexisting Google Compute Engine network. If none is provided, "default" will be used.',
      })
      .exactOptional(),
    subnetwork: z
      .string()
      .meta({
        description:
          'The name of the subnetwork for the TPU node. It must be a preexisting Google Compute Engine subnetwork. If none is provided, "default" will be used.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Network related configurations.' })

export type NetworkConfig = z.infer<typeof NetworkConfigSchema>

export const NetworkEndpointSchema = z
  .object({
    accessConfig: AccessConfigSchema.meta({
      description: 'The access config for the TPU worker.',
    }).exactOptional(),
    ipAddress: z
      .string()
      .meta({ description: 'The internal IP address of this network endpoint.' })
      .exactOptional(),
    port: z.int32().meta({ description: 'The port of this network endpoint.' }).exactOptional(),
  })
  .meta({ description: 'A network endpoint over which a TPU worker can be reached.' })

export type NetworkEndpoint = z.infer<typeof NetworkEndpointSchema>

export const SchedulingConfigSchema = z
  .object({
    preemptible: z
      .boolean()
      .meta({ description: 'Defines whether the node is preemptible.' })
      .exactOptional(),
    reserved: z
      .boolean()
      .meta({ description: 'Whether the node is created under a reservation.' })
      .exactOptional(),
  })
  .meta({ description: 'Sets the scheduling options for this node.' })

export type SchedulingConfig = z.infer<typeof SchedulingConfigSchema>

export const ServiceAccountSchema = z
  .object({
    email: z
      .string()
      .meta({
        description:
          'Email address of the service account. If empty, default Compute service account will be used.',
      })
      .exactOptional(),
    scope: z
      .array(z.string())
      .meta({
        description:
          'The list of scopes to be made available for this service account. If empty, access to all Cloud APIs will be allowed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A service account.' })

export type ServiceAccount = z.infer<typeof ServiceAccountSchema>

export const ShieldedInstanceConfigSchema = z
  .object({
    enableSecureBoot: z
      .boolean()
      .meta({ description: 'Defines whether the instance has Secure Boot enabled.' })
      .exactOptional(),
  })
  .meta({ description: 'A set of Shielded Instance options.' })

export type ShieldedInstanceConfig = z.infer<typeof ShieldedInstanceConfigSchema>

export const SymptomSchema = z
  .object({
    createTime: z
      .string()
      .meta({ description: 'Timestamp when the Symptom is created.' })
      .exactOptional(),
    details: z
      .string()
      .meta({ description: 'Detailed information of the current Symptom.' })
      .exactOptional(),
    symptomType: z
      .enum([
        'SYMPTOM_TYPE_UNSPECIFIED',
        'LOW_MEMORY',
        'OUT_OF_MEMORY',
        'EXECUTE_TIMED_OUT',
        'MESH_BUILD_FAIL',
        'HBM_OUT_OF_MEMORY',
        'PROJECT_ABUSE',
      ])
      .meta({ description: 'Type of the Symptom.' })
      .exactOptional(),
    workerId: z
      .string()
      .meta({ description: 'A string used to uniquely distinguish a worker within a TPU node.' })
      .exactOptional(),
  })
  .meta({ description: 'A Symptom instance.' })

export type Symptom = z.infer<typeof SymptomSchema>

export const NodeSchema = z
  .object({
    acceleratorConfig: AcceleratorConfigSchema.meta({
      description: 'The AccleratorConfig for the TPU Node.',
    }).exactOptional(),
    acceleratorType: z
      .string()
      .meta({
        description: 'Required. The type of hardware accelerators associated with this node.',
      })
      .exactOptional(),
    apiVersion: z
      .enum(['API_VERSION_UNSPECIFIED', 'V1_ALPHA1', 'V1', 'V2_ALPHA1', 'V2'])
      .meta({ description: 'Output only. The API version that created this Node.', readOnly: true })
      .exactOptional(),
    cidrBlock: z
      .string()
      .meta({
        description:
          "The CIDR block that the TPU node will use when selecting an IP address. This CIDR block must be a /29 block; the Compute Engine networks API forbids a smaller block, and using a larger block would be wasteful (a node can only consume one IP address). Errors will occur if the CIDR block has already been used for a currently existing TPU node, the CIDR block conflicts with any subnetworks in the user's provided network, or the provided network is peered with another network that is using that CIDR block.",
      })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'Output only. The time when the node was created.', readOnly: true })
      .exactOptional(),
    dataDisks: z
      .array(AttachedDiskSchema)
      .meta({ description: 'The additional data disks for the Node.' })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'The user-supplied description of the TPU. Maximum of 512 characters.' })
      .exactOptional(),
    health: z
      .enum([
        'HEALTH_UNSPECIFIED',
        'HEALTHY',
        'TIMEOUT',
        'UNHEALTHY_TENSORFLOW',
        'UNHEALTHY_MAINTENANCE',
      ])
      .meta({ description: 'The health status of the TPU node.' })
      .exactOptional(),
    healthDescription: z
      .string()
      .meta({
        description:
          'Output only. If this field is populated, it contains a description of why the TPU Node is unhealthy.',
        readOnly: true,
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Output only. The unique identifier for the TPU Node.', readOnly: true })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'Resource labels to represent user-provided metadata.' })
      .exactOptional(),
    metadata: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Custom metadata to apply to the TPU Node. Can set startup-script and shutdown-script',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. Immutable. The name of the TPU.', readOnly: true })
      .exactOptional(),
    networkConfig: NetworkConfigSchema.meta({
      description: 'Network configurations for the TPU node.',
    }).exactOptional(),
    networkEndpoints: z
      .array(NetworkEndpointSchema)
      .meta({
        description:
          'Output only. The network endpoints where TPU workers can be accessed and sent work. It is recommended that runtime clients of the node reach out to the 0th entry in this map first.',
        readOnly: true,
      })
      .exactOptional(),
    runtimeVersion: z
      .string()
      .meta({ description: 'Required. The runtime version running in the Node.' })
      .exactOptional(),
    schedulingConfig: SchedulingConfigSchema.meta({
      description: 'The scheduling options for this node.',
    }).exactOptional(),
    serviceAccount: ServiceAccountSchema.meta({
      description:
        'The Google Cloud Platform Service Account to be used by the TPU node VMs. If None is specified, the default compute service account will be used.',
    }).exactOptional(),
    shieldedInstanceConfig: ShieldedInstanceConfigSchema.meta({
      description: 'Shielded Instance options.',
    }).exactOptional(),
    state: z
      .enum([
        'STATE_UNSPECIFIED',
        'CREATING',
        'READY',
        'RESTARTING',
        'REIMAGING',
        'DELETING',
        'REPAIRING',
        'STOPPED',
        'STOPPING',
        'STARTING',
        'PREEMPTED',
        'TERMINATED',
        'HIDING',
        'HIDDEN',
        'UNHIDING',
      ])
      .meta({ description: 'Output only. The current state for the TPU Node.', readOnly: true })
      .exactOptional(),
    symptoms: z
      .array(SymptomSchema)
      .meta({
        description: 'Output only. The Symptoms that have occurred to the TPU Node.',
        readOnly: true,
      })
      .exactOptional(),
    tags: z
      .array(z.string())
      .meta({
        description:
          'Tags to apply to the TPU Node. Tags are used to identify valid sources or targets for network firewalls.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A TPU instance.' })

export type Node = z.infer<typeof NodeSchema>

export const ListNodesResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The next page token or empty if none.' })
      .exactOptional(),
    nodes: z.array(NodeSchema).meta({ description: 'The listed nodes.' }).exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListNodes.' })

export type ListNodesResponse = z.infer<typeof ListNodesResponseSchema>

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

export const RuntimeVersionSchema = z
  .object({
    name: z.string().meta({ description: 'The resource name.' }).exactOptional(),
    version: z.string().meta({ description: 'The runtime version.' }).exactOptional(),
  })
  .meta({ description: 'A runtime version that a Node can be configured with.' })

export type RuntimeVersion = z.infer<typeof RuntimeVersionSchema>

export const ListRuntimeVersionsResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'The next page token or empty if none.' })
      .exactOptional(),
    runtimeVersions: z
      .array(RuntimeVersionSchema)
      .meta({ description: 'The listed nodes.' })
      .exactOptional(),
    unreachable: z
      .array(z.string())
      .meta({ description: 'Locations that could not be reached.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for ListRuntimeVersions.' })

export type ListRuntimeVersionsResponse = z.infer<typeof ListRuntimeVersionsResponseSchema>

export const OperationMetadataSchema = z
  .object({
    apiVersion: z.string().meta({ description: 'API version.' }).exactOptional(),
    cancelRequested: z
      .boolean()
      .meta({ description: 'Specifies if cancellation was requested for the operation.' })
      .exactOptional(),
    createTime: z
      .string()
      .meta({ description: 'The time the operation was created.' })
      .exactOptional(),
    endTime: z
      .string()
      .meta({ description: 'The time the operation finished running.' })
      .exactOptional(),
    statusDetail: z
      .string()
      .meta({ description: 'Human-readable status of the operation, if any.' })
      .exactOptional(),
    target: z
      .string()
      .meta({
        description:
          'Target of the operation - for example projects/project-1/connectivityTests/test-1',
      })
      .exactOptional(),
    verb: z
      .string()
      .meta({ description: 'Name of the verb executed by the operation.' })
      .exactOptional(),
  })
  .meta({ description: 'Metadata describing an Operation' })

export type OperationMetadata = z.infer<typeof OperationMetadataSchema>

export const StartNodeRequestSchema = z.object({}).meta({ description: 'Request for StartNode.' })

export type StartNodeRequest = z.infer<typeof StartNodeRequestSchema>

export const StopNodeRequestSchema = z.object({}).meta({ description: 'Request for StopNode.' })

export type StopNodeRequest = z.infer<typeof StopNodeRequestSchema>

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

export const getV2NameHandler = defineHandler({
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
  response: RuntimeVersionSchema,
})

export const deleteV2NameHandler = defineHandler({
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

export const patchV2NameHandler = defineHandler({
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
    updateMask: z.string().exactOptional(),
  }),
  json: NodeSchema,
  response: OperationSchema,
})

export const getV2NameLocationsHandler = defineHandler({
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
  response: ListLocationsResponseSchema,
})

export const getV2NameOperationsHandler = defineHandler({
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
  response: ListOperationsResponseSchema,
})

export const postV2NameCancelHandler = defineHandler({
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

export const postV2NameGetGuestAttributesHandler = defineHandler({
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
  json: GetGuestAttributesRequestSchema,
  response: GetGuestAttributesResponseSchema,
})

export const postV2NameStartHandler = defineHandler({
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
  json: StartNodeRequestSchema,
  response: OperationSchema,
})

export const postV2NameStopHandler = defineHandler({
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
  json: StopNodeRequestSchema,
  response: OperationSchema,
})

export const getV2ParentAcceleratorTypesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListAcceleratorTypesResponseSchema,
})

export const getV2ParentNodesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListNodesResponseSchema,
})

export const postV2ParentNodesHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    nodeId: z.string().exactOptional(),
  }),
  json: NodeSchema,
  response: OperationSchema,
})

export const getV2ParentRuntimeVersionsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
    orderBy: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListRuntimeVersionsResponseSchema,
})

export const postV2ParentGenerateServiceIdentityHandler = defineHandler({
  param: z.object({ parent: z.string() }),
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
  json: GenerateServiceIdentityRequestSchema,
  response: GenerateServiceIdentityResponseSchema,
})
