import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AcceleratorConfigSchema = v.pipe(
  v.partial(
    v.object({
      topology: v.pipe(v.string(), v.description('Required. Topology of TPU in chips.')),
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'V2', 'V3', 'V4']),
        v.description('Required. Type of TPU.'),
      ),
    }),
  ),
  v.description('A TPU accelerator configuration.'),
)

export type AcceleratorConfig = v.InferOutput<typeof AcceleratorConfigSchema>

export const AcceleratorTypeSchema = v.pipe(
  v.partial(
    v.object({
      acceleratorConfigs: v.pipe(
        v.array(AcceleratorConfigSchema),
        v.description('The accelerator config.'),
      ),
      name: v.pipe(v.string(), v.description('The resource name.')),
      type: v.pipe(v.string(), v.description('the accelerator type.')),
    }),
  ),
  v.description('A accelerator type that a Node can be configured with.'),
)

export type AcceleratorType = v.InferOutput<typeof AcceleratorTypeSchema>

export const AccessConfigSchema = v.pipe(
  v.partial(
    v.object({
      externalIp: v.pipe(
        v.string(),
        v.description('Output only. An external IP address associated with the TPU worker.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('An access config attached to the TPU worker.'),
)

export type AccessConfig = v.InferOutput<typeof AccessConfigSchema>

export const AttachedDiskSchema = v.pipe(
  v.partial(
    v.object({
      mode: v.pipe(
        v.picklist(['DISK_MODE_UNSPECIFIED', 'READ_WRITE', 'READ_ONLY']),
        v.description(
          'The mode in which to attach this disk. If not specified, the default is READ_WRITE mode. Only applicable to data_disks.',
        ),
      ),
      sourceDisk: v.pipe(
        v.string(),
        v.description(
          'Specifies the full path to an existing disk. For example: "projects/my-project/zones/us-central1-c/disks/my-disk".',
        ),
      ),
    }),
  ),
  v.description('A node-attached disk resource. Next ID: 8;'),
)

export type AttachedDisk = v.InferOutput<typeof AttachedDiskSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const GenerateServiceIdentityRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request for GenerateServiceIdentity.'),
)

export type GenerateServiceIdentityRequest = v.InferOutput<
  typeof GenerateServiceIdentityRequestSchema
>

export const ServiceIdentitySchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(v.string(), v.description('The email address of the service identity.')),
    }),
  ),
  v.description('The per-product per-project service identity for Cloud TPU service.'),
)

export type ServiceIdentity = v.InferOutput<typeof ServiceIdentitySchema>

export const GenerateServiceIdentityResponseSchema = v.pipe(
  v.partial(
    v.object({
      identity: v.pipe(
        ServiceIdentitySchema,
        v.description('ServiceIdentity that was created or retrieved.'),
      ),
    }),
  ),
  v.description('Response for GenerateServiceIdentity.'),
)

export type GenerateServiceIdentityResponse = v.InferOutput<
  typeof GenerateServiceIdentityResponseSchema
>

export const GetGuestAttributesRequestSchema = v.pipe(
  v.partial(
    v.object({
      queryPath: v.pipe(v.string(), v.description('The guest attributes path to be queried.')),
      workerIds: v.pipe(
        v.array(v.string()),
        v.description(
          "The 0-based worker ID. If it is empty, all workers' GuestAttributes will be returned.",
        ),
      ),
    }),
  ),
  v.description('Request for GetGuestAttributes.'),
)

export type GetGuestAttributesRequest = v.InferOutput<typeof GetGuestAttributesRequestSchema>

export const GuestAttributesEntrySchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(v.string(), v.description('Key for the guest attribute entry.')),
      namespace: v.pipe(v.string(), v.description('Namespace for the guest attribute entry.')),
      value: v.pipe(v.string(), v.description('Value for the guest attribute entry.')),
    }),
  ),
  v.description('A guest attributes namespace/key/value entry.'),
)

export type GuestAttributesEntry = v.InferOutput<typeof GuestAttributesEntrySchema>

export const GuestAttributesValueSchema = v.pipe(
  v.partial(
    v.object({
      items: v.pipe(
        v.array(GuestAttributesEntrySchema),
        v.description('The list of guest attributes entries.'),
      ),
    }),
  ),
  v.description('Array of guest attribute namespace/key/value tuples.'),
)

export type GuestAttributesValue = v.InferOutput<typeof GuestAttributesValueSchema>

export const GuestAttributesSchema = v.pipe(
  v.partial(
    v.object({
      queryPath: v.pipe(
        v.string(),
        v.description(
          "The path to be queried. This can be the default namespace ('/') or a nested namespace ('/\\/') or a specified key ('/\\/\\')",
        ),
      ),
      queryValue: v.pipe(
        GuestAttributesValueSchema,
        v.description('The value of the requested queried path.'),
      ),
    }),
  ),
  v.description('A guest attributes.'),
)

export type GuestAttributes = v.InferOutput<typeof GuestAttributesSchema>

export const GetGuestAttributesResponseSchema = v.pipe(
  v.partial(
    v.object({
      guestAttributes: v.pipe(
        v.array(GuestAttributesSchema),
        v.description('The guest attributes for the TPU workers.'),
      ),
    }),
  ),
  v.description('Response for GetGuestAttributes.'),
)

export type GetGuestAttributesResponse = v.InferOutput<typeof GetGuestAttributesResponseSchema>

export const ListAcceleratorTypesResponseSchema = v.pipe(
  v.partial(
    v.object({
      acceleratorTypes: v.pipe(v.array(AcceleratorTypeSchema), v.description('The listed nodes.')),
      nextPageToken: v.pipe(v.string(), v.description('The next page token or empty if none.')),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('Response for ListAcceleratorTypes.'),
)

export type ListAcceleratorTypesResponse = v.InferOutput<typeof ListAcceleratorTypesResponseSchema>

export const LocationSchema = v.pipe(
  v.partial(
    v.object({
      displayName: v.pipe(
        v.string(),
        v.description(
          'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
        ),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
        ),
      ),
      locationId: v.pipe(
        v.string(),
        v.description('The canonical id for this location. For example: `"us-east1"`.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata. For example the available capacity at the given location.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
        ),
      ),
    }),
  ),
  v.description('A resource that represents Google Cloud Platform location.'),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const ListLocationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      locations: v.pipe(
        v.array(LocationSchema),
        v.description('A list of locations that matches the specified filter in the request.'),
      ),
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
    }),
  ),
  v.description('The response message for Locations.ListLocations.'),
)

export type ListLocationsResponse = v.InferOutput<typeof ListLocationsResponseSchema>

export const NetworkConfigSchema = v.pipe(
  v.partial(
    v.object({
      canIpForward: v.pipe(
        v.boolean(),
        v.description(
          'Allows the TPU node to send and receive packets with non-matching destination or source IPs. This is required if you plan to use the TPU workers to forward routes.',
        ),
      ),
      enableExternalIps: v.pipe(
        v.boolean(),
        v.description(
          'Indicates that external IP addresses would be associated with the TPU workers. If set to false, the specified subnetwork or network should have Private Google Access enabled.',
        ),
      ),
      network: v.pipe(
        v.string(),
        v.description(
          'The name of the network for the TPU node. It must be a preexisting Google Compute Engine network. If none is provided, "default" will be used.',
        ),
      ),
      subnetwork: v.pipe(
        v.string(),
        v.description(
          'The name of the subnetwork for the TPU node. It must be a preexisting Google Compute Engine subnetwork. If none is provided, "default" will be used.',
        ),
      ),
    }),
  ),
  v.description('Network related configurations.'),
)

export type NetworkConfig = v.InferOutput<typeof NetworkConfigSchema>

export const NetworkEndpointSchema = v.pipe(
  v.partial(
    v.object({
      accessConfig: v.pipe(
        AccessConfigSchema,
        v.description('The access config for the TPU worker.'),
      ),
      ipAddress: v.pipe(
        v.string(),
        v.description('The internal IP address of this network endpoint.'),
      ),
      port: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The port of this network endpoint.'),
      ),
    }),
  ),
  v.description('A network endpoint over which a TPU worker can be reached.'),
)

export type NetworkEndpoint = v.InferOutput<typeof NetworkEndpointSchema>

export const SchedulingConfigSchema = v.pipe(
  v.partial(
    v.object({
      preemptible: v.pipe(v.boolean(), v.description('Defines whether the node is preemptible.')),
      reserved: v.pipe(
        v.boolean(),
        v.description('Whether the node is created under a reservation.'),
      ),
    }),
  ),
  v.description('Sets the scheduling options for this node.'),
)

export type SchedulingConfig = v.InferOutput<typeof SchedulingConfigSchema>

export const ServiceAccountSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(
        v.string(),
        v.description(
          'Email address of the service account. If empty, default Compute service account will be used.',
        ),
      ),
      scope: v.pipe(
        v.array(v.string()),
        v.description(
          'The list of scopes to be made available for this service account. If empty, access to all Cloud APIs will be allowed.',
        ),
      ),
    }),
  ),
  v.description('A service account.'),
)

export type ServiceAccount = v.InferOutput<typeof ServiceAccountSchema>

export const ShieldedInstanceConfigSchema = v.pipe(
  v.partial(
    v.object({
      enableSecureBoot: v.pipe(
        v.boolean(),
        v.description('Defines whether the instance has Secure Boot enabled.'),
      ),
    }),
  ),
  v.description('A set of Shielded Instance options.'),
)

export type ShieldedInstanceConfig = v.InferOutput<typeof ShieldedInstanceConfigSchema>

export const SymptomSchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(v.string(), v.description('Timestamp when the Symptom is created.')),
      details: v.pipe(v.string(), v.description('Detailed information of the current Symptom.')),
      symptomType: v.pipe(
        v.picklist([
          'SYMPTOM_TYPE_UNSPECIFIED',
          'LOW_MEMORY',
          'OUT_OF_MEMORY',
          'EXECUTE_TIMED_OUT',
          'MESH_BUILD_FAIL',
          'HBM_OUT_OF_MEMORY',
          'PROJECT_ABUSE',
        ]),
        v.description('Type of the Symptom.'),
      ),
      workerId: v.pipe(
        v.string(),
        v.description('A string used to uniquely distinguish a worker within a TPU node.'),
      ),
    }),
  ),
  v.description('A Symptom instance.'),
)

export type Symptom = v.InferOutput<typeof SymptomSchema>

export const NodeSchema = v.pipe(
  v.partial(
    v.object({
      acceleratorConfig: v.pipe(
        AcceleratorConfigSchema,
        v.description('The AccleratorConfig for the TPU Node.'),
      ),
      acceleratorType: v.pipe(
        v.string(),
        v.description('Required. The type of hardware accelerators associated with this node.'),
      ),
      apiVersion: v.pipe(
        v.picklist(['API_VERSION_UNSPECIFIED', 'V1_ALPHA1', 'V1', 'V2_ALPHA1', 'V2']),
        v.description('Output only. The API version that created this Node.'),
        v.metadata({ readOnly: true }),
      ),
      cidrBlock: v.pipe(
        v.string(),
        v.description(
          "The CIDR block that the TPU node will use when selecting an IP address. This CIDR block must be a /29 block; the Compute Engine networks API forbids a smaller block, and using a larger block would be wasteful (a node can only consume one IP address). Errors will occur if the CIDR block has already been used for a currently existing TPU node, the CIDR block conflicts with any subnetworks in the user's provided network, or the provided network is peered with another network that is using that CIDR block.",
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the node was created.'),
        v.metadata({ readOnly: true }),
      ),
      dataDisks: v.pipe(
        v.array(AttachedDiskSchema),
        v.description('The additional data disks for the Node.'),
      ),
      description: v.pipe(
        v.string(),
        v.description('The user-supplied description of the TPU. Maximum of 512 characters.'),
      ),
      health: v.pipe(
        v.picklist([
          'HEALTH_UNSPECIFIED',
          'HEALTHY',
          'TIMEOUT',
          'UNHEALTHY_TENSORFLOW',
          'UNHEALTHY_MAINTENANCE',
        ]),
        v.description('The health status of the TPU node.'),
      ),
      healthDescription: v.pipe(
        v.string(),
        v.description(
          'Output only. If this field is populated, it contains a description of why the TPU Node is unhealthy.',
        ),
        v.metadata({ readOnly: true }),
      ),
      id: v.pipe(
        v.string(),
        v.description('Output only. The unique identifier for the TPU Node.'),
        v.metadata({ readOnly: true }),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Resource labels to represent user-provided metadata.'),
      ),
      metadata: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Custom metadata to apply to the TPU Node. Can set startup-script and shutdown-script',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. Immutable. The name of the TPU.'),
        v.metadata({ readOnly: true }),
      ),
      networkConfig: v.pipe(
        NetworkConfigSchema,
        v.description('Network configurations for the TPU node.'),
      ),
      networkEndpoints: v.pipe(
        v.array(NetworkEndpointSchema),
        v.description(
          'Output only. The network endpoints where TPU workers can be accessed and sent work. It is recommended that runtime clients of the node reach out to the 0th entry in this map first.',
        ),
        v.metadata({ readOnly: true }),
      ),
      runtimeVersion: v.pipe(
        v.string(),
        v.description('Required. The runtime version running in the Node.'),
      ),
      schedulingConfig: v.pipe(
        SchedulingConfigSchema,
        v.description('The scheduling options for this node.'),
      ),
      serviceAccount: v.pipe(
        ServiceAccountSchema,
        v.description(
          'The Google Cloud Platform Service Account to be used by the TPU node VMs. If None is specified, the default compute service account will be used.',
        ),
      ),
      shieldedInstanceConfig: v.pipe(
        ShieldedInstanceConfigSchema,
        v.description('Shielded Instance options.'),
      ),
      state: v.pipe(
        v.picklist([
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
        ]),
        v.description('Output only. The current state for the TPU Node.'),
        v.metadata({ readOnly: true }),
      ),
      symptoms: v.pipe(
        v.array(SymptomSchema),
        v.description('Output only. The Symptoms that have occurred to the TPU Node.'),
        v.metadata({ readOnly: true }),
      ),
      tags: v.pipe(
        v.array(v.string()),
        v.description(
          'Tags to apply to the TPU Node. Tags are used to identify valid sources or targets for network firewalls.',
        ),
      ),
    }),
  ),
  v.description('A TPU instance.'),
)

export type Node = v.InferOutput<typeof NodeSchema>

export const ListNodesResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('The next page token or empty if none.')),
      nodes: v.pipe(v.array(NodeSchema), v.description('The listed nodes.')),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('Response for ListNodes.'),
)

export type ListNodesResponse = v.InferOutput<typeof ListNodesResponseSchema>

export const StatusSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The status code, which should be an enum value of google.rpc.Code.'),
      ),
      details: v.pipe(
        v.array(
          v.record(
            v.string(),
            v.pipe(
              v.any(),
              v.description('Properties of the object. Contains field @type with type URL.'),
            ),
          ),
        ),
        v.description(
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
        ),
      ),
    }),
  ),
  v.description(
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  ),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const OperationSchema = v.pipe(
  v.partial(
    v.object({
      done: v.pipe(
        v.boolean(),
        v.description(
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
        ),
      ),
      error: v.pipe(
        StatusSchema,
        v.description('The error result of the operation in case of failure or cancellation.'),
      ),
      metadata: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
        ),
      ),
      response: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.any(),
            v.description('Properties of the object. Contains field @type with type URL.'),
          ),
        ),
        v.description(
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
        ),
      ),
    }),
  ),
  v.description(
    'This resource represents a long-running operation that is the result of a network API call.',
  ),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const ListOperationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('The standard List next-page token.')),
      operations: v.pipe(
        v.array(OperationSchema),
        v.description('A list of operations that matches the specified filter in the request.'),
      ),
    }),
  ),
  v.description('The response message for Operations.ListOperations.'),
)

export type ListOperationsResponse = v.InferOutput<typeof ListOperationsResponseSchema>

export const RuntimeVersionSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('The resource name.')),
      version: v.pipe(v.string(), v.description('The runtime version.')),
    }),
  ),
  v.description('A runtime version that a Node can be configured with.'),
)

export type RuntimeVersion = v.InferOutput<typeof RuntimeVersionSchema>

export const ListRuntimeVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(v.string(), v.description('The next page token or empty if none.')),
      runtimeVersions: v.pipe(v.array(RuntimeVersionSchema), v.description('The listed nodes.')),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('Response for ListRuntimeVersions.'),
)

export type ListRuntimeVersionsResponse = v.InferOutput<typeof ListRuntimeVersionsResponseSchema>

export const OperationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      apiVersion: v.pipe(v.string(), v.description('API version.')),
      cancelRequested: v.pipe(
        v.boolean(),
        v.description('Specifies if cancellation was requested for the operation.'),
      ),
      createTime: v.pipe(v.string(), v.description('The time the operation was created.')),
      endTime: v.pipe(v.string(), v.description('The time the operation finished running.')),
      statusDetail: v.pipe(
        v.string(),
        v.description('Human-readable status of the operation, if any.'),
      ),
      target: v.pipe(
        v.string(),
        v.description(
          'Target of the operation - for example projects/project-1/connectivityTests/test-1',
        ),
      ),
      verb: v.pipe(v.string(), v.description('Name of the verb executed by the operation.')),
    }),
  ),
  v.description('Metadata describing an Operation'),
)

export type OperationMetadata = v.InferOutput<typeof OperationMetadataSchema>

export const StartNodeRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request for StartNode.'),
)

export type StartNodeRequest = v.InferOutput<typeof StartNodeRequestSchema>

export const StopNodeRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Request for StopNode.'),
)

export type StopNodeRequest = v.InferOutput<typeof StopNodeRequestSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: RuntimeVersionSchema,
})

export const deleteV2NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const patchV2NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: NodeSchema,
  response: OperationSchema,
})

export const getV2NameLocationsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListLocationsResponseSchema,
})

export const getV2NameOperationsHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListOperationsResponseSchema,
})

export const postV2NameCancelHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const postV2NameGetGuestAttributesHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GetGuestAttributesRequestSchema,
  response: GetGuestAttributesResponseSchema,
})

export const postV2NameStartHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: StartNodeRequestSchema,
  response: OperationSchema,
})

export const postV2NameStopHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: StopNodeRequestSchema,
  response: OperationSchema,
})

export const getV2ParentAcceleratorTypesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListAcceleratorTypesResponseSchema,
})

export const getV2ParentNodesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListNodesResponseSchema,
})

export const postV2ParentNodesHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      nodeId: v.string(),
    }),
  ),
  json: NodeSchema,
  response: OperationSchema,
})

export const getV2ParentRuntimeVersionsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      orderBy: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListRuntimeVersionsResponseSchema,
})

export const postV2ParentGenerateServiceIdentityHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: GenerateServiceIdentityRequestSchema,
  response: GenerateServiceIdentityResponseSchema,
})
