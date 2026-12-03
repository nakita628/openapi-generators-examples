import { t } from 'elysia'

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const GcsDestinationSchema = t.Object(
  {
    uri: t.Optional(
      t.String({
        description:
          "Required. Data destination URI (e.g. 'gs://my_bucket/my_object'). Existing files will be overwritten.",
      }),
    ),
  },
  { description: 'The Cloud Storage location for the output content' },
)

export const OutputConfigSchema = t.Object(
  { gcsDestination: t.Optional(GcsDestinationSchema) },
  { description: 'The output content' },
)

export const ExportInstanceRequestSchema = t.Object(
  { outputConfig: t.Optional(OutputConfigSchema) },
  { description: 'Request for Export.' },
)

export const FailoverInstanceRequestSchema = t.Object(
  {
    dataProtectionMode: t.Optional(
      t.UnionEnum(['DATA_PROTECTION_MODE_UNSPECIFIED', 'LIMITED_DATA_LOSS', 'FORCE_DATA_LOSS'], {
        description:
          "Optional. Available data protection modes that the user can choose. If it's unspecified, data protection mode will be LIMITED_DATA_LOSS by default.",
        default: undefined,
      }),
    ),
  },
  { description: 'Request for Failover.' },
)

export const GcsSourceSchema = t.Object(
  {
    uri: t.Optional(
      t.String({ description: "Required. Source data URI. (e.g. 'gs://my_bucket/my_object')." }),
    ),
  },
  { description: 'The Cloud Storage location for the input content' },
)

export const GoogleCloudRedisV1ZoneMetadataSchema = t.Object(
  {},
  {
    description:
      'Defines specific information for a particular zone. Currently empty and reserved for future use only.',
  },
)

export const GoogleCloudRedisV1LocationMetadataSchema = t.Object(
  {
    availableZones: t.ReadonlyOptional(
      t.Record(t.String(), GoogleCloudRedisV1ZoneMetadataSchema, {
        description:
          'Output only. The set of available zones in the location. The map is keyed by the lowercase ID of each zone, as defined by GCE. These keys can be specified in `location_id` or `alternative_location_id` fields when creating a Redis instance.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'This location metadata represents additional configuration options for a given location where a Redis instance may be created. All fields are output only. It is returned as content of the `google.cloud.location.Location.metadata` field.',
  },
)

export const GoogleCloudRedisV1OperationMetadataSchema = t.Object(
  {
    apiVersion: t.Optional(t.String({ description: 'API version.' })),
    cancelRequested: t.Optional(
      t.Boolean({ description: 'Specifies if cancellation was requested for the operation.' }),
    ),
    createTime: t.Optional(t.String({ description: 'Creation timestamp.' })),
    endTime: t.Optional(t.String({ description: 'End timestamp.' })),
    statusDetail: t.Optional(t.String({ description: 'Operation status details.' })),
    target: t.Optional(t.String({ description: 'Operation target.' })),
    verb: t.Optional(t.String({ description: 'Operation verb.' })),
  },
  { description: 'Represents the v1 metadata of the long-running operation.' },
)

export const InputConfigSchema = t.Object(
  { gcsSource: t.Optional(GcsSourceSchema) },
  { description: 'The input content' },
)

export const ImportInstanceRequestSchema = t.Object(
  { inputConfig: t.Optional(InputConfigSchema) },
  { description: 'Request for Import.' },
)

export const TimeOfDaySchema = t.Object(
  {
    hours: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
      }),
    ),
    minutes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Minutes of hour of day. Must be from 0 to 59.',
      }),
    ),
    nanos: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
      }),
    ),
    seconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
      }),
    ),
  },
  {
    description:
      'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  },
)

export const WeeklyMaintenanceWindowSchema = t.Object(
  {
    day: t.Optional(
      t.UnionEnum(
        [
          'DAY_OF_WEEK_UNSPECIFIED',
          'MONDAY',
          'TUESDAY',
          'WEDNESDAY',
          'THURSDAY',
          'FRIDAY',
          'SATURDAY',
          'SUNDAY',
        ],
        {
          description: 'Required. The day of week that maintenance updates occur.',
          default: undefined,
        },
      ),
    ),
    duration: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Duration of the maintenance window. The current window is fixed at 1 hour.',
        readOnly: true,
      }),
    ),
    startTime: t.Optional(TimeOfDaySchema),
  },
  {
    description:
      'Time window in which disruptive maintenance updates occur. Non-disruptive updates can occur inside or outside this window.',
  },
)

export const MaintenancePolicySchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the policy was created.',
        readOnly: true,
      }),
    ),
    description: t.Optional(
      t.String({
        description:
          'Optional. Description of what this policy is for. Create/Update methods return INVALID_ARGUMENT if the length is greater than 512.',
      }),
    ),
    updateTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the policy was last updated.',
        readOnly: true,
      }),
    ),
    weeklyMaintenanceWindow: t.Optional(
      t.Array(WeeklyMaintenanceWindowSchema, {
        description:
          'Optional. Maintenance window that is applied to resources covered by this policy. Minimum 1. For the current version, the maximum number of weekly_window is expected to be one.',
      }),
    ),
  },
  { description: 'Maintenance policy for an instance.' },
)

export const MaintenanceScheduleSchema = t.Object(
  {
    canReschedule: t.Optional(
      t.Boolean({
        description: 'If the scheduled maintenance can be rescheduled, default is true.',
      }),
    ),
    endTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The end time of any upcoming scheduled maintenance for this instance.',
        readOnly: true,
      }),
    ),
    scheduleDeadlineTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The deadline that the maintenance schedule start time can not go beyond, including reschedule.',
        readOnly: true,
      }),
    ),
    startTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The start time of any upcoming scheduled maintenance for this instance.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Upcoming maintenance schedule. If no maintenance is scheduled, fields are not populated.',
  },
)

export const NodeInfoSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({
        description: "Output only. Node identifying string. e.g. 'node-0', 'node-1'",
        readOnly: true,
      }),
    ),
    zone: t.ReadonlyOptional(
      t.String({ description: 'Output only. Location of the node.', readOnly: true }),
    ),
  },
  { description: 'Node specific properties.' },
)

export const PersistenceConfigSchema = t.Object(
  {
    persistenceMode: t.Optional(
      t.UnionEnum(['PERSISTENCE_MODE_UNSPECIFIED', 'DISABLED', 'RDB'], {
        description:
          'Optional. Controls whether Persistence features are enabled. If not provided, the existing value will be used.',
        default: undefined,
      }),
    ),
    rdbNextSnapshotTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The next time that a snapshot attempt is scheduled to occur.',
        readOnly: true,
      }),
    ),
    rdbSnapshotPeriod: t.Optional(
      t.UnionEnum(
        [
          'SNAPSHOT_PERIOD_UNSPECIFIED',
          'ONE_HOUR',
          'SIX_HOURS',
          'TWELVE_HOURS',
          'TWENTY_FOUR_HOURS',
        ],
        {
          description:
            'Optional. Period between RDB snapshots. Snapshots will be attempted every period starting from the provided snapshot start time. For example, a start time of 01/01/2033 06:45 and SIX_HOURS snapshot period will do nothing until 01/01/2033, and then trigger snapshots every day at 06:45, 12:45, 18:45, and 00:45 the next day, and so on. If not provided, TWENTY_FOUR_HOURS will be used as default.',
          default: undefined,
        },
      ),
    ),
    rdbSnapshotStartTime: t.Optional(
      t.String({
        description:
          'Optional. Date and time that the first snapshot was/will be attempted, and to which future snapshots will be aligned. If not provided, the current time will be used.',
      }),
    ),
  },
  { description: 'Configuration of the persistence functionality.' },
)

export const TlsCertificateSchema = t.Object(
  {
    cert: t.Optional(t.String({ description: 'PEM representation.' })),
    createTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time when the certificate was created in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2020-05-18T00:00:00.094Z`.',
        readOnly: true,
      }),
    ),
    expireTime: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The time when the certificate expires in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2020-05-18T00:00:00.094Z`.',
        readOnly: true,
      }),
    ),
    serialNumber: t.Optional(
      t.String({ description: 'Serial number, as extracted from the certificate.' }),
    ),
    sha1Fingerprint: t.Optional(t.String({ description: 'Sha1 Fingerprint of the certificate.' })),
  },
  { description: 'TlsCertificate Resource' },
)

export const InstanceSchema = t.Object(
  {
    alternativeLocationId: t.Optional(
      t.String({
        description:
          'Optional. If specified, at least one node will be provisioned in this zone in addition to the zone specified in location_id. Only applicable to standard tier. If provided, it must be a different zone from the one provided in [location_id]. Additional nodes beyond the first 2 will be placed in zones selected by the service.',
      }),
    ),
    authEnabled: t.Optional(
      t.Boolean({
        description:
          'Optional. Indicates whether OSS Redis AUTH is enabled for the instance. If set to "true" AUTH is enabled on the instance. Default value is "false" meaning AUTH is disabled.',
      }),
    ),
    authorizedNetwork: t.Optional(
      t.String({
        description:
          'Optional. The full name of the Google Compute Engine [network](https://cloud.google.com/vpc/docs/vpc) to which the instance is connected. If left unspecified, the `default` network will be used.',
      }),
    ),
    availableMaintenanceVersions: t.Optional(
      t.Array(t.String(), {
        description:
          'Optional. The available maintenance versions that an instance could update to.',
      }),
    ),
    connectMode: t.Optional(
      t.UnionEnum(['CONNECT_MODE_UNSPECIFIED', 'DIRECT_PEERING', 'PRIVATE_SERVICE_ACCESS'], {
        description:
          'Optional. The network connect mode of the Redis instance. If not provided, the connect mode defaults to DIRECT_PEERING.',
        default: undefined,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the instance was created.', readOnly: true }),
    ),
    currentLocationId: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The current zone where the Redis primary node is located. In basic tier, this will always be the same as [location_id]. In standard tier, this can be the zone of any node in the instance.',
        readOnly: true,
      }),
    ),
    customerManagedKey: t.Optional(
      t.String({
        description:
          'Optional. The KMS key reference that the customer provides when trying to create the instance.',
      }),
    ),
    displayName: t.Optional(
      t.String({ description: 'An arbitrary and optional user-provided name for the instance.' }),
    ),
    host: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Hostname or IP address of the exposed Redis endpoint used by clients to connect to the service.',
        readOnly: true,
      }),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Resource labels to represent user provided metadata',
      }),
    ),
    locationId: t.Optional(
      t.String({
        description:
          'Optional. The zone where the instance will be provisioned. If not provided, the service will choose a zone from the specified region for the instance. For standard tier, additional nodes will be added across multiple zones for protection against zonal failures. If specified, at least one node will be provisioned in this zone.',
      }),
    ),
    maintenancePolicy: t.Optional(MaintenancePolicySchema),
    maintenanceSchedule: t.ReadonlyOptional(MaintenanceScheduleSchema),
    maintenanceVersion: t.Optional(
      t.String({
        description:
          'Optional. The self service update maintenance version. The version is date based such as "20210712_00_00".',
      }),
    ),
    memorySizeGb: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Required. Redis memory size in GiB.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Required. Unique name of the resource in this scope including project and location using the form: `projects/{project_id}/locations/{location_id}/instances/{instance_id}` Note: Redis instances are managed and addressed at regional level so location_id here refers to a GCP region; however, users may choose which specific zone (or collection of zones for cross-zone instances) an instance should be provisioned in. Refer to location_id and alternative_location_id fields for more details.',
      }),
    ),
    nodes: t.ReadonlyOptional(
      t.Array(NodeInfoSchema, { description: 'Output only. Info per node.', readOnly: true }),
    ),
    persistenceConfig: t.Optional(PersistenceConfigSchema),
    persistenceIamIdentity: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Cloud IAM identity used by import / export operations to transfer data to/from Cloud Storage. Format is "serviceAccount:". The value may change over time for a given instance so should be checked before each import/export operation.',
        readOnly: true,
      }),
    ),
    port: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. The port number of the exposed Redis endpoint.',
        readOnly: true,
      }),
    ),
    readEndpoint: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. Hostname or IP address of the exposed readonly Redis endpoint. Standard tier only. Targets all healthy replica nodes in instance. Replication is asynchronous and replica nodes will exhibit some lag behind the primary. Write requests must target 'host'.",
        readOnly: true,
      }),
    ),
    readEndpointPort: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Output only. The port number of the exposed readonly redis endpoint. Standard tier only. Write requests should target 'port'.",
        readOnly: true,
      }),
    ),
    readReplicasMode: t.Optional(
      t.UnionEnum(
        ['READ_REPLICAS_MODE_UNSPECIFIED', 'READ_REPLICAS_DISABLED', 'READ_REPLICAS_ENABLED'],
        {
          description:
            'Optional. Read replicas mode for the instance. Defaults to READ_REPLICAS_DISABLED.',
          default: undefined,
        },
      ),
    ),
    redisConfigs: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Optional. Redis configuration parameters, according to http://redis.io/topics/config. Currently, the only supported parameters are: Redis version 3.2 and newer: * maxmemory-policy * notify-keyspace-events Redis version 4.0 and newer: * activedefrag * lfu-decay-time * lfu-log-factor * maxmemory-gb Redis version 5.0 and newer: * stream-node-max-bytes * stream-node-max-entries',
      }),
    ),
    redisVersion: t.Optional(
      t.String({
        description:
          'Optional. The version of Redis software. If not provided, latest supported version will be used. Currently, the supported values are: * `REDIS_3_2` for Redis 3.2 compatibility * `REDIS_4_0` for Redis 4.0 compatibility (default) * `REDIS_5_0` for Redis 5.0 compatibility * `REDIS_6_X` for Redis 6.x compatibility',
      }),
    ),
    replicaCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Optional. The number of replica nodes. The valid range for the Standard Tier with read replicas enabled is [1-5] and defaults to 2. If read replicas are not enabled for a Standard Tier instance, the only valid value is 1 and the default is 1. The valid value for basic tier is 0 and the default is also 0.',
      }),
    ),
    reservedIpRange: t.Optional(
      t.String({
        description:
          'Optional. For DIRECT_PEERING mode, the CIDR range of internal addresses that are reserved for this instance. Range must be unique and non-overlapping with existing subnets in an authorized network. For PRIVATE_SERVICE_ACCESS mode, the name of one allocated IP address ranges associated with this private service access connection. If not provided, the service will choose an unused /29 block, for example, 10.0.0.0/29 or 192.168.0.0/29. For READ_REPLICAS_ENABLED the default block size is /28.',
      }),
    ),
    secondaryIpRange: t.Optional(
      t.String({
        description:
          'Optional. Additional IP range for node placement. Required when enabling read replicas on an existing instance. For DIRECT_PEERING mode value must be a CIDR range of size /28, or "auto". For PRIVATE_SERVICE_ACCESS mode value must be the name of an allocated address range associated with the private service access connection, or "auto".',
      }),
    ),
    serverCaCerts: t.ReadonlyOptional(
      t.Array(TlsCertificateSchema, {
        description: 'Output only. List of server CA certificates for the instance.',
        readOnly: true,
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(
        [
          'STATE_UNSPECIFIED',
          'CREATING',
          'READY',
          'UPDATING',
          'DELETING',
          'REPAIRING',
          'MAINTENANCE',
          'IMPORTING',
          'FAILING_OVER',
        ],
        {
          description: 'Output only. The current state of this instance.',
          readOnly: true,
          default: undefined,
        },
      ),
    ),
    statusMessage: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Additional information about the current status of this instance, if available.',
        readOnly: true,
      }),
    ),
    suspensionReasons: t.Optional(
      t.Array(
        t.UnionEnum(['SUSPENSION_REASON_UNSPECIFIED', 'CUSTOMER_MANAGED_KEY_ISSUE'], {
          default: undefined,
        }),
        { description: 'Optional. reasons that causes instance in "SUSPENDED" state.' },
      ),
    ),
    tier: t.Optional(
      t.UnionEnum(['TIER_UNSPECIFIED', 'BASIC', 'STANDARD_HA'], {
        description: 'Required. The service tier of the instance.',
        default: undefined,
      }),
    ),
    transitEncryptionMode: t.Optional(
      t.UnionEnum(['TRANSIT_ENCRYPTION_MODE_UNSPECIFIED', 'SERVER_AUTHENTICATION', 'DISABLED'], {
        description:
          'Optional. The TLS mode of the Redis instance. If not provided, TLS is disabled for the instance.',
        default: undefined,
      }),
    ),
  },
  { description: 'A Memorystore for Redis instance.' },
)

export const InstanceAuthStringSchema = t.Object(
  { authString: t.Optional(t.String({ description: 'AUTH string set on the instance.' })) },
  { description: 'Instance AUTH string details.' },
)

export const ListInstancesResponseSchema = t.Object(
  {
    instances: t.Optional(
      t.Array(InstanceSchema, {
        description:
          'A list of Redis instances in the project in the specified location, or across all locations. If the `location_id` in the parent field of the request is "-", all regions available to the project are queried, and the results aggregated. If in such an aggregated query a location is unavailable, a placeholder Redis entry is included in the response with the `name` field set to a value of the form `projects/{project_id}/locations/{location_id}/instances/`- and the `status` field set to ERROR and `status_message` field set to "location not available for ListInstances".',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
      }),
    ),
    unreachable: t.Optional(
      t.Array(t.String(), { description: 'Locations that could not be reached.' }),
    ),
  },
  { description: 'Response for ListInstances.' },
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
      t.String({ description: 'Resource ID for the region. For example: "us-east1".' }),
    ),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Output only. The set of available zones in the location. The map is keyed by the lowercase ID of each zone, as defined by Compute Engine. These keys can be specified in `location_id` or `alternative_location_id` fields when creating a Redis instance.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Full resource name for the region. For example: "projects/example-project/locations/us-east1".',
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
          '{ `createTime`: The time the operation was created. `endTime`: The time the operation finished running. `target`: Server-defined resource path for the target of the operation. `verb`: Name of the verb executed by the operation. `statusDetail`: Human-readable status of the operation, if any. `cancelRequested`: Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`. `apiVersion`: API version used to start the operation. }',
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

export const ReconciliationOperationMetadataSchema = t.Object(
  {
    deleteResource: t.Optional(
      t.Boolean({ description: 'DEPRECATED. Use exclusive_action instead.' }),
    ),
    exclusiveAction: t.Optional(
      t.UnionEnum(['UNKNOWN_REPAIR_ACTION', 'DELETE', 'RETRY'], {
        description: 'Excluisive action returned by the CLH.',
        default: undefined,
      }),
    ),
  },
  { description: 'Operation metadata returned by the CLH during resource state reconciliation.' },
)

export const RescheduleMaintenanceRequestSchema = t.Object(
  {
    rescheduleType: t.Optional(
      t.UnionEnum(
        ['RESCHEDULE_TYPE_UNSPECIFIED', 'IMMEDIATE', 'NEXT_AVAILABLE_WINDOW', 'SPECIFIC_TIME'],
        {
          description:
            'Required. If reschedule type is SPECIFIC_TIME, must set up schedule_time as well.',
          default: undefined,
        },
      ),
    ),
    scheduleTime: t.Optional(
      t.String({
        description:
          'Optional. Timestamp when the maintenance shall be rescheduled to if reschedule_type=SPECIFIC_TIME, in RFC 3339 format, for example `2012-11-15T16:19:00.094Z`.',
      }),
    ),
  },
  { description: 'Request for RescheduleMaintenance.' },
)

export const UpgradeInstanceRequestSchema = t.Object(
  {
    redisVersion: t.Optional(
      t.String({
        description: 'Required. Specifies the target version of Redis software to upgrade to.',
      }),
    ),
  },
  { description: 'Request for UpgradeInstance.' },
)
