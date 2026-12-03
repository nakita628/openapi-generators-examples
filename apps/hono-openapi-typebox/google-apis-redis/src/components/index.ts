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

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const GcsDestinationSchema = Type.Object(
  {
    uri: Type.Optional(
      Type.String({
        description:
          "Required. Data destination URI (e.g. 'gs://my_bucket/my_object'). Existing files will be overwritten.",
      }),
    ),
  },
  { ref: 'GcsDestination', description: 'The Cloud Storage location for the output content' },
)

export type GcsDestination = Static<typeof GcsDestinationSchema>

export const OutputConfigSchema = Type.Object(
  { gcsDestination: Type.Optional(GcsDestinationSchema) },
  { ref: 'OutputConfig', description: 'The output content' },
)

export type OutputConfig = Static<typeof OutputConfigSchema>

export const ExportInstanceRequestSchema = Type.Object(
  { outputConfig: Type.Optional(OutputConfigSchema) },
  { ref: 'ExportInstanceRequest', description: 'Request for Export.' },
)

export type ExportInstanceRequest = Static<typeof ExportInstanceRequestSchema>

export const FailoverInstanceRequestSchema = Type.Object(
  {
    dataProtectionMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATA_PROTECTION_MODE_UNSPECIFIED'),
          Type.Literal('LIMITED_DATA_LOSS'),
          Type.Literal('FORCE_DATA_LOSS'),
        ],
        {
          description:
            "Optional. Available data protection modes that the user can choose. If it's unspecified, data protection mode will be LIMITED_DATA_LOSS by default.",
        },
      ),
    ),
  },
  { ref: 'FailoverInstanceRequest', description: 'Request for Failover.' },
)

export type FailoverInstanceRequest = Static<typeof FailoverInstanceRequestSchema>

export const GcsSourceSchema = Type.Object(
  {
    uri: Type.Optional(
      Type.String({ description: "Required. Source data URI. (e.g. 'gs://my_bucket/my_object')." }),
    ),
  },
  { ref: 'GcsSource', description: 'The Cloud Storage location for the input content' },
)

export type GcsSource = Static<typeof GcsSourceSchema>

export const GoogleCloudRedisV1ZoneMetadataSchema = Type.Object(
  {},
  {
    ref: 'GoogleCloudRedisV1ZoneMetadata',
    description:
      'Defines specific information for a particular zone. Currently empty and reserved for future use only.',
  },
)

export type GoogleCloudRedisV1ZoneMetadata = Static<typeof GoogleCloudRedisV1ZoneMetadataSchema>

export const GoogleCloudRedisV1LocationMetadataSchema = Type.Object(
  {
    availableZones: Type.Optional(
      Type.Record(Type.String(), GoogleCloudRedisV1ZoneMetadataSchema, {
        description:
          'Output only. The set of available zones in the location. The map is keyed by the lowercase ID of each zone, as defined by GCE. These keys can be specified in `location_id` or `alternative_location_id` fields when creating a Redis instance.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'GoogleCloudRedisV1LocationMetadata',
    description:
      'This location metadata represents additional configuration options for a given location where a Redis instance may be created. All fields are output only. It is returned as content of the `google.cloud.location.Location.metadata` field.',
  },
)

export type GoogleCloudRedisV1LocationMetadata = Static<
  typeof GoogleCloudRedisV1LocationMetadataSchema
>

export const GoogleCloudRedisV1OperationMetadataSchema = Type.Object(
  {
    apiVersion: Type.Optional(Type.String({ description: 'API version.' })),
    cancelRequested: Type.Optional(
      Type.Boolean({ description: 'Specifies if cancellation was requested for the operation.' }),
    ),
    createTime: Type.Optional(Type.String({ description: 'Creation timestamp.' })),
    endTime: Type.Optional(Type.String({ description: 'End timestamp.' })),
    statusDetail: Type.Optional(Type.String({ description: 'Operation status details.' })),
    target: Type.Optional(Type.String({ description: 'Operation target.' })),
    verb: Type.Optional(Type.String({ description: 'Operation verb.' })),
  },
  {
    ref: 'GoogleCloudRedisV1OperationMetadata',
    description: 'Represents the v1 metadata of the long-running operation.',
  },
)

export type GoogleCloudRedisV1OperationMetadata = Static<
  typeof GoogleCloudRedisV1OperationMetadataSchema
>

export const InputConfigSchema = Type.Object(
  { gcsSource: Type.Optional(GcsSourceSchema) },
  { ref: 'InputConfig', description: 'The input content' },
)

export type InputConfig = Static<typeof InputConfigSchema>

export const ImportInstanceRequestSchema = Type.Object(
  { inputConfig: Type.Optional(InputConfigSchema) },
  { ref: 'ImportInstanceRequest', description: 'Request for Import.' },
)

export type ImportInstanceRequest = Static<typeof ImportInstanceRequestSchema>

export const TimeOfDaySchema = Type.Object(
  {
    hours: Type.Optional(
      Type.Integer({
        description:
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      }),
    ),
    minutes: Type.Optional(
      Type.Integer({ description: 'Minutes of hour of day. Must be from 0 to 59.' }),
    ),
    nanos: Type.Optional(
      Type.Integer({
        description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
      }),
    ),
    seconds: Type.Optional(
      Type.Integer({
        description:
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
      }),
    ),
  },
  {
    ref: 'TimeOfDay',
    description:
      'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  },
)

export type TimeOfDay = Static<typeof TimeOfDaySchema>

export const WeeklyMaintenanceWindowSchema = Type.Object(
  {
    day: Type.Optional(
      Type.Union(
        [
          Type.Literal('DAY_OF_WEEK_UNSPECIFIED'),
          Type.Literal('MONDAY'),
          Type.Literal('TUESDAY'),
          Type.Literal('WEDNESDAY'),
          Type.Literal('THURSDAY'),
          Type.Literal('FRIDAY'),
          Type.Literal('SATURDAY'),
          Type.Literal('SUNDAY'),
        ],
        { description: 'Required. The day of week that maintenance updates occur.' },
      ),
    ),
    duration: Type.Optional(
      Type.String({
        description:
          'Output only. Duration of the maintenance window. The current window is fixed at 1 hour.',
        readOnly: true,
      }),
    ),
    startTime: Type.Optional(TimeOfDaySchema),
  },
  {
    ref: 'WeeklyMaintenanceWindow',
    description:
      'Time window in which disruptive maintenance updates occur. Non-disruptive updates can occur inside or outside this window.',
  },
)

export type WeeklyMaintenanceWindow = Static<typeof WeeklyMaintenanceWindowSchema>

export const MaintenancePolicySchema = Type.Object(
  {
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the policy was created.',
        readOnly: true,
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'Optional. Description of what this policy is for. Create/Update methods return INVALID_ARGUMENT if the length is greater than 512.',
      }),
    ),
    updateTime: Type.Optional(
      Type.String({
        description: 'Output only. The time when the policy was last updated.',
        readOnly: true,
      }),
    ),
    weeklyMaintenanceWindow: Type.Optional(
      Type.Array(WeeklyMaintenanceWindowSchema, {
        description:
          'Optional. Maintenance window that is applied to resources covered by this policy. Minimum 1. For the current version, the maximum number of weekly_window is expected to be one.',
      }),
    ),
  },
  { ref: 'MaintenancePolicy', description: 'Maintenance policy for an instance.' },
)

export type MaintenancePolicy = Static<typeof MaintenancePolicySchema>

export const MaintenanceScheduleSchema = Type.Object(
  {
    canReschedule: Type.Optional(
      Type.Boolean({
        description: 'If the scheduled maintenance can be rescheduled, default is true.',
      }),
    ),
    endTime: Type.Optional(
      Type.String({
        description:
          'Output only. The end time of any upcoming scheduled maintenance for this instance.',
        readOnly: true,
      }),
    ),
    scheduleDeadlineTime: Type.Optional(
      Type.String({
        description:
          'Output only. The deadline that the maintenance schedule start time can not go beyond, including reschedule.',
        readOnly: true,
      }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'Output only. The start time of any upcoming scheduled maintenance for this instance.',
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'MaintenanceSchedule',
    description:
      'Upcoming maintenance schedule. If no maintenance is scheduled, fields are not populated.',
  },
)

export type MaintenanceSchedule = Static<typeof MaintenanceScheduleSchema>

export const NodeInfoSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: "Output only. Node identifying string. e.g. 'node-0', 'node-1'",
        readOnly: true,
      }),
    ),
    zone: Type.Optional(
      Type.String({ description: 'Output only. Location of the node.', readOnly: true }),
    ),
  },
  { ref: 'NodeInfo', description: 'Node specific properties.' },
)

export type NodeInfo = Static<typeof NodeInfoSchema>

export const PersistenceConfigSchema = Type.Object(
  {
    persistenceMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('PERSISTENCE_MODE_UNSPECIFIED'),
          Type.Literal('DISABLED'),
          Type.Literal('RDB'),
        ],
        {
          description:
            'Optional. Controls whether Persistence features are enabled. If not provided, the existing value will be used.',
        },
      ),
    ),
    rdbNextSnapshotTime: Type.Optional(
      Type.String({
        description: 'Output only. The next time that a snapshot attempt is scheduled to occur.',
        readOnly: true,
      }),
    ),
    rdbSnapshotPeriod: Type.Optional(
      Type.Union(
        [
          Type.Literal('SNAPSHOT_PERIOD_UNSPECIFIED'),
          Type.Literal('ONE_HOUR'),
          Type.Literal('SIX_HOURS'),
          Type.Literal('TWELVE_HOURS'),
          Type.Literal('TWENTY_FOUR_HOURS'),
        ],
        {
          description:
            'Optional. Period between RDB snapshots. Snapshots will be attempted every period starting from the provided snapshot start time. For example, a start time of 01/01/2033 06:45 and SIX_HOURS snapshot period will do nothing until 01/01/2033, and then trigger snapshots every day at 06:45, 12:45, 18:45, and 00:45 the next day, and so on. If not provided, TWENTY_FOUR_HOURS will be used as default.',
        },
      ),
    ),
    rdbSnapshotStartTime: Type.Optional(
      Type.String({
        description:
          'Optional. Date and time that the first snapshot was/will be attempted, and to which future snapshots will be aligned. If not provided, the current time will be used.',
      }),
    ),
  },
  { ref: 'PersistenceConfig', description: 'Configuration of the persistence functionality.' },
)

export type PersistenceConfig = Static<typeof PersistenceConfigSchema>

export const TlsCertificateSchema = Type.Object(
  {
    cert: Type.Optional(Type.String({ description: 'PEM representation.' })),
    createTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time when the certificate was created in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2020-05-18T00:00:00.094Z`.',
        readOnly: true,
      }),
    ),
    expireTime: Type.Optional(
      Type.String({
        description:
          'Output only. The time when the certificate expires in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2020-05-18T00:00:00.094Z`.',
        readOnly: true,
      }),
    ),
    serialNumber: Type.Optional(
      Type.String({ description: 'Serial number, as extracted from the certificate.' }),
    ),
    sha1Fingerprint: Type.Optional(
      Type.String({ description: 'Sha1 Fingerprint of the certificate.' }),
    ),
  },
  { ref: 'TlsCertificate', description: 'TlsCertificate Resource' },
)

export type TlsCertificate = Static<typeof TlsCertificateSchema>

export const InstanceSchema = Type.Object(
  {
    alternativeLocationId: Type.Optional(
      Type.String({
        description:
          'Optional. If specified, at least one node will be provisioned in this zone in addition to the zone specified in location_id. Only applicable to standard tier. If provided, it must be a different zone from the one provided in [location_id]. Additional nodes beyond the first 2 will be placed in zones selected by the service.',
      }),
    ),
    authEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Optional. Indicates whether OSS Redis AUTH is enabled for the instance. If set to "true" AUTH is enabled on the instance. Default value is "false" meaning AUTH is disabled.',
      }),
    ),
    authorizedNetwork: Type.Optional(
      Type.String({
        description:
          'Optional. The full name of the Google Compute Engine [network](https://cloud.google.com/vpc/docs/vpc) to which the instance is connected. If left unspecified, the `default` network will be used.',
      }),
    ),
    availableMaintenanceVersions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Optional. The available maintenance versions that an instance could update to.',
      }),
    ),
    connectMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONNECT_MODE_UNSPECIFIED'),
          Type.Literal('DIRECT_PEERING'),
          Type.Literal('PRIVATE_SERVICE_ACCESS'),
        ],
        {
          description:
            'Optional. The network connect mode of the Redis instance. If not provided, the connect mode defaults to DIRECT_PEERING.',
        },
      ),
    ),
    createTime: Type.Optional(
      Type.String({
        description: 'Output only. The time the instance was created.',
        readOnly: true,
      }),
    ),
    currentLocationId: Type.Optional(
      Type.String({
        description:
          'Output only. The current zone where the Redis primary node is located. In basic tier, this will always be the same as [location_id]. In standard tier, this can be the zone of any node in the instance.',
        readOnly: true,
      }),
    ),
    customerManagedKey: Type.Optional(
      Type.String({
        description:
          'Optional. The KMS key reference that the customer provides when trying to create the instance.',
      }),
    ),
    displayName: Type.Optional(
      Type.String({
        description: 'An arbitrary and optional user-provided name for the instance.',
      }),
    ),
    host: Type.Optional(
      Type.String({
        description:
          'Output only. Hostname or IP address of the exposed Redis endpoint used by clients to connect to the service.',
        readOnly: true,
      }),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Resource labels to represent user provided metadata',
      }),
    ),
    locationId: Type.Optional(
      Type.String({
        description:
          'Optional. The zone where the instance will be provisioned. If not provided, the service will choose a zone from the specified region for the instance. For standard tier, additional nodes will be added across multiple zones for protection against zonal failures. If specified, at least one node will be provisioned in this zone.',
      }),
    ),
    maintenancePolicy: Type.Optional(MaintenancePolicySchema),
    maintenanceSchedule: Type.Optional(MaintenanceScheduleSchema),
    maintenanceVersion: Type.Optional(
      Type.String({
        description:
          'Optional. The self service update maintenance version. The version is date based such as "20210712_00_00".',
      }),
    ),
    memorySizeGb: Type.Optional(
      Type.Integer({ description: 'Required. Redis memory size in GiB.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. Unique name of the resource in this scope including project and location using the form: `projects/{project_id}/locations/{location_id}/instances/{instance_id}` Note: Redis instances are managed and addressed at regional level so location_id here refers to a GCP region; however, users may choose which specific zone (or collection of zones for cross-zone instances) an instance should be provisioned in. Refer to location_id and alternative_location_id fields for more details.',
      }),
    ),
    nodes: Type.Optional(
      Type.Array(NodeInfoSchema, { description: 'Output only. Info per node.', readOnly: true }),
    ),
    persistenceConfig: Type.Optional(PersistenceConfigSchema),
    persistenceIamIdentity: Type.Optional(
      Type.String({
        description:
          'Output only. Cloud IAM identity used by import / export operations to transfer data to/from Cloud Storage. Format is "serviceAccount:". The value may change over time for a given instance so should be checked before each import/export operation.',
        readOnly: true,
      }),
    ),
    port: Type.Optional(
      Type.Integer({
        description: 'Output only. The port number of the exposed Redis endpoint.',
        readOnly: true,
      }),
    ),
    readEndpoint: Type.Optional(
      Type.String({
        description:
          "Output only. Hostname or IP address of the exposed readonly Redis endpoint. Standard tier only. Targets all healthy replica nodes in instance. Replication is asynchronous and replica nodes will exhibit some lag behind the primary. Write requests must target 'host'.",
        readOnly: true,
      }),
    ),
    readEndpointPort: Type.Optional(
      Type.Integer({
        description:
          "Output only. The port number of the exposed readonly redis endpoint. Standard tier only. Write requests should target 'port'.",
        readOnly: true,
      }),
    ),
    readReplicasMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('READ_REPLICAS_MODE_UNSPECIFIED'),
          Type.Literal('READ_REPLICAS_DISABLED'),
          Type.Literal('READ_REPLICAS_ENABLED'),
        ],
        {
          description:
            'Optional. Read replicas mode for the instance. Defaults to READ_REPLICAS_DISABLED.',
        },
      ),
    ),
    redisConfigs: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Optional. Redis configuration parameters, according to http://redis.io/topics/config. Currently, the only supported parameters are: Redis version 3.2 and newer: * maxmemory-policy * notify-keyspace-events Redis version 4.0 and newer: * activedefrag * lfu-decay-time * lfu-log-factor * maxmemory-gb Redis version 5.0 and newer: * stream-node-max-bytes * stream-node-max-entries',
      }),
    ),
    redisVersion: Type.Optional(
      Type.String({
        description:
          'Optional. The version of Redis software. If not provided, latest supported version will be used. Currently, the supported values are: * `REDIS_3_2` for Redis 3.2 compatibility * `REDIS_4_0` for Redis 4.0 compatibility (default) * `REDIS_5_0` for Redis 5.0 compatibility * `REDIS_6_X` for Redis 6.x compatibility',
      }),
    ),
    replicaCount: Type.Optional(
      Type.Integer({
        description:
          'Optional. The number of replica nodes. The valid range for the Standard Tier with read replicas enabled is [1-5] and defaults to 2. If read replicas are not enabled for a Standard Tier instance, the only valid value is 1 and the default is 1. The valid value for basic tier is 0 and the default is also 0.',
      }),
    ),
    reservedIpRange: Type.Optional(
      Type.String({
        description:
          'Optional. For DIRECT_PEERING mode, the CIDR range of internal addresses that are reserved for this instance. Range must be unique and non-overlapping with existing subnets in an authorized network. For PRIVATE_SERVICE_ACCESS mode, the name of one allocated IP address ranges associated with this private service access connection. If not provided, the service will choose an unused /29 block, for example, 10.0.0.0/29 or 192.168.0.0/29. For READ_REPLICAS_ENABLED the default block size is /28.',
      }),
    ),
    secondaryIpRange: Type.Optional(
      Type.String({
        description:
          'Optional. Additional IP range for node placement. Required when enabling read replicas on an existing instance. For DIRECT_PEERING mode value must be a CIDR range of size /28, or "auto". For PRIVATE_SERVICE_ACCESS mode value must be the name of an allocated address range associated with the private service access connection, or "auto".',
      }),
    ),
    serverCaCerts: Type.Optional(
      Type.Array(TlsCertificateSchema, {
        description: 'Output only. List of server CA certificates for the instance.',
        readOnly: true,
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('CREATING'),
          Type.Literal('READY'),
          Type.Literal('UPDATING'),
          Type.Literal('DELETING'),
          Type.Literal('REPAIRING'),
          Type.Literal('MAINTENANCE'),
          Type.Literal('IMPORTING'),
          Type.Literal('FAILING_OVER'),
        ],
        { description: 'Output only. The current state of this instance.', readOnly: true },
      ),
    ),
    statusMessage: Type.Optional(
      Type.String({
        description:
          'Output only. Additional information about the current status of this instance, if available.',
        readOnly: true,
      }),
    ),
    suspensionReasons: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('SUSPENSION_REASON_UNSPECIFIED'),
          Type.Literal('CUSTOMER_MANAGED_KEY_ISSUE'),
        ]),
        { description: 'Optional. reasons that causes instance in "SUSPENDED" state.' },
      ),
    ),
    tier: Type.Optional(
      Type.Union(
        [Type.Literal('TIER_UNSPECIFIED'), Type.Literal('BASIC'), Type.Literal('STANDARD_HA')],
        { description: 'Required. The service tier of the instance.' },
      ),
    ),
    transitEncryptionMode: Type.Optional(
      Type.Union(
        [
          Type.Literal('TRANSIT_ENCRYPTION_MODE_UNSPECIFIED'),
          Type.Literal('SERVER_AUTHENTICATION'),
          Type.Literal('DISABLED'),
        ],
        {
          description:
            'Optional. The TLS mode of the Redis instance. If not provided, TLS is disabled for the instance.',
        },
      ),
    ),
  },
  { ref: 'Instance', description: 'A Memorystore for Redis instance.' },
)

export type Instance = Static<typeof InstanceSchema>

export const InstanceAuthStringSchema = Type.Object(
  { authString: Type.Optional(Type.String({ description: 'AUTH string set on the instance.' })) },
  { ref: 'InstanceAuthString', description: 'Instance AUTH string details.' },
)

export type InstanceAuthString = Static<typeof InstanceAuthStringSchema>

export const ListInstancesResponseSchema = Type.Object(
  {
    instances: Type.Optional(
      Type.Array(InstanceSchema, {
        description:
          'A list of Redis instances in the project in the specified location, or across all locations. If the `location_id` in the parent field of the request is "-", all regions available to the project are queried, and the results aggregated. If in such an aggregated query a location is unavailable, a placeholder Redis entry is included in the response with the `name` field set to a value of the form `projects/{project_id}/locations/{location_id}/instances/`- and the `status` field set to ERROR and `status_message` field set to "location not available for ListInstances".',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    unreachable: Type.Optional(
      Type.Array(Type.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { ref: 'ListInstancesResponse', description: 'Response for ListInstances.' },
)

export type ListInstancesResponse = Static<typeof ListInstancesResponseSchema>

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
      Type.String({ description: 'Resource ID for the region. For example: "us-east1".' }),
    ),
    metadata: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Any({ description: 'Properties of the object. Contains field @type with type URL.' }),
        {
          description:
            'Output only. The set of available zones in the location. The map is keyed by the lowercase ID of each zone, as defined by Compute Engine. These keys can be specified in `location_id` or `alternative_location_id` fields when creating a Redis instance.',
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Full resource name for the region. For example: "projects/example-project/locations/us-east1".',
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
            '{ `createTime`: The time the operation was created. `endTime`: The time the operation finished running. `target`: Server-defined resource path for the target of the operation. `verb`: Name of the verb executed by the operation. `statusDetail`: Human-readable status of the operation, if any. `cancelRequested`: Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`. `apiVersion`: API version used to start the operation. }',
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

export const ReconciliationOperationMetadataSchema = Type.Object(
  {
    deleteResource: Type.Optional(
      Type.Boolean({ description: 'DEPRECATED. Use exclusive_action instead.' }),
    ),
    exclusiveAction: Type.Optional(
      Type.Union(
        [Type.Literal('UNKNOWN_REPAIR_ACTION'), Type.Literal('DELETE'), Type.Literal('RETRY')],
        { description: 'Excluisive action returned by the CLH.' },
      ),
    ),
  },
  {
    ref: 'ReconciliationOperationMetadata',
    description: 'Operation metadata returned by the CLH during resource state reconciliation.',
  },
)

export type ReconciliationOperationMetadata = Static<typeof ReconciliationOperationMetadataSchema>

export const RescheduleMaintenanceRequestSchema = Type.Object(
  {
    rescheduleType: Type.Optional(
      Type.Union(
        [
          Type.Literal('RESCHEDULE_TYPE_UNSPECIFIED'),
          Type.Literal('IMMEDIATE'),
          Type.Literal('NEXT_AVAILABLE_WINDOW'),
          Type.Literal('SPECIFIC_TIME'),
        ],
        {
          description:
            'Required. If reschedule type is SPECIFIC_TIME, must set up schedule_time as well.',
        },
      ),
    ),
    scheduleTime: Type.Optional(
      Type.String({
        description:
          'Optional. Timestamp when the maintenance shall be rescheduled to if reschedule_type=SPECIFIC_TIME, in RFC 3339 format, for example `2012-11-15T16:19:00.094Z`.',
      }),
    ),
  },
  { ref: 'RescheduleMaintenanceRequest', description: 'Request for RescheduleMaintenance.' },
)

export type RescheduleMaintenanceRequest = Static<typeof RescheduleMaintenanceRequestSchema>

export const UpgradeInstanceRequestSchema = Type.Object(
  {
    redisVersion: Type.Optional(
      Type.String({
        description: 'Required. Specifies the target version of Redis software to upgrade to.',
      }),
    ),
  },
  { ref: 'UpgradeInstanceRequest', description: 'Request for UpgradeInstance.' },
)

export type UpgradeInstanceRequest = Static<typeof UpgradeInstanceRequestSchema>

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
