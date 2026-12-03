import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const GcsDestinationSchema = v.pipe(
  v.partial(
    v.object({
      uri: v.pipe(
        v.string(),
        v.description(
          "Required. Data destination URI (e.g. 'gs://my_bucket/my_object'). Existing files will be overwritten.",
        ),
      ),
    }),
  ),
  v.description('The Cloud Storage location for the output content'),
)

export type GcsDestination = v.InferOutput<typeof GcsDestinationSchema>

export const OutputConfigSchema = v.pipe(
  v.partial(
    v.object({
      gcsDestination: v.pipe(
        GcsDestinationSchema,
        v.description('Google Cloud Storage destination for output content.'),
      ),
    }),
  ),
  v.description('The output content'),
)

export type OutputConfig = v.InferOutput<typeof OutputConfigSchema>

export const ExportInstanceRequestSchema = v.pipe(
  v.partial(
    v.object({
      outputConfig: v.pipe(
        OutputConfigSchema,
        v.description('Required. Specify data to be exported.'),
      ),
    }),
  ),
  v.description('Request for Export.'),
)

export type ExportInstanceRequest = v.InferOutput<typeof ExportInstanceRequestSchema>

export const FailoverInstanceRequestSchema = v.pipe(
  v.partial(
    v.object({
      dataProtectionMode: v.pipe(
        v.picklist(['DATA_PROTECTION_MODE_UNSPECIFIED', 'LIMITED_DATA_LOSS', 'FORCE_DATA_LOSS']),
        v.description(
          "Optional. Available data protection modes that the user can choose. If it's unspecified, data protection mode will be LIMITED_DATA_LOSS by default.",
        ),
      ),
    }),
  ),
  v.description('Request for Failover.'),
)

export type FailoverInstanceRequest = v.InferOutput<typeof FailoverInstanceRequestSchema>

export const GcsSourceSchema = v.pipe(
  v.partial(
    v.object({
      uri: v.pipe(
        v.string(),
        v.description("Required. Source data URI. (e.g. 'gs://my_bucket/my_object')."),
      ),
    }),
  ),
  v.description('The Cloud Storage location for the input content'),
)

export type GcsSource = v.InferOutput<typeof GcsSourceSchema>

export const GoogleCloudRedisV1ZoneMetadataSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Defines specific information for a particular zone. Currently empty and reserved for future use only.',
  ),
)

export type GoogleCloudRedisV1ZoneMetadata = v.InferOutput<
  typeof GoogleCloudRedisV1ZoneMetadataSchema
>

export const GoogleCloudRedisV1LocationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      availableZones: v.pipe(
        v.record(v.string(), GoogleCloudRedisV1ZoneMetadataSchema),
        v.description(
          'Output only. The set of available zones in the location. The map is keyed by the lowercase ID of each zone, as defined by GCE. These keys can be specified in `location_id` or `alternative_location_id` fields when creating a Redis instance.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'This location metadata represents additional configuration options for a given location where a Redis instance may be created. All fields are output only. It is returned as content of the `google.cloud.location.Location.metadata` field.',
  ),
)

export type GoogleCloudRedisV1LocationMetadata = v.InferOutput<
  typeof GoogleCloudRedisV1LocationMetadataSchema
>

export const GoogleCloudRedisV1OperationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      apiVersion: v.pipe(v.string(), v.description('API version.')),
      cancelRequested: v.pipe(
        v.boolean(),
        v.description('Specifies if cancellation was requested for the operation.'),
      ),
      createTime: v.pipe(v.string(), v.description('Creation timestamp.')),
      endTime: v.pipe(v.string(), v.description('End timestamp.')),
      statusDetail: v.pipe(v.string(), v.description('Operation status details.')),
      target: v.pipe(v.string(), v.description('Operation target.')),
      verb: v.pipe(v.string(), v.description('Operation verb.')),
    }),
  ),
  v.description('Represents the v1 metadata of the long-running operation.'),
)

export type GoogleCloudRedisV1OperationMetadata = v.InferOutput<
  typeof GoogleCloudRedisV1OperationMetadataSchema
>

export const InputConfigSchema = v.pipe(
  v.partial(
    v.object({
      gcsSource: v.pipe(
        GcsSourceSchema,
        v.description('Google Cloud Storage location where input content is located.'),
      ),
    }),
  ),
  v.description('The input content'),
)

export type InputConfig = v.InferOutput<typeof InputConfigSchema>

export const ImportInstanceRequestSchema = v.pipe(
  v.partial(
    v.object({
      inputConfig: v.pipe(
        InputConfigSchema,
        v.description('Required. Specify data to be imported.'),
      ),
    }),
  ),
  v.description('Request for Import.'),
)

export type ImportInstanceRequest = v.InferOutput<typeof ImportInstanceRequestSchema>

export const TimeOfDaySchema = v.pipe(
  v.partial(
    v.object({
      hours: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
        ),
      ),
      minutes: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Minutes of hour of day. Must be from 0 to 59.'),
      ),
      nanos: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.'),
      ),
      seconds: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
  ),
)

export type TimeOfDay = v.InferOutput<typeof TimeOfDaySchema>

export const WeeklyMaintenanceWindowSchema = v.pipe(
  v.partial(
    v.object({
      day: v.pipe(
        v.picklist([
          'DAY_OF_WEEK_UNSPECIFIED',
          'MONDAY',
          'TUESDAY',
          'WEDNESDAY',
          'THURSDAY',
          'FRIDAY',
          'SATURDAY',
          'SUNDAY',
        ]),
        v.description('Required. The day of week that maintenance updates occur.'),
      ),
      duration: v.pipe(
        v.string(),
        v.description(
          'Output only. Duration of the maintenance window. The current window is fixed at 1 hour.',
        ),
        v.metadata({ readOnly: true }),
      ),
      startTime: v.pipe(
        TimeOfDaySchema,
        v.description('Required. Start time of the window in UTC time.'),
      ),
    }),
  ),
  v.description(
    'Time window in which disruptive maintenance updates occur. Non-disruptive updates can occur inside or outside this window.',
  ),
)

export type WeeklyMaintenanceWindow = v.InferOutput<typeof WeeklyMaintenanceWindowSchema>

export const MaintenancePolicySchema = v.pipe(
  v.partial(
    v.object({
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the policy was created.'),
        v.metadata({ readOnly: true }),
      ),
      description: v.pipe(
        v.string(),
        v.description(
          'Optional. Description of what this policy is for. Create/Update methods return INVALID_ARGUMENT if the length is greater than 512.',
        ),
      ),
      updateTime: v.pipe(
        v.string(),
        v.description('Output only. The time when the policy was last updated.'),
        v.metadata({ readOnly: true }),
      ),
      weeklyMaintenanceWindow: v.pipe(
        v.array(WeeklyMaintenanceWindowSchema),
        v.description(
          'Optional. Maintenance window that is applied to resources covered by this policy. Minimum 1. For the current version, the maximum number of weekly_window is expected to be one.',
        ),
      ),
    }),
  ),
  v.description('Maintenance policy for an instance.'),
)

export type MaintenancePolicy = v.InferOutput<typeof MaintenancePolicySchema>

export const MaintenanceScheduleSchema = v.pipe(
  v.partial(
    v.object({
      canReschedule: v.pipe(
        v.boolean(),
        v.description('If the scheduled maintenance can be rescheduled, default is true.'),
      ),
      endTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The end time of any upcoming scheduled maintenance for this instance.',
        ),
        v.metadata({ readOnly: true }),
      ),
      scheduleDeadlineTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The deadline that the maintenance schedule start time can not go beyond, including reschedule.',
        ),
        v.metadata({ readOnly: true }),
      ),
      startTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The start time of any upcoming scheduled maintenance for this instance.',
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Upcoming maintenance schedule. If no maintenance is scheduled, fields are not populated.',
  ),
)

export type MaintenanceSchedule = v.InferOutput<typeof MaintenanceScheduleSchema>

export const NodeInfoSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description("Output only. Node identifying string. e.g. 'node-0', 'node-1'"),
        v.metadata({ readOnly: true }),
      ),
      zone: v.pipe(
        v.string(),
        v.description('Output only. Location of the node.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('Node specific properties.'),
)

export type NodeInfo = v.InferOutput<typeof NodeInfoSchema>

export const PersistenceConfigSchema = v.pipe(
  v.partial(
    v.object({
      persistenceMode: v.pipe(
        v.picklist(['PERSISTENCE_MODE_UNSPECIFIED', 'DISABLED', 'RDB']),
        v.description(
          'Optional. Controls whether Persistence features are enabled. If not provided, the existing value will be used.',
        ),
      ),
      rdbNextSnapshotTime: v.pipe(
        v.string(),
        v.description('Output only. The next time that a snapshot attempt is scheduled to occur.'),
        v.metadata({ readOnly: true }),
      ),
      rdbSnapshotPeriod: v.pipe(
        v.picklist([
          'SNAPSHOT_PERIOD_UNSPECIFIED',
          'ONE_HOUR',
          'SIX_HOURS',
          'TWELVE_HOURS',
          'TWENTY_FOUR_HOURS',
        ]),
        v.description(
          'Optional. Period between RDB snapshots. Snapshots will be attempted every period starting from the provided snapshot start time. For example, a start time of 01/01/2033 06:45 and SIX_HOURS snapshot period will do nothing until 01/01/2033, and then trigger snapshots every day at 06:45, 12:45, 18:45, and 00:45 the next day, and so on. If not provided, TWENTY_FOUR_HOURS will be used as default.',
        ),
      ),
      rdbSnapshotStartTime: v.pipe(
        v.string(),
        v.description(
          'Optional. Date and time that the first snapshot was/will be attempted, and to which future snapshots will be aligned. If not provided, the current time will be used.',
        ),
      ),
    }),
  ),
  v.description('Configuration of the persistence functionality.'),
)

export type PersistenceConfig = v.InferOutput<typeof PersistenceConfigSchema>

export const TlsCertificateSchema = v.pipe(
  v.partial(
    v.object({
      cert: v.pipe(v.string(), v.description('PEM representation.')),
      createTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time when the certificate was created in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2020-05-18T00:00:00.094Z`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      expireTime: v.pipe(
        v.string(),
        v.description(
          'Output only. The time when the certificate expires in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2020-05-18T00:00:00.094Z`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      serialNumber: v.pipe(
        v.string(),
        v.description('Serial number, as extracted from the certificate.'),
      ),
      sha1Fingerprint: v.pipe(v.string(), v.description('Sha1 Fingerprint of the certificate.')),
    }),
  ),
  v.description('TlsCertificate Resource'),
)

export type TlsCertificate = v.InferOutput<typeof TlsCertificateSchema>

export const InstanceSchema = v.pipe(
  v.partial(
    v.object({
      alternativeLocationId: v.pipe(
        v.string(),
        v.description(
          'Optional. If specified, at least one node will be provisioned in this zone in addition to the zone specified in location_id. Only applicable to standard tier. If provided, it must be a different zone from the one provided in [location_id]. Additional nodes beyond the first 2 will be placed in zones selected by the service.',
        ),
      ),
      authEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Optional. Indicates whether OSS Redis AUTH is enabled for the instance. If set to "true" AUTH is enabled on the instance. Default value is "false" meaning AUTH is disabled.',
        ),
      ),
      authorizedNetwork: v.pipe(
        v.string(),
        v.description(
          'Optional. The full name of the Google Compute Engine [network](https://cloud.google.com/vpc/docs/vpc) to which the instance is connected. If left unspecified, the `default` network will be used.',
        ),
      ),
      availableMaintenanceVersions: v.pipe(
        v.array(v.string()),
        v.description(
          'Optional. The available maintenance versions that an instance could update to.',
        ),
      ),
      connectMode: v.pipe(
        v.picklist(['CONNECT_MODE_UNSPECIFIED', 'DIRECT_PEERING', 'PRIVATE_SERVICE_ACCESS']),
        v.description(
          'Optional. The network connect mode of the Redis instance. If not provided, the connect mode defaults to DIRECT_PEERING.',
        ),
      ),
      createTime: v.pipe(
        v.string(),
        v.description('Output only. The time the instance was created.'),
        v.metadata({ readOnly: true }),
      ),
      currentLocationId: v.pipe(
        v.string(),
        v.description(
          'Output only. The current zone where the Redis primary node is located. In basic tier, this will always be the same as [location_id]. In standard tier, this can be the zone of any node in the instance.',
        ),
        v.metadata({ readOnly: true }),
      ),
      customerManagedKey: v.pipe(
        v.string(),
        v.description(
          'Optional. The KMS key reference that the customer provides when trying to create the instance.',
        ),
      ),
      displayName: v.pipe(
        v.string(),
        v.description('An arbitrary and optional user-provided name for the instance.'),
      ),
      host: v.pipe(
        v.string(),
        v.description(
          'Output only. Hostname or IP address of the exposed Redis endpoint used by clients to connect to the service.',
        ),
        v.metadata({ readOnly: true }),
      ),
      labels: v.pipe(
        v.record(v.string(), v.string()),
        v.description('Resource labels to represent user provided metadata'),
      ),
      locationId: v.pipe(
        v.string(),
        v.description(
          'Optional. The zone where the instance will be provisioned. If not provided, the service will choose a zone from the specified region for the instance. For standard tier, additional nodes will be added across multiple zones for protection against zonal failures. If specified, at least one node will be provisioned in this zone.',
        ),
      ),
      maintenancePolicy: v.pipe(
        MaintenancePolicySchema,
        v.description(
          'Optional. The maintenance policy for the instance. If not provided, maintenance events can be performed at any time.',
        ),
      ),
      maintenanceSchedule: v.pipe(
        MaintenanceScheduleSchema,
        v.description(
          'Output only. Date and time of upcoming maintenance events which have been scheduled.',
        ),
        v.metadata({ readOnly: true }),
      ),
      maintenanceVersion: v.pipe(
        v.string(),
        v.description(
          'Optional. The self service update maintenance version. The version is date based such as "20210712_00_00".',
        ),
      ),
      memorySizeGb: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Required. Redis memory size in GiB.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. Unique name of the resource in this scope including project and location using the form: `projects/{project_id}/locations/{location_id}/instances/{instance_id}` Note: Redis instances are managed and addressed at regional level so location_id here refers to a GCP region; however, users may choose which specific zone (or collection of zones for cross-zone instances) an instance should be provisioned in. Refer to location_id and alternative_location_id fields for more details.',
        ),
      ),
      nodes: v.pipe(
        v.array(NodeInfoSchema),
        v.description('Output only. Info per node.'),
        v.metadata({ readOnly: true }),
      ),
      persistenceConfig: v.pipe(
        PersistenceConfigSchema,
        v.description('Optional. Persistence configuration parameters'),
      ),
      persistenceIamIdentity: v.pipe(
        v.string(),
        v.description(
          'Output only. Cloud IAM identity used by import / export operations to transfer data to/from Cloud Storage. Format is "serviceAccount:". The value may change over time for a given instance so should be checked before each import/export operation.',
        ),
        v.metadata({ readOnly: true }),
      ),
      port: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Output only. The port number of the exposed Redis endpoint.'),
        v.metadata({ readOnly: true }),
      ),
      readEndpoint: v.pipe(
        v.string(),
        v.description(
          "Output only. Hostname or IP address of the exposed readonly Redis endpoint. Standard tier only. Targets all healthy replica nodes in instance. Replication is asynchronous and replica nodes will exhibit some lag behind the primary. Write requests must target 'host'.",
        ),
        v.metadata({ readOnly: true }),
      ),
      readEndpointPort: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Output only. The port number of the exposed readonly redis endpoint. Standard tier only. Write requests should target 'port'.",
        ),
        v.metadata({ readOnly: true }),
      ),
      readReplicasMode: v.pipe(
        v.picklist([
          'READ_REPLICAS_MODE_UNSPECIFIED',
          'READ_REPLICAS_DISABLED',
          'READ_REPLICAS_ENABLED',
        ]),
        v.description(
          'Optional. Read replicas mode for the instance. Defaults to READ_REPLICAS_DISABLED.',
        ),
      ),
      redisConfigs: v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Optional. Redis configuration parameters, according to http://redis.io/topics/config. Currently, the only supported parameters are: Redis version 3.2 and newer: * maxmemory-policy * notify-keyspace-events Redis version 4.0 and newer: * activedefrag * lfu-decay-time * lfu-log-factor * maxmemory-gb Redis version 5.0 and newer: * stream-node-max-bytes * stream-node-max-entries',
        ),
      ),
      redisVersion: v.pipe(
        v.string(),
        v.description(
          'Optional. The version of Redis software. If not provided, latest supported version will be used. Currently, the supported values are: * `REDIS_3_2` for Redis 3.2 compatibility * `REDIS_4_0` for Redis 4.0 compatibility (default) * `REDIS_5_0` for Redis 5.0 compatibility * `REDIS_6_X` for Redis 6.x compatibility',
        ),
      ),
      replicaCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Optional. The number of replica nodes. The valid range for the Standard Tier with read replicas enabled is [1-5] and defaults to 2. If read replicas are not enabled for a Standard Tier instance, the only valid value is 1 and the default is 1. The valid value for basic tier is 0 and the default is also 0.',
        ),
      ),
      reservedIpRange: v.pipe(
        v.string(),
        v.description(
          'Optional. For DIRECT_PEERING mode, the CIDR range of internal addresses that are reserved for this instance. Range must be unique and non-overlapping with existing subnets in an authorized network. For PRIVATE_SERVICE_ACCESS mode, the name of one allocated IP address ranges associated with this private service access connection. If not provided, the service will choose an unused /29 block, for example, 10.0.0.0/29 or 192.168.0.0/29. For READ_REPLICAS_ENABLED the default block size is /28.',
        ),
      ),
      secondaryIpRange: v.pipe(
        v.string(),
        v.description(
          'Optional. Additional IP range for node placement. Required when enabling read replicas on an existing instance. For DIRECT_PEERING mode value must be a CIDR range of size /28, or "auto". For PRIVATE_SERVICE_ACCESS mode value must be the name of an allocated address range associated with the private service access connection, or "auto".',
        ),
      ),
      serverCaCerts: v.pipe(
        v.array(TlsCertificateSchema),
        v.description('Output only. List of server CA certificates for the instance.'),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist([
          'STATE_UNSPECIFIED',
          'CREATING',
          'READY',
          'UPDATING',
          'DELETING',
          'REPAIRING',
          'MAINTENANCE',
          'IMPORTING',
          'FAILING_OVER',
        ]),
        v.description('Output only. The current state of this instance.'),
        v.metadata({ readOnly: true }),
      ),
      statusMessage: v.pipe(
        v.string(),
        v.description(
          'Output only. Additional information about the current status of this instance, if available.',
        ),
        v.metadata({ readOnly: true }),
      ),
      suspensionReasons: v.pipe(
        v.array(v.picklist(['SUSPENSION_REASON_UNSPECIFIED', 'CUSTOMER_MANAGED_KEY_ISSUE'])),
        v.description('Optional. reasons that causes instance in "SUSPENDED" state.'),
      ),
      tier: v.pipe(
        v.picklist(['TIER_UNSPECIFIED', 'BASIC', 'STANDARD_HA']),
        v.description('Required. The service tier of the instance.'),
      ),
      transitEncryptionMode: v.pipe(
        v.picklist(['TRANSIT_ENCRYPTION_MODE_UNSPECIFIED', 'SERVER_AUTHENTICATION', 'DISABLED']),
        v.description(
          'Optional. The TLS mode of the Redis instance. If not provided, TLS is disabled for the instance.',
        ),
      ),
    }),
  ),
  v.description('A Memorystore for Redis instance.'),
)

export type Instance = v.InferOutput<typeof InstanceSchema>

export const InstanceAuthStringSchema = v.pipe(
  v.partial(
    v.object({ authString: v.pipe(v.string(), v.description('AUTH string set on the instance.')) }),
  ),
  v.description('Instance AUTH string details.'),
)

export type InstanceAuthString = v.InferOutput<typeof InstanceAuthStringSchema>

export const ListInstancesResponseSchema = v.pipe(
  v.partial(
    v.object({
      instances: v.pipe(
        v.array(InstanceSchema),
        v.description(
          'A list of Redis instances in the project in the specified location, or across all locations. If the `location_id` in the parent field of the request is "-", all regions available to the project are queried, and the results aggregated. If in such an aggregated query a location is unavailable, a placeholder Redis entry is included in the response with the `name` field set to a value of the form `projects/{project_id}/locations/{location_id}/instances/`- and the `status` field set to ERROR and `status_message` field set to "location not available for ListInstances".',
        ),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Token to retrieve the next page of results, or empty if there are no more results in the list.',
        ),
      ),
      unreachable: v.pipe(
        v.array(v.string()),
        v.description('Locations that could not be reached.'),
      ),
    }),
  ),
  v.description('Response for ListInstances.'),
)

export type ListInstancesResponse = v.InferOutput<typeof ListInstancesResponseSchema>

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
        v.description('Resource ID for the region. For example: "us-east1".'),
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
          'Output only. The set of available zones in the location. The map is keyed by the lowercase ID of each zone, as defined by Compute Engine. These keys can be specified in `location_id` or `alternative_location_id` fields when creating a Redis instance.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Full resource name for the region. For example: "projects/example-project/locations/us-east1".',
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
          '{ `createTime`: The time the operation was created. `endTime`: The time the operation finished running. `target`: Server-defined resource path for the target of the operation. `verb`: Name of the verb executed by the operation. `statusDetail`: Human-readable status of the operation, if any. `cancelRequested`: Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`. `apiVersion`: API version used to start the operation. }',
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

export const ReconciliationOperationMetadataSchema = v.pipe(
  v.partial(
    v.object({
      deleteResource: v.pipe(
        v.boolean(),
        v.description('DEPRECATED. Use exclusive_action instead.'),
      ),
      exclusiveAction: v.pipe(
        v.picklist(['UNKNOWN_REPAIR_ACTION', 'DELETE', 'RETRY']),
        v.description('Excluisive action returned by the CLH.'),
      ),
    }),
  ),
  v.description('Operation metadata returned by the CLH during resource state reconciliation.'),
)

export type ReconciliationOperationMetadata = v.InferOutput<
  typeof ReconciliationOperationMetadataSchema
>

export const RescheduleMaintenanceRequestSchema = v.pipe(
  v.partial(
    v.object({
      rescheduleType: v.pipe(
        v.picklist([
          'RESCHEDULE_TYPE_UNSPECIFIED',
          'IMMEDIATE',
          'NEXT_AVAILABLE_WINDOW',
          'SPECIFIC_TIME',
        ]),
        v.description(
          'Required. If reschedule type is SPECIFIC_TIME, must set up schedule_time as well.',
        ),
      ),
      scheduleTime: v.pipe(
        v.string(),
        v.description(
          'Optional. Timestamp when the maintenance shall be rescheduled to if reschedule_type=SPECIFIC_TIME, in RFC 3339 format, for example `2012-11-15T16:19:00.094Z`.',
        ),
      ),
    }),
  ),
  v.description('Request for RescheduleMaintenance.'),
)

export type RescheduleMaintenanceRequest = v.InferOutput<typeof RescheduleMaintenanceRequestSchema>

export const UpgradeInstanceRequestSchema = v.pipe(
  v.partial(
    v.object({
      redisVersion: v.pipe(
        v.string(),
        v.description('Required. Specifies the target version of Redis software to upgrade to.'),
      ),
    }),
  ),
  v.description('Request for UpgradeInstance.'),
)

export type UpgradeInstanceRequest = v.InferOutput<typeof UpgradeInstanceRequestSchema>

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

export const getV1NameHandler = defineHandler({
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
  response: OperationSchema,
})

export const deleteV1NameHandler = defineHandler({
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

export const patchV1NameHandler = defineHandler({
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
  json: InstanceSchema,
  response: OperationSchema,
})

export const getV1NameAuthStringHandler = defineHandler({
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
  response: InstanceAuthStringSchema,
})

export const getV1NameLocationsHandler = defineHandler({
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

export const getV1NameOperationsHandler = defineHandler({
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

export const postV1NameCancelHandler = defineHandler({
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

export const postV1NameExportHandler = defineHandler({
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
  json: ExportInstanceRequestSchema,
  response: OperationSchema,
})

export const postV1NameFailoverHandler = defineHandler({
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
  json: FailoverInstanceRequestSchema,
  response: OperationSchema,
})

export const postV1NameImportHandler = defineHandler({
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
  json: ImportInstanceRequestSchema,
  response: OperationSchema,
})

export const postV1NameRescheduleMaintenanceHandler = defineHandler({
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
  json: RescheduleMaintenanceRequestSchema,
  response: OperationSchema,
})

export const postV1NameUpgradeHandler = defineHandler({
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
  json: UpgradeInstanceRequestSchema,
  response: OperationSchema,
})

export const getV1ParentInstancesHandler = defineHandler({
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
  response: ListInstancesResponseSchema,
})

export const postV1ParentInstancesHandler = defineHandler({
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
      instanceId: v.string(),
    }),
  ),
  json: InstanceSchema,
  response: OperationSchema,
})
