import { t } from 'elysia'

export const AcceleratorConfigSchema = t.Object(
  {
    topology: t.Optional(t.String({ description: 'Required. Topology of TPU in chips.' })),
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'V2', 'V3', 'V4'], {
        description: 'Required. Type of TPU.',
        default: undefined,
      }),
    ),
  },
  { description: 'A TPU accelerator configuration.' },
)

export const AcceleratorTypeSchema = t.Object(
  {
    acceleratorConfigs: t.Optional(
      t.Array(AcceleratorConfigSchema, { description: 'The accelerator config.' }),
    ),
    name: t.Optional(t.String({ description: 'The resource name.' })),
    type: t.Optional(t.String({ description: 'the accelerator type.' })),
  },
  { description: 'A accelerator type that a Node can be configured with.' },
)

export const AccessConfigSchema = t.Object(
  {
    externalIp: t.ReadonlyOptional(
      t.String({
        description: 'Output only. An external IP address associated with the TPU worker.',
        readOnly: true,
      }),
    ),
  },
  { description: 'An access config attached to the TPU worker.' },
)

export const AttachedDiskSchema = t.Object(
  {
    mode: t.Optional(
      t.UnionEnum(['DISK_MODE_UNSPECIFIED', 'READ_WRITE', 'READ_ONLY'], {
        description:
          'The mode in which to attach this disk. If not specified, the default is READ_WRITE mode. Only applicable to data_disks.',
        default: undefined,
      }),
    ),
    sourceDisk: t.Optional(
      t.String({
        description:
          'Specifies the full path to an existing disk. For example: "projects/my-project/zones/us-central1-c/disks/my-disk".',
      }),
    ),
  },
  { description: 'A node-attached disk resource. Next ID: 8;' },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const GenerateServiceIdentityRequestSchema = t.Object(
  {},
  { description: 'Request for GenerateServiceIdentity.' },
)

export const ServiceIdentitySchema = t.Object(
  { email: t.Optional(t.String({ description: 'The email address of the service identity.' })) },
  { description: 'The per-product per-project service identity for Cloud TPU service.' },
)

export const GenerateServiceIdentityResponseSchema = t.Object(
  { identity: t.Optional(ServiceIdentitySchema) },
  { description: 'Response for GenerateServiceIdentity.' },
)

export const GetGuestAttributesRequestSchema = t.Object(
  {
    queryPath: t.Optional(t.String({ description: 'The guest attributes path to be queried.' })),
    workerIds: t.Optional(
      t.Array(t.String(), {
        description:
          "The 0-based worker ID. If it is empty, all workers' GuestAttributes will be returned.",
      }),
    ),
  },
  { description: 'Request for GetGuestAttributes.' },
)

export const GuestAttributesEntrySchema = t.Object(
  {
    key: t.Optional(t.String({ description: 'Key for the guest attribute entry.' })),
    namespace: t.Optional(t.String({ description: 'Namespace for the guest attribute entry.' })),
    value: t.Optional(t.String({ description: 'Value for the guest attribute entry.' })),
  },
  { description: 'A guest attributes namespace/key/value entry.' },
)

export const GuestAttributesValueSchema = t.Object(
  {
    items: t.Optional(
      t.Array(GuestAttributesEntrySchema, { description: 'The list of guest attributes entries.' }),
    ),
  },
  { description: 'Array of guest attribute namespace/key/value tuples.' },
)

export const GuestAttributesSchema = t.Object(
  {
    queryPath: t.Optional(
      t.String({
        description:
          "The path to be queried. This can be the default namespace ('/') or a nested namespace ('/\\/') or a specified key ('/\\/\\')",
      }),
    ),
    queryValue: t.Optional(GuestAttributesValueSchema),
  },
  { description: 'A guest attributes.' },
)

export const GetGuestAttributesResponseSchema = t.Object(
  {
    guestAttributes: t.Optional(
      t.Array(GuestAttributesSchema, { description: 'The guest attributes for the TPU workers.' }),
    ),
  },
  { description: 'Response for GetGuestAttributes.' },
)

export const ListAcceleratorTypesResponseSchema = t.Object(
  {
    acceleratorTypes: t.Optional(
      t.Array(AcceleratorTypeSchema, { description: 'The listed nodes.' }),
    ),
    nextPageToken: t.Optional(t.String({ description: 'The next page token or empty if none.' })),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'Response for ListAcceleratorTypes.' },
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

export const NetworkConfigSchema = t.Object(
  {
    canIpForward: t.Optional(
      t.Boolean({
        description:
          'Allows the TPU node to send and receive packets with non-matching destination or source IPs. This is required if you plan to use the TPU workers to forward routes.',
      }),
    ),
    enableExternalIps: t.Optional(
      t.Boolean({
        description:
          'Indicates that external IP addresses would be associated with the TPU workers. If set to false, the specified subnetwork or network should have Private Google Access enabled.',
      }),
    ),
    network: t.Optional(
      t.String({
        description:
          'The name of the network for the TPU node. It must be a preexisting Google Compute Engine network. If none is provided, "default" will be used.',
      }),
    ),
    subnetwork: t.Optional(
      t.String({
        description:
          'The name of the subnetwork for the TPU node. It must be a preexisting Google Compute Engine subnetwork. If none is provided, "default" will be used.',
      }),
    ),
  },
  { description: 'Network related configurations.' },
)

export const NetworkEndpointSchema = t.Object(
  {
    accessConfig: t.Optional(AccessConfigSchema),
    ipAddress: t.Optional(
      t.String({ description: 'The internal IP address of this network endpoint.' }),
    ),
    port: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The port of this network endpoint.',
      }),
    ),
  },
  { description: 'A network endpoint over which a TPU worker can be reached.' },
)

export const SchedulingConfigSchema = t.Object(
  {
    preemptible: t.Optional(t.Boolean({ description: 'Defines whether the node is preemptible.' })),
    reserved: t.Optional(
      t.Boolean({ description: 'Whether the node is created under a reservation.' }),
    ),
  },
  { description: 'Sets the scheduling options for this node.' },
)

export const ServiceAccountSchema = t.Object(
  {
    email: t.Optional(
      t.String({
        description:
          'Email address of the service account. If empty, default Compute service account will be used.',
      }),
    ),
    scope: t.Optional(
      t.Array(t.String(), {
        description:
          'The list of scopes to be made available for this service account. If empty, access to all Cloud APIs will be allowed.',
      }),
    ),
  },
  { description: 'A service account.' },
)

export const ShieldedInstanceConfigSchema = t.Object(
  {
    enableSecureBoot: t.Optional(
      t.Boolean({ description: 'Defines whether the instance has Secure Boot enabled.' }),
    ),
  },
  { description: 'A set of Shielded Instance options.' },
)

export const SymptomSchema = t.Object(
  {
    createTime: t.Optional(t.String({ description: 'Timestamp when the Symptom is created.' })),
    details: t.Optional(t.String({ description: 'Detailed information of the current Symptom.' })),
    symptomType: t.Optional(
      t.UnionEnum(
        [
          'SYMPTOM_TYPE_UNSPECIFIED',
          'LOW_MEMORY',
          'OUT_OF_MEMORY',
          'EXECUTE_TIMED_OUT',
          'MESH_BUILD_FAIL',
          'HBM_OUT_OF_MEMORY',
          'PROJECT_ABUSE',
        ],
        { description: 'Type of the Symptom.', default: undefined },
      ),
    ),
    workerId: t.Optional(
      t.String({
        description: 'A string used to uniquely distinguish a worker within a TPU node.',
      }),
    ),
  },
  { description: 'A Symptom instance.' },
)

export const NodeSchema = t.Object(
  {
    acceleratorConfig: t.Optional(AcceleratorConfigSchema),
    acceleratorType: t.Optional(
      t.String({
        description: 'Required. The type of hardware accelerators associated with this node.',
      }),
    ),
    apiVersion: t.ReadonlyOptional(
      t.UnionEnum(['API_VERSION_UNSPECIFIED', 'V1_ALPHA1', 'V1', 'V2_ALPHA1', 'V2'], {
        description: 'Output only. The API version that created this Node.',
        readOnly: true,
        default: undefined,
      }),
    ),
    cidrBlock: t.Optional(
      t.String({
        description:
          "The CIDR block that the TPU node will use when selecting an IP address. This CIDR block must be a /29 block; the Compute Engine networks API forbids a smaller block, and using a larger block would be wasteful (a node can only consume one IP address). Errors will occur if the CIDR block has already been used for a currently existing TPU node, the CIDR block conflicts with any subnetworks in the user's provided network, or the provided network is peered with another network that is using that CIDR block.",
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time when the node was created.', readOnly: true }),
    ),
    dataDisks: t.Optional(
      t.Array(AttachedDiskSchema, { description: 'The additional data disks for the Node.' }),
    ),
    description: t.Optional(
      t.String({
        description: 'The user-supplied description of the TPU. Maximum of 512 characters.',
      }),
    ),
    health: t.Optional(
      t.UnionEnum(
        [
          'HEALTH_UNSPECIFIED',
          'HEALTHY',
          'TIMEOUT',
          'UNHEALTHY_TENSORFLOW',
          'UNHEALTHY_MAINTENANCE',
        ],
        { description: 'The health status of the TPU node.', default: undefined },
      ),
    ),
    healthDescription: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. If this field is populated, it contains a description of why the TPU Node is unhealthy.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The unique identifier for the TPU Node.',
        readOnly: true,
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Resource labels to represent user-provided metadata.',
      }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Custom metadata to apply to the TPU Node. Can set startup-script and shutdown-script',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. Immutable. The name of the TPU.', readOnly: true }),
    ),
    networkConfig: t.Optional(NetworkConfigSchema),
    networkEndpoints: t.ReadonlyOptional(
      t.Array(NetworkEndpointSchema, {
        description:
          'Output only. The network endpoints where TPU workers can be accessed and sent work. It is recommended that runtime clients of the node reach out to the 0th entry in this map first.',
        readOnly: true,
      }),
    ),
    runtimeVersion: t.Optional(
      t.String({ description: 'Required. The runtime version running in the Node.' }),
    ),
    schedulingConfig: t.Optional(SchedulingConfigSchema),
    serviceAccount: t.Optional(ServiceAccountSchema),
    shieldedInstanceConfig: t.Optional(ShieldedInstanceConfigSchema),
    state: t.ReadonlyOptional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'Output only. The current state for the TPU Node.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    symptoms: t.ReadonlyOptional(
      t.Array(SymptomSchema, {
        description: 'Output only. The Symptoms that have occurred to the TPU Node.',
        readOnly: true,
      }),
    ),
    tags: t.Optional(
      t.Array(t.String(), {
        description:
          'Tags to apply to the TPU Node. Tags are used to identify valid sources or targets for network firewalls.',
      }),
    ),
  },
  { description: 'A TPU instance.' },
)

export const ListNodesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'The next page token or empty if none.' })),
    nodes: t.Optional(t.Array(NodeSchema, { description: 'The listed nodes.' })),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'Response for ListNodes.' },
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

export const RuntimeVersionSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The resource name.' })),
    version: t.Optional(t.String({ description: 'The runtime version.' })),
  },
  { description: 'A runtime version that a Node can be configured with.' },
)

export const ListRuntimeVersionsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'The next page token or empty if none.' })),
    runtimeVersions: t.Optional(
      t.Array(RuntimeVersionSchema, { description: 'The listed nodes.' }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'Response for ListRuntimeVersions.' },
)

export const OperationMetadataSchema = t.Object(
  {
    apiVersion: t.Optional(t.String({ description: 'API version.' })),
    cancelRequested: t.Optional(
      t.Boolean({ description: 'Specifies if cancellation was requested for the operation.' }),
    ),
    createTime: t.Optional(t.String({ description: 'The time the operation was created.' })),
    endTime: t.Optional(t.String({ description: 'The time the operation finished running.' })),
    statusDetail: t.Optional(
      t.String({ description: 'Human-readable status of the operation, if any.' }),
    ),
    target: t.Optional(
      t.String({
        description:
          'Target of the operation - for example projects/project-1/connectivityTests/test-1',
      }),
    ),
    verb: t.Optional(t.String({ description: 'Name of the verb executed by the operation.' })),
  },
  { description: 'Metadata describing an Operation' },
)

export const StartNodeRequestSchema = t.Object({}, { description: 'Request for StartNode.' })

export const StopNodeRequestSchema = t.Object({}, { description: 'Request for StopNode.' })
