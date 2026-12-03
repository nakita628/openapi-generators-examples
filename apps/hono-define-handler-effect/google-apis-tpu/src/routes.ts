import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AcceleratorConfigSchema = Schema.Struct({
  topology: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. Topology of TPU in chips.' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'V2', 'V3', 'V4']).annotate({
      description: 'Required. Type of TPU.',
    }),
  ),
}).annotate({ description: 'A TPU accelerator configuration.' })

export type AcceleratorConfig = Schema.Schema.Type<typeof AcceleratorConfigSchema>

export const AcceleratorTypeSchema = Schema.Struct({
  acceleratorConfigs: Schema.optionalKey(
    Schema.Array(AcceleratorConfigSchema).annotate({ description: 'The accelerator config.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The resource name.' })),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'the accelerator type.' })),
}).annotate({ description: 'A accelerator type that a Node can be configured with.' })

export type AcceleratorType = Schema.Schema.Type<typeof AcceleratorTypeSchema>

export const AccessConfigSchema = Schema.Struct({
  externalIp: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. An external IP address associated with the TPU worker.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'An access config attached to the TPU worker.' })

export type AccessConfig = Schema.Schema.Type<typeof AccessConfigSchema>

export const AttachedDiskSchema = Schema.Struct({
  mode: Schema.optionalKey(
    Schema.Literals(['DISK_MODE_UNSPECIFIED', 'READ_WRITE', 'READ_ONLY']).annotate({
      description:
        'The mode in which to attach this disk. If not specified, the default is READ_WRITE mode. Only applicable to data_disks.',
    }),
  ),
  sourceDisk: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies the full path to an existing disk. For example: "projects/my-project/zones/us-central1-c/disks/my-disk".',
    }),
  ),
}).annotate({ description: 'A node-attached disk resource. Next ID: 8;' })

export type AttachedDisk = Schema.Schema.Type<typeof AttachedDiskSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const GenerateServiceIdentityRequestSchema = Schema.Struct({}).annotate({
  description: 'Request for GenerateServiceIdentity.',
})

export type GenerateServiceIdentityRequest = Schema.Schema.Type<
  typeof GenerateServiceIdentityRequestSchema
>

export const ServiceIdentitySchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email address of the service identity.' }),
  ),
}).annotate({ description: 'The per-product per-project service identity for Cloud TPU service.' })

export type ServiceIdentity = Schema.Schema.Type<typeof ServiceIdentitySchema>

export const GenerateServiceIdentityResponseSchema = Schema.Struct({
  identity: Schema.optionalKey(
    ServiceIdentitySchema.annotate({
      description: 'ServiceIdentity that was created or retrieved.',
    }),
  ),
}).annotate({ description: 'Response for GenerateServiceIdentity.' })

export type GenerateServiceIdentityResponse = Schema.Schema.Type<
  typeof GenerateServiceIdentityResponseSchema
>

export const GetGuestAttributesRequestSchema = Schema.Struct({
  queryPath: Schema.optionalKey(
    Schema.String.annotate({ description: 'The guest attributes path to be queried.' }),
  ),
  workerIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The 0-based worker ID. If it is empty, all workers' GuestAttributes will be returned.",
    }),
  ),
}).annotate({ description: 'Request for GetGuestAttributes.' })

export type GetGuestAttributesRequest = Schema.Schema.Type<typeof GetGuestAttributesRequestSchema>

export const GuestAttributesEntrySchema = Schema.Struct({
  key: Schema.optionalKey(
    Schema.String.annotate({ description: 'Key for the guest attribute entry.' }),
  ),
  namespace: Schema.optionalKey(
    Schema.String.annotate({ description: 'Namespace for the guest attribute entry.' }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Value for the guest attribute entry.' }),
  ),
}).annotate({ description: 'A guest attributes namespace/key/value entry.' })

export type GuestAttributesEntry = Schema.Schema.Type<typeof GuestAttributesEntrySchema>

export const GuestAttributesValueSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(GuestAttributesEntrySchema).annotate({
      description: 'The list of guest attributes entries.',
    }),
  ),
}).annotate({ description: 'Array of guest attribute namespace/key/value tuples.' })

export type GuestAttributesValue = Schema.Schema.Type<typeof GuestAttributesValueSchema>

export const GuestAttributesSchema = Schema.Struct({
  queryPath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The path to be queried. This can be the default namespace ('/') or a nested namespace ('/\\/') or a specified key ('/\\/\\')",
    }),
  ),
  queryValue: Schema.optionalKey(
    GuestAttributesValueSchema.annotate({
      description: 'The value of the requested queried path.',
    }),
  ),
}).annotate({ description: 'A guest attributes.' })

export type GuestAttributes = Schema.Schema.Type<typeof GuestAttributesSchema>

export const GetGuestAttributesResponseSchema = Schema.Struct({
  guestAttributes: Schema.optionalKey(
    Schema.Array(GuestAttributesSchema).annotate({
      description: 'The guest attributes for the TPU workers.',
    }),
  ),
}).annotate({ description: 'Response for GetGuestAttributes.' })

export type GetGuestAttributesResponse = Schema.Schema.Type<typeof GetGuestAttributesResponseSchema>

export const ListAcceleratorTypesResponseSchema = Schema.Struct({
  acceleratorTypes: Schema.optionalKey(
    Schema.Array(AcceleratorTypeSchema).annotate({ description: 'The listed nodes.' }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The next page token or empty if none.' }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
}).annotate({ description: 'Response for ListAcceleratorTypes.' })

export type ListAcceleratorTypesResponse = Schema.Schema.Type<
  typeof ListAcceleratorTypesResponseSchema
>

export const LocationSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The friendly name for this location, typically a nearby city name. For example, "Tokyo".',
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Cross-service attributes for the location. For example {"cloud.googleapis.com/region": "us-east1"}',
    }),
  ),
  locationId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The canonical id for this location. For example: `"us-east1"`.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata. For example the available capacity at the given location.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name for the location, which may vary between implementations. For example: `"projects/example-project/locations/us-east1"`',
    }),
  ),
}).annotate({ description: 'A resource that represents Google Cloud Platform location.' })

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const ListLocationsResponseSchema = Schema.Struct({
  locations: Schema.optionalKey(
    Schema.Array(LocationSchema).annotate({
      description: 'A list of locations that matches the specified filter in the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
}).annotate({ description: 'The response message for Locations.ListLocations.' })

export type ListLocationsResponse = Schema.Schema.Type<typeof ListLocationsResponseSchema>

export const NetworkConfigSchema = Schema.Struct({
  canIpForward: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Allows the TPU node to send and receive packets with non-matching destination or source IPs. This is required if you plan to use the TPU workers to forward routes.',
    }),
  ),
  enableExternalIps: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates that external IP addresses would be associated with the TPU workers. If set to false, the specified subnetwork or network should have Private Google Access enabled.',
    }),
  ),
  network: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the network for the TPU node. It must be a preexisting Google Compute Engine network. If none is provided, "default" will be used.',
    }),
  ),
  subnetwork: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the subnetwork for the TPU node. It must be a preexisting Google Compute Engine subnetwork. If none is provided, "default" will be used.',
    }),
  ),
}).annotate({ description: 'Network related configurations.' })

export type NetworkConfig = Schema.Schema.Type<typeof NetworkConfigSchema>

export const NetworkEndpointSchema = Schema.Struct({
  accessConfig: Schema.optionalKey(
    AccessConfigSchema.annotate({ description: 'The access config for the TPU worker.' }),
  ),
  ipAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'The internal IP address of this network endpoint.' }),
  ),
  port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The port of this network endpoint.',
    }),
  ),
}).annotate({ description: 'A network endpoint over which a TPU worker can be reached.' })

export type NetworkEndpoint = Schema.Schema.Type<typeof NetworkEndpointSchema>

export const SchedulingConfigSchema = Schema.Struct({
  preemptible: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Defines whether the node is preemptible.' }),
  ),
  reserved: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the node is created under a reservation.' }),
  ),
}).annotate({ description: 'Sets the scheduling options for this node.' })

export type SchedulingConfig = Schema.Schema.Type<typeof SchedulingConfigSchema>

export const ServiceAccountSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Email address of the service account. If empty, default Compute service account will be used.',
    }),
  ),
  scope: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of scopes to be made available for this service account. If empty, access to all Cloud APIs will be allowed.',
    }),
  ),
}).annotate({ description: 'A service account.' })

export type ServiceAccount = Schema.Schema.Type<typeof ServiceAccountSchema>

export const ShieldedInstanceConfigSchema = Schema.Struct({
  enableSecureBoot: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Defines whether the instance has Secure Boot enabled.',
    }),
  ),
}).annotate({ description: 'A set of Shielded Instance options.' })

export type ShieldedInstanceConfig = Schema.Schema.Type<typeof ShieldedInstanceConfigSchema>

export const SymptomSchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timestamp when the Symptom is created.' }),
  ),
  details: Schema.optionalKey(
    Schema.String.annotate({ description: 'Detailed information of the current Symptom.' }),
  ),
  symptomType: Schema.optionalKey(
    Schema.Literals([
      'SYMPTOM_TYPE_UNSPECIFIED',
      'LOW_MEMORY',
      'OUT_OF_MEMORY',
      'EXECUTE_TIMED_OUT',
      'MESH_BUILD_FAIL',
      'HBM_OUT_OF_MEMORY',
      'PROJECT_ABUSE',
    ]).annotate({ description: 'Type of the Symptom.' }),
  ),
  workerId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string used to uniquely distinguish a worker within a TPU node.',
    }),
  ),
}).annotate({ description: 'A Symptom instance.' })

export type Symptom = Schema.Schema.Type<typeof SymptomSchema>

export const NodeSchema = Schema.Struct({
  acceleratorConfig: Schema.optionalKey(
    AcceleratorConfigSchema.annotate({ description: 'The AccleratorConfig for the TPU Node.' }),
  ),
  acceleratorType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. The type of hardware accelerators associated with this node.',
    }),
  ),
  apiVersion: Schema.optionalKey(
    Schema.Literals(['API_VERSION_UNSPECIFIED', 'V1_ALPHA1', 'V1', 'V2_ALPHA1', 'V2']).annotate({
      description: 'Output only. The API version that created this Node.',
      readOnly: true,
    }),
  ),
  cidrBlock: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The CIDR block that the TPU node will use when selecting an IP address. This CIDR block must be a /29 block; the Compute Engine networks API forbids a smaller block, and using a larger block would be wasteful (a node can only consume one IP address). Errors will occur if the CIDR block has already been used for a currently existing TPU node, the CIDR block conflicts with any subnetworks in the user's provided network, or the provided network is peered with another network that is using that CIDR block.",
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the node was created.',
      readOnly: true,
    }),
  ),
  dataDisks: Schema.optionalKey(
    Schema.Array(AttachedDiskSchema).annotate({
      description: 'The additional data disks for the Node.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The user-supplied description of the TPU. Maximum of 512 characters.',
    }),
  ),
  health: Schema.optionalKey(
    Schema.Literals([
      'HEALTH_UNSPECIFIED',
      'HEALTHY',
      'TIMEOUT',
      'UNHEALTHY_TENSORFLOW',
      'UNHEALTHY_MAINTENANCE',
    ]).annotate({ description: 'The health status of the TPU node.' }),
  ),
  healthDescription: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. If this field is populated, it contains a description of why the TPU Node is unhealthy.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The unique identifier for the TPU Node.',
      readOnly: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Resource labels to represent user-provided metadata.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Custom metadata to apply to the TPU Node. Can set startup-script and shutdown-script',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. Immutable. The name of the TPU.',
      readOnly: true,
    }),
  ),
  networkConfig: Schema.optionalKey(
    NetworkConfigSchema.annotate({ description: 'Network configurations for the TPU node.' }),
  ),
  networkEndpoints: Schema.optionalKey(
    Schema.Array(NetworkEndpointSchema).annotate({
      description:
        'Output only. The network endpoints where TPU workers can be accessed and sent work. It is recommended that runtime clients of the node reach out to the 0th entry in this map first.',
      readOnly: true,
    }),
  ),
  runtimeVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Required. The runtime version running in the Node.' }),
  ),
  schedulingConfig: Schema.optionalKey(
    SchedulingConfigSchema.annotate({ description: 'The scheduling options for this node.' }),
  ),
  serviceAccount: Schema.optionalKey(
    ServiceAccountSchema.annotate({
      description:
        'The Google Cloud Platform Service Account to be used by the TPU node VMs. If None is specified, the default compute service account will be used.',
    }),
  ),
  shieldedInstanceConfig: Schema.optionalKey(
    ShieldedInstanceConfigSchema.annotate({ description: 'Shielded Instance options.' }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description: 'Output only. The current state for the TPU Node.',
      readOnly: true,
    }),
  ),
  symptoms: Schema.optionalKey(
    Schema.Array(SymptomSchema).annotate({
      description: 'Output only. The Symptoms that have occurred to the TPU Node.',
      readOnly: true,
    }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Tags to apply to the TPU Node. Tags are used to identify valid sources or targets for network firewalls.',
    }),
  ),
}).annotate({ description: 'A TPU instance.' })

export type Node = Schema.Schema.Type<typeof NodeSchema>

export const ListNodesResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The next page token or empty if none.' }),
  ),
  nodes: Schema.optionalKey(
    Schema.Array(NodeSchema).annotate({ description: 'The listed nodes.' }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
}).annotate({ description: 'Response for ListNodes.' })

export type ListNodesResponse = Schema.Schema.Type<typeof ListNodesResponseSchema>

export const StatusSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The status code, which should be an enum value of google.rpc.Code.',
    }),
  ),
  details: Schema.optionalKey(
    Schema.Array(
      Schema.Record(
        Schema.String,
        Schema.Unknown.annotate({
          description: 'Properties of the object. Contains field @type with type URL.',
        }),
      ),
    ).annotate({
      description:
        'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
    }),
  ),
}).annotate({
  description:
    'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
})

export type Status = Schema.Schema.Type<typeof StatusSchema>

export const OperationSchema = Schema.Struct({
  done: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
    }),
  ),
  error: Schema.optionalKey(
    StatusSchema.annotate({
      description: 'The error result of the operation in case of failure or cancellation.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
    }),
  ),
  response: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
    }),
  ),
}).annotate({
  description:
    'This resource represents a long-running operation that is the result of a network API call.',
})

export type Operation = Schema.Schema.Type<typeof OperationSchema>

export const ListOperationsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The standard List next-page token.' }),
  ),
  operations: Schema.optionalKey(
    Schema.Array(OperationSchema).annotate({
      description: 'A list of operations that matches the specified filter in the request.',
    }),
  ),
}).annotate({ description: 'The response message for Operations.ListOperations.' })

export type ListOperationsResponse = Schema.Schema.Type<typeof ListOperationsResponseSchema>

export const RuntimeVersionSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The resource name.' })),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'The runtime version.' })),
}).annotate({ description: 'A runtime version that a Node can be configured with.' })

export type RuntimeVersion = Schema.Schema.Type<typeof RuntimeVersionSchema>

export const ListRuntimeVersionsResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The next page token or empty if none.' }),
  ),
  runtimeVersions: Schema.optionalKey(
    Schema.Array(RuntimeVersionSchema).annotate({ description: 'The listed nodes.' }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
}).annotate({ description: 'Response for ListRuntimeVersions.' })

export type ListRuntimeVersionsResponse = Schema.Schema.Type<
  typeof ListRuntimeVersionsResponseSchema
>

export const OperationMetadataSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(Schema.String.annotate({ description: 'API version.' })),
  cancelRequested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Specifies if cancellation was requested for the operation.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time the operation was created.' }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The time the operation finished running.' }),
  ),
  statusDetail: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable status of the operation, if any.' }),
  ),
  target: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Target of the operation - for example projects/project-1/connectivityTests/test-1',
    }),
  ),
  verb: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the verb executed by the operation.' }),
  ),
}).annotate({ description: 'Metadata describing an Operation' })

export type OperationMetadata = Schema.Schema.Type<typeof OperationMetadataSchema>

export const StartNodeRequestSchema = Schema.Struct({}).annotate({
  description: 'Request for StartNode.',
})

export type StartNodeRequest = Schema.Schema.Type<typeof StartNodeRequestSchema>

export const StopNodeRequestSchema = Schema.Struct({}).annotate({
  description: 'Request for StopNode.',
})

export type StopNodeRequest = Schema.Schema.Type<typeof StopNodeRequestSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(RuntimeVersionSchema),
})

export const deleteV2NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV2NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(NodeSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV2NameLocationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListLocationsResponseSchema),
})

export const getV2NameOperationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListOperationsResponseSchema),
})

export const postV2NameCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const postV2NameGetGuestAttributesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GetGuestAttributesRequestSchema),
  response: Schema.toStandardSchemaV1(GetGuestAttributesResponseSchema),
})

export const postV2NameStartHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(StartNodeRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV2NameStopHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(StopNodeRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV2ParentAcceleratorTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListAcceleratorTypesResponseSchema),
})

export const getV2ParentNodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListNodesResponseSchema),
})

export const postV2ParentNodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      nodeId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(NodeSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV2ParentRuntimeVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListRuntimeVersionsResponseSchema),
})

export const postV2ParentGenerateServiceIdentityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(GenerateServiceIdentityRequestSchema),
  response: Schema.toStandardSchemaV1(GenerateServiceIdentityResponseSchema),
})
