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

export const AcceleratorConfigSchema = Type.Object(
  {
    topology: Type.Optional(Type.String({ description: 'Required. Topology of TPU in chips.' })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('TYPE_UNSPECIFIED'),
          Type.Literal('V2'),
          Type.Literal('V3'),
          Type.Literal('V4'),
        ],
        { description: 'Required. Type of TPU.' },
      ),
    ),
  },
  { ref: 'AcceleratorConfig', description: 'A TPU accelerator configuration.' },
)

export type AcceleratorConfig = Static<typeof AcceleratorConfigSchema>

export const AcceleratorTypeSchema = Type.Object(
  {
    acceleratorConfigs: Type.Optional(
      Type.Array(AcceleratorConfigSchema, { description: 'The accelerator config.' }),
    ),
    name: Type.Optional(Type.String({ description: 'The resource name.' })),
    type: Type.Optional(Type.String({ description: 'the accelerator type.' })),
  },
  { ref: 'AcceleratorType', description: 'A accelerator type that a Node can be configured with.' },
)

export type AcceleratorType = Static<typeof AcceleratorTypeSchema>

export const AccessConfigSchema = Type.Object(
  {
    externalIp: Type.Optional(
      Type.String({
        description: 'Output only. An external IP address associated with the TPU worker.',
        readOnly: true,
      }),
    ),
  },
  { ref: 'AccessConfig', description: 'An access config attached to the TPU worker.' },
)

export type AccessConfig = Static<typeof AccessConfigSchema>

export const AttachedDiskSchema = Type.Object(
  {
    mode: Type.Optional(
      Type.Union(
        [
          Type.Literal('DISK_MODE_UNSPECIFIED'),
          Type.Literal('READ_WRITE'),
          Type.Literal('READ_ONLY'),
        ],
        {
          description:
            'The mode in which to attach this disk. If not specified, the default is READ_WRITE mode. Only applicable to data_disks.',
        },
      ),
    ),
    sourceDisk: Type.Optional(
      Type.String({
        description:
          'Specifies the full path to an existing disk. For example: "projects/my-project/zones/us-central1-c/disks/my-disk".',
      }),
    ),
  },
  { ref: 'AttachedDisk', description: 'A node-attached disk resource. Next ID: 8;' },
)

export type AttachedDisk = Static<typeof AttachedDiskSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const GenerateServiceIdentityRequestSchema = Type.Object(
  {},
  { ref: 'GenerateServiceIdentityRequest', description: 'Request for GenerateServiceIdentity.' },
)

export type GenerateServiceIdentityRequest = Static<typeof GenerateServiceIdentityRequestSchema>

export const ServiceIdentitySchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({ description: 'The email address of the service identity.' }),
    ),
  },
  {
    ref: 'ServiceIdentity',
    description: 'The per-product per-project service identity for Cloud TPU service.',
  },
)

export type ServiceIdentity = Static<typeof ServiceIdentitySchema>

export const GenerateServiceIdentityResponseSchema = Type.Object(
  { identity: Type.Optional(ServiceIdentitySchema) },
  { ref: 'GenerateServiceIdentityResponse', description: 'Response for GenerateServiceIdentity.' },
)

export type GenerateServiceIdentityResponse = Static<typeof GenerateServiceIdentityResponseSchema>

export const GetGuestAttributesRequestSchema = Type.Object(
  {
    queryPath: Type.Optional(
      Type.String({ description: 'The guest attributes path to be queried.' }),
    ),
    workerIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "The 0-based worker ID. If it is empty, all workers' GuestAttributes will be returned.",
      }),
    ),
  },
  { ref: 'GetGuestAttributesRequest', description: 'Request for GetGuestAttributes.' },
)

export type GetGuestAttributesRequest = Static<typeof GetGuestAttributesRequestSchema>

export const GuestAttributesEntrySchema = Type.Object(
  {
    key: Type.Optional(Type.String({ description: 'Key for the guest attribute entry.' })),
    namespace: Type.Optional(
      Type.String({ description: 'Namespace for the guest attribute entry.' }),
    ),
    value: Type.Optional(Type.String({ description: 'Value for the guest attribute entry.' })),
  },
  { ref: 'GuestAttributesEntry', description: 'A guest attributes namespace/key/value entry.' },
)

export type GuestAttributesEntry = Static<typeof GuestAttributesEntrySchema>

export const GuestAttributesValueSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(GuestAttributesEntrySchema, {
        description: 'The list of guest attributes entries.',
      }),
    ),
  },
  {
    ref: 'GuestAttributesValue',
    description: 'Array of guest attribute namespace/key/value tuples.',
  },
)

export type GuestAttributesValue = Static<typeof GuestAttributesValueSchema>

export const GuestAttributesSchema = Type.Object(
  {
    queryPath: Type.Optional(
      Type.String({
        description:
          "The path to be queried. This can be the default namespace ('/') or a nested namespace ('/\\/') or a specified key ('/\\/\\')",
      }),
    ),
    queryValue: Type.Optional(GuestAttributesValueSchema),
  },
  { ref: 'GuestAttributes', description: 'A guest attributes.' },
)

export type GuestAttributes = Static<typeof GuestAttributesSchema>

export const GetGuestAttributesResponseSchema = Type.Object(
  {
    guestAttributes: Type.Optional(
      Type.Array(GuestAttributesSchema, {
        description: 'The guest attributes for the TPU workers.',
      }),
    ),
  },
  { ref: 'GetGuestAttributesResponse', description: 'Response for GetGuestAttributes.' },
)

export type GetGuestAttributesResponse = Static<typeof GetGuestAttributesResponseSchema>

export const ListAcceleratorTypesResponseSchema = Type.Object(
  {
    acceleratorTypes: Type.Optional(
      Type.Array(AcceleratorTypeSchema, { description: 'The listed nodes.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'The next page token or empty if none.' }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { ref: 'ListAcceleratorTypesResponse', description: 'Response for ListAcceleratorTypes.' },
)

export type ListAcceleratorTypesResponse = Static<typeof ListAcceleratorTypesResponseSchema>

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

export const NetworkConfigSchema = Type.Object(
  {
    canIpForward: Type.Optional(
      Type.Boolean({
        description:
          'Allows the TPU node to send and receive packets with non-matching destination or source IPs. This is required if you plan to use the TPU workers to forward routes.',
      }),
    ),
    enableExternalIps: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that external IP addresses would be associated with the TPU workers. If set to false, the specified subnetwork or network should have Private Google Access enabled.',
      }),
    ),
    network: Type.Optional(
      Type.String({
        description:
          'The name of the network for the TPU node. It must be a preexisting Google Compute Engine network. If none is provided, "default" will be used.',
      }),
    ),
    subnetwork: Type.Optional(
      Type.String({
        description:
          'The name of the subnetwork for the TPU node. It must be a preexisting Google Compute Engine subnetwork. If none is provided, "default" will be used.',
      }),
    ),
  },
  { ref: 'NetworkConfig', description: 'Network related configurations.' },
)

export type NetworkConfig = Static<typeof NetworkConfigSchema>

export const NetworkEndpointSchema = Type.Object(
  {
    accessConfig: Type.Optional(AccessConfigSchema),
    ipAddress: Type.Optional(
      Type.String({ description: 'The internal IP address of this network endpoint.' }),
    ),
    port: Type.Optional(Type.Integer({ description: 'The port of this network endpoint.' })),
  },
  {
    ref: 'NetworkEndpoint',
    description: 'A network endpoint over which a TPU worker can be reached.',
  },
)

export type NetworkEndpoint = Static<typeof NetworkEndpointSchema>

export const SchedulingConfigSchema = Type.Object(
  {
    preemptible: Type.Optional(
      Type.Boolean({ description: 'Defines whether the node is preemptible.' }),
    ),
    reserved: Type.Optional(
      Type.Boolean({ description: 'Whether the node is created under a reservation.' }),
    ),
  },
  { ref: 'SchedulingConfig', description: 'Sets the scheduling options for this node.' },
)

export type SchedulingConfig = Static<typeof SchedulingConfigSchema>

export const ServiceAccountSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({
        description:
          'Email address of the service account. If empty, default Compute service account will be used.',
      }),
    ),
    scope: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of scopes to be made available for this service account. If empty, access to all Cloud APIs will be allowed.',
      }),
    ),
  },
  { ref: 'ServiceAccount', description: 'A service account.' },
)

export type ServiceAccount = Static<typeof ServiceAccountSchema>

export const ShieldedInstanceConfigSchema = Type.Object(
  {
    enableSecureBoot: Type.Optional(
      Type.Boolean({ description: 'Defines whether the instance has Secure Boot enabled.' }),
    ),
  },
  { ref: 'ShieldedInstanceConfig', description: 'A set of Shielded Instance options.' },
)

export type ShieldedInstanceConfig = Static<typeof ShieldedInstanceConfigSchema>

export const SymptomSchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({ description: 'Timestamp when the Symptom is created.' }),
    ),
    details: Type.Optional(
      Type.String({ description: 'Detailed information of the current Symptom.' }),
    ),
    symptomType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SYMPTOM_TYPE_UNSPECIFIED'),
          Type.Literal('LOW_MEMORY'),
          Type.Literal('OUT_OF_MEMORY'),
          Type.Literal('EXECUTE_TIMED_OUT'),
          Type.Literal('MESH_BUILD_FAIL'),
          Type.Literal('HBM_OUT_OF_MEMORY'),
          Type.Literal('PROJECT_ABUSE'),
        ],
        { description: 'Type of the Symptom.' },
      ),
    ),
    workerId: Type.Optional(
      Type.String({
        description: 'A string used to uniquely distinguish a worker within a TPU node.',
      }),
    ),
  },
  { ref: 'Symptom', description: 'A Symptom instance.' },
)

export type Symptom = Static<typeof SymptomSchema>

export const NodeSchema = Type.Object(
  {
    acceleratorConfig: Type.Optional(AcceleratorConfigSchema),
    acceleratorType: Type.Optional(
      Type.String({
        description: 'Required. The type of hardware accelerators associated with this node.',
      }),
    ),
    apiVersion: Type.Optional(
      Type.Union(
        [
          Type.Literal('API_VERSION_UNSPECIFIED'),
          Type.Literal('V1_ALPHA1'),
          Type.Literal('V1'),
          Type.Literal('V2_ALPHA1'),
          Type.Literal('V2'),
        ],
        { description: 'Output only. The API version that created this Node.', readOnly: true },
      ),
    ),
    cidrBlock: Type.Optional(
      Type.String({
        description:
          "The CIDR block that the TPU node will use when selecting an IP address. This CIDR block must be a /29 block; the Compute Engine networks API forbids a smaller block, and using a larger block would be wasteful (a node can only consume one IP address). Errors will occur if the CIDR block has already been used for a currently existing TPU node, the CIDR block conflicts with any subnetworks in the user's provided network, or the provided network is peered with another network that is using that CIDR block.",
      }),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the node was created.',
        readOnly: true,
      }),
    ),
    dataDisks: Type.Optional(
      Type.Array(AttachedDiskSchema, { description: 'The additional data disks for the Node.' }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The user-supplied description of the TPU. Maximum of 512 characters.',
      }),
    ),
    health: Type.Optional(
      Type.Union(
        [
          Type.Literal('HEALTH_UNSPECIFIED'),
          Type.Literal('HEALTHY'),
          Type.Literal('TIMEOUT'),
          Type.Literal('UNHEALTHY_TENSORFLOW'),
          Type.Literal('UNHEALTHY_MAINTENANCE'),
        ],
        { description: 'The health status of the TPU node.' },
      ),
    ),
    healthDescription: Type.Optional(
      Type.String({
        description:
          'Output only. If this field is populated, it contains a description of why the TPU Node is unhealthy.',
        readOnly: true,
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Output only. The unique identifier for the TPU Node.',
        readOnly: true,
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Resource labels to represent user-provided metadata.',
      }),
    ),
    metadata: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Custom metadata to apply to the TPU Node. Can set startup-script and shutdown-script',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Output only. Immutable. The name of the TPU.', readOnly: true }),
    ),
    networkConfig: Type.Optional(NetworkConfigSchema),
    networkEndpoints: Type.Optional(
      Type.Array(NetworkEndpointSchema, {
        description:
          'Output only. The network endpoints where TPU workers can be accessed and sent work. It is recommended that runtime clients of the node reach out to the 0th entry in this map first.',
        readOnly: true,
      }),
    ),
    runtimeVersion: Type.Optional(
      Type.String({ description: 'Required. The runtime version running in the Node.' }),
    ),
    schedulingConfig: Type.Optional(SchedulingConfigSchema),
    serviceAccount: Type.Optional(ServiceAccountSchema),
    shieldedInstanceConfig: Type.Optional(ShieldedInstanceConfigSchema),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('READY'),
          Type.Literal('RESTARTING'),
          Type.Literal('REIMAGING'),
          Type.Literal('DELETING'),
          Type.Literal('REPAIRING'),
          Type.Literal('STOPPED'),
          Type.Literal('STOPPING'),
          Type.Literal('STARTING'),
          Type.Literal('PREEMPTED'),
          Type.Literal('TERMINATED'),
          Type.Literal('HIDING'),
          Type.Literal('HIDDEN'),
          Type.Literal('UNHIDING'),
        ],
        { description: 'Output only. The current state for the TPU Node.', readOnly: true },
      ),
    ),
    symptoms: Type.Optional(
      Type.Array(SymptomSchema, {
        description: 'Output only. The Symptoms that have occurred to the TPU Node.',
        readOnly: true,
      }),
    ),
    tags: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Tags to apply to the TPU Node. Tags are used to identify valid sources or targets for network firewalls.',
      }),
    ),
  },
  { ref: 'Node', description: 'A TPU instance.' },
)

export type Node = Static<typeof NodeSchema>

export const ListNodesResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The next page token or empty if none.' }),
    ),
    nodes: Type.Optional(Type.Array(NodeSchema, { description: 'The listed nodes.' })),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { ref: 'ListNodesResponse', description: 'Response for ListNodes.' },
)

export type ListNodesResponse = Static<typeof ListNodesResponseSchema>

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

export const RuntimeVersionSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'The resource name.' })),
    version: Type.Optional(Type.String({ description: 'The runtime version.' })),
  },
  { ref: 'RuntimeVersion', description: 'A runtime version that a Node can be configured with.' },
)

export type RuntimeVersion = Static<typeof RuntimeVersionSchema>

export const ListRuntimeVersionsResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'The next page token or empty if none.' }),
    ),
    runtimeVersions: Type.Optional(
      Type.Array(RuntimeVersionSchema, { description: 'The listed nodes.' }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { ref: 'ListRuntimeVersionsResponse', description: 'Response for ListRuntimeVersions.' },
)

export type ListRuntimeVersionsResponse = Static<typeof ListRuntimeVersionsResponseSchema>

export const OperationMetadataSchema = Type.Object(
  {
    apiVersion: Type.Optional(Type.String({ description: 'API version.' })),
    cancelRequested: Type.Optional(
      Type.Boolean({ description: 'Specifies if cancellation was requested for the operation.' }),
    ),
    createTime: Type.Optional(Type.String({ description: 'The time the operation was created.' })),
    endTime: Type.Optional(
      Type.String({ description: 'The time the operation finished running.' }),
    ),
    statusDetail: Type.Optional(
      Type.String({ description: 'Human-readable status of the operation, if any.' }),
    ),
    target: Type.Optional(
      Type.String({
        description:
          'Target of the operation - for example projects/project-1/connectivityTests/test-1',
      }),
    ),
    verb: Type.Optional(
      Type.String({ description: 'Name of the verb executed by the operation.' }),
    ),
  },
  { ref: 'OperationMetadata', description: 'Metadata describing an Operation' },
)

export type OperationMetadata = Static<typeof OperationMetadataSchema>

export const StartNodeRequestSchema = Type.Object(
  {},
  { ref: 'StartNodeRequest', description: 'Request for StartNode.' },
)

export type StartNodeRequest = Static<typeof StartNodeRequestSchema>

export const StopNodeRequestSchema = Type.Object(
  {},
  { ref: 'StopNodeRequest', description: 'Request for StopNode.' },
)

export type StopNodeRequest = Static<typeof StopNodeRequestSchema>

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
