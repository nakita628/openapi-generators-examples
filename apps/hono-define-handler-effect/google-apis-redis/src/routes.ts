import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const GcsDestinationSchema = Schema.Struct({
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required. Data destination URI (e.g. 'gs://my_bucket/my_object'). Existing files will be overwritten.",
    }),
  ),
}).annotate({ description: 'The Cloud Storage location for the output content' })

export type GcsDestination = Schema.Schema.Type<typeof GcsDestinationSchema>

export const OutputConfigSchema = Schema.Struct({
  gcsDestination: Schema.optionalKey(
    GcsDestinationSchema.annotate({
      description: 'Google Cloud Storage destination for output content.',
    }),
  ),
}).annotate({ description: 'The output content' })

export type OutputConfig = Schema.Schema.Type<typeof OutputConfigSchema>

export const ExportInstanceRequestSchema = Schema.Struct({
  outputConfig: Schema.optionalKey(
    OutputConfigSchema.annotate({ description: 'Required. Specify data to be exported.' }),
  ),
}).annotate({ description: 'Request for Export.' })

export type ExportInstanceRequest = Schema.Schema.Type<typeof ExportInstanceRequestSchema>

export const FailoverInstanceRequestSchema = Schema.Struct({
  dataProtectionMode: Schema.optionalKey(
    Schema.Literals([
      'DATA_PROTECTION_MODE_UNSPECIFIED',
      'LIMITED_DATA_LOSS',
      'FORCE_DATA_LOSS',
    ]).annotate({
      description:
        "Optional. Available data protection modes that the user can choose. If it's unspecified, data protection mode will be LIMITED_DATA_LOSS by default.",
    }),
  ),
}).annotate({ description: 'Request for Failover.' })

export type FailoverInstanceRequest = Schema.Schema.Type<typeof FailoverInstanceRequestSchema>

export const GcsSourceSchema = Schema.Struct({
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description: "Required. Source data URI. (e.g. 'gs://my_bucket/my_object').",
    }),
  ),
}).annotate({ description: 'The Cloud Storage location for the input content' })

export type GcsSource = Schema.Schema.Type<typeof GcsSourceSchema>

export const GoogleCloudRedisV1ZoneMetadataSchema = Schema.Struct({}).annotate({
  description:
    'Defines specific information for a particular zone. Currently empty and reserved for future use only.',
})

export type GoogleCloudRedisV1ZoneMetadata = Schema.Schema.Type<
  typeof GoogleCloudRedisV1ZoneMetadataSchema
>

export const GoogleCloudRedisV1LocationMetadataSchema = Schema.Struct({
  availableZones: Schema.optionalKey(
    Schema.Record(Schema.String, GoogleCloudRedisV1ZoneMetadataSchema).annotate({
      description:
        'Output only. The set of available zones in the location. The map is keyed by the lowercase ID of each zone, as defined by GCE. These keys can be specified in `location_id` or `alternative_location_id` fields when creating a Redis instance.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'This location metadata represents additional configuration options for a given location where a Redis instance may be created. All fields are output only. It is returned as content of the `google.cloud.location.Location.metadata` field.',
})

export type GoogleCloudRedisV1LocationMetadata = Schema.Schema.Type<
  typeof GoogleCloudRedisV1LocationMetadataSchema
>

export const GoogleCloudRedisV1OperationMetadataSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(Schema.String.annotate({ description: 'API version.' })),
  cancelRequested: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Specifies if cancellation was requested for the operation.',
    }),
  ),
  createTime: Schema.optionalKey(Schema.String.annotate({ description: 'Creation timestamp.' })),
  endTime: Schema.optionalKey(Schema.String.annotate({ description: 'End timestamp.' })),
  statusDetail: Schema.optionalKey(
    Schema.String.annotate({ description: 'Operation status details.' }),
  ),
  target: Schema.optionalKey(Schema.String.annotate({ description: 'Operation target.' })),
  verb: Schema.optionalKey(Schema.String.annotate({ description: 'Operation verb.' })),
}).annotate({ description: 'Represents the v1 metadata of the long-running operation.' })

export type GoogleCloudRedisV1OperationMetadata = Schema.Schema.Type<
  typeof GoogleCloudRedisV1OperationMetadataSchema
>

export const InputConfigSchema = Schema.Struct({
  gcsSource: Schema.optionalKey(
    GcsSourceSchema.annotate({
      description: 'Google Cloud Storage location where input content is located.',
    }),
  ),
}).annotate({ description: 'The input content' })

export type InputConfig = Schema.Schema.Type<typeof InputConfigSchema>

export const ImportInstanceRequestSchema = Schema.Struct({
  inputConfig: Schema.optionalKey(
    InputConfigSchema.annotate({ description: 'Required. Specify data to be imported.' }),
  ),
}).annotate({ description: 'Request for Import.' })

export type ImportInstanceRequest = Schema.Schema.Type<typeof ImportInstanceRequestSchema>

export const TimeOfDaySchema = Schema.Struct({
  hours: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Hours of day in 24 hour format. Should be from 0 to 23. An API may choose to allow the value "24:00:00" for scenarios like business closing time.',
    }),
  ),
  minutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Minutes of hour of day. Must be from 0 to 59.',
    }),
  ),
  nanos: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Fractions of seconds in nanoseconds. Must be from 0 to 999,999,999.',
    }),
  ),
  seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Seconds of minutes of the time. Must normally be from 0 to 59. An API may allow the value 60 if it allows leap-seconds.',
    }),
  ),
}).annotate({
  description:
    'Represents a time of day. The date and time zone are either not significant or are specified elsewhere. An API may choose to allow leap seconds. Related types are google.type.Date and `google.protobuf.Timestamp`.',
})

export type TimeOfDay = Schema.Schema.Type<typeof TimeOfDaySchema>

export const WeeklyMaintenanceWindowSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.Literals([
      'DAY_OF_WEEK_UNSPECIFIED',
      'MONDAY',
      'TUESDAY',
      'WEDNESDAY',
      'THURSDAY',
      'FRIDAY',
      'SATURDAY',
      'SUNDAY',
    ]).annotate({ description: 'Required. The day of week that maintenance updates occur.' }),
  ),
  duration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Duration of the maintenance window. The current window is fixed at 1 hour.',
      readOnly: true,
    }),
  ),
  startTime: Schema.optionalKey(
    TimeOfDaySchema.annotate({ description: 'Required. Start time of the window in UTC time.' }),
  ),
}).annotate({
  description:
    'Time window in which disruptive maintenance updates occur. Non-disruptive updates can occur inside or outside this window.',
})

export type WeeklyMaintenanceWindow = Schema.Schema.Type<typeof WeeklyMaintenanceWindowSchema>

export const MaintenancePolicySchema = Schema.Struct({
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the policy was created.',
      readOnly: true,
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Description of what this policy is for. Create/Update methods return INVALID_ARGUMENT if the length is greater than 512.',
    }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time when the policy was last updated.',
      readOnly: true,
    }),
  ),
  weeklyMaintenanceWindow: Schema.optionalKey(
    Schema.Array(WeeklyMaintenanceWindowSchema).annotate({
      description:
        'Optional. Maintenance window that is applied to resources covered by this policy. Minimum 1. For the current version, the maximum number of weekly_window is expected to be one.',
    }),
  ),
}).annotate({ description: 'Maintenance policy for an instance.' })

export type MaintenancePolicy = Schema.Schema.Type<typeof MaintenancePolicySchema>

export const MaintenanceScheduleSchema = Schema.Struct({
  canReschedule: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If the scheduled maintenance can be rescheduled, default is true.',
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The end time of any upcoming scheduled maintenance for this instance.',
      readOnly: true,
    }),
  ),
  scheduleDeadlineTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The deadline that the maintenance schedule start time can not go beyond, including reschedule.',
      readOnly: true,
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The start time of any upcoming scheduled maintenance for this instance.',
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Upcoming maintenance schedule. If no maintenance is scheduled, fields are not populated.',
})

export type MaintenanceSchedule = Schema.Schema.Type<typeof MaintenanceScheduleSchema>

export const NodeInfoSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: "Output only. Node identifying string. e.g. 'node-0', 'node-1'",
      readOnly: true,
    }),
  ),
  zone: Schema.optionalKey(
    Schema.String.annotate({ description: 'Output only. Location of the node.', readOnly: true }),
  ),
}).annotate({ description: 'Node specific properties.' })

export type NodeInfo = Schema.Schema.Type<typeof NodeInfoSchema>

export const PersistenceConfigSchema = Schema.Struct({
  persistenceMode: Schema.optionalKey(
    Schema.Literals(['PERSISTENCE_MODE_UNSPECIFIED', 'DISABLED', 'RDB']).annotate({
      description:
        'Optional. Controls whether Persistence features are enabled. If not provided, the existing value will be used.',
    }),
  ),
  rdbNextSnapshotTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The next time that a snapshot attempt is scheduled to occur.',
      readOnly: true,
    }),
  ),
  rdbSnapshotPeriod: Schema.optionalKey(
    Schema.Literals([
      'SNAPSHOT_PERIOD_UNSPECIFIED',
      'ONE_HOUR',
      'SIX_HOURS',
      'TWELVE_HOURS',
      'TWENTY_FOUR_HOURS',
    ]).annotate({
      description:
        'Optional. Period between RDB snapshots. Snapshots will be attempted every period starting from the provided snapshot start time. For example, a start time of 01/01/2033 06:45 and SIX_HOURS snapshot period will do nothing until 01/01/2033, and then trigger snapshots every day at 06:45, 12:45, 18:45, and 00:45 the next day, and so on. If not provided, TWENTY_FOUR_HOURS will be used as default.',
    }),
  ),
  rdbSnapshotStartTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Date and time that the first snapshot was/will be attempted, and to which future snapshots will be aligned. If not provided, the current time will be used.',
    }),
  ),
}).annotate({ description: 'Configuration of the persistence functionality.' })

export type PersistenceConfig = Schema.Schema.Type<typeof PersistenceConfigSchema>

export const TlsCertificateSchema = Schema.Struct({
  cert: Schema.optionalKey(Schema.String.annotate({ description: 'PEM representation.' })),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time when the certificate was created in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2020-05-18T00:00:00.094Z`.',
      readOnly: true,
    }),
  ),
  expireTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The time when the certificate expires in [RFC 3339](https://tools.ietf.org/html/rfc3339) format, for example `2020-05-18T00:00:00.094Z`.',
      readOnly: true,
    }),
  ),
  serialNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'Serial number, as extracted from the certificate.' }),
  ),
  sha1Fingerprint: Schema.optionalKey(
    Schema.String.annotate({ description: 'Sha1 Fingerprint of the certificate.' }),
  ),
}).annotate({ description: 'TlsCertificate Resource' })

export type TlsCertificate = Schema.Schema.Type<typeof TlsCertificateSchema>

export const InstanceSchema = Schema.Struct({
  alternativeLocationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. If specified, at least one node will be provisioned in this zone in addition to the zone specified in location_id. Only applicable to standard tier. If provided, it must be a different zone from the one provided in [location_id]. Additional nodes beyond the first 2 will be placed in zones selected by the service.',
    }),
  ),
  authEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Optional. Indicates whether OSS Redis AUTH is enabled for the instance. If set to "true" AUTH is enabled on the instance. Default value is "false" meaning AUTH is disabled.',
    }),
  ),
  authorizedNetwork: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The full name of the Google Compute Engine [network](https://cloud.google.com/vpc/docs/vpc) to which the instance is connected. If left unspecified, the `default` network will be used.',
    }),
  ),
  availableMaintenanceVersions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Optional. The available maintenance versions that an instance could update to.',
    }),
  ),
  connectMode: Schema.optionalKey(
    Schema.Literals([
      'CONNECT_MODE_UNSPECIFIED',
      'DIRECT_PEERING',
      'PRIVATE_SERVICE_ACCESS',
    ]).annotate({
      description:
        'Optional. The network connect mode of the Redis instance. If not provided, the connect mode defaults to DIRECT_PEERING.',
    }),
  ),
  createTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The time the instance was created.',
      readOnly: true,
    }),
  ),
  currentLocationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. The current zone where the Redis primary node is located. In basic tier, this will always be the same as [location_id]. In standard tier, this can be the zone of any node in the instance.',
      readOnly: true,
    }),
  ),
  customerManagedKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The KMS key reference that the customer provides when trying to create the instance.',
    }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An arbitrary and optional user-provided name for the instance.',
    }),
  ),
  host: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Hostname or IP address of the exposed Redis endpoint used by clients to connect to the service.',
      readOnly: true,
    }),
  ),
  labels: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Resource labels to represent user provided metadata',
    }),
  ),
  locationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The zone where the instance will be provisioned. If not provided, the service will choose a zone from the specified region for the instance. For standard tier, additional nodes will be added across multiple zones for protection against zonal failures. If specified, at least one node will be provisioned in this zone.',
    }),
  ),
  maintenancePolicy: Schema.optionalKey(
    MaintenancePolicySchema.annotate({
      description:
        'Optional. The maintenance policy for the instance. If not provided, maintenance events can be performed at any time.',
    }),
  ),
  maintenanceSchedule: Schema.optionalKey(
    MaintenanceScheduleSchema.annotate({
      description:
        'Output only. Date and time of upcoming maintenance events which have been scheduled.',
      readOnly: true,
    }),
  ),
  maintenanceVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The self service update maintenance version. The version is date based such as "20210712_00_00".',
    }),
  ),
  memorySizeGb: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Required. Redis memory size in GiB.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Unique name of the resource in this scope including project and location using the form: `projects/{project_id}/locations/{location_id}/instances/{instance_id}` Note: Redis instances are managed and addressed at regional level so location_id here refers to a GCP region; however, users may choose which specific zone (or collection of zones for cross-zone instances) an instance should be provisioned in. Refer to location_id and alternative_location_id fields for more details.',
    }),
  ),
  nodes: Schema.optionalKey(
    Schema.Array(NodeInfoSchema).annotate({
      description: 'Output only. Info per node.',
      readOnly: true,
    }),
  ),
  persistenceConfig: Schema.optionalKey(
    PersistenceConfigSchema.annotate({
      description: 'Optional. Persistence configuration parameters',
    }),
  ),
  persistenceIamIdentity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Cloud IAM identity used by import / export operations to transfer data to/from Cloud Storage. Format is "serviceAccount:". The value may change over time for a given instance so should be checked before each import/export operation.',
      readOnly: true,
    }),
  ),
  port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Output only. The port number of the exposed Redis endpoint.',
      readOnly: true,
    }),
  ),
  readEndpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. Hostname or IP address of the exposed readonly Redis endpoint. Standard tier only. Targets all healthy replica nodes in instance. Replication is asynchronous and replica nodes will exhibit some lag behind the primary. Write requests must target 'host'.",
      readOnly: true,
    }),
  ),
  readEndpointPort: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Output only. The port number of the exposed readonly redis endpoint. Standard tier only. Write requests should target 'port'.",
      readOnly: true,
    }),
  ),
  readReplicasMode: Schema.optionalKey(
    Schema.Literals([
      'READ_REPLICAS_MODE_UNSPECIFIED',
      'READ_REPLICAS_DISABLED',
      'READ_REPLICAS_ENABLED',
    ]).annotate({
      description:
        'Optional. Read replicas mode for the instance. Defaults to READ_REPLICAS_DISABLED.',
    }),
  ),
  redisConfigs: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Optional. Redis configuration parameters, according to http://redis.io/topics/config. Currently, the only supported parameters are: Redis version 3.2 and newer: * maxmemory-policy * notify-keyspace-events Redis version 4.0 and newer: * activedefrag * lfu-decay-time * lfu-log-factor * maxmemory-gb Redis version 5.0 and newer: * stream-node-max-bytes * stream-node-max-entries',
    }),
  ),
  redisVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. The version of Redis software. If not provided, latest supported version will be used. Currently, the supported values are: * `REDIS_3_2` for Redis 3.2 compatibility * `REDIS_4_0` for Redis 4.0 compatibility (default) * `REDIS_5_0` for Redis 5.0 compatibility * `REDIS_6_X` for Redis 6.x compatibility',
    }),
  ),
  replicaCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Optional. The number of replica nodes. The valid range for the Standard Tier with read replicas enabled is [1-5] and defaults to 2. If read replicas are not enabled for a Standard Tier instance, the only valid value is 1 and the default is 1. The valid value for basic tier is 0 and the default is also 0.',
    }),
  ),
  reservedIpRange: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. For DIRECT_PEERING mode, the CIDR range of internal addresses that are reserved for this instance. Range must be unique and non-overlapping with existing subnets in an authorized network. For PRIVATE_SERVICE_ACCESS mode, the name of one allocated IP address ranges associated with this private service access connection. If not provided, the service will choose an unused /29 block, for example, 10.0.0.0/29 or 192.168.0.0/29. For READ_REPLICAS_ENABLED the default block size is /28.',
    }),
  ),
  secondaryIpRange: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Additional IP range for node placement. Required when enabling read replicas on an existing instance. For DIRECT_PEERING mode value must be a CIDR range of size /28, or "auto". For PRIVATE_SERVICE_ACCESS mode value must be the name of an allocated address range associated with the private service access connection, or "auto".',
    }),
  ),
  serverCaCerts: Schema.optionalKey(
    Schema.Array(TlsCertificateSchema).annotate({
      description: 'Output only. List of server CA certificates for the instance.',
      readOnly: true,
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals([
      'STATE_UNSPECIFIED',
      'CREATING',
      'READY',
      'UPDATING',
      'DELETING',
      'REPAIRING',
      'MAINTENANCE',
      'IMPORTING',
      'FAILING_OVER',
    ]).annotate({
      description: 'Output only. The current state of this instance.',
      readOnly: true,
    }),
  ),
  statusMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. Additional information about the current status of this instance, if available.',
      readOnly: true,
    }),
  ),
  suspensionReasons: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['SUSPENSION_REASON_UNSPECIFIED', 'CUSTOMER_MANAGED_KEY_ISSUE']),
    ).annotate({ description: 'Optional. reasons that causes instance in "SUSPENDED" state.' }),
  ),
  tier: Schema.optionalKey(
    Schema.Literals(['TIER_UNSPECIFIED', 'BASIC', 'STANDARD_HA']).annotate({
      description: 'Required. The service tier of the instance.',
    }),
  ),
  transitEncryptionMode: Schema.optionalKey(
    Schema.Literals([
      'TRANSIT_ENCRYPTION_MODE_UNSPECIFIED',
      'SERVER_AUTHENTICATION',
      'DISABLED',
    ]).annotate({
      description:
        'Optional. The TLS mode of the Redis instance. If not provided, TLS is disabled for the instance.',
    }),
  ),
}).annotate({ description: 'A Memorystore for Redis instance.' })

export type Instance = Schema.Schema.Type<typeof InstanceSchema>

export const InstanceAuthStringSchema = Schema.Struct({
  authString: Schema.optionalKey(
    Schema.String.annotate({ description: 'AUTH string set on the instance.' }),
  ),
}).annotate({ description: 'Instance AUTH string details.' })

export type InstanceAuthString = Schema.Schema.Type<typeof InstanceAuthStringSchema>

export const ListInstancesResponseSchema = Schema.Struct({
  instances: Schema.optionalKey(
    Schema.Array(InstanceSchema).annotate({
      description:
        'A list of Redis instances in the project in the specified location, or across all locations. If the `location_id` in the parent field of the request is "-", all regions available to the project are queried, and the results aggregated. If in such an aggregated query a location is unavailable, a placeholder Redis entry is included in the response with the `name` field set to a value of the form `projects/{project_id}/locations/{location_id}/instances/`- and the `status` field set to ERROR and `status_message` field set to "location not available for ListInstances".',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Token to retrieve the next page of results, or empty if there are no more results in the list.',
    }),
  ),
  unreachable: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Locations that could not be reached.' }),
  ),
}).annotate({ description: 'Response for ListInstances.' })

export type ListInstancesResponse = Schema.Schema.Type<typeof ListInstancesResponseSchema>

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
    Schema.String.annotate({ description: 'Resource ID for the region. For example: "us-east1".' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({
        description: 'Properties of the object. Contains field @type with type URL.',
      }),
    ).annotate({
      description:
        'Output only. The set of available zones in the location. The map is keyed by the lowercase ID of each zone, as defined by Compute Engine. These keys can be specified in `location_id` or `alternative_location_id` fields when creating a Redis instance.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Full resource name for the region. For example: "projects/example-project/locations/us-east1".',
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
        '{ `createTime`: The time the operation was created. `endTime`: The time the operation finished running. `target`: Server-defined resource path for the target of the operation. `verb`: Name of the verb executed by the operation. `statusDetail`: Human-readable status of the operation, if any. `cancelRequested`: Identifies whether the user has requested cancellation of the operation. Operations that have successfully been cancelled have Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`. `apiVersion`: API version used to start the operation. }',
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

export const ReconciliationOperationMetadataSchema = Schema.Struct({
  deleteResource: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'DEPRECATED. Use exclusive_action instead.' }),
  ),
  exclusiveAction: Schema.optionalKey(
    Schema.Literals(['UNKNOWN_REPAIR_ACTION', 'DELETE', 'RETRY']).annotate({
      description: 'Excluisive action returned by the CLH.',
    }),
  ),
}).annotate({
  description: 'Operation metadata returned by the CLH during resource state reconciliation.',
})

export type ReconciliationOperationMetadata = Schema.Schema.Type<
  typeof ReconciliationOperationMetadataSchema
>

export const RescheduleMaintenanceRequestSchema = Schema.Struct({
  rescheduleType: Schema.optionalKey(
    Schema.Literals([
      'RESCHEDULE_TYPE_UNSPECIFIED',
      'IMMEDIATE',
      'NEXT_AVAILABLE_WINDOW',
      'SPECIFIC_TIME',
    ]).annotate({
      description:
        'Required. If reschedule type is SPECIFIC_TIME, must set up schedule_time as well.',
    }),
  ),
  scheduleTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. Timestamp when the maintenance shall be rescheduled to if reschedule_type=SPECIFIC_TIME, in RFC 3339 format, for example `2012-11-15T16:19:00.094Z`.',
    }),
  ),
}).annotate({ description: 'Request for RescheduleMaintenance.' })

export type RescheduleMaintenanceRequest = Schema.Schema.Type<
  typeof RescheduleMaintenanceRequestSchema
>

export const UpgradeInstanceRequestSchema = Schema.Struct({
  redisVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Specifies the target version of Redis software to upgrade to.',
    }),
  ),
}).annotate({ description: 'Request for UpgradeInstance.' })

export type UpgradeInstanceRequest = Schema.Schema.Type<typeof UpgradeInstanceRequestSchema>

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

export const getV1NameHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const deleteV1NameHandler = defineHandler({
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

export const patchV1NameHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(InstanceSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1NameAuthStringHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(InstanceAuthStringSchema),
})

export const getV1NameLocationsHandler = defineHandler({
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

export const getV1NameOperationsHandler = defineHandler({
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

export const postV1NameCancelHandler = defineHandler({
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

export const postV1NameExportHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(ExportInstanceRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1NameFailoverHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(FailoverInstanceRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1NameImportHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(ImportInstanceRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1NameRescheduleMaintenanceHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(RescheduleMaintenanceRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const postV1NameUpgradeHandler = defineHandler({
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
  json: Schema.toStandardSchemaV1(UpgradeInstanceRequestSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})

export const getV1ParentInstancesHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(ListInstancesResponseSchema),
})

export const postV1ParentInstancesHandler = defineHandler({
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
      instanceId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(InstanceSchema),
  response: Schema.toStandardSchemaV1(OperationSchema),
})
